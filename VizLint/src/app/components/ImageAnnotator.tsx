'use client';

import React, { useEffect, useRef, useState, useCallback } from 'react';
import dynamic from 'next/dynamic';
import BugDetectionPipeline from './BugDetectionPipeline';

// Dynamically import the HeatmapViewer component to avoid SSR issues
const HeatmapViewer = dynamic(() => import('./HeatmapViewer'), {
  ssr: false,
});

// Define the pulse animation style
const pulseAnimation = `
 @keyframes pulse {
   0% { border-color: transparent; }
   50% { border-color: var(--result-color); }
   100% { border-color: transparent; }
 }
`;

interface BoundingBox {
 type: 'box';
 x: number;
 y: number;
 width: number;
 height: number;
 color: string;
 strokeWidth: number;
}

interface TextAnnotation {
  type: 'text';
  x: number;
  y: number;
  text: string;
  fontSize: number;
  color: string;
  isEditing: boolean;
  isDragging: boolean;
}

interface Segment {
 type: 'segment';
 points: { x: number; y: number }[];
 color: string;
 strokeWidth: number;
}

interface Mask {
 type: 'mask';
 points: { x: number; y: number }[];
 color: string;
 opacity: number;
}

type Annotation = BoundingBox | Segment | Mask | TextAnnotation;

type AnnotationTool = 'box' | 'segment' | 'mask' | 'text';

interface ImageAnnotatorProps {
 image: {
   file: File;
   annotations: Annotation[];
   id?: number;
 };
 onAnnotationsUpdate: (annotations: Annotation[]) => void;
 onReset: (id?: number) => void;
 onOpenHeatmap?: (analysisId: string) => void;
}

/**
* ImageAnnotator component that provides canvas-based image annotation functionality
* @param {ImageAnnotatorProps} props - Component props
* @returns {JSX.Element} The rendered component
*/
const ImageAnnotator: React.FC<ImageAnnotatorProps> = ({ image, onAnnotationsUpdate, onReset, onOpenHeatmap }) => {
 const canvasRef = useRef<HTMLCanvasElement>(null);
 const [isDrawing, setIsDrawing] = useState(false);
 const [startPos, setStartPos] = useState({ x: 0, y: 0 });
 const [annotations, setAnnotations] = useState<Annotation[]>(image.annotations);
 const [imageElement, setImageElement] = useState<HTMLImageElement | null>(null);
 const [scale, setScale] = useState(1);
 const [selectedAnnotation, setSelectedAnnotation] = useState<number | null>(null);
 // New states for annotation tools
 const [selectedTool, setSelectedTool] = useState<AnnotationTool>('box');
 const [selectedColor, setSelectedColor] = useState('#00ff00');
 const [strokeWidth, setStrokeWidth] = useState(2);
 const [currentSegment, setCurrentSegment] = useState<{ x: number; y: number }[]>([]);
 const [fontSize, setFontSize] = useState<number>(16);
 const [isDragging, setIsDragging] = useState<boolean>(false);
 const [dragStartPos, setDragStartPos] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
 const [selectedTextAnnotation, setSelectedTextAnnotation] = useState<number | null>(null);

 // Available colors for annotation
 const colors = [
   '#00ff00', // Green
   '#ff0000', // Red
   '#0000ff', // Blue
   '#ffff00', // Yellow
   '#ff00ff', // Magenta
   '#00ffff', // Cyan
   '#000000', // Black
 ];

 // Tool options
 const tools = [
   { id: 'box', name: 'Bounding Box', icon: '⬚' },
   { id: 'segment', name: 'Segment', icon: '✏️' },
   { id: 'mask', name: 'Mask', icon: '⬡' },
   { id: 'text', name: 'Text', icon: 'T' },
 ];

 // Add state for mask opacity
 const [maskOpacity, setMaskOpacity] = useState<number>(0.5);

 // Add a new state to track image-specific data
 const [imageDataMap, setImageDataMap] = useState<Map<string, {
   prompt: string;
   groundTruth: string;
   analysis: string;
   accuracyEval: any;
   analysisId?: string;
   modelUsed?: string;
   isParsedSentences?: boolean;
   bugDetectorState?: {
     currentStep: number;
     uiDescription: string;
     hypotheses: Array<{id: number, description: string, selected: boolean}>;
     verificationResult: string;
     analysisId?: string;
   };
 }>>(new Map());

 // Add state to track image numbers
 const [imageNumber, setImageNumber] = useState<number>(image.id || 1);

 // Add state for tracking model unloading and loading status
 const [isUnloadingModel, setIsUnloadingModel] = useState<boolean>(false);
 const [isModelLoaded, setIsModelLoaded] = useState<boolean>(false);

 // Add state for heatmap generation
 const [isGeneratingHeatmap, setIsGeneratingHeatmap] = useState<boolean>(false);

 // Add state for bug detection pipeline
 const [showBugDetector, setShowBugDetector] = useState<boolean>(false);

 // Sync annotations with prop changes
 useEffect(() => {
   setAnnotations(image.annotations);
 }, [image.annotations]);

 // Load and display the image
 useEffect(() => {
   // Get the image ID (using the unique ID as the key instead of file name)
   const imageId = image.id?.toString() || '';
   
   // Set the image number if provided
   if (image.id) {
     setImageNumber(image.id);
   }
   
   // Load existing data for this image if available
   const existingData = imageDataMap.get(imageId);
   if (existingData) {
     setPrompt(existingData.prompt);
     setGroundTruth(existingData.groundTruth);
     setAnalysis(existingData.analysis);
     setAccuracyEval(existingData.accuracyEval);
     
     // Also set the analysisId and modelUsed if available
     if (existingData.analysisId) {
       setAnalysisId(existingData.analysisId);
     }
     if (existingData.modelUsed) {
       setModelUsed(existingData.modelUsed);
     }
     if (existingData.isParsedSentences !== undefined) {
       setIsParsedSentences(existingData.isParsedSentences);
     }
   } else {
     // Set default values for a new image
     setPrompt('There is one critical bug in this web screenshot. Please identify and describe the area where this bug is located.');
     setGroundTruth('');
     setAnalysis('');
     setAccuracyEval(null);
     setAnalysisId(null);
     setModelUsed('');
     setIsParsedSentences(false);
   }
   
   const img = new Image();
   img.src = URL.createObjectURL(image.file);
   img.onload = () => {
     setImageElement(img);
     if (canvasRef.current) {
       const canvas = canvasRef.current;
       const ctx = canvas.getContext('2d');
       if (!ctx) return;

       // Define max dimensions for the canvas
       const maxWidth = 1200;
       const maxHeight = 1200;
       
       // Calculate scaling factor to fit within max dimensions while preserving aspect ratio
       let newWidth = img.width;
       let newHeight = img.height;
       let newScale = 1;
       
       if (img.width > maxWidth || img.height > maxHeight) {
         const widthRatio = maxWidth / img.width;
         const heightRatio = maxHeight / img.height;
         newScale = Math.min(widthRatio, heightRatio);
         newWidth = img.width * newScale;
         newHeight = img.height * newScale;
       }
       
       // Set canvas dimensions to the scaled image size
       canvas.width = newWidth;
       canvas.height = newHeight;
       
       // Store the scale for annotation calculations
       setScale(newScale);

       // Clear canvas and draw scaled image
       ctx.clearRect(0, 0, canvas.width, canvas.height);
       ctx.drawImage(img, 0, 0, newWidth, newHeight);

       // Draw existing annotations (they will be scaled)
       drawAnnotations(ctx);
     }
   };

   return () => {
     URL.revokeObjectURL(img.src);
   };
 }, [image.file, imageDataMap]);

 // Redraw canvas when annotations change
 useEffect(() => {
   if (imageElement && canvasRef.current) {
     redrawCanvas();
   }
 }, [annotations]);

 // Add this new function to draw dashed rectangle around text
 const drawDashedRect = (ctx: CanvasRenderingContext2D, x: number, y: number, width: number, height: number) => {
   ctx.setLineDash([5, 5]);
   ctx.strokeStyle = '#666';
   ctx.strokeRect(x - 4, y - 4, width + 8, height + 8);
   ctx.setLineDash([]);
 };

 // Update drawAnnotations function to include dashed rectangle for text
 const drawAnnotations = (ctx: CanvasRenderingContext2D) => {
   annotations.forEach((annotation) => {
     if (annotation.type === 'box') {
       ctx.strokeStyle = annotation.color;
       ctx.lineWidth = annotation.strokeWidth;
       ctx.strokeRect(annotation.x, annotation.y, annotation.width, annotation.height);
     } else if (annotation.type === 'segment') {
       if (annotation.points.length > 1) {
         ctx.strokeStyle = annotation.color;
         ctx.lineWidth = annotation.strokeWidth;
         ctx.beginPath();
         ctx.moveTo(annotation.points[0].x, annotation.points[0].y);
         for (let i = 1; i < annotation.points.length; i++) {
           ctx.lineTo(annotation.points[i].x, annotation.points[i].y);
         }
         ctx.stroke();
       }
     } else if (annotation.type === 'mask') {
       if (annotation.points.length > 2) {
         // Create a semi-transparent fill color using the opacity value
         const rgbMatch = annotation.color.match(/^rgb\((\d+),\s*(\d+),\s*(\d+)\)$/);
         const hexMatch = annotation.color.match(/^#([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i);
         
         let fillColor;
         if (rgbMatch) {
           fillColor = `rgba(${rgbMatch[1]}, ${rgbMatch[2]}, ${rgbMatch[3]}, ${annotation.opacity})`;
         } else if (hexMatch) {
           const r = parseInt(hexMatch[1], 16);
           const g = parseInt(hexMatch[2], 16);
           const b = parseInt(hexMatch[3], 16);
           fillColor = `rgba(${r}, ${g}, ${b}, ${annotation.opacity})`;
         } else {
           fillColor = annotation.color.replace(')', `, ${annotation.opacity})`).replace('rgb', 'rgba');
         }
         
         ctx.fillStyle = fillColor;
         ctx.beginPath();
         ctx.moveTo(annotation.points[0].x, annotation.points[0].y);
         for (let i = 1; i < annotation.points.length; i++) {
           ctx.lineTo(annotation.points[i].x, annotation.points[i].y);
         }
         ctx.closePath();
         ctx.fill();
         
         // Add a stroke outline with the same opacity as the fill
         ctx.strokeStyle = fillColor;
         ctx.lineWidth = 1;
         ctx.stroke();
       }
     } else if (annotation.type === 'text') {
       ctx.fillStyle = annotation.color;
       ctx.font = `${annotation.fontSize}px Arial`;
       ctx.textAlign = 'left';
       ctx.textBaseline = 'top';
       
       // Draw the text if it exists
       if (annotation.text) {
         ctx.fillText(annotation.text, annotation.x, annotation.y);
       }
       
       // Draw dashed rectangle for empty text or when editing
       if (!annotation.text || annotation.isEditing) {
         const metrics = ctx.measureText(annotation.text || ' ');
         drawDashedRect(
           ctx,
           annotation.x,
           annotation.y,
           Math.max(metrics.width, 100),
           annotation.fontSize
         );
       }
     }
   });

   // Draw current segment or mask if being created
   if (isDrawing && (selectedTool === 'segment' || selectedTool === 'mask')) {
     ctx.strokeStyle = selectedColor;
     ctx.lineWidth = strokeWidth;
     ctx.beginPath();
    
     if (currentSegment.length > 0) {
       ctx.moveTo(currentSegment[0].x, currentSegment[0].y);
       currentSegment.forEach((point) => {
         ctx.lineTo(point.x, point.y);
       });
      
       if (selectedTool === 'mask') {
         ctx.closePath();
         // Use the current maskOpacity value for the preview
         const rgbMatch = selectedColor.match(/^rgb\((\d+),\s*(\d+),\s*(\d+)\)$/);
         const hexMatch = selectedColor.match(/^#([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i);
         
         let fillColor;
         if (rgbMatch) {
           fillColor = `rgba(${rgbMatch[1]}, ${rgbMatch[2]}, ${rgbMatch[3]}, ${maskOpacity})`;
         } else if (hexMatch) {
           const r = parseInt(hexMatch[1], 16);
           const g = parseInt(hexMatch[2], 16);
           const b = parseInt(hexMatch[3], 16);
           fillColor = `rgba(${r}, ${g}, ${b}, ${maskOpacity})`;
         } else {
           fillColor = selectedColor.replace(')', `, ${maskOpacity})`).replace('rgb', 'rgba');
         }
         
         ctx.fillStyle = fillColor;
         ctx.fill();
         
         // Use the same color with opacity for the stroke
         ctx.strokeStyle = fillColor;
         ctx.lineWidth = 1;
         ctx.stroke();
       }
       ctx.stroke();
     }
   }
 };

 // Function to redraw the canvas with current state
 const redrawCanvas = () => {
   if (!canvasRef.current || !imageElement) return;
   const canvas = canvasRef.current;
   const ctx = canvas.getContext('2d');
   if (!ctx) return;

   // Clear canvas
   ctx.clearRect(0, 0, canvas.width, canvas.height);

   // Draw image scaled to fit canvas
   ctx.drawImage(imageElement, 0, 0, canvas.width, canvas.height);

   // Draw annotations
   drawAnnotations(ctx);
 };

 // Handle mouse down for text creation and dragging
 const handleMouseDown = (e: React.MouseEvent<HTMLCanvasElement>) => {
   if (!canvasRef.current) return;
   const rect = canvasRef.current.getBoundingClientRect();
   const x = e.clientX - rect.left;
   const y = e.clientY - rect.top;
   
   setStartPos({ x, y });

   if (selectedTool === 'text') {
     // Check if clicking on existing text annotation
     const ctx = canvasRef.current.getContext('2d');
     if (!ctx) return;

     const clickedTextIndex = annotations.findIndex((ann) => {
       if (ann.type === 'text') {
         ctx.font = `${ann.fontSize}px Arial`;
         const metrics = ctx.measureText(ann.text || ' ');
         return (
           x >= ann.x - 5 &&
           x <= ann.x + Math.max(metrics.width, 100) + 5 &&
           y >= ann.y - 5 &&
           y <= ann.y + ann.fontSize + 5
         );
       }
       return false;
     });

     if (clickedTextIndex >= 0) {
       // Start dragging existing text
       const newAnnotations = annotations.map((ann, i) => {
         if (i === clickedTextIndex && ann.type === 'text') {
           return { ...ann, isDragging: true };
         }
         return ann;
       });
       setAnnotations(newAnnotations);
       setIsDragging(true);
       setDragStartPos({ x, y });
       setSelectedTextAnnotation(clickedTextIndex);
     } else {
       // Create new text annotation
       const newAnnotation: TextAnnotation = {
         type: 'text',
         x,
         y,
         text: '',
         fontSize,
         color: selectedColor,
         isEditing: true,
         isDragging: false
       };
       const newAnnotations = [...annotations, newAnnotation];
       setAnnotations(newAnnotations);
       setSelectedTextAnnotation(newAnnotations.length - 1);
     }
     return;
   }

   setIsDrawing(true);

   if (selectedTool === 'segment') {
     // For segment tool, start a new segment or continue the current one
     if (currentSegment.length === 0) {
       setCurrentSegment([{ x, y }]);
     }
   }
 };

 // Update mouse move handler for text dragging
 const handleMouseMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
   if (!canvasRef.current) return;
   const rect = canvasRef.current.getBoundingClientRect();
   const currentX = e.clientX - rect.left;
   const currentY = e.clientY - rect.top;

   if (isDragging && selectedTextAnnotation !== null) {
     const deltaX = currentX - dragStartPos.x;
     const deltaY = currentY - dragStartPos.y;

     setAnnotations(prev => prev.map((ann, index) => {
       if (index === selectedTextAnnotation && ann.type === 'text') {
         return {
           ...ann,
           x: ann.x + deltaX,
           y: ann.y + deltaY
         };
       }
       return ann;
     }));

     setDragStartPos({ x: currentX, y: currentY });
     redrawCanvas();
     return;
   }

   if (!isDrawing) return;
   const canvas = canvasRef.current;
   const ctx = canvas.getContext('2d');
   if (!ctx || !imageElement) return;

   // Redraw canvas
   redrawCanvas();

   // Draw current shape based on selected tool
   ctx.strokeStyle = selectedColor;
   ctx.lineWidth = strokeWidth;

   if (selectedTool === 'box') {
     ctx.strokeRect(
       startPos.x,
       startPos.y,
       currentX - startPos.x,
       currentY - startPos.y
     );
   } else if (selectedTool === 'segment') {
     // Draw the current segment
     if (currentSegment.length > 0) {
       ctx.beginPath();
       ctx.moveTo(currentSegment[0].x, currentSegment[0].y);
       currentSegment.forEach((point) => {
         ctx.lineTo(point.x, point.y);
       });
       ctx.lineTo(currentX, currentY);
       ctx.stroke();
     }
   }
 };

 // Update mouse up handler for text dragging
 const handleMouseUp = (e: React.MouseEvent<HTMLCanvasElement>) => {
   if (isDragging && selectedTextAnnotation !== null) {
     const newAnnotations = annotations.map((ann, i) => {
       if (i === selectedTextAnnotation && ann.type === 'text') {
         return { ...ann, isDragging: false };
       }
       return ann;
     });
     setAnnotations(newAnnotations);
     setIsDragging(false);
     onAnnotationsUpdate(newAnnotations);
     return;
   }

   if (!isDrawing || !canvasRef.current) return;
   const rect = canvasRef.current.getBoundingClientRect();
   const endX = e.clientX - rect.left;
   const endY = e.clientY - rect.top;

   if (selectedTool === 'box') {
     const newAnnotation: BoundingBox = {
       type: 'box',
       x: Math.min(startPos.x, endX),
       y: Math.min(startPos.y, endY),
       width: Math.abs(endX - startPos.x),
       height: Math.abs(endY - startPos.y),
       color: selectedColor,
       strokeWidth: strokeWidth
     };
     const newAnnotations = [...annotations, newAnnotation];
     setAnnotations(newAnnotations);
     onAnnotationsUpdate(newAnnotations);
     setIsDrawing(false);
   } else if (selectedTool === 'segment' || selectedTool === 'mask') {
     const updatedPoints = [...currentSegment, { x: endX, y: endY }];
     setCurrentSegment(updatedPoints);

     // For segment, create annotation when there are at least 2 points
     if (selectedTool === 'segment' && updatedPoints.length >= 2) {
       const newAnnotation: Segment = {
         type: 'segment',
         points: updatedPoints,
         color: selectedColor,
         strokeWidth: strokeWidth
       };

       const newAnnotations = [...annotations, newAnnotation];
       setAnnotations(newAnnotations);
       onAnnotationsUpdate(newAnnotations);
       setCurrentSegment([]);
       setIsDrawing(false);
     }
   }
 };

 // Add function to complete mask
 const handleCompleteMask = () => {
   if (currentSegment.length >= 3) {
     const newAnnotation: Mask = {
       type: 'mask',
       points: currentSegment,
       color: selectedColor,
       opacity: maskOpacity // Use the current opacity value
     };

     const newAnnotations = [...annotations, newAnnotation];
     setAnnotations(newAnnotations);
     onAnnotationsUpdate(newAnnotations);
     setCurrentSegment([]);
     setIsDrawing(false);
   }
 };

 // Handle export of annotations
 const handleExport = () => {
   const exportData = {
     imageName: image.file.name,
     annotations: annotations,
   };

   // Create and download JSON file
   const blob = new Blob([JSON.stringify(exportData, null, 2)], {
     type: 'application/json',
   });
   const url = URL.createObjectURL(blob);
   const a = document.createElement('a');
   a.href = url;
   a.download = `${image.file.name}-annotations.json`;
   document.body.appendChild(a);
   a.click();
   document.body.removeChild(a);
   URL.revokeObjectURL(url);
 };

 // Handle save annotated image
 const handleSaveImage = () => {
   if (!canvasRef.current) return;
   
   // Get the canvas data URL
   const canvasDataUrl = canvasRef.current.toDataURL('image/png');
   
   // Create and download image file
   const a = document.createElement('a');
   a.href = canvasDataUrl;
   a.download = `${image.file.name}-annotated.png`;
   document.body.appendChild(a);
   a.click();
   document.body.removeChild(a);
 };

 // Handle analyze image
 const [analysis, setAnalysis] = useState<string>('');
 const [accuracyEval, setAccuracyEval] = useState<any>(null);
 const [isAnalyzing, setIsAnalyzing] = useState(false);
 const [groundTruth, setGroundTruth] = useState<string>('');
 const [prompt, setPrompt] = useState<string>('');
 const [useGroundTruth, setUseGroundTruth] = useState<boolean>(true);
 const [selectedModel, setSelectedModel] = useState<string>('claude-3-7-sonnet');
 const [modelUsed, setModelUsed] = useState<string>('');
 const [analysisId, setAnalysisId] = useState<string | null>(null);
 const [showHeatmap, setShowHeatmap] = useState<boolean>(false);
 const [isParsedSentences, setIsParsedSentences] = useState<boolean>(false);

 // Handle model selection change
 const handleModelChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
   const newModel = e.target.value;
   setSelectedModel(newModel);
   
   // Check model status if InternVL is selected
   if (newModel === 'internvl-2.5') {
     checkModelLoaded();
   } else {
     setIsModelLoaded(false);
   }
 };

 const handleAnalyze = async () => {
   try {
     if (!canvasRef.current) return;
    
     setIsAnalyzing(true);
     setAnalysis('');
     setAccuracyEval(null);
     setModelUsed('');
     setAnalysisId(null);
     
     // Reset isParsedSentences and store it in the map
     setIsParsedSentences(false);
     
     // Get the canvas data URL and convert it to a blob
     const canvasDataUrl = canvasRef.current.toDataURL('image/png');
     const blob = await (await fetch(canvasDataUrl)).blob();
    
     // Create form data with the annotated image
     const formData = new FormData();
     formData.append('image', blob, image.file.name);
     formData.append('prompt', prompt);
     formData.append('model', selectedModel);
     
     // Only include ground truth if it's enabled and has content
     if (useGroundTruth) {
       formData.append('ground_truth', groundTruth);
     } else {
       formData.append('ground_truth', ''); // Send empty string when not using ground truth
     }

     // Send request to Python server
     const response = await fetch('http://localhost:8001/analyze-image', {
       method: 'POST',
       body: formData,
     });

     const data = await response.json();
    
     if (data.success) {
       const newAnalysis = data.analysis;
       const newModelUsed = data.model_used || selectedModel;
       let newAccuracyEval = null;
       
       setAnalysis(newAnalysis);
       setModelUsed(newModelUsed);
       
       // Save analysis ID if available (for heatmap generation)
       if (data.analysis_id) {
         setAnalysisId(data.analysis_id);
       }
       
       // Only set accuracy evaluation if we're using ground truth
       if (useGroundTruth) {
         newAccuracyEval = data.accuracy_evaluation;
         setAccuracyEval(newAccuracyEval);
       } else {
         setAccuracyEval(null);
       }
       
       // Save the analysis results to the imageDataMap
       const imageId = image.id?.toString() || '';
       setImageDataMap(prev => {
         const newMap = new Map(prev);
         const existingData = prev.get(imageId) || { 
           prompt: prompt, 
           groundTruth: groundTruth, 
           analysis: '', 
           accuracyEval: null,
           isParsedSentences: false
         };
         newMap.set(imageId, { 
           ...existingData, 
           analysis: newAnalysis, 
           accuracyEval: newAccuracyEval,
           analysisId: data.analysis_id || null,
           modelUsed: newModelUsed,
           isParsedSentences: false  // Reset isParsedSentences when analyzing
         });
         return newMap;
       });
       
       // Check if model is loaded after analysis with InternVL
       if (selectedModel === 'internvl-2.5') {
         checkModelLoaded();
       }
     } else {
       alert(`Error: ${data.error || 'Unknown error'}`);
     }
   } catch (error) {
     console.error('Error analyzing image:', error);
     alert('Error analyzing image. Please try again.');
   } finally {
     setIsAnalyzing(false);
   }
 };

 // Handle clear all annotations
 const handleClearAll = () => {
   setAnnotations([]);
   onAnnotationsUpdate([]);
   setSelectedAnnotation(null);
 };

 // Handle delete annotation
 const handleDeleteAnnotation = (index: number) => {
   const newAnnotations = annotations.filter((_, i) => i !== index);
   setAnnotations(newAnnotations);
   onAnnotationsUpdate(newAnnotations);
   setSelectedAnnotation(null);
 };

 // Handle reload/reset function
 const handleReset = () => {
   // Reset annotations and analysis states for current image only
   setAnnotations([]);
   setAnalysis('');
   setAccuracyEval(null);
   setIsAnalyzing(false);
   setSelectedAnnotation(null);
   setIsDrawing(false);
   setCurrentSegment([]);
   
   // Reset tool states to defaults
   setSelectedTool('box');
   setSelectedColor('#00ff00');
   setStrokeWidth(2);
   setMaskOpacity(0.5);
   
   // Clear only the current image data from the map
   const imageId = image.id?.toString() || '';
   setImageDataMap(prev => {
     const newMap = new Map(prev);
     newMap.delete(imageId);
     return newMap;
   });
   
   // Reset analysis-related states
   setAnalysisId(null);
   setModelUsed('');
   setShowHeatmap(false);
   
   // Call the parent reset function with the current image ID
   onReset(image.id);
 };

 // Handle import of annotations
 const handleImport = (event: React.ChangeEvent<HTMLInputElement>) => {
   const file = event.target.files?.[0];
   if (!file) return;

   const reader = new FileReader();
   reader.onload = (e) => {
     try {
       const importedData = JSON.parse(e.target?.result as string);
      
       // Validate imported data structure
       if (!importedData.annotations || !Array.isArray(importedData.annotations)) {
         throw new Error('Invalid annotation format');
       }

       // Validate each annotation has required properties
       const validAnnotations = importedData.annotations.every((ann: any) => {
         if (ann.type === 'box') {
           return typeof ann.x === 'number' &&
                  typeof ann.y === 'number' &&
                  typeof ann.width === 'number' &&
                  typeof ann.height === 'number' &&
                  typeof ann.color === 'string' &&
                  typeof ann.strokeWidth === 'number';
         } else if (ann.type === 'segment') {
           return Array.isArray(ann.points) &&
                  ann.points.every((p: any) => typeof p.x === 'number' && typeof p.y === 'number') &&
                  typeof ann.color === 'string' &&
                  typeof ann.strokeWidth === 'number';
         } else if (ann.type === 'mask') {
           return Array.isArray(ann.points) &&
                  ann.points.every((p: any) => typeof p.x === 'number' && typeof p.y === 'number') &&
                  typeof ann.color === 'string' &&
                  typeof ann.opacity === 'number';
         } else if (ann.type === 'text') {
           return typeof ann.x === 'number' &&
                  typeof ann.y === 'number' &&
                  typeof ann.text === 'string' &&
                  typeof ann.fontSize === 'number' &&
                  typeof ann.color === 'string' &&
                  typeof ann.isEditing === 'boolean';
         }
         return false;
       });

       if (!validAnnotations) {
         throw new Error('Invalid annotation data');
       }

       setAnnotations(importedData.annotations);
       onAnnotationsUpdate(importedData.annotations);
     } catch (error) {
       console.error('Error importing annotations:', error);
       alert('Failed to import annotations. Please check the file format.');
     }
   };
   reader.readAsText(file);
  
   // Clear the input value to allow importing the same file again
   event.target.value = '';
 };

 // Update prompt and ground truth change handlers to save data
 const handlePromptChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
   const newPrompt = e.target.value;
   setPrompt(newPrompt);
   
   // Save the updated prompt for this image
   const imageId = image.id?.toString() || '';
   setImageDataMap(prev => {
     const newMap = new Map(prev);
     const existingData = prev.get(imageId) || { 
       prompt: '', 
       groundTruth: groundTruth, 
       analysis: analysis, 
       accuracyEval: accuracyEval 
     };
     newMap.set(imageId, { ...existingData, prompt: newPrompt });
     return newMap;
   });
 };

 const handleGroundTruthChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
   const newGroundTruth = e.target.value;
   setGroundTruth(newGroundTruth);
   
   // Save the updated ground truth for this image
   const imageId = image.id?.toString() || '';
   setImageDataMap(prev => {
     const newMap = new Map(prev);
     const existingData = prev.get(imageId) || { 
       prompt: prompt, 
       groundTruth: '', 
       analysis: analysis, 
       accuracyEval: accuracyEval 
     };
     newMap.set(imageId, { ...existingData, groundTruth: newGroundTruth });
     return newMap;
   });
 };

 // Update keyboard event handler
 useEffect(() => {
   const handleKeyDown = (e: KeyboardEvent) => {
     // Handle text completion with Enter
     if (e.key === 'Enter' && selectedTextAnnotation !== null) {
       e.preventDefault();
       handleTextComplete(selectedTextAnnotation);
       return;
     }

     // Existing undo functionality
     if ((e.ctrlKey || e.metaKey) && e.key === 'z') {
       if ((selectedTool === 'segment' || selectedTool === 'mask') && currentSegment.length > 0) {
         e.preventDefault();
         const updatedSegment = [...currentSegment];
         updatedSegment.pop();
         setCurrentSegment(updatedSegment);
         setTimeout(redrawCanvas, 0);
       }
     }
   };

   window.addEventListener('keydown', handleKeyDown);
   return () => {
     window.removeEventListener('keydown', handleKeyDown);
   };
 }, [currentSegment, selectedTool, selectedTextAnnotation]);

 // Update text editing handler
 const handleTextEdit = (index: number, newText: string) => {
   const newAnnotations = annotations.map((ann, i) => {
     if (i === index && ann.type === 'text') {
       return {
         ...ann,
         text: newText,
         isEditing: true
       };
     }
     return ann;
   });
   setAnnotations(newAnnotations);
   onAnnotationsUpdate(newAnnotations);
   redrawCanvas();
 };

 // Add text completion handler
 const handleTextComplete = (index: number) => {
   const newAnnotations = annotations.map((ann, i) => {
     if (i === index && ann.type === 'text') {
       return {
         ...ann,
         isEditing: false,
         isDragging: false
       };
     }
     return ann;
   });
   setAnnotations(newAnnotations);
   onAnnotationsUpdate(newAnnotations);
   setSelectedTextAnnotation(null);
   redrawCanvas();
 };

 // Add a function to handle heatmap button click
 const handleHeatmapClick = () => {
   if (!analysisId) return;
   
   // If onOpenHeatmap prop is provided, use it instead of setting showHeatmap directly
   if (onOpenHeatmap) {
     // Get the current isParsedSentences value from the map
     const imageId = image.id?.toString() || '';
     const currentImageData = imageDataMap.get(imageId);
     const currentIsParsedSentences = currentImageData?.isParsedSentences || false;
     
     // Pass both the analysisId and isParsedSentences to the parent
     onOpenHeatmap(analysisId);
   } else {
     setShowHeatmap(true);
   }
 };

 // Handle unload model button click
 const handleUnloadModel = async () => {
   try {
     setIsUnloadingModel(true);
     
     // Call the endpoint to unload the model
     const response = await fetch('http://localhost:8001/unload-internvl-model', {
       method: 'POST',
     });
     
     const data = await response.json();
     
     if (data.success) {
       setIsModelLoaded(false);
       alert('InternVL model successfully unloaded to free memory');
     } else {
       alert(`Error unloading model: ${data.error || 'Unknown error'}`);
     }
   } catch (error) {
     console.error('Error unloading model:', error);
     alert('Error unloading model. Please try again.');
   } finally {
     setIsUnloadingModel(false);
     // Check model status again after unloading attempt
     checkModelLoaded();
   }
 };

 // Function to check if the model is loaded
 const checkModelLoaded = async () => {
   try {
     const response = await fetch('http://localhost:8001/check-internvl-model-loaded');
     const data = await response.json();
     
     if (data.success) {
       setIsModelLoaded(data.is_loaded);
     }
   } catch (error) {
     console.error('Error checking model status:', error);
   }
 };

 // Check model status when the component first mounts
 useEffect(() => {
   // Only check if InternVL is selected
   if (selectedModel === 'internvl-2.5') {
     checkModelLoaded();
   }
 }, []);

 // Add a function to update isParsedSentences both locally and in the map
 const updateIsParsedSentences = (value: boolean) => {
   setIsParsedSentences(value);
   
   // Update the value in the map
   const imageId = image.id?.toString() || '';
   setImageDataMap(prev => {
     const newMap = new Map(prev);
     const existingData = prev.get(imageId) || { 
       prompt: prompt, 
       groundTruth: groundTruth, 
       analysis: '', 
       accuracyEval: null 
     };
     newMap.set(imageId, { 
       ...existingData, 
       isParsedSentences: value 
     });
     return newMap;
   });
 };

 // Handle opening the bug detector pipeline
 const handleOpenBugDetector = () => {
   setShowBugDetector(true);
 };

 // Handle closing the bug detector pipeline
 const handleCloseBugDetector = () => {
   setShowBugDetector(false);
 };

 // Handle saving bug detector state
 const handleBugDetectorStateChange = (state: {
   currentStep: number;
   uiDescription: string;
   hypotheses: Array<{id: number, description: string, selected: boolean}>;
   verificationResult: string;
   analysisId?: string;
 }) => {
   // Save the state in the image data map
   const imageId = image.id?.toString() || '';
   setImageDataMap(prev => {
     const newMap = new Map(prev);
     const existingData = prev.get(imageId) || { 
       prompt: prompt, 
       groundTruth: groundTruth, 
       analysis: analysis, 
       accuracyEval: accuracyEval 
     };
     
     // If analysis ID is provided from bug detector, update the main analysis ID too
     if (state.analysisId && !analysisId) {
       setAnalysisId(state.analysisId);
     }
     
     newMap.set(imageId, { 
       ...existingData, 
       bugDetectorState: state
     });
     return newMap;
   });
 };

 return (
   <div className="flex gap-4 w-full relative">
     <style>{pulseAnimation}</style>

     {/* Loading Overlay */}
     {isAnalyzing && (
       <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
         <div className="bg-white p-6 rounded-lg shadow-xl flex flex-col items-center">
           <div className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mb-4"></div>
           <p className="text-lg font-medium text-gray-700">Analyzing image...</p>
         </div>
       </div>
     )}

     {/* Analysis Results - Left Side */}
     <div className="w-96 flex flex-col gap-3">

       {/* Accuracy Evaluation - Top */}
       {accuracyEval && (
         <div className="w-full bg-gray-50 p-4 rounded-lg border border-gray-200">
           <h2 className="text-lg font-semibold mb-3">Accuracy Evaluation</h2>
           {accuracyEval.accuracy !== null ? (
             <div className="space-y-3">
               <div className={`inline-flex items-center px-3 py-1.5 rounded text-base ${
                 accuracyEval.accuracy ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
               }`}>
                 {accuracyEval.accuracy ? 'Correct' : 'Incorrect'}
               </div>
               <div>
                 <p className="text-sm text-gray-600">Evaluation Result:</p>
                 <p className="text-base font-medium mt-1">
                   {accuracyEval.evaluation === 'yes' ? (
                     <span className="text-green-600">Match found</span>
                   ) : (
                     <span className="text-red-600">No match found</span>
                   )}
                 </p>
               </div>
               <div>
                 <p className="text-sm text-gray-600">Ground Truth:</p>
                 <p className="text-base text-gray-800 mt-1">{groundTruth}</p>
               </div>
             </div>
           ) : (
             <p className="text-base text-gray-600 italic">{accuracyEval.message || 'No evaluation available'}</p>
           )}
         </div>
       )}


       {/* Analysis Result */}
       {analysis && (
         <div className="w-full bg-gray-50 p-4 rounded-lg border border-gray-200">
           <div className="flex justify-between items-center mb-3">
             <h2 className="text-lg font-semibold">Analysis Result</h2>
             <div className="flex items-center gap-2">
               {modelUsed && (
                 <span className="px-2 py-1 bg-blue-100 text-blue-800 text-xs font-medium rounded">
                   {modelUsed}
                 </span>
               )}
               {analysisId && (
                 <button
                   onClick={handleHeatmapClick}
                   disabled={isGeneratingHeatmap}
                   className={`px-2 py-1 ${isGeneratingHeatmap ? 'bg-gray-100 text-gray-500' : 'bg-green-100 text-green-800 hover:bg-green-200'} text-xs font-medium rounded transition-colors flex items-center gap-1`}
                   title="View attention heatmaps"
                 >
                   {isGeneratingHeatmap ? (
                     <>
                       <div className="animate-spin h-3 w-3 border border-gray-500 rounded-full border-t-transparent"></div>
                       <span>Processing...</span>
                     </>
                   ) : (
                     <>
                       <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                         <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                       </svg>
                       <span>Heatmap</span>
                     </>
                   )}
                 </button>
               )}
             </div>
           </div>
           
           {/* Unload Model Button - Only show for InternVL when model is loaded */}
           {isModelLoaded && modelUsed && modelUsed.includes('internvl') && (
             <div className="mb-3 flex justify-end">
               <button
                 onClick={handleUnloadModel}
                 disabled={isUnloadingModel}
                 className={`px-4 py-1 rounded-md ${
                   isUnloadingModel 
                     ? 'bg-gray-300 text-gray-500 cursor-not-allowed' 
                     : 'bg-red-500 text-white hover:bg-red-600'
                 } transition-colors text-xs font-medium flex items-center justify-center gap-1 shadow-sm`}
                 title="Unload InternVL model to free memory"
               >
                 {isUnloadingModel ? (
                   <>
                     <div className="animate-spin h-3 w-3 border-2 border-white rounded-full border-t-transparent"></div>
                     <span>Unloading...</span>
                   </>
                 ) : (
                   <>
                     <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                     </svg>
                     <span>Unload Model</span>
                   </>
                 )}
               </button>
             </div>
           )}
           
           <p className="text-base text-gray-700 whitespace-pre-wrap leading-relaxed">{analysis}</p>
         </div>
       )}


       {/* Prompt Input */}
       <div className="w-full bg-gray-50 p-4 rounded-lg border border-gray-200">
         <h2 className="text-lg font-semibold mb-3">Prompt</h2>
         <textarea
           value={prompt}
           onChange={handlePromptChange}
           placeholder="Enter a prompt to guide the image analysis..."
           className="w-full h-32 p-3 text-base border rounded resize-none focus:outline-none focus:ring-2 focus:ring-blue-500 mb-3"
         />
         
         {/* Model Selection */}
         <div className="mt-3">
           <label htmlFor="modelSelect" className="block text-sm font-medium text-gray-700 mb-1">
             Select Model:
           </label>
           <select
             id="modelSelect"
             value={selectedModel}
             onChange={handleModelChange}
             className="w-full p-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
           >
             <option value="claude-3-7-sonnet">Claude 3.7 Sonnet</option>
             <option value="gpt-4o">GPT-4o</option>
             <option value="internvl-2.5">InternVL-2.5</option>
           </select>
         </div>
       </div>


       {/* Ground Truth Toggle */}
       <div className="w-full bg-gray-50 p-4 rounded-lg border border-gray-200">
         <div className="flex items-center justify-between mb-3">
           <h2 className="text-lg font-semibold">Ground Truth</h2>
           <div className="flex items-center">
             <label className="relative inline-flex items-center cursor-pointer">
               <input 
                 type="checkbox" 
                 checked={useGroundTruth} 
                 onChange={(e) => setUseGroundTruth(e.target.checked)} 
                 className="sr-only peer"
               />
               <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
             </label>
           </div>
         </div>
         
         {useGroundTruth && (
           <textarea
             value={groundTruth}
             onChange={handleGroundTruthChange}
             placeholder="Enter the ground truth bug description..."
             className="w-full h-32 p-3 text-base border rounded resize-none focus:outline-none focus:ring-2 focus:ring-blue-500"
           />
         )}
       </div>
     </div>


     {/* Main Canvas Area with Result Border */}
     <div className={`flex flex-col items-center gap-4 ${
       accuracyEval && accuracyEval.accuracy !== null
         ? `border-8 rounded-lg ${
             accuracyEval.accuracy
               ? 'border-green-500'
               : 'border-red-500'
           } animate-[pulse_2s_ease-in-out_infinite]`
         : ''
     }`}
       style={{
         '--result-color': accuracyEval?.accuracy ? '#22c55e' : '#ef4444',
         width: 'max-content',
         minWidth: '1230px',
       } as React.CSSProperties}
     >
       {/* Tools Section - Horizontal */}
       <div className="w-full bg-gray-50 p-4 rounded-lg border border-gray-200 flex items-center justify-between">
         {/* Tool Selection */}
         <div className="flex items-center gap-2">
           <h3 className="font-medium text-sm whitespace-nowrap">Tools:</h3>
           <div className="flex gap-2">
             {tools.map((tool) => (
               <button
                 key={tool.id}
                 onClick={() => {
                   setSelectedTool(tool.id as AnnotationTool);
                   setCurrentSegment([]); // Reset current segment when changing tools
                 }}
                 className={`px-3 py-1.5 rounded flex items-center gap-2 ${
                   selectedTool === tool.id
                     ? 'bg-blue-100 text-blue-700'
                     : 'hover:bg-gray-100'
                 }`}
               >
                 <span className="text-lg">{tool.icon}</span>
                 <span className="text-sm whitespace-nowrap">{tool.name}</span>
               </button>
             ))}
             {selectedTool === 'mask' && currentSegment.length >= 3 && (
               <button
                 onClick={handleCompleteMask}
                 className="px-3 py-1.5 rounded flex items-center gap-2 bg-green-500 text-white hover:bg-green-600 transition-colors"
               >
                 <span className="text-lg">✓</span>
               </button>
             )}
           </div>
         </div>

         {/* Color Selection */}
         <div className="flex items-center gap-2">
           <h3 className="font-medium text-sm whitespace-nowrap">Color:</h3>
           <div className="flex gap-1">
             {colors.map((color) => (
               <button
                 key={color}
                 onClick={() => setSelectedColor(color)}
                 className={`w-6 h-6 rounded-full border-2 ${
                   selectedColor === color ? 'border-blue-500' : 'border-transparent'
                 }`}
                 style={{ backgroundColor: color }}
               />
             ))}
           </div>
         </div>

         {/* Stroke Width or Font Size based on selected tool */}
         {selectedTool !== 'mask' && (
           <div className="flex items-center gap-2">
             <h3 className="font-medium text-sm whitespace-nowrap">
               {selectedTool === 'text' ? 'Font Size:' : 'Width:'}
             </h3>
             <input
               type="range"
               min={selectedTool === 'text' ? "12" : "1"}
               max={selectedTool === 'text' ? "48" : "10"}
               value={selectedTool === 'text' ? fontSize : strokeWidth}
               onChange={(e) => {
                 const value = Number(e.target.value);
                 if (selectedTool === 'text') {
                   setFontSize(value);
                 } else {
                   setStrokeWidth(value);
                 }
               }}
               className="w-24"
             />
             <span className="text-sm w-8">
               {selectedTool === 'text' ? `${fontSize}px` : `${strokeWidth}px`}
             </span>
           </div>
         )}

         {/* Mask Opacity (only show when mask tool is selected) */}
         {selectedTool === 'mask' && (
           <div className="flex items-center gap-2">
             <h3 className="font-medium text-sm whitespace-nowrap">Opacity:</h3>
             <input
               type="range"
               min="0.1"
               max="1.0"
               step="0.1"
               value={maskOpacity}
               onChange={(e) => {
                 setMaskOpacity(Number(e.target.value));
                 setTimeout(redrawCanvas, 0);
               }}
               className="w-24"
             />
             <span className="text-sm w-8">{Math.round(maskOpacity * 100)}%</span>
           </div>
         )}

         {/* File Operations */}
         <div className="flex items-center gap-2">
           <input
             type="file"
             accept=".json"
             onChange={handleImport}
             className="hidden"
             id="import-json"
           />
           <label
             htmlFor="import-json"
             className="px-3 py-1.5 text-sm bg-blue-500 text-white rounded hover:bg-blue-600 transition-colors cursor-pointer whitespace-nowrap"
           >
             Import JSON
           </label>
           <button
             onClick={handleExport}
             className="px-3 py-1.5 text-sm bg-green-500 text-white rounded hover:bg-green-600 transition-colors whitespace-nowrap"
           >
             Export JSON
           </button>
         </div>
       </div>


       <canvas
         ref={canvasRef}
         className="border border-gray-300"
         onMouseDown={handleMouseDown}
         onMouseMove={handleMouseMove}
         onMouseUp={handleMouseUp}
         onMouseLeave={() => setIsDrawing(false)}
       />
       <div className="flex gap-2">
         <button
           onClick={handleReset}
           className="px-3 py-1.5 text-sm bg-red-500 text-white rounded hover:bg-red-600 transition-colors"
         >
           Reset
         </button>
         <button
           onClick={handleClearAll}
           className="px-3 py-1.5 text-sm bg-yellow-500 text-white rounded hover:bg-yellow-600 transition-colors"
         >
           Clear Annotations
         </button>
         <button
           onClick={handleSaveImage}
           className="px-3 py-1.5 text-sm bg-purple-500 text-white rounded hover:bg-purple-600 transition-colors"
         >
           Save Image
         </button>
         <button
           onClick={handleAnalyze}
           disabled={isAnalyzing || (useGroundTruth && !groundTruth.trim())}
           className="px-3 py-1.5 text-sm bg-blue-500 text-white rounded hover:bg-blue-600 transition-colors disabled:bg-gray-400"
         >
           {isAnalyzing ? 'Analyzing...' : 'Analyze Image'}
         </button>
         <button
           onClick={handleOpenBugDetector}
           className="px-3 py-1.5 text-sm bg-purple-600 text-white rounded hover:bg-purple-700 transition-colors flex items-center gap-1"
         >
           UI Bug Detector
           {imageDataMap.get(image.id?.toString() || '')?.bugDetectorState && (
             <span className="inline-flex h-2 w-2 rounded-full bg-green-400" title="Has saved data"></span>
           )}
         </button>
       </div>
     </div>


     {/* Annotations List - Right Side */}
     <div className="w-72">
       <div className="w-full bg-gray-50 p-3 rounded-lg border border-gray-200">
         <h2 className="text-base font-semibold mb-2">Annotations</h2>
         <div className="space-y-2">
           {annotations.length === 0 ? (
             <p className="text-sm text-gray-500 italic">No annotations yet. Draw a box on the image to start.</p>
           ) : (
             annotations.map((annotation, index) => (
               <div
                 key={index}
                 className={`p-2 rounded-lg border text-sm ${
                   selectedAnnotation === index ? 'border-blue-500 bg-blue-50' : 'border-gray-200 bg-white'
                 } hover:border-blue-500 transition-colors cursor-pointer`}
                 onClick={() => setSelectedAnnotation(index === selectedAnnotation ? null : index)}
               >
                 <div className="flex justify-between items-start">
                   <span className="font-medium">
                     {annotation.type === 'box' ? 'Bounding Box' : annotation.type === 'segment' ? 'Segment' : annotation.type === 'text' ? 'Text' : 'Mask'} {index + 1}
                   </span>
                   <button
                     onClick={(e) => {
                       e.stopPropagation();
                       handleDeleteAnnotation(index);
                     }}
                     className="text-red-500 hover:text-red-700 transition-colors"
                   >
                     ✕
                   </button>
                 </div>
                 <div className="mt-1 space-y-1 text-xs">
                   {annotation.type === 'box' ? (
                     <>
                       <div className="grid grid-cols-2 gap-1">
                         <div>
                           <span className="text-gray-500">X:</span> {Math.round(annotation.x)}
                         </div>
                         <div>
                           <span className="text-gray-500">Y:</span> {Math.round(annotation.y)}
                         </div>
                         <div>
                           <span className="text-gray-500">Width:</span> {Math.round(annotation.width)}
                         </div>
                         <div>
                           <span className="text-gray-500">Height:</span> {Math.round(annotation.height)}
                         </div>
                       </div>
                     </>
                   ) : annotation.type === 'segment' ? (
                     <>
                       <div>
                         <span className="text-gray-500">Points:</span>
                       </div>
                       <div className="space-y-1">
                         {annotation.points.map((point, pointIndex) => (
                           <div key={pointIndex} className="grid grid-cols-2 gap-1">
                             <div>
                               <span className="text-gray-500">X:</span> {Math.round(point.x)}
                             </div>
                             <div>
                               <span className="text-gray-500">Y:</span> {Math.round(point.y)}
                             </div>
                           </div>
                         ))}
                       </div>
                     </>
                   ) : annotation.type === 'text' ? (
                     <>
                       <div className="space-y-1">
                         <div>
                           <span className="text-gray-500">Text:</span> {annotation.text}
                         </div>
                         <div>
                           <span className="text-gray-500">Font Size:</span> {annotation.fontSize}px
                         </div>
                         <div>
                           <span className="text-gray-500">Color:</span> {annotation.color}
                         </div>
                       </div>
                     </>
                   ) : (
                     <>
                       <div>
                         <span className="text-gray-500">Points:</span>
                       </div>
                       <div className="space-y-1">
                         {annotation.points.map((point, pointIndex) => (
                           <div key={pointIndex} className="grid grid-cols-2 gap-1">
                             <div>
                               <span className="text-gray-500">X:</span> {Math.round(point.x)}
                             </div>
                             <div>
                               <span className="text-gray-500">Y:</span> {Math.round(point.y)}
                             </div>
                           </div>
                         ))}
                       </div>
                     </>
                   )}
                 </div>
               </div>
             ))
           )}
         </div>
       </div>
     </div>

     {/* Text input overlay */}
     {selectedTextAnnotation !== null && annotations[selectedTextAnnotation]?.type === 'text' && canvasRef.current && (
       <div
         style={{
           position: 'absolute',
           left: `${canvasRef.current.offsetLeft + annotations[selectedTextAnnotation].x}px`,
           top: `${canvasRef.current.offsetTop + annotations[selectedTextAnnotation].y}px`,
           zIndex: 1000,
           display: 'inline-block',
           cursor: 'move'
         }}
       >
         <input
           type="text"
           value={annotations[selectedTextAnnotation].text}
          //  placeholder="Type here and press Enter to complete..."
           onChange={(e) => {
             handleTextEdit(selectedTextAnnotation, e.target.value);
           }}
           style={{
             fontSize: `${annotations[selectedTextAnnotation].fontSize}px`,
             color: annotations[selectedTextAnnotation].color,
             border: '1px dashed #666',
             background: 'rgba(255, 255, 255, 0.8)',
             padding: '2px',
             minWidth: '100px',
             width: 'auto',
             cursor: 'text'
           }}
           onKeyDown={(e) => {
             if (e.key === 'Enter') {
               e.preventDefault();
               handleTextComplete(selectedTextAnnotation);
             }
           }}
           autoFocus
           onFocus={(e) => e.target.select()}
         />
       </div>
     )}

     {/* Render BugDetectionPipeline when showBugDetector is true */}
     {showBugDetector && (
       <BugDetectionPipeline
         imageFile={image.file}
         onClose={handleCloseBugDetector}
         analysisId={analysisId || undefined}
         initialState={imageDataMap.get(image.id?.toString() || '')?.bugDetectorState}
         onStateChange={handleBugDetectorStateChange}
       />
     )}
   </div>
 );
};


export default ImageAnnotator;

