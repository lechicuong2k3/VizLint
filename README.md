# VizLint - UI Bug Detector

A two-part application for visual UI bug analysis:
- Web frontend (Next.js) for uploading screenshots, annotating (boxes, segments, masks, text), selecting a model, and triggering analysis.
- Python backend (FastAPI) to analyze images with GPT-4o or InternVL 2.5, generate hypotheses, localize attention on UI components, and verify bugs in a 4-step pipeline.

## Prerequisites
- Python 3.10+
- Node.js 18+
- CUDA GPU recommended for InternVL and detection models
- OpenAI and/or Anthropic API keys (via .env)

### Environment variables (backend)
Create a `.env` file in repo root or export these variables:
- `OPENAI_API_KEY` (GPT-4o)
- `ANTHROPIC_API_KEY` (Claude)
- `INTERNVL_MODEL_PATH` (default `OpenGVLab/InternVL2_5-26B`)
- `HOST` (default `0.0.0.0`), `PORT` (default `8001`)

Example `.env`:
```
OPENAI_API_KEY=sk-...
ANTHROPIC_API_KEY=sk-ant-...
INTERNVL_MODEL_PATH=OpenGVLab/InternVL2_5-26B
HOST=0.0.0.0
PORT=8001
```

## How to Run

0) Download OmniParser weights (required)
```bash
cd src/omni_parser
# download checkpoints into omni_parser/weights/
mkdir -p weights
for f in icon_detect/{train_args.yaml,model.pt,model.yaml} icon_caption/{config.json,generation_config.json,model.safetensors}; do \
  huggingface-cli download microsoft/OmniParser-v2.0 "$f" --local-dir weights; \
done
mv weights/icon_caption weights/icon_caption_florence
```

1) Backend
```bash
# from repo root
python3 -m venv .venv && source .venv/bin/activate
pip install -r requirements.txt
python run_server.py
```
Backend: http://localhost:8001

2) Frontend
```bash
cd VizLint
npm install
npm run dev
```
Frontend: http://localhost:3000

Keep backend at `http://localhost:8001` (frontend fetch base). Change URLs in frontend if needed.

## How to Use
- Open `http://localhost:3000`.
- Upload a UI screenshot (multiple images supported).

  - Annotate (boxes, segments, masks with opacity, text):

    ![Annotated example](demo_images/annotation.png)

- Enter a prompt and optional ground truth. Choose model: `GPT-4o`, `Claude 3.7 Sonnet`, or `InternVL-2.5`. Click “Analyze Image”.
  - Shows analysis; with ground truth, returns Correct/Incorrect.
  - With InternVL, you can open attention heatmaps.

- Click “UI Bug Detector” to run the pipeline on the image:

  1) Generate UI Description — summarize main functionality/components.

     ![Step 1](demo_images/step1.png)

  2) Generate Hypotheses — propose functional inconsistencies with sections (Correct Behavior, Possible Bug, Components to Check).

     ![Step 2](demo_images/step2.png)

  3) Localization — produce heatmaps and boxes over likely components; view labeled components.

     ![Step 3](demo_images/step3.png)

  4) Verification — verify hypotheses with annotated images and output a concise bug report.

     ![Step 4](demo_images/step4.png)

You can also load a saved analysis by its `analysis_id` from the home page.
- Each run creates `server_data/{analysis_id}` with `original_image.png`, `response.txt`, generated heatmaps/boxes, and (after the pipeline) `complete_analysis.json`.

## Notes
- InternVL-2.5 is large; ensure adequate GPU memory. Use “Unload Model” in UI to free memory.
- OmniParser weights under `src/omni_parser/weights/` are git-ignored.
- Ground truth is optional; if provided, the backend returns a simple yes/no evaluation.
