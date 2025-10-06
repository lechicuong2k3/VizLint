# Standard library imports
import os
import io
import json
import gc
import time
import uuid
from typing import Dict, Optional, List, Any
import cv2

# Set CUDA device before importing torch
os.environ["CUDA_VISIBLE_DEVICES"] = "0"

# Third-party imports
import torch
import base64
from openai import OpenAI
import anthropic
from fastapi import FastAPI, UploadFile, File, Form, Body
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import FileResponse, JSONResponse
from fastapi.staticfiles import StaticFiles
from dotenv import load_dotenv
from PIL import Image
import torchvision.transforms as T
from torchvision.transforms.functional import InterpolationMode
from transformers import AutoTokenizer
import uvicorn
import re
import matplotlib
matplotlib.use('Agg')  # Use Agg backend to avoid GUI issues
import matplotlib.pyplot as plt
import torch.nn.functional as F
import numpy as np
import glob
from src.utils.utils import (
    aggregate_llm_attention,
    heterogenous_stack,
    show_mask_on_image
)
from pydantic import BaseModel
from src.omni_parser.utils import get_som_labeled_img, check_ocr_box, get_caption_model_processor, get_yolo_model

# Local imports
from src.models.internvl2_5.modeling_internvl_chat import InternVLChatModel

# Additional torch CUDA configuration to ensure it uses the right device
if torch.cuda.is_available():
    print(f"CUDA is available with {torch.cuda.device_count()} device(s)")
    # Set default CUDA device
    torch.cuda.set_device(0)  # This is device 0 within the visible devices (which is actually device 1 due to CUDA_VISIBLE_DEVICES=1)
    print(f"Using CUDA device: {torch.cuda.current_device()} (visible as device 0, actual device 1)")
    print(f"Device name: {torch.cuda.get_device_name(0)}")
else:
    print("CUDA is not available")

# Load environment variables
load_dotenv()

app = FastAPI()

# Add CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Standard OpenAI and Anthropic clients via .env keys
openai = OpenAI(api_key=os.getenv("OPENAI_API_KEY"))
anthropic_client = anthropic.Anthropic(api_key=os.getenv("ANTHROPIC_API_KEY"))

# Global variable to track InternVL model loading status
internvl_model = None
internvl_tokenizer = None
hypotheses = []
# Track when the model was last used
last_model_use_time = 0
# Time in seconds after which to unload the model if not used
MODEL_IDLE_TIMEOUT = 600  # 10 minutes

# Global dictionary to store analysis data
analysis_data = {}

# Maximum number of analyses to keep in memory
MAX_ANALYSES_IN_MEMORY = 10

# Function to clean up old analysis data
def cleanup_old_analyses():
    """Clean up old analysis data to prevent memory buildup."""
    global analysis_data
    
    if len(analysis_data) <= MAX_ANALYSES_IN_MEMORY:
        return

    # Sort analyses by their count value (lower count means older analysis)
    analysis_ids = sorted(analysis_data.keys(), key=lambda x: analysis_data[x].get("count", 0) if isinstance(analysis_data[x], dict) and "count" in analysis_data[x] else 0)
    
    # Remove oldest analyses until we're under the limit
    analyses_to_remove = len(analysis_ids) - MAX_ANALYSES_IN_MEMORY
    for i in range(analyses_to_remove):
        analysis_id = analysis_ids[i]
        if analysis_id in analysis_data:
            del analysis_data[analysis_id]
    
    # Force garbage collection
    gc.collect()
    torch.cuda.empty_cache()
    
    print(f"Cleaned up {analyses_to_remove} old analyses. {len(analysis_data)} remaining in memory.")

# Model paths
INTERNVL_MODEL_PATH = os.getenv("INTERNVL_MODEL_PATH", "OpenGVLab/InternVL2_5-26B")

def encode_image_to_base64(image_data: bytes, image_type: str) -> str:
    """Encode image bytes to base64 string."""
    return base64.b64encode(image_data).decode('utf-8')

async def evaluate_accuracy(image_base64: str, image_type: str, analysis: str, ground_truth: str, model: str = "gpt-4o") -> Dict:
    """
    Evaluate the accuracy of the bug analysis against ground truth.
    Returns both the evaluation result and confidence score.
    """
    if not ground_truth:
        return {
            "accuracy": None,
            "message": "No ground truth provided"
        }

    # Create evaluation prompt
    prompt_comparison = f"""Compare the given response with the bug report and determine if the response correctly identifies the bug and its exact location in the provided web screenshot.

### Criteria for a Match:
1. The response must explicitly mention the same **bug** described in the bug report.
2. The response must correctly identify the **location/area** of the bug.
3. Minor differences in wording are acceptable as long as the meaning is identical.
4. If all criteria are met, return **only** "yes".
5. If any criteria are **not met**, return **only** "no".
6. Do **not** provide any explanation or additional text.

### Provided Information:
- **Bug Report:** {ground_truth}
- **Generated Response:** {analysis}
"""

    # Use GPT-4o for evaluation
    global openai
    eval_response = openai.chat.completions.create(
        model="gpt-4o",
        messages=[
            {
                "role": "user",
                "content": [
                    {
                        "type": "image_url",
                        "image_url": {
                            "url": f"data:{image_type};base64,{image_base64}"
                        }
                    },
                    {
                        "type": "text",
                        "text": prompt_comparison
                    }
                ]
            }
        ],
        max_tokens=512
    )
    evaluation = eval_response.choices[0].message.content.strip().lower()
    
    return {
        "accuracy": evaluation == "yes",
        "evaluation": evaluation
    }

def load_internvl_model():
    """Load InternVL model if not already loaded."""
    global internvl_model, internvl_tokenizer
    
    if internvl_model is None:
        # Clear CUDA cache before loading model
        torch.cuda.empty_cache()
        gc.collect()
        
        # Log CUDA device information
        print(f"Loading InternVL model on CUDA device: {torch.cuda.current_device()}")
        
        # Load tokenizer
        print(f"Loading tokenizer from {INTERNVL_MODEL_PATH}")
        internvl_tokenizer = AutoTokenizer.from_pretrained(
            INTERNVL_MODEL_PATH, 
            trust_remote_code=True, 
            use_fast=True
        )
        
        # Load model
        print(f"Loading model from {INTERNVL_MODEL_PATH}")
        # First try without attn_implementation
        internvl_model = InternVLChatModel.from_pretrained(
            INTERNVL_MODEL_PATH,
            torch_dtype=torch.bfloat16,
            trust_remote_code=True
        ).eval().to('cuda:0')  # Explicitly specify cuda:0 (which is device 1 due to CUDA_VISIBLE_DEVICES)
        
        print("InternVL model loaded successfully")
        return True
    return True

def unload_internvl_model():
    """Unload InternVL model to free up memory."""
    global internvl_model, internvl_tokenizer, analysis_data
    
    if internvl_model is not None:
        # Move model to CPU before deletion to free GPU memory
        try:
            internvl_model.cpu()
        except:
            pass
        del internvl_model
        internvl_model = None
    
    if internvl_tokenizer is not None:
        del internvl_tokenizer
        internvl_tokenizer = None
    
    # Clear CUDA cache
    torch.cuda.empty_cache()
    gc.collect()
    
    print("InternVL model unloaded and memory cleared")

def process_image_for_internvl(image_data: bytes):
    """Process image for InternVL model."""
    # Constants
    IMAGENET_MEAN = (0.485, 0.456, 0.406)
    IMAGENET_STD = (0.229, 0.224, 0.225)
    
    # Create transform
    transform = T.Compose([
        T.Lambda(lambda img: img.convert('RGB') if img.mode != 'RGB' else img),
        T.Resize((448, 448), interpolation=InterpolationMode.BICUBIC),
        T.ToTensor(),
        T.Normalize(mean=IMAGENET_MEAN, std=IMAGENET_STD)
    ])
    
    # Load and process image
    image = Image.open(io.BytesIO(image_data)).convert('RGB')
    image = image.resize((448, 448))
    pixel_values = transform(image).unsqueeze(0)
    pixel_values = pixel_values.to(torch.bfloat16).to('cuda:0')  # Explicitly use cuda:0
    
    return pixel_values

async def analyze_with_internvl(image_data: bytes, prompt: str, save_attention_data: bool = False):
    """Analyze image using InternVL model."""
    global internvl_model, internvl_tokenizer, analysis_data, last_model_use_time
    
    # Load model if not already loaded
    if internvl_model is None:
        print("Loading InternVL model...")
        success = load_internvl_model()
        if not success:
            return "Error: Failed to load InternVL model. Please check server logs for details."
    
    for analysis_id in analysis_data:
        essential_data = {
            "response": analysis_data[analysis_id]["response"],
            "analysis_id": analysis_data[analysis_id]["analysis_id"],
            "count": analysis_data[analysis_id]["count"]
        }
        analysis_data[analysis_id] = essential_data
    # Update the last use time
    last_model_use_time = time.time()
    
    # Process image
    pixel_values = process_image_for_internvl(image_data)
    
    # Generate response
    generation_config = dict(
        max_new_tokens=1024,
        do_sample=False,
        output_attentions=True,
        return_dict_in_generate=True
    )
    
    print("Generating response with InternVL...")
    
    # Create a unique ID for this analysis
    analysis_id = str(uuid.uuid4())
    
    try:
        # Generate with attention data
        response, generation_output, query_prompt = internvl_model.chat(
            internvl_tokenizer,
            pixel_values,
            prompt,
            generation_config,
            history=None,
            return_history=False,
            analysis=True
        )
        
        # Save attention data for heatmap generation
        os.makedirs("server_data", exist_ok=True)
        os.makedirs(f"server_data/{analysis_id}", exist_ok=True)
        
        # Save the original image
        pil_image = Image.open(io.BytesIO(image_data)).convert('RGB')
        pil_image.save(f"server_data/{analysis_id}/original_image.png")
        
        # Save response as text file
        with open(f"server_data/{analysis_id}/response.txt", "w") as f:
            f.write(response)
        
        # Store only necessary data in global dictionary
        # If save_attention_data is True, store the full data for heatmap generation
        count = len(analysis_data)
        if save_attention_data:
            analysis_data[analysis_id] = {
                "response": response,
                "generation_output": generation_output,
                "query_prompt": query_prompt,
                "original_image": pil_image,
                "analysis_id": analysis_id,
                "count": count
            }
        else:
            # Store minimal data to save memory
            analysis_data[analysis_id] = {
                "response": response,
                "original_image": pil_image,
                "analysis_id": analysis_id,
                "count": count
            }
            
        # Clear CUDA cache after generation
        del pixel_values
        if not save_attention_data:
            del generation_output
        torch.cuda.empty_cache()
        gc.collect()
        
        return {"text": response, "analysis_id": analysis_id}
    except Exception as e:
        print(f"Error in InternVL analysis: {str(e)}")
        # Clear memory in case of error
        if 'pixel_values' in locals():
            del pixel_values
        torch.cuda.empty_cache()
        gc.collect()
        return f"Error: {str(e)}"

async def analyze_with_gpt4o_image(image_base64: str, image_type: str, prompt: str):
    """Analyze image using OpenAI GPT-4o with standard API key."""
    global openai
    response = openai.chat.completions.create(
        model="gpt-4o",
        messages=[
            {
                "role": "user",
                "content": [
                    {
                        "type": "image_url",
                        "image_url": {
                            "url": f"data:{image_type};base64,{image_base64}"
                        }
                    },                    
                    {
                        "type": "text",
                        "text": prompt
                    }
                ]
            }
        ],
    )
    return response.choices[0].message.content


# Function to check if model should be unloaded due to inactivity
def check_model_idle_timeout():
    """Check if the model should be unloaded due to inactivity."""
    global internvl_model, last_model_use_time, MODEL_IDLE_TIMEOUT
    
    if internvl_model is None:
        return
    
    current_time = time.time()
    if current_time - last_model_use_time > MODEL_IDLE_TIMEOUT:
        print(f"Model has been idle for {current_time - last_model_use_time:.1f} seconds. Unloading to free memory.")
        unload_internvl_model()

@app.post("/analyze-image")
async def analyze_image(
    image: UploadFile = File(...),
    annotations: str = Form(None),
    ground_truth: str = Form(None),
    prompt: str = Form(None),
    model: str = Form("gpt-4o")
):
    """
    Analyze image and annotations for bugs using selected model.
    Also evaluates the accuracy of the analysis if ground truth is provided.
    """
    if not prompt:
        return {
            "success": False,
            "error": "No prompt provided"
        }
    
    # Clean up old analyses to prevent memory buildup
    cleanup_old_analyses()
    
    # Read image content
    image_content = await image.read()
    image_type = image.content_type or "image/png"
    
    # Convert image to base64
    image_base64 = encode_image_to_base64(image_content, image_type)

    # Add annotations if provided
    if annotations:
        prompt += f"\n\nThe following annotations have been made on the image: {annotations}"

    # Analyze with selected model
    analysis = None
    model_used = model
    analysis_id = None
    
    try:
        if model == "gpt-4o":
            analysis = await analyze_with_gpt4o_image(image_base64, image_type, prompt)
        elif model == "claude-3-7-sonnet":
            # Use Anthropic Claude for image reasoning
            try:
                import mimetypes
                guessed = image_type or mimetypes.guess_type("image.png")[0] or "image/png"
                base64_only = image_base64
                # Build and call Claude
                msg = anthropic_client.messages.create(
                    model="claude-3-7-sonnet-latest",
                    max_tokens=1024,
                    messages=[
                        {
                            "role": "user",
                            "content": [
                                {
                                    "type": "image",
                                    "source": {
                                        "type": "base64",
                                        "media_type": guessed,
                                        "data": base64_only,
                                    },
                                },
                                {"type": "text", "text": prompt},
                            ],
                        }
                    ],
                )
                parts = msg.content or []
                texts = [p.text for p in parts if hasattr(p, "text") and isinstance(p.text, str)]
                analysis = "\n".join(texts) if texts else ""
            except Exception as e:
                analysis = f"Error calling Claude: {e}"
        elif model == "internvl-2.5":
            # Always generate attention data for heatmap generation
            result = await analyze_with_internvl(image_content, prompt, save_attention_data=True)
            if isinstance(result, dict) and "text" in result:
                analysis = result["text"]
                analysis_id = result.get("analysis_id")
            elif isinstance(result, str) and result.startswith("Error:"):
                print(f"InternVL error: {result}. Falling back to GPT-4o.")
                analysis = await analyze_with_gpt4o_image(image_base64, image_type, prompt)
                model_used = "gpt-4o (fallback)"
            else:
                # Handle unexpected result format
                analysis = str(result)
        else:
            # Default to GPT-4o
            analysis = await analyze_with_gpt4o_image(image_base64, image_type, prompt)
    except Exception as e:
        print(f"Error during analysis: {str(e)}")
        return {
            "success": False,
            "error": f"Error during analysis: {str(e)}"
        }
    
    # Ensure analysis is a string
    if not isinstance(analysis, str):
        analysis = str(analysis)

    # Evaluate accuracy if ground truth is provided
    accuracy_result = None
    if ground_truth:
        try:
            accuracy_result = await evaluate_accuracy(
                image_base64=image_base64,
                image_type=image_type,
                analysis=analysis,
                ground_truth=ground_truth
            )
        except Exception as e:
            print(f"Error during accuracy evaluation: {str(e)}")
            accuracy_result = {
                "accuracy": None,
                "error": str(e)
            }

    response_data = {
        "success": True,
        "analysis": analysis,
        "accuracy_evaluation": accuracy_result,
        "model_used": model_used
    }
    
    # Add analysis_id if available (for heatmap generation)
    if analysis_id:
        response_data["analysis_id"] = analysis_id
        
    return response_data

def parse_sentences(response_text):
    """Parse the model's response to extract sentences."""
    # Split the response into sentences
    sentences = re.split(r'(?<=[.!?])\s+|\n', response_text)
    
    # Filter out empty sentences and combine very short sentences with the next one
    processed_sentences = []
    i = 0
    while i < len(sentences):
        current = sentences[i].strip()
        # Skip empty sentences
        if not current:
            i += 1
            continue
            
        # If current sentence is too short and not the last one, combine with next
        if len(current) <= 10 and i + 1 < len(sentences):
            current = current + " " + sentences[i + 1].strip()
            i += 2
        else:
            i += 1
            
        processed_sentences.append(current)
    
    setences = []
    current_position = 0
    
    for idx, sentence in enumerate(processed_sentences):
        # Find the exact position of this sentence in the original text
        start_char = response_text.find(sentence, current_position)
        
        # If not found from current position, search from beginning
        if start_char == -1:
            start_char = response_text.find(sentence)
            
        # If still not found, skip this sentence
        if start_char == -1:
            continue
            
        end_char = start_char + len(sentence)
        current_position = end_char
        
        setences.append({
            'num': idx + 1,
            'title': f"Sentence {idx + 1}",
            'content': sentence,
            'start_char': start_char,
            'end_char': end_char
        })
    
    return setences

def parse_hypotheses(response_text):
    """Parse the model's response to extract hypothesis descriptions with numbered points."""
    # Pattern to match numbered hypothesis sections
    pattern = r"(?:###\s*)?(\d+)\.\s+(.*?)(?=(?:###\s*)?\d+\.|$)"
    matches = re.findall(pattern, response_text, re.DOTALL)
    
    hypotheses = []
    for num, content in matches:
        # Extract the hypothesis title (first line)
        title_match = re.match(r"([^\n]+)", content.strip())
        if title_match:
            title = title_match.group(1).strip()
        else:
            title = f"Hypothesis {num}"
            
        # Find the start and end positions in the original text
        # Account for possible "### " prefix before the number
        possible_prefixes = [f"### {num}. ", f"{num}. "]
        start_char = -1
        for prefix in possible_prefixes:
            pos = response_text.find(prefix + title)
            if pos != -1:
                start_char = pos
                component_text = prefix + title
                break
        
        # If not found with title, try just the number
        if start_char == -1:
            for prefix in possible_prefixes:
                pos = response_text.find(prefix)
                if pos != -1:
                    start_char = pos
                    component_text = prefix
                    break
        
        start_pos = response_text.find("- **Components to Check:**", start_char)
        if start_pos != -1:
            start_components_char = start_pos

        # If still not found, skip this hypothesis
        if start_char == -1:
            continue
        
        # If this is the last hypothesis, the end is the end of the text
        if int(num) == len(matches):
            end_char = len(response_text)
        else:
            # Look for the next hypothesis marker
            next_markers = [f"### {int(num)+1}.", f"{int(num)+1}."]
            end_char = len(response_text)
            for marker in next_markers:
                pos = response_text.find(marker, start_char)
                if pos != -1 and pos < end_char:
                    end_char = pos
        
        # Extract the full content for this hypothesis
        full_content = response_text[start_char:end_char].strip()
        
        hypotheses.append({
            'id': int(num),
            'title': title,
            'description': full_content,
            'start_char': start_char,
            'end_char': end_char
        })
    
    return hypotheses

def find_subsequence(full_tokens, step_tokens, start_index=0):
    """Find the start index of step_tokens within full_tokens starting from start_index."""
    len_full = len(full_tokens)
    len_step = len(step_tokens)
    
    for i in range(start_index, len_full - len_step + 1):
        if full_tokens[i:i+len_step] == step_tokens:
            return i
    return -1

def assign_tokens_to_sentences(full_text, sentences, tokenizer):
    """Assign token indices to each sentence by searching for sentence token sequences within full tokens."""
    # Tokenize the full text
    full_tokens = tokenizer.encode(full_text, add_special_tokens=False)
    current_index = 0
    
    for sentence in sentences:
        # Tokenize the sentence content
        sentence_tokens = tokenizer.encode(sentence['content'], add_special_tokens=False)
        
        # Search for the sentence token sequence in the full token list
        # Use first half of tokens to improve matching chances
        start_idx = find_subsequence(full_tokens, sentence_tokens[:len(sentence_tokens)//2+1], start_index=current_index)
        
        if start_idx == -1:
            print(f"Token sequence for Sentence {sentence['num']}: '{sentence['title']}' not found.")
            sentence['tokens'] = []
            continue
            
        # Assign tokens to the sentence
        sentence['tokens'] = list(range(start_idx, start_idx + len(sentence_tokens)))
        # Update the current_index to the end of this sentence's tokens
        current_index = start_idx + len(sentence_tokens)
        print(f"Assigned tokens for Sentence {sentence['num']}: '{sentence['title']}'")
    
    return sentences

def show_mask_on_image(img, mask):
    """Overlay a mask on an image and return the result."""
    # Create a colormap for the mask
    cmap = plt.cm.jet
    
    # Apply the colormap to the mask
    mask_colored = cmap(mask)
    
    # Convert to RGBA
    mask_rgba = (mask_colored * 255).astype(np.uint8)
    
    # Create a blend of the image and the mask
    alpha = 0.5
    img_float = img.astype(float) / 255
    mask_float = mask_rgba[:, :, :3].astype(float) / 255
    
    # Blend the image and the mask
    blended = (1 - alpha) * img_float + alpha * mask_float * mask[:, :, np.newaxis]
    blended = (blended * 255).astype(np.uint8)
    
    return blended, mask_rgba

def plot_sentence_attention_heatmaps(
    sentences,
    llm_attn_matrix,
    vision_token_start,
    vision_token_end,
    image,
    tokenizer,
    len_prompt_tokens,
    output_dir="sentence_attention_heatmaps",
):
    """Plot and save attention heatmaps for each sentence."""
    # Ensure output directory exists
    if not os.path.exists(output_dir):
        os.makedirs(output_dir)
    
    # Convert attention matrices to numpy if they are torch tensors
    if isinstance(llm_attn_matrix, torch.Tensor):
        llm_attn_matrix = llm_attn_matrix.cpu().numpy()

    for sentence in sentences:
        sentence_num = sentence['num']
        sentence_title = sentence['title']
        token_indices = sentence.get('tokens', [])
        
        # Add token_indices by len_prompt_tokens
        token_indices = [token_index + len_prompt_tokens for token_index in token_indices]
        
        if not token_indices:
            print(f"Skipping '{sentence_title}' due to no assigned tokens.")
            continue
            
        # Aggregate attention weights for all tokens in the sentence
        sentence_attn = llm_attn_matrix[token_indices, vision_token_start:vision_token_end]
        
        # Sum attention over all tokens in the sentence
        aggregated_attn = sentence_attn.sum(axis=0)
        
        # Reshape attention to image grid (assuming 16x16 grid for a 256-token vision model)
        try:
            attn_over_image = np.array(aggregated_attn).reshape(-1, 16, 16)
            attn_over_image = attn_over_image.mean(axis=0)
        except:
            try:
                attn_over_image = np.array(aggregated_attn).reshape(1, 16, 16)
                attn_over_image = attn_over_image.mean(axis=0)
            except:
                print(f"Error reshaping attention for Sentence {sentence_num}. Trying alternative shape...")
                    # Try to determine the grid size dynamically
                grid_size = int(np.sqrt(len(aggregated_attn) / 1))  # Assuming square grid
                attn_over_image = np.array(aggregated_attn).reshape(1, grid_size, grid_size)
                attn_over_image = attn_over_image.mean(axis=0)
        
        # Normalize attention over the image
        if attn_over_image.max() != 0:
            attn_over_image /= attn_over_image.max()
        
        # Resize attention to match image size
        attn_over_image = F.interpolate(
            torch.tensor(attn_over_image).unsqueeze(0).unsqueeze(0), 
            size=(image.size[1], image.size[0]),  # (height, width)
                        mode='bilinear',
                        align_corners=False
        ).squeeze().numpy()
        
        # Convert image to numpy if it's a PIL image
        if isinstance(image, torch.Tensor):
            np_img = image.permute(1, 2, 0).cpu().numpy()[:, :, ::-1]
        elif isinstance(image, np.ndarray):
            np_img = image[:, :, ::-1]
        else:
            np_img = np.array(image)
        
        # Overlay attention on image
        img_with_attn, heatmap = show_mask_on_image(np_img, attn_over_image)
        
        # Use a consistent naming pattern for heatmaps
        save_path = os.path.join(output_dir, f"{sentence_num}_{sentence_title.replace(' ', '_')}.png")
        
        # Save the image directly without using matplotlib
        # This avoids adding any white space or captions
        img_with_attn_pil = Image.fromarray(img_with_attn)
        img_with_attn_pil.save(save_path)
        
        print(f"Saved attention heatmap for Sentence {sentence_num}: '{sentence_title}' to {save_path}")
        

def generate_hypothesis_prompt(description):
    """Create a prompt for analyzing web UI functions."""
    prompt = f"""Carefully analyze the provided web UI screenshot image and generate 3 hypotheses about most potential **functional inconsistency bugs** that self-contained (no need any external information or futher action) in the interface.

For each hypothesis, clearly provide:

- **Correct Behavior:** How the function or component should behave under normal conditions.
- **Possible Bug:** The way this function might incorrectly behave currently.
- **Components to Check:** List all specific UI elements (no group any elements together, each element in only one seperated line) in the screenshot you should inspect to verify this bug (include all text labels, buttons, icons, and visual elements).

Number each hypothesis (1, 2, 3, ...) and format each clearly as shown below:

This is the web description: {description}  

For example:

### 1. Notification Badge Inconsistency
- **Correct Behavior:** The notification bell icon should display a badge with the correct count matching the number of unread notifications in the notification panel.
- **Possible Bug:** The notification badge shows "3" unread notifications, but the notification panel displays only 2 notification items when opened.
- **Components to Check:**  
  - Notification bell icon  
  - Notification count badge "3"  
  - Notification panel header "Notifications (2)"  
  - Notification item "New message from John"  
  - Notification item "Your subscription will expire soon"  
  - Mark all as read button  
  - Notification panel close button  

### 2. Total Price Inconsistency
- **Correct Behavior:** The total price should be the sum of all individual item prices.
- **Possible Bug:** The total price is not the sum of all individual item prices.
- **Components to Check:**  
  - Total price display "100"  
  - Item price "40" (top left)  
  - Item price "20" (top right)
  - Item price "30" (bottom left)
  - Item price "20" (bottom right)

Be specific about what appears on screen. Include all text labels, buttons, icons, and visual elements. Number each main hypothesis (1, 2, 3...).
"""
    return prompt

@app.post("/generate-hypotheses")
async def generate_hypotheses(image: UploadFile = File(...), description: str = Form(...)):
    global internvl_model, hypotheses, analysis_data
    """Generate hypotheses about potential UI bugs based on the image and description."""
    try:
        # Read image content
        image_content = await image.read()
        
        # Create the hypothesis prompt using the provided description
        prompt = generate_hypothesis_prompt(description)
        
        # Process image for InternVL
        pixel_values = process_image_for_internvl(image_content)
        
        # Load InternVL model if not loaded
        if internvl_model is None:
            success = load_internvl_model()
            if not success:
                return {
                    "success": False,
                    "error": "Failed to load InternVL model"
                }
        
        # Update the last use time
        global last_model_use_time
        last_model_use_time = time.time()
        
        # Generate response
        generation_config = dict(
            max_new_tokens=1024,
            do_sample=False,
            output_attentions=True,
            return_dict_in_generate=True
        )
        
        print("Generating hypotheses with InternVL...")
        
        # Create a unique ID for this analysis
        analysis_id = str(uuid.uuid4())
        
        try:
            # Generate with attention data
            response, generation_output, query_prompt = internvl_model.chat(
                internvl_tokenizer,
                pixel_values,
                prompt,
                generation_config,
                history=None,
                return_history=False,
                analysis=True
            )
            
            # Parse the hypotheses from the response
            hypotheses = parse_hypotheses(response)
            
            # Save attention data for heatmap generation
            os.makedirs("server_data", exist_ok=True)
            os.makedirs(f"server_data/{analysis_id}", exist_ok=True)
            
            # Save the original image
            pil_image = Image.open(io.BytesIO(image_content)).convert('RGB')
            pil_image.save(f"server_data/{analysis_id}/original_image.png")
            
            # Save response as text file
            with open(f"server_data/{analysis_id}/response.txt", "w") as f:
                f.write(response)
            
            # Store data for heatmap generation
            analysis_data[analysis_id] = {
                "response": response,
                "generation_output": generation_output,
                "query_prompt": query_prompt,
                "original_image": pil_image,
                "analysis_id": analysis_id,
                "count": len(analysis_data)
            }
            
            # Clear CUDA cache after generation
            del pixel_values
            torch.cuda.empty_cache()
            gc.collect()
            
            return {
                "success": True,
                "hypotheses": hypotheses,
                "analysis_id": analysis_id
            }
            
        except Exception as e:
            print(f"Error in InternVL analysis: {str(e)}")
            # Clear memory in case of error
            if 'pixel_values' in locals():
                del pixel_values
            torch.cuda.empty_cache()
            gc.collect()
            return {
                "success": False,
                "error": f"Error generating hypotheses: {str(e)}"
            }
            
    except Exception as e:
        print(f"Error generating hypotheses: {str(e)}")
        return {
            "success": False,
            "error": f"Error generating hypotheses: {str(e)}"
        }
    

@app.get("/get-sentence-heatmap/{analysis_id}/{sentence_index}")
async def get_sentence_heatmap(analysis_id: str, sentence_index: int):
    """Return a heatmap for a specific sentence."""
    global analysis_data
    # Try to find the heatmap with the sentence index
    matching_files = glob.glob(f"server_data/{analysis_id}/{sentence_index}_*.png")
    
    if matching_files:
        heatmap_path = matching_files[0]
        sentences_file_path = f"server_data/{analysis_id}/parsed_sentences.json"
        if os.path.exists(sentences_file_path):
            with open(sentences_file_path, 'r') as f:
                sentences = json.load(f)
        else:
            raise Exception("Parsed sentences file not found")
        
        # Find the sentence with the matching index
        sentence_title = ""
        for s in sentences:
            if s['num'] == int(sentence_index):
                sentence_title = s['title']
                break
        
        return FileResponse(heatmap_path, media_type="image/png", headers={
                    "Content-Disposition": f"inline; filename=sentence_{sentence_index}_heatmap.png",
                    "X-Sentence-Title": sentence_title
        })
    else:
        # If no heatmap exists, return an error
        return {
            "success": False,
                    "error": f"No heatmap found for sentence {sentence_index}. Please generate attention data first."
                }

@app.get("/get-all-sentences/{analysis_id}")
async def get_all_sentences(analysis_id: str):
    """Get all sentences in the analysis."""
    global analysis_data

    # Get data from global dictionary
    if analysis_id not in analysis_data:
        if os.path.exists(f"server_data/{analysis_id}/response.txt"):
            with open(f"server_data/{analysis_id}/response.txt", "r") as f:
                response = f.read()
        else:
            return {
                "success": False,
                "error": f"Analysis ID {analysis_id} not found"
            }
    else:
        data = analysis_data[analysis_id]
        response = data["response"]

    sentences = parse_sentences(response)
    
    # Format the sentences for the response
    formatted_sentences = []
    for sentence in sentences:
        formatted_sentence = {
            "num": sentence["num"],
            "title": sentence["title"],
            "content": sentence["content"]
        }
        formatted_sentences.append(formatted_sentence)
    return {
        "success": True,
        "sentences": formatted_sentences
    }

class ParsedSentences(BaseModel):
    parsed_sentences: Optional[List[Dict[str, Any]]] = None

@app.post("/generate-attention-data/{analysis_id}")
async def generate_attention_data(analysis_id: str, request: ParsedSentences = Body(None)):
    """Generate attention data for a specific analysis ID."""
    global internvl_model, internvl_tokenizer, analysis_data

    import glob
    existing_heatmaps = glob.glob(f"server_data/{analysis_id}/*.png")
    existing_heatmaps = [h for h in existing_heatmaps if "original_image.png" not in h]
    if existing_heatmaps:
        return {
            "success": True,
            "message": "Sentence heatmaps already exist",
            "heatmaps": existing_heatmaps
        }
    
    # Get data from global dictionary
    if analysis_id not in analysis_data:
        return {
            "success": False,
            "error": f"Analysis ID {analysis_id} not found"
        }
    
    data = analysis_data[analysis_id]
        
    # Load the original image
    image_path = f"server_data/{analysis_id}/original_image.png"
    if not os.path.exists(image_path):
        return {
            "success": False,
            "error": "Original image not found"
        }
        
    original_image = data["original_image"]
    response = data["response"]
    generation_output = data["generation_output"]
    query_prompt = data["query_prompt"]
    
    # Use provided parsed sentences if available, otherwise parse from response
    parsed_sentences = request.parsed_sentences if request and hasattr(request, 'parsed_sentences') else None
    
    if parsed_sentences and len(parsed_sentences) > 0:
        # Convert parsed sentences to the format expected by assign_tokens_to_sentences
        sentences = []
        for idx, sentence in enumerate(parsed_sentences):
            # Find the position of this sentence in the response
            content = sentence.get('content', '')
            start_char = response.find(content)
            if start_char == -1:
                # If exact match not found, try to find a close match
                continue
            
            end_char = start_char + len(content)
            
            sentences.append({
                'num': sentence.get('num', idx + 1),
                'title': sentence.get('title', f"Sentence {idx + 1}"),
                'content': content,
                'start_char': start_char,
                'end_char': end_char
            })
        
        # If no valid sentences were found, fall back to auto-parsing
        if len(sentences) == 0:
            print("No valid sentences found in parsed_sentences, falling back to auto-parsing")
            sentences = parse_sentences(response)
    else:
        # Fall back to auto-parsing if no sentences provided
        sentences = parse_sentences(response)
    
    # Store the parsed sentences in a JSON file for later retrieval
    sentences_file_path = f"server_data/{analysis_id}/parsed_sentences.json"
    with open(sentences_file_path, 'w') as f:
        json.dump(sentences, f)
    
    sentences = assign_tokens_to_sentences(response, sentences, internvl_tokenizer)
    
    # Aggregate LLM attention
    aggregated_prompt_attention = []
    for i, layer in enumerate(generation_output["attentions"][0]):
        layer_attns = layer.squeeze(0)  # Shape: [num_heads, seq_len]
        attns_per_head = layer_attns.mean(dim=0)  # Shape: [seq_len]
        cur = attns_per_head[:-1].cpu().clone()

        cur[1:, 0] = 0.
        cur[1:] = cur[1:] / cur[1:].sum(-1, keepdim=True)
        aggregated_prompt_attention.append(cur)
    aggregated_prompt_attention = torch.stack(aggregated_prompt_attention).mean(dim=0)  # Shape: [seq_len]
    # Stack LLM attention
    llm_attn_matrix = heterogenous_stack(
        [torch.tensor([1])]
        + list(aggregated_prompt_attention) 
        + list(map(aggregate_llm_attention, generation_output["attentions"]))
    )

    # Identify vision tokens
    all_vision_token_indices = (internvl_tokenizer(query_prompt, return_tensors='pt')["input_ids"][0] == 92546).nonzero(as_tuple=True)[0]
    if len(all_vision_token_indices) == 0:
        print("No vision tokens found in the prompt. Using default values.")
        vision_token_start = 10  # Default value
        vision_token_end = 266  # Default value
    else:
                vision_token_start = all_vision_token_indices[0].item()
                vision_token_end = all_vision_token_indices[-1].item() + 1
                
                len_prompt_tokens = len(internvl_tokenizer(query_prompt, return_tensors='pt')["input_ids"][0])
                
    # Generate heatmaps for each sentence
    output_dir = f"server_data/{analysis_id}"
    plot_sentence_attention_heatmaps(
        sentences,
        llm_attn_matrix,
        vision_token_start,
        vision_token_end,
        original_image,
        internvl_tokenizer,
        len_prompt_tokens,
        output_dir
    )
    
    # Check if heatmaps were generated
    generated_heatmaps_files = glob.glob(f"server_data/{analysis_id}/*_*.png")

    # Clear large memory objects after generating heatmaps
    # Keep only the essential data and remove the large attention matrices
        
    # Clear temporary variables to free memory
    del sentences
    del aggregated_prompt_attention
    del llm_attn_matrix
    if 'generation_output' in locals():
        del generation_output
    
    # Force garbage collection
    gc.collect()
    torch.cuda.empty_cache()

    return {
        "success": True,
        "message": f"Generated {len(generated_heatmaps_files)} sentence heatmaps",
        "heatmaps": generated_heatmaps_files
        }

@app.post("/unload-internvl-model")
async def unload_model_endpoint():
    """Endpoint to manually unload the InternVL model and tokenizer to free memory."""
    global internvl_model, internvl_tokenizer, analysis_data
    
    if internvl_model is None:
        return {
            "success": True,
            "message": "Model was already unloaded"
        }
    
    unload_internvl_model()
    return {
        "success": True,
        "message": "InternVL model and tokenizer successfully unloaded"
    }

@app.get("/check-internvl-model-loaded")
async def check_model_loaded():
    """Endpoint to check if the InternVL model is currently loaded."""
    global internvl_model, internvl_tokenizer
    
    return {
        "success": True,
        "is_loaded": internvl_model is not None and internvl_tokenizer is not None
    }

@app.get("/get-response/{analysis_id}")
async def get_response(analysis_id: str):
    """Get only the response text for a specific analysis ID."""
    global analysis_data
    
    try:
        # Get data from global dictionary
        if analysis_id not in analysis_data:
            if os.path.exists(f"server_data/{analysis_id}/response.txt"):
                with open(f"server_data/{analysis_id}/response.txt", "r") as f:
                    response = f.read()
            else:
                return {
                    "success": False,
                    "error": f"Analysis ID {analysis_id} not found"
                }
        else:
            data = analysis_data[analysis_id]
            response = data["response"]

        return {
            "success": True,
            "response": response
        }
    except Exception as e:
        return {
            "success": False,
            "error": str(e)
        }

@app.post("/save-parsed-sentences/{analysis_id}")
async def save_parsed_sentences(analysis_id: str, request: ParsedSentences = Body(None)):
    """Save manually parsed sentences for a specific analysis ID."""
    try:
        if not request or not hasattr(request, 'parsed_sentences') or not request.parsed_sentences:
            return {
                "success": False,
                "error": "No parsed sentences provided"
            }
        
        # Ensure the directory exists
        os.makedirs(f"server_data/{analysis_id}", exist_ok=True)
        
        # Save the parsed sentences to a JSON file
        sentences_file_path = f"server_data/{analysis_id}/parsed_sentences.json"
        with open(sentences_file_path, 'w') as f:
            json.dump(request.parsed_sentences, f)
        
        return {
            "success": True,
            "message": f"Saved {len(request.parsed_sentences)} parsed sentences for analysis {analysis_id}"
        }
    except Exception as e:
        return {
            "success": False,
            "error": str(e)
        }

@app.get("/get-parsed-sentences/{analysis_id}")
async def get_parsed_sentences(analysis_id: str):
    """Get parsed sentences from the output folder for a specific analysis ID."""
    # Check if parsed sentences file exists
    sentences_file_path = f"server_data/{analysis_id}/parsed_sentences.json"
    
    if os.path.exists(sentences_file_path):
        # Read the parsed sentences from the file
        with open(sentences_file_path, 'r') as f:
            parsed_sentences = json.load(f)
            
        return {
            "success": True,
            "sentences": parsed_sentences
        }
    else:
        return {
            "success": False,
            "error": "No parsed sentences found"
        }

@app.delete("/delete-heatmap-data/{analysis_id}")
async def delete_heatmap_data(analysis_id: str):
    """Delete heatmap PNGs and parsed_sentences.json for a specific analysis ID."""
    try:
        # Check if the directory exists
        analysis_dir = f"server_data/{analysis_id}"
        if not os.path.exists(analysis_dir):
            return {
                "success": False,
                "error": f"No data found for analysis ID {analysis_id}"
            }
        
        # Delete all PNG files except   riginal_image.png
        deleted_files = 0
        for file in os.listdir(analysis_dir):
            if file.endswith(".png") and file != "original_image.png":
                os.remove(os.path.join(analysis_dir, file))
                deleted_files += 1
        
        # Delete parsed_sentences.json if it exists
        sentences_file_path = os.path.join(analysis_dir, "parsed_sentences.json")
        if os.path.exists(sentences_file_path):
            os.remove(sentences_file_path)
            deleted_files += 1
        
        return {
            "success": True,
            "message": f"Deleted {deleted_files} files for analysis {analysis_id}"
        }
    except Exception as e:
        return {
            "success": False,
            "error": f"Error deleting heatmap data: {str(e)}"
        }

# Mount the attention_data directory to serve heatmap images
# Ensure the directory exists before mounting
os.makedirs("server_data", exist_ok=True)
app.mount("/server_data", StaticFiles(directory="server_data"), name="server_data")

# Add a new API endpoint for generating UI descriptions
@app.post("/generate-ui-description")
async def generate_ui_description(image: UploadFile = File(...)):
    """Generate a description of the UI in the uploaded image using GPT-4o."""
    try:
        # Read image content
        image_content = await image.read()
        image_type = image.content_type or "image/png"
        
        # Convert image to base64
        image_base64 = encode_image_to_base64(image_content, image_type)
        
        # Create prompt for GPT-4o
        prompt = "Analyze this web screenshot image and generate a concise description (around 4 sentences) summarizing its primary functionality and main interactive components. Focus on describing what the user can do on this interface, including key actions, displayed information, and any visible status indicators."
        
        # Use GPT-4o for UI description generation (standard OpenAI client)
        global openai
        response = openai.chat.completions.create(
            model="gpt-4o",
            messages=[
                {
                    "role": "user",
                    "content": [
                        {
                            "type": "image_url",
                            "image_url": {
                                "url": f"data:{image_type};base64,{image_base64}"
                            }
                        },
                        {
                            "type": "text",
                            "text": prompt
                        }
                    ]
                }
            ],
            max_tokens=512
        )
        description = response.choices[0].message.content.strip()
        
        return {
            "success": True,
            "description": description
        }
    except Exception as e:
        print(f"Error generating UI description: {str(e)}")
        return {
            "success": False,
            "error": f"Error generating UI description: {str(e)}"
        }

# Add these constants for the SOM model
DEVICE = 'cuda:0'  # This refers to the first device in the visible devices list (which is device 1)
MODEL_PATH = 'src/omni_parser/weights/icon_detect/model.pt'
BOX_THRESHOLD = 0.05

# Initialize SOM model at startup
som_model = None
caption_model_processor = None

def initialize_som_model():
    """Initialize the SOM model for UI component detection."""
    global som_model, caption_model_processor
    
    try:
        print(f"Initializing SOM model on CUDA device: {torch.cuda.current_device()}")
        
        # Initialize SOM model
        som_model = get_yolo_model(MODEL_PATH)
        som_model.to(DEVICE)
        
        # Initialize caption model processor
        caption_model_processor = get_caption_model_processor(
            model_name="florence2", 
            model_name_or_path="src/omni_parser/weights/icon_caption_florence", 
            device=DEVICE
        )
        
        print("SOM model and caption model processor initialized successfully")
        return True
    except Exception as e:
        print(f"Error initializing SOM model: {str(e)}")
        return False

@app.post("/localize-hypotheses/{analysis_id}")
async def localize_hypotheses(analysis_id: str):
    """Generate heatmaps and box annotations for each hypothesis."""
    global internvl_model, internvl_tokenizer, analysis_data, som_model, caption_model_processor
    # if there is existing hypotheses_results.json file, load it to hypotheses_results
    if os.path.exists(f"server_data/{analysis_id}/localization/hypotheses_results.json"):
        with open(f"server_data/{analysis_id}/localization/hypotheses_results.json", 'r') as f:
            hypotheses_results = json.load(f)
        return {
            "success": True,
            "message": f"Loaded localization data for {len(hypotheses_results)} hypotheses",
            "labeled_image_path": f"/server_data/{analysis_id}/localization/labeled_image.png",
            "hypotheses": hypotheses_results
        }
    print(f"No existing localization data found for analysis ID {analysis_id}")
    try:
        # Check if analysis data exists
        if analysis_id not in analysis_data:
            return {
                "success": False,
                "error": f"Analysis ID {analysis_id} not found"
            }
        
        data = analysis_data[analysis_id]
        response = data["response"]
        generation_output = data["generation_output"]
        query_prompt = data["query_prompt"]
        original_image = data["original_image"]
        
        # Initialize SOM model if not already initialized
        if som_model is None:
            success = initialize_som_model()
            if not success:
                return {
                    "success": False,
                    "error": "Failed to initialize SOM model for UI component detection"
                }
        
        # Create output directory for heatmap images
        output_dir = f"server_data/{analysis_id}/localization"
        os.makedirs(output_dir, exist_ok=True)
        
        # Save original image for processing
        image_path = f"server_data/{analysis_id}/original_image.png"
        
        # Process image with OCR and SOM model to get UI components
        print("Processing image with OCR and SOM model...")
        
        # Get image dimensions for box overlay settings
        img_width, img_height = original_image.size
        box_overlay_ratio = max(img_width, img_height) / 3200
        
        draw_bbox_config = {
            'text_scale': 0.8 * box_overlay_ratio,
            'text_thickness': max(int(2 * box_overlay_ratio), 1),
            'text_padding': max(int(3 * box_overlay_ratio), 1),
            'thickness': max(int(1 * box_overlay_ratio), 1),
        }
        
        # Run OCR to get text components
        ocr_bbox_rslt, is_goal_filtered = check_ocr_box(
            image_path, 
            display_img=False, 
            output_bb_format='xyxy', 
            goal_filtering=None, 
            easyocr_args={'paragraph': False, 'text_threshold': 0.9}, 
            use_paddleocr=True
        )
        text, ocr_bbox = ocr_bbox_rslt
        
        # Run SOM model to get UI components
        dino_labled_img, label_coordinates, parsed_content_list = get_som_labeled_img(
            image_path, 
            som_model, 
            BOX_TRESHOLD=BOX_THRESHOLD, 
            output_coord_in_ratio=True, 
            ocr_bbox=ocr_bbox,
            draw_bbox_config=draw_bbox_config, 
            caption_model_processor=caption_model_processor, 
            ocr_text=text,
            use_local_semantics=True, 
            iou_threshold=0.7, 
            scale_img=False, 
            batch_size=128
        )
        
        # Save labeled image
        labeled_image_path = f"{output_dir}/labeled_image.png"
        labeled_image = Image.open(io.BytesIO(base64.b64decode(dino_labled_img)))
        labeled_image.save(labeled_image_path)
        
        # Parse hypotheses from response
        print("Parsing hypotheses from response...")
        hypotheses = parse_hypotheses(response)
        
        # Prepare for attention analysis
        # Aggregate LLM attention
        print("Aggregating attention...")
        aggregated_prompt_attention = []
        for i, layer in enumerate(generation_output["attentions"][0]):
            layer_attns = layer.squeeze(0)  # Shape: [num_heads, seq_len]
            attns_per_head = layer_attns.mean(dim=0)  # Shape: [seq_len]
            cur = attns_per_head[:-1].cpu().clone()
            
            cur[1:, 0] = 0.
            cur[1:] = cur[1:] / cur[1:].sum(-1, keepdim=True)
            aggregated_prompt_attention.append(cur)
        aggregated_prompt_attention = torch.stack(aggregated_prompt_attention).mean(dim=0)  # Shape: [seq_len]
        
        # Stack LLM attention
        llm_attn_matrix = heterogenous_stack(
            [torch.tensor([1])]
            + list(aggregated_prompt_attention) 
            + list(map(aggregate_llm_attention, generation_output["attentions"]))
        )
        
        # Identify vision tokens
        all_vision_token_indices = (internvl_tokenizer(query_prompt, return_tensors='pt')["input_ids"][0] == 92546).nonzero(as_tuple=True)[0]
        if len(all_vision_token_indices) == 0:
            print("No vision tokens found in the prompt. Using default values.")
            vision_token_start = 10  # Default value
            vision_token_end = 266  # Default value
        else:
            vision_token_start = all_vision_token_indices[0].item()
            vision_token_end = all_vision_token_indices[-1].item() + 1
        
        len_prompt_tokens = len(internvl_tokenizer(query_prompt, return_tensors='pt')["input_ids"][0])
        
        # Assign tokens to hypotheses
        print("Assigning tokens to hypotheses...")
        hypotheses = assign_tokens_to_hypotheses(response, hypotheses, internvl_tokenizer)
        
        # Store results for each hypothesis
        hypotheses_results = []
        
        # Generate heatmaps and component annotations for each hypothesis
        print("Generating attention heatmaps for each hypothesis...")
        for hypothesis in hypotheses:
            hypothesis_id = hypothesis['id']
            hypothesis_title = hypothesis['title']
            token_indices = hypothesis.get('tokens', [])
            
            # Skip hypotheses with no assigned tokens
            if not token_indices:
                print(f"Skipping Hypothesis {hypothesis_id}: '{hypothesis_title}' due to no assigned tokens.")
                continue
            
            # Add token_indices by len_prompt_tokens
            token_indices = [token_index + len_prompt_tokens for token_index in token_indices]
            
            # Aggregate attention weights for all tokens in the hypothesis
            hypothesis_attn = llm_attn_matrix[token_indices, vision_token_start:vision_token_end]
            
            # Sum attention over all tokens in the hypothesis
            aggregated_attn = hypothesis_attn.sum(axis=0)
            
            # Reshape attention to image grid (16x16 grid for vision tokens)
            try:
                attn_over_image = np.array(aggregated_attn).reshape(-1, 16, 16)
                attn_over_image = attn_over_image.mean(axis=0)
            except:
                try:
                    attn_over_image = np.array(aggregated_attn).reshape(1, 16, 16)
                    attn_over_image = attn_over_image.mean(axis=0)
                except:
                    print(f"Error reshaping attention for Hypothesis {hypothesis_id}. Trying alternative shape...")
                    # Try to determine the grid size dynamically
                    grid_size = int(np.sqrt(len(aggregated_attn) / 1))  # Assuming square grid
                    attn_over_image = np.array(aggregated_attn).reshape(1, grid_size, grid_size)
                    attn_over_image = attn_over_image.mean(axis=0)
            
            # Normalize attention over the image
            if attn_over_image.max() != 0:
                attn_over_image /= attn_over_image.max()
            
            # Resize attention to match image size
            img_width, img_height = original_image.size
            attn_over_image = F.interpolate(
                torch.tensor(attn_over_image).unsqueeze(0).unsqueeze(0),
                size=(img_height, img_width),
                mode='bilinear',
                align_corners=False
            ).squeeze().numpy()
            
            # Convert image to numpy array
            np_img = np.array(original_image)
            
            # Overlay attention on image
            img_with_attn, heatmap = show_mask_on_image(np_img, attn_over_image)
            
            # Save the heatmap overlay
            heatmap_path = f"{output_dir}/hypothesis_{hypothesis_id}_heatmap.png"
            plt.imsave(heatmap_path, img_with_attn)
            
            # Find UI components with high attention
            high_attention_components = []
            
            # Create a copy of the original image for drawing boxes
            img_with_boxes = img_with_attn.copy()
            
            # Create a copy of the original image for drawing boxes only (no heatmap)
            img_boxes_only = np.array(original_image).copy()
            
            # Find UI components with high attention
            if parsed_content_list:
                # Create a binary mask of high attention regions
                attention_threshold = 0.2  # Threshold for high attention
                high_attn_mask = attn_over_image > attention_threshold
                
                # Find connected components in the high attention mask
                from scipy import ndimage
                labeled_mask, num_regions = ndimage.label(high_attn_mask)
                
                # Process each component in parsed_content_list
                matched_regions = set()  # Keep track of matched regions
                
                for component in parsed_content_list:
                    if 'bbox' in component:
                        # Extract bounding box coordinates
                        x1, y1, x2, y2 = component['bbox']
                        
                        # Convert normalized coordinates to pixel coordinates
                        x1_px, y1_px = int(x1 * img_width), int(y1 * img_height)
                        x2_px, y2_px = int(x2 * img_width), int(y2 * img_height)
                        
                        # Calculate average attention in this region
                        region_attn = attn_over_image[y1_px:y2_px, x1_px:x2_px].mean()
                        
                        # If attention is above threshold, add to high attention components
                        if region_attn > 0.2:  # Threshold can be adjusted
                            high_attention_components.append({
                                'component': {
                                    'content': component.get('content', ''),
                                    'bbox': [x1, y1, x2, y2]
                                },
                                'attention': float(region_attn),
                                'type': 'direct_match'
                            })
                            
                            # Draw rectangle on image with boxes (with heatmap)
                            cv2.rectangle(
                                img_with_boxes, 
                                (x1_px, y1_px), 
                                (x2_px, y2_px), 
                                (0, 255, 0), 
                                2  # Thickness
                            )
                            
                            # Draw rectangle on image with boxes only (no heatmap)
                            cv2.rectangle(
                                img_boxes_only, 
                                (x1_px, y1_px), 
                                (x2_px, y2_px), 
                                (0, 255, 0), 
                                2  # Thickness
                            )
                            
                            # No text labels as requested
                            
                            # Mark regions that overlap with this component
                            for i in range(1, num_regions + 1):
                                region_mask = labeled_mask == i
                                region_y, region_x = np.where(region_mask)
                                
                                # Check if any part of the region is inside the component box
                                inside_box = np.any((region_x >= x1_px) & (region_x <= x2_px) & 
                                                   (region_y >= y1_px) & (region_y <= y2_px))
                                
                                if inside_box:
                                    matched_regions.add(i)
                
                # Only process unmatched regions if needed
                draw_closest_box = False
                if draw_closest_box:
                    # Process unmatched high attention regions - find nearby components
                    proximity_threshold = 50  # Pixel distance threshold for proximity matching
                    
                    for i in range(1, num_regions + 1):
                        if i not in matched_regions:
                            region_mask = labeled_mask == i
                            if not np.any(region_mask):
                                continue
                                
                            # Find centroid of the region
                            region_y, region_x = np.where(region_mask)
                            centroid_y = int(np.mean(region_y))
                            centroid_x = int(np.mean(region_x))
                            
                            # Find closest component
                            closest_component = None
                            min_distance = float('inf')
                            
                            for component in parsed_content_list:
                                if 'bbox' in component:
                                    x1, y1, x2, y2 = component['bbox']
                                    x1_px, y1_px = int(x1 * img_width), int(y1 * img_height)
                                    x2_px, y2_px = int(x2 * img_width), int(y2 * img_height)
                                    
                                    # Calculate center of the component box
                                    box_center_x = (x1_px + x2_px) // 2
                                    box_center_y = (y1_px + y2_px) // 2
                                    
                                    # Calculate distance to centroid
                                    distance = np.sqrt((centroid_x - box_center_x)**2 + (centroid_y - box_center_y)**2)
                                    
                                    if distance < min_distance:
                                        min_distance = distance
                                        closest_component = component
                            
                            # If a close component is found within the proximity threshold
                            if closest_component is not None and min_distance < proximity_threshold:
                                x1, y1, x2, y2 = closest_component['bbox']
                                x1_px, y1_px = int(x1 * img_width), int(y1 * img_height)
                                x2_px, y2_px = int(x2 * img_width), int(y2 * img_height)
                                
                                # Draw rectangle with a different color to indicate proximity match
                                cv2.rectangle(
                                    img_with_boxes, 
                                    (x1_px, y1_px), 
                                    (x2_px, y2_px), 
                                    (255, 165, 0),  # Orange color for proximity matches
                                    2 
                                )
                                
                                # Draw a line from centroid to the box
                                box_center_x = (x1_px + x2_px) // 2
                                box_center_y = (y1_px + y2_px) // 2
                                cv2.line(
                                    img_with_boxes,
                                    (centroid_x, centroid_y),
                                    (box_center_x, box_center_y),
                                    (255, 165, 0),
                                    1
                                )
                                
                                # Add to high attention components with proximity note
                                region_attn = attn_over_image[region_y, region_x].mean()
                                high_attention_components.append({
                                    'component': {
                                        'content': closest_component.get('content', ''),
                                        'bbox': [x1, y1, x2, y2]
                                    },
                                    'attention': float(region_attn),
                                    'proximity_match': True,
                                    'distance': float(min_distance),
                                    'type': 'proximity_match'
                                })

                print(f"Completely processed hypothesis {hypothesis_id}")
            # Save the image with boxes
            boxes_path = f"{output_dir}/hypothesis_{hypothesis_id}_with_boxes.png"
            cv2.imwrite(boxes_path, cv2.cvtColor(img_with_boxes, cv2.COLOR_RGB2BGR))
            
            # Save the image with boxes only (no heatmap)
            boxes_only_path = f"{output_dir}/hypothesis_{hypothesis_id}_boxes_only.png"
            cv2.imwrite(boxes_only_path, cv2.cvtColor(img_boxes_only, cv2.COLOR_RGB2BGR))
            
            # Create result for this hypothesis
            hypothesis_result = {
                'id': hypothesis_id,
                'title': hypothesis_title,
                'heatmap_path': f"/server_data/{analysis_id}/localization/hypothesis_{hypothesis_id}_heatmap.png",
                'boxes_path': f"/server_data/{analysis_id}/localization/hypothesis_{hypothesis_id}_with_boxes.png",
                'boxes_only_path': f"/server_data/{analysis_id}/localization/hypothesis_{hypothesis_id}_boxes_only.png",
                'high_attention_components': high_attention_components
            }
            
            hypotheses_results.append(hypothesis_result)
        
        # Save the parsed_content_list for future use
        with open(f"{output_dir}/parsed_content.json", 'w') as f:
            # We need to ensure all content is serializable
            serializable_content = []
            for item in parsed_content_list:
                serializable_item = {}
                for key, value in item.items():
                    if isinstance(value, (str, int, float, bool, list, dict, type(None))):
                        serializable_item[key] = value
                    else:
                        # Convert non-serializable types to string
                        serializable_item[key] = str(value)
                serializable_content.append(serializable_item)
            
            json.dump(serializable_content, f)
        
        #save hypotheses_results to a json file
        with open(f"{output_dir}/hypotheses_results.json", 'w') as f:
            json.dump(hypotheses_results, f)
        # Return results
        return {
            "success": True,
            "message": f"Generated localization data for {len(hypotheses_results)} hypotheses",
            "labeled_image_path": f"/server_data/{analysis_id}/localization/labeled_image.png",
            "hypotheses": hypotheses_results
        }
        
    except Exception as e:
        print(f"Error in localize_hypotheses: {str(e)}")
        import traceback
        traceback.print_exc()
        return {
            "success": False,
            "error": f"Error generating localization data: {str(e)}"
        }

# Function to assign tokens to hypotheses (similar to assign_tokens_to_sentences but for hypotheses)
def assign_tokens_to_hypotheses(full_text, hypotheses, tokenizer):
    """Assign token indices to each hypothesis by searching for hypothesis token sequences within full tokens."""
    # Tokenize the full text
    full_tokens = tokenizer.encode(full_text, add_special_tokens=False)
    current_index = 0
    
    for hypothesis in hypotheses:
        # Get the hypothesis description content
        hypothesis_content = hypothesis.get('description', '')
        
        if not hypothesis_content:
            print(f"No content found for Hypothesis {hypothesis['id']}")
            hypothesis['tokens'] = []
            continue
        
        # Tokenize the hypothesis content
        hypothesis_tokens = tokenizer.encode(hypothesis_content, add_special_tokens=False)
        
        # If the token sequence is too long, use just the first part to find a match
        search_length = min(len(hypothesis_tokens), 50)  # Use first 50 tokens or less
        
        # Search for the hypothesis token sequence in the full token list
        start_idx = find_subsequence(full_tokens, hypothesis_tokens[:search_length], start_index=current_index)
        
        if start_idx == -1:
            print(f"Token sequence for Hypothesis {hypothesis['id']}: '{hypothesis['title']}' not found.")
            hypothesis['tokens'] = []
            continue
            
        # Assign tokens to the hypothesis
        hypothesis['tokens'] = list(range(start_idx, start_idx + len(hypothesis_tokens)))
        
        # Update the current_index to the end of this hypothesis's tokens
        current_index = start_idx + len(hypothesis_tokens)
        print(f"Assigned tokens for Hypothesis {hypothesis['id']}: '{hypothesis['title']}'")
    
    return hypotheses

@app.post("/verify-hypothesis-original")
async def verify_hypothesis_original(image: UploadFile = File(...), prompt: str = Form(...)):
    print(f"Prompt: {prompt}")
    # Read the image
    image_data = await image.read()
    image_type = image.content_type
    
    # Convert image to base64
    image_base64 = encode_image_to_base64(image_data, image_type)
    
    # Analyze with GPT-4o
    verification_result = await analyze_with_gpt4o_image(image_base64, image_type, prompt)
    
    # Return the verification result
    return {
        "success": True,
        "verification": verification_result
    }

@app.post("/verify-hypothesis-annotated")
async def verify_hypothesis_annotated(image: UploadFile = File(...), prompt: str = Form(...)):
    print(f"Prompt: {prompt}")
    # Read the image
    image_data = await image.read()
    image_type = image.content_type
    
    # Convert image to base64
    image_base64 = encode_image_to_base64(image_data, image_type)
    
    # Analyze with GPT-4o
    verification_result = await analyze_with_gpt4o_image(image_base64, image_type, prompt)
    
    # Return the verification result
    return {
        "success": True,
        "verification": verification_result
    }

@app.post("/generate-verification-summary")
async def generate_verification_summary(prompt: str = Form(...)):
    try:
        print("Summary prompt: ", prompt)
        # Use GPT-4o to generate a summary without an image
        summary_result = await analyze_with_gpt4o_text_only(prompt)
        
        return {
            "success": True,
            "summary": summary_result
        }
    except Exception as e:
        return {
            "success": False,
            "error": str(e)
        }

# Helper function for text-only analysis with GPT-4o
async def analyze_with_gpt4o_text_only(prompt: str):
    global openai
    response = openai.chat.completions.create(
        model="gpt-4o",
        messages=[{"role": "user", "content": prompt}],
        max_tokens=1024
    )
    return response.choices[0].message.content

# Add Pydantic model for analysis data
class AnalysisData(BaseModel):
    timestamp: str
    analysisId: str
    uiDescription: str
    hypotheses: list
    localizationData: dict
    verificationResults: list
    originalImageBugReport: str = ""
    annotatedImageBugReport: str = ""
    imageFileName: str

# Add API endpoints for saving and loading complete analysis data
@app.post("/save-analysis-data/{analysis_id}")
async def save_analysis_data(analysis_id: str, data: AnalysisData):
    """Save complete analysis data to a JSON file."""
    # Ensure output directory exists
    output_dir = f"server_data/{analysis_id}"
    if not os.path.exists(output_dir):
        os.makedirs(output_dir)
    
    # Create the data file path
    file_path = os.path.join(output_dir, "complete_analysis.json")
    
    # Save the data to a JSON file
    with open(file_path, "w") as f:
        # Convert the data to dict for serialization
        data_dict = data.dict()
        json.dump(data_dict, f, indent=2)
    
    return {
        "success": True,
        "message": f"Successfully saved analysis data for ID: {analysis_id}",
        "file_path": file_path
    }

@app.get("/load-analysis-data/{analysis_id}")
async def load_analysis_data(analysis_id: str):
    """Load complete analysis data from a JSON file."""
    try:
        # Create the data file path
        file_path = os.path.join(f"server_data/{analysis_id}", "complete_analysis.json")
        
        # Check if the file exists
        if not os.path.exists(file_path):
            return {
                "success": False,
                "error": f"Analysis data for ID {analysis_id} not found"
            }
        
        # Load the data from the JSON file
        with open(file_path, "r") as f:
            analysis_data = json.load(f)
        
        return {
            "success": True,
            "message": f"Successfully loaded analysis data for ID: {analysis_id}",
            "analysisData": analysis_data
        }
    except Exception as e:
        return {
            "success": False,
            "error": f"Error loading analysis data: {str(e)}"
        }

# Add API endpoint to get the original image for an analysis ID
@app.get("/get-original-image/{analysis_id}")
async def get_original_image(analysis_id: str):
    """Get the original image for a given analysis ID."""
    try:
        # The path to the original image in the server_data folder
        image_path = f"server_data/{analysis_id}/original_image.png"
        
        # Check if the file exists
        if not os.path.exists(image_path):
            return JSONResponse(
                status_code=404,
                content={"success": False, "error": f"Image not found for analysis ID: {analysis_id}"}
            )
        
        # Return the image file
        return FileResponse(
            path=image_path,
            media_type="image/png",
            filename=f"{analysis_id}_original.png"
        )
    except Exception as e:
        return JSONResponse(
            status_code=500,
            content={"success": False, "error": f"Error retrieving image: {str(e)}"}
        )

if __name__ == "__main__":
    # Create directory for server data
    os.makedirs("server_data", exist_ok=True)
    
    # Create directory for temporary images
    if os.path.exists("server_images"):
        for file in os.listdir("server_images"):
            os.remove(os.path.join("server_images", file))
    os.makedirs("server_images", exist_ok=True)
    
    # Check InternVL model path
    print("Checking InternVL model path...")
    print("InternVL model class found.")
    
    if os.path.exists(INTERNVL_MODEL_PATH) or INTERNVL_MODEL_PATH.startswith("OpenGVLab/"):
        print(f"InternVL model path seems valid: {INTERNVL_MODEL_PATH}")
    else:
        print(f"Warning: InternVL model path may not be valid: {INTERNVL_MODEL_PATH}")
        print("Make sure the model path is correct.")
    
    # Get host and port from environment variables
    host = os.getenv("HOST", "0.0.0.0")
    port = int(os.getenv("PORT", "8001"))
    
    print(f"Starting server on {host}:{port}")
    uvicorn.run(app, host=host, port=port) 