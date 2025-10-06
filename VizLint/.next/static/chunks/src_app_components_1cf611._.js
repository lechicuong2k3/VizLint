(globalThis.TURBOPACK = globalThis.TURBOPACK || []).push(["static/chunks/src_app_components_1cf611._.js", {

"[project]/src/app/components/CustomHeatmapParser.tsx [app-client] (ecmascript)": (function(__turbopack_context__) {

var { r: __turbopack_require__, f: __turbopack_module_context__, i: __turbopack_import__, s: __turbopack_esm__, v: __turbopack_export_value__, n: __turbopack_export_namespace__, c: __turbopack_cache__, M: __turbopack_modules__, l: __turbopack_load__, j: __turbopack_dynamic__, P: __turbopack_resolve_absolute_path__, U: __turbopack_relative_url__, R: __turbopack_resolve_module_id_path__, b: __turbopack_worker_blob_url__, g: global, __dirname, k: __turbopack_refresh__, m: module, e: exports, t: __turbopack_require_real__ } = __turbopack_context__;
{
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_refresh__.registerExports(module, globalThis.$RefreshHelpers$);
}
}}),
"[project]/src/app/components/ImageAnnotator.tsx [app-client] (ecmascript)": ((__turbopack_context__) => {
"use strict";

var { r: __turbopack_require__, f: __turbopack_module_context__, i: __turbopack_import__, s: __turbopack_esm__, v: __turbopack_export_value__, n: __turbopack_export_namespace__, c: __turbopack_cache__, M: __turbopack_modules__, l: __turbopack_load__, j: __turbopack_dynamic__, P: __turbopack_resolve_absolute_path__, U: __turbopack_relative_url__, R: __turbopack_resolve_module_id_path__, b: __turbopack_worker_blob_url__, g: global, __dirname, k: __turbopack_refresh__, m: module, z: __turbopack_require_stub__ } = __turbopack_context__;
{
__turbopack_esm__({
    "default": (()=>__TURBOPACK__default__export__)
});
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_import__("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_import__("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$shared$2f$lib$2f$app$2d$dynamic$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_import__("[project]/node_modules/next/dist/shared/lib/app-dynamic.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$components$2f$CustomHeatmapParser$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_import__("[project]/src/app/components/CustomHeatmapParser.tsx [app-client] (ecmascript)");
;
var _s = __turbopack_refresh__.signature();
'use client';
;
;
;
// Dynamically import the HeatmapViewer component to avoid SSR issues
const HeatmapViewer = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$shared$2f$lib$2f$app$2d$dynamic$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(()=>__turbopack_require__("[project]/src/app/components/HeatmapViewer.tsx [app-client] (ecmascript, async loader)")(__turbopack_import__), {
    loadableGenerated: {
        modules: [
            "src/app/components/ImageAnnotator.tsx -> " + "./HeatmapViewer"
        ]
    },
    ssr: false
});
_c = HeatmapViewer;
// Define the pulse animation style
const pulseAnimation = `
 @keyframes pulse {
   0% { border-color: transparent; }
   50% { border-color: var(--result-color); }
   100% { border-color: transparent; }
 }
`;
/**
* ImageAnnotator component that provides canvas-based image annotation functionality
* @param {ImageAnnotatorProps} props - Component props
* @returns {JSX.Element} The rendered component
*/ const ImageAnnotator = ({ image, onAnnotationsUpdate, onReset })=>{
    _s();
    const canvasRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const [isDrawing, setIsDrawing] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [startPos, setStartPos] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])({
        x: 0,
        y: 0
    });
    const [annotations, setAnnotations] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(image.annotations);
    const [imageElement, setImageElement] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [scale, setScale] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(1);
    const [selectedAnnotation, setSelectedAnnotation] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    // New states for annotation tools
    const [selectedTool, setSelectedTool] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])('box');
    const [selectedColor, setSelectedColor] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])('#00ff00');
    const [strokeWidth, setStrokeWidth] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(2);
    const [currentSegment, setCurrentSegment] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])([]);
    const [fontSize, setFontSize] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(16);
    const [isDragging, setIsDragging] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [dragStartPos, setDragStartPos] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])({
        x: 0,
        y: 0
    });
    const [selectedTextAnnotation, setSelectedTextAnnotation] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    // Available colors for annotation
    const colors = [
        '#00ff00',
        '#ff0000',
        '#0000ff',
        '#ffff00',
        '#ff00ff',
        '#00ffff',
        '#000000'
    ];
    // Tool options
    const tools = [
        {
            id: 'box',
            name: 'Bounding Box',
            icon: '⬚'
        },
        {
            id: 'segment',
            name: 'Segment',
            icon: '✏️'
        },
        {
            id: 'mask',
            name: 'Mask',
            icon: '⬡'
        },
        {
            id: 'text',
            name: 'Text',
            icon: 'T'
        }
    ];
    // Add state for mask opacity
    const [maskOpacity, setMaskOpacity] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(0.5);
    // Add a new state to track image-specific data
    const [imageDataMap, setImageDataMap] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(new Map());
    // Add state to track image numbers
    const [imageNumber, setImageNumber] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(image.id || 1);
    // Add state for tracking model unloading and loading status
    const [isUnloadingModel, setIsUnloadingModel] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [isModelLoaded, setIsModelLoaded] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    // Sync annotations with prop changes
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "ImageAnnotator.useEffect": ()=>{
            setAnnotations(image.annotations);
        }
    }["ImageAnnotator.useEffect"], [
        image.annotations
    ]);
    // Load and display the image
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "ImageAnnotator.useEffect": ()=>{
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
            } else {
                // Set default values for a new image
                setPrompt('There is one critical bug in this web screenshot. Please identify and describe the area where this bug is located.');
                setGroundTruth('');
                setAnalysis('');
                setAccuracyEval(null);
                setAnalysisId(null);
                setModelUsed('');
            }
            const img = new Image();
            img.src = URL.createObjectURL(image.file);
            img.onload = ({
                "ImageAnnotator.useEffect": ()=>{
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
                }
            })["ImageAnnotator.useEffect"];
            return ({
                "ImageAnnotator.useEffect": ()=>{
                    URL.revokeObjectURL(img.src);
                }
            })["ImageAnnotator.useEffect"];
        }
    }["ImageAnnotator.useEffect"], [
        image.file,
        imageDataMap
    ]);
    // Redraw canvas when annotations change
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "ImageAnnotator.useEffect": ()=>{
            if (imageElement && canvasRef.current) {
                redrawCanvas();
            }
        }
    }["ImageAnnotator.useEffect"], [
        annotations
    ]);
    // Add this new function to draw dashed rectangle around text
    const drawDashedRect = (ctx, x, y, width, height)=>{
        ctx.setLineDash([
            5,
            5
        ]);
        ctx.strokeStyle = '#666';
        ctx.strokeRect(x - 4, y - 4, width + 8, height + 8);
        ctx.setLineDash([]);
    };
    // Update drawAnnotations function to include dashed rectangle for text
    const drawAnnotations = (ctx)=>{
        annotations.forEach((annotation)=>{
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
                    for(let i = 1; i < annotation.points.length; i++){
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
                    for(let i = 1; i < annotation.points.length; i++){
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
                    drawDashedRect(ctx, annotation.x, annotation.y, Math.max(metrics.width, 100), annotation.fontSize);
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
                currentSegment.forEach((point)=>{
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
    const redrawCanvas = ()=>{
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
    const handleMouseDown = (e)=>{
        if (!canvasRef.current) return;
        const rect = canvasRef.current.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        setStartPos({
            x,
            y
        });
        if (selectedTool === 'text') {
            // Check if clicking on existing text annotation
            const ctx = canvasRef.current.getContext('2d');
            if (!ctx) return;
            const clickedTextIndex = annotations.findIndex((ann)=>{
                if (ann.type === 'text') {
                    ctx.font = `${ann.fontSize}px Arial`;
                    const metrics = ctx.measureText(ann.text || ' ');
                    return x >= ann.x - 5 && x <= ann.x + Math.max(metrics.width, 100) + 5 && y >= ann.y - 5 && y <= ann.y + ann.fontSize + 5;
                }
                return false;
            });
            if (clickedTextIndex >= 0) {
                // Start dragging existing text
                const newAnnotations = annotations.map((ann, i)=>{
                    if (i === clickedTextIndex && ann.type === 'text') {
                        return {
                            ...ann,
                            isDragging: true
                        };
                    }
                    return ann;
                });
                setAnnotations(newAnnotations);
                setIsDragging(true);
                setDragStartPos({
                    x,
                    y
                });
                setSelectedTextAnnotation(clickedTextIndex);
            } else {
                // Create new text annotation
                const newAnnotation = {
                    type: 'text',
                    x,
                    y,
                    text: '',
                    fontSize,
                    color: selectedColor,
                    isEditing: true,
                    isDragging: false
                };
                const newAnnotations = [
                    ...annotations,
                    newAnnotation
                ];
                setAnnotations(newAnnotations);
                setSelectedTextAnnotation(newAnnotations.length - 1);
            }
            return;
        }
        setIsDrawing(true);
        if (selectedTool === 'segment') {
            // For segment tool, start a new segment or continue the current one
            if (currentSegment.length === 0) {
                setCurrentSegment([
                    {
                        x,
                        y
                    }
                ]);
            }
        }
    };
    // Update mouse move handler for text dragging
    const handleMouseMove = (e)=>{
        if (!canvasRef.current) return;
        const rect = canvasRef.current.getBoundingClientRect();
        const currentX = e.clientX - rect.left;
        const currentY = e.clientY - rect.top;
        if (isDragging && selectedTextAnnotation !== null) {
            const deltaX = currentX - dragStartPos.x;
            const deltaY = currentY - dragStartPos.y;
            setAnnotations((prev)=>prev.map((ann, index)=>{
                    if (index === selectedTextAnnotation && ann.type === 'text') {
                        return {
                            ...ann,
                            x: ann.x + deltaX,
                            y: ann.y + deltaY
                        };
                    }
                    return ann;
                }));
            setDragStartPos({
                x: currentX,
                y: currentY
            });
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
            ctx.strokeRect(startPos.x, startPos.y, currentX - startPos.x, currentY - startPos.y);
        } else if (selectedTool === 'segment') {
            // Draw the current segment
            if (currentSegment.length > 0) {
                ctx.beginPath();
                ctx.moveTo(currentSegment[0].x, currentSegment[0].y);
                currentSegment.forEach((point)=>{
                    ctx.lineTo(point.x, point.y);
                });
                ctx.lineTo(currentX, currentY);
                ctx.stroke();
            }
        }
    };
    // Update mouse up handler for text dragging
    const handleMouseUp = (e)=>{
        if (isDragging && selectedTextAnnotation !== null) {
            const newAnnotations = annotations.map((ann, i)=>{
                if (i === selectedTextAnnotation && ann.type === 'text') {
                    return {
                        ...ann,
                        isDragging: false
                    };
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
            const newAnnotation = {
                type: 'box',
                x: Math.min(startPos.x, endX),
                y: Math.min(startPos.y, endY),
                width: Math.abs(endX - startPos.x),
                height: Math.abs(endY - startPos.y),
                color: selectedColor,
                strokeWidth: strokeWidth
            };
            const newAnnotations = [
                ...annotations,
                newAnnotation
            ];
            setAnnotations(newAnnotations);
            onAnnotationsUpdate(newAnnotations);
            setIsDrawing(false);
        } else if (selectedTool === 'segment' || selectedTool === 'mask') {
            const updatedPoints = [
                ...currentSegment,
                {
                    x: endX,
                    y: endY
                }
            ];
            setCurrentSegment(updatedPoints);
            // For segment, create annotation when there are at least 2 points
            if (selectedTool === 'segment' && updatedPoints.length >= 2) {
                const newAnnotation = {
                    type: 'segment',
                    points: updatedPoints,
                    color: selectedColor,
                    strokeWidth: strokeWidth
                };
                const newAnnotations = [
                    ...annotations,
                    newAnnotation
                ];
                setAnnotations(newAnnotations);
                onAnnotationsUpdate(newAnnotations);
                setCurrentSegment([]);
                setIsDrawing(false);
            }
        }
    };
    // Add function to complete mask
    const handleCompleteMask = ()=>{
        if (currentSegment.length >= 3) {
            const newAnnotation = {
                type: 'mask',
                points: currentSegment,
                color: selectedColor,
                opacity: maskOpacity // Use the current opacity value
            };
            const newAnnotations = [
                ...annotations,
                newAnnotation
            ];
            setAnnotations(newAnnotations);
            onAnnotationsUpdate(newAnnotations);
            setCurrentSegment([]);
            setIsDrawing(false);
        }
    };
    // Handle export of annotations
    const handleExport = ()=>{
        const exportData = {
            imageName: image.file.name,
            annotations: annotations
        };
        // Create and download JSON file
        const blob = new Blob([
            JSON.stringify(exportData, null, 2)
        ], {
            type: 'application/json'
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
    const handleSaveImage = ()=>{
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
    const [analysis, setAnalysis] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])('');
    const [accuracyEval, setAccuracyEval] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [isAnalyzing, setIsAnalyzing] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [groundTruth, setGroundTruth] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])('');
    const [prompt, setPrompt] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])('');
    const [useGroundTruth, setUseGroundTruth] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(true);
    const [selectedModel, setSelectedModel] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])('claude-3-7-sonnet');
    const [modelUsed, setModelUsed] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])('');
    const [analysisId, setAnalysisId] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [showHeatmap, setShowHeatmap] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    // Add state for heatmap generation
    const [isGeneratingHeatmap, setIsGeneratingHeatmap] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    // Add new state variables in the ImageAnnotator component
    const [showCustomParser, setShowCustomParser] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    // Handle model selection change
    const handleModelChange = (e)=>{
        const newModel = e.target.value;
        setSelectedModel(newModel);
        // Check model status if InternVL is selected
        if (newModel === 'internvl-2.5') {
            checkModelLoaded();
        } else {
            setIsModelLoaded(false);
        }
    };
    const handleAnalyze = async ()=>{
        try {
            if (!canvasRef.current) return;
            setIsAnalyzing(true);
            setAnalysis('');
            setAccuracyEval(null);
            setModelUsed('');
            setAnalysisId(null);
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
                body: formData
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
                setImageDataMap((prev)=>{
                    const newMap = new Map(prev);
                    const existingData = prev.get(imageId) || {
                        prompt: prompt,
                        groundTruth: groundTruth,
                        analysis: '',
                        accuracyEval: null
                    };
                    newMap.set(imageId, {
                        ...existingData,
                        analysis: newAnalysis,
                        accuracyEval: newAccuracyEval,
                        analysisId: data.analysis_id || null,
                        modelUsed: newModelUsed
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
        } finally{
            setIsAnalyzing(false);
        }
    };
    // Handle clear all annotations
    const handleClearAll = ()=>{
        setAnnotations([]);
        onAnnotationsUpdate([]);
        setSelectedAnnotation(null);
    };
    // Handle delete annotation
    const handleDeleteAnnotation = (index)=>{
        const newAnnotations = annotations.filter((_, i)=>i !== index);
        setAnnotations(newAnnotations);
        onAnnotationsUpdate(newAnnotations);
        setSelectedAnnotation(null);
    };
    // Handle reload/reset function
    const handleReset = ()=>{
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
        setImageDataMap((prev)=>{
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
    const handleImport = (event)=>{
        const file = event.target.files?.[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = (e)=>{
            try {
                const importedData = JSON.parse(e.target?.result);
                // Validate imported data structure
                if (!importedData.annotations || !Array.isArray(importedData.annotations)) {
                    throw new Error('Invalid annotation format');
                }
                // Validate each annotation has required properties
                const validAnnotations = importedData.annotations.every((ann)=>{
                    if (ann.type === 'box') {
                        return typeof ann.x === 'number' && typeof ann.y === 'number' && typeof ann.width === 'number' && typeof ann.height === 'number' && typeof ann.color === 'string' && typeof ann.strokeWidth === 'number';
                    } else if (ann.type === 'segment') {
                        return Array.isArray(ann.points) && ann.points.every((p)=>typeof p.x === 'number' && typeof p.y === 'number') && typeof ann.color === 'string' && typeof ann.strokeWidth === 'number';
                    } else if (ann.type === 'mask') {
                        return Array.isArray(ann.points) && ann.points.every((p)=>typeof p.x === 'number' && typeof p.y === 'number') && typeof ann.color === 'string' && typeof ann.opacity === 'number';
                    } else if (ann.type === 'text') {
                        return typeof ann.x === 'number' && typeof ann.y === 'number' && typeof ann.text === 'string' && typeof ann.fontSize === 'number' && typeof ann.color === 'string' && typeof ann.isEditing === 'boolean';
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
    const handlePromptChange = (e)=>{
        const newPrompt = e.target.value;
        setPrompt(newPrompt);
        // Save the updated prompt for this image
        const imageId = image.id?.toString() || '';
        setImageDataMap((prev)=>{
            const newMap = new Map(prev);
            const existingData = prev.get(imageId) || {
                prompt: '',
                groundTruth: groundTruth,
                analysis: analysis,
                accuracyEval: accuracyEval
            };
            newMap.set(imageId, {
                ...existingData,
                prompt: newPrompt
            });
            return newMap;
        });
    };
    const handleGroundTruthChange = (e)=>{
        const newGroundTruth = e.target.value;
        setGroundTruth(newGroundTruth);
        // Save the updated ground truth for this image
        const imageId = image.id?.toString() || '';
        setImageDataMap((prev)=>{
            const newMap = new Map(prev);
            const existingData = prev.get(imageId) || {
                prompt: prompt,
                groundTruth: '',
                analysis: analysis,
                accuracyEval: accuracyEval
            };
            newMap.set(imageId, {
                ...existingData,
                groundTruth: newGroundTruth
            });
            return newMap;
        });
    };
    // Update keyboard event handler
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "ImageAnnotator.useEffect": ()=>{
            const handleKeyDown = {
                "ImageAnnotator.useEffect.handleKeyDown": (e)=>{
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
                            const updatedSegment = [
                                ...currentSegment
                            ];
                            updatedSegment.pop();
                            setCurrentSegment(updatedSegment);
                            setTimeout(redrawCanvas, 0);
                        }
                    }
                }
            }["ImageAnnotator.useEffect.handleKeyDown"];
            window.addEventListener('keydown', handleKeyDown);
            return ({
                "ImageAnnotator.useEffect": ()=>{
                    window.removeEventListener('keydown', handleKeyDown);
                }
            })["ImageAnnotator.useEffect"];
        }
    }["ImageAnnotator.useEffect"], [
        currentSegment,
        selectedTool,
        selectedTextAnnotation
    ]);
    // Update text editing handler
    const handleTextEdit = (index, newText)=>{
        const newAnnotations = annotations.map((ann, i)=>{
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
    const handleTextComplete = (index)=>{
        const newAnnotations = annotations.map((ann, i)=>{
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
    const handleHeatmapClick = async ()=>{
        if (!analysisId) return;
        try {
            setIsGeneratingHeatmap(true);
            // Call the endpoint to generate attention data
            const response = await fetch(`http://localhost:8001/generate-attention-data/${analysisId}`, {
                method: 'POST'
            });
            const data = await response.json();
            if (!data.success) {
                console.error('Error generating attention data:', data.error);
            }
            // Show the heatmap viewer regardless of whether we needed to generate data
            setShowHeatmap(true);
            // Check model status after generating heatmaps
            checkModelLoaded();
        } catch (error) {
            console.error('Error generating attention data:', error);
        } finally{
            setIsGeneratingHeatmap(false);
        }
    };
    // Handle unload model button click
    const handleUnloadModel = async ()=>{
        try {
            setIsUnloadingModel(true);
            // Call the endpoint to unload the model
            const response = await fetch('http://localhost:8001/unload-internvl-model', {
                method: 'POST'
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
        } finally{
            setIsUnloadingModel(false);
            // Check model status again after unloading attempt
            checkModelLoaded();
        }
    };
    // Function to check if the model is loaded
    const checkModelLoaded = async ()=>{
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
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "ImageAnnotator.useEffect": ()=>{
            // Only check if InternVL is selected
            if (selectedModel === 'internvl-2.5') {
                checkModelLoaded();
            }
        }
    }["ImageAnnotator.useEffect"], []);
    // Add new function to handle custom parsed segments
    const handleCustomParsedSegments = async (segments)=>{
        try {
            setIsGeneratingHeatmap(true);
            setShowCustomParser(false);
            // Save the custom segments to the server
            const response = await fetch(`http://localhost:8001/save-custom-segments/${analysisId}`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    segments
                })
            });
            const data = await response.json();
            if (data.success) {
                // Show the heatmap viewer with the custom segments
                setShowHeatmap(true);
            } else {
                console.error('Error saving custom segments:', data.error);
            }
        } catch (error) {
            console.error('Error handling custom segments:', error);
        } finally{
            setIsGeneratingHeatmap(false);
        }
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "flex gap-4 w-full relative",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("style", {
                children: pulseAnimation
            }, void 0, false, {
                fileName: "[project]/src/app/components/ImageAnnotator.tsx",
                lineNumber: 1115,
                columnNumber: 6
            }, this),
            isAnalyzing && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "bg-white p-6 rounded-lg shadow-xl flex flex-col items-center",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mb-4"
                        }, void 0, false, {
                            fileName: "[project]/src/app/components/ImageAnnotator.tsx",
                            lineNumber: 1121,
                            columnNumber: 12
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "text-lg font-medium text-gray-700",
                            children: "Analyzing image..."
                        }, void 0, false, {
                            fileName: "[project]/src/app/components/ImageAnnotator.tsx",
                            lineNumber: 1122,
                            columnNumber: 12
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/app/components/ImageAnnotator.tsx",
                    lineNumber: 1120,
                    columnNumber: 10
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/app/components/ImageAnnotator.tsx",
                lineNumber: 1119,
                columnNumber: 8
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "w-96 flex flex-col gap-3",
                children: [
                    accuracyEval && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "w-full bg-gray-50 p-4 rounded-lg border border-gray-200",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                className: "text-lg font-semibold mb-3",
                                children: "Accuracy Evaluation"
                            }, void 0, false, {
                                fileName: "[project]/src/app/components/ImageAnnotator.tsx",
                                lineNumber: 1133,
                                columnNumber: 12
                            }, this),
                            accuracyEval.accuracy !== null ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "space-y-3",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: `inline-flex items-center px-3 py-1.5 rounded text-base ${accuracyEval.accuracy ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`,
                                        children: accuracyEval.accuracy ? 'Correct' : 'Incorrect'
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/components/ImageAnnotator.tsx",
                                        lineNumber: 1136,
                                        columnNumber: 16
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "text-sm text-gray-600",
                                                children: "Evaluation Result:"
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/components/ImageAnnotator.tsx",
                                                lineNumber: 1142,
                                                columnNumber: 18
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "text-base font-medium mt-1",
                                                children: accuracyEval.evaluation === 'yes' ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "text-green-600",
                                                    children: "Match found"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/app/components/ImageAnnotator.tsx",
                                                    lineNumber: 1145,
                                                    columnNumber: 22
                                                }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "text-red-600",
                                                    children: "No match found"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/app/components/ImageAnnotator.tsx",
                                                    lineNumber: 1147,
                                                    columnNumber: 22
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/components/ImageAnnotator.tsx",
                                                lineNumber: 1143,
                                                columnNumber: 18
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/app/components/ImageAnnotator.tsx",
                                        lineNumber: 1141,
                                        columnNumber: 16
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "text-sm text-gray-600",
                                                children: "Ground Truth:"
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/components/ImageAnnotator.tsx",
                                                lineNumber: 1152,
                                                columnNumber: 18
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "text-base text-gray-800 mt-1",
                                                children: groundTruth
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/components/ImageAnnotator.tsx",
                                                lineNumber: 1153,
                                                columnNumber: 18
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/app/components/ImageAnnotator.tsx",
                                        lineNumber: 1151,
                                        columnNumber: 16
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/components/ImageAnnotator.tsx",
                                lineNumber: 1135,
                                columnNumber: 14
                            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "text-base text-gray-600 italic",
                                children: accuracyEval.message || 'No evaluation available'
                            }, void 0, false, {
                                fileName: "[project]/src/app/components/ImageAnnotator.tsx",
                                lineNumber: 1157,
                                columnNumber: 14
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/components/ImageAnnotator.tsx",
                        lineNumber: 1132,
                        columnNumber: 10
                    }, this),
                    analysis && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "w-full bg-gray-50 p-4 rounded-lg border border-gray-200",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex justify-between items-center mb-3",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                        className: "text-lg font-semibold",
                                        children: "Analysis Result"
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/components/ImageAnnotator.tsx",
                                        lineNumber: 1167,
                                        columnNumber: 14
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "flex items-center gap-2",
                                        children: [
                                            modelUsed && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "px-2 py-1 bg-blue-100 text-blue-800 text-xs font-medium rounded",
                                                children: modelUsed
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/components/ImageAnnotator.tsx",
                                                lineNumber: 1170,
                                                columnNumber: 18
                                            }, this),
                                            analysisId && modelUsed && modelUsed.includes('internvl') && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "flex items-center gap-2",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                        onClick: handleHeatmapClick,
                                                        disabled: isGeneratingHeatmap,
                                                        className: `px-2 py-1 ${isGeneratingHeatmap ? 'bg-gray-100 text-gray-500' : 'bg-green-100 text-green-800 hover:bg-green-200'} text-xs font-medium rounded transition-colors flex items-center gap-1`,
                                                        title: "View automatic heatmaps",
                                                        children: isGeneratingHeatmap ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                    className: "animate-spin h-3 w-3 border border-gray-500 rounded-full border-t-transparent"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/app/components/ImageAnnotator.tsx",
                                                                    lineNumber: 1186,
                                                                    columnNumber: 26
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                    children: "Processing..."
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/app/components/ImageAnnotator.tsx",
                                                                    lineNumber: 1187,
                                                                    columnNumber: 26
                                                                }, this)
                                                            ]
                                                        }, void 0, true) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                                                    xmlns: "http://www.w3.org/2000/svg",
                                                                    className: "h-4 w-4",
                                                                    fill: "none",
                                                                    viewBox: "0 0 24 24",
                                                                    stroke: "currentColor",
                                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                                                        strokeLinecap: "round",
                                                                        strokeLinejoin: "round",
                                                                        strokeWidth: 2,
                                                                        d: "M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/src/app/components/ImageAnnotator.tsx",
                                                                        lineNumber: 1192,
                                                                        columnNumber: 28
                                                                    }, this)
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/app/components/ImageAnnotator.tsx",
                                                                    lineNumber: 1191,
                                                                    columnNumber: 26
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                    children: "Auto Heatmap"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/app/components/ImageAnnotator.tsx",
                                                                    lineNumber: 1194,
                                                                    columnNumber: 26
                                                                }, this)
                                                            ]
                                                        }, void 0, true)
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/app/components/ImageAnnotator.tsx",
                                                        lineNumber: 1176,
                                                        columnNumber: 20
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                        onClick: ()=>setShowCustomParser(true),
                                                        className: "px-2 py-1 bg-blue-100 text-blue-800 hover:bg-blue-200 text-xs font-medium rounded transition-colors flex items-center gap-1",
                                                        title: "Create custom heatmaps",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                                                xmlns: "http://www.w3.org/2000/svg",
                                                                className: "h-4 w-4",
                                                                fill: "none",
                                                                viewBox: "0 0 24 24",
                                                                stroke: "currentColor",
                                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                                                    strokeLinecap: "round",
                                                                    strokeLinejoin: "round",
                                                                    strokeWidth: 2,
                                                                    d: "M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/app/components/ImageAnnotator.tsx",
                                                                    lineNumber: 1204,
                                                                    columnNumber: 24
                                                                }, this)
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/app/components/ImageAnnotator.tsx",
                                                                lineNumber: 1203,
                                                                columnNumber: 22
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                children: "Custom Heatmap"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/app/components/ImageAnnotator.tsx",
                                                                lineNumber: 1206,
                                                                columnNumber: 22
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/app/components/ImageAnnotator.tsx",
                                                        lineNumber: 1198,
                                                        columnNumber: 20
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/app/components/ImageAnnotator.tsx",
                                                lineNumber: 1175,
                                                columnNumber: 18
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/app/components/ImageAnnotator.tsx",
                                        lineNumber: 1168,
                                        columnNumber: 14
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/components/ImageAnnotator.tsx",
                                lineNumber: 1166,
                                columnNumber: 12
                            }, this),
                            isModelLoaded && modelUsed && modelUsed.includes('internvl') && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "mb-3 flex justify-end",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    onClick: handleUnloadModel,
                                    disabled: isUnloadingModel,
                                    className: `px-4 py-1 rounded-md ${isUnloadingModel ? 'bg-gray-300 text-gray-500 cursor-not-allowed' : 'bg-red-500 text-white hover:bg-red-600'} transition-colors text-xs font-medium flex items-center justify-center gap-1 shadow-sm`,
                                    title: "Unload InternVL model to free memory",
                                    children: isUnloadingModel ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "animate-spin h-3 w-3 border-2 border-white rounded-full border-t-transparent"
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/components/ImageAnnotator.tsx",
                                                lineNumber: 1228,
                                                columnNumber: 22
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                children: "Unloading..."
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/components/ImageAnnotator.tsx",
                                                lineNumber: 1229,
                                                columnNumber: 22
                                            }, this)
                                        ]
                                    }, void 0, true) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                                xmlns: "http://www.w3.org/2000/svg",
                                                className: "h-3 w-3",
                                                fill: "none",
                                                viewBox: "0 0 24 24",
                                                stroke: "currentColor",
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                                    strokeLinecap: "round",
                                                    strokeLinejoin: "round",
                                                    strokeWidth: 2,
                                                    d: "M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/app/components/ImageAnnotator.tsx",
                                                    lineNumber: 1234,
                                                    columnNumber: 24
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/components/ImageAnnotator.tsx",
                                                lineNumber: 1233,
                                                columnNumber: 22
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                children: "Unload Model"
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/components/ImageAnnotator.tsx",
                                                lineNumber: 1236,
                                                columnNumber: 22
                                            }, this)
                                        ]
                                    }, void 0, true)
                                }, void 0, false, {
                                    fileName: "[project]/src/app/components/ImageAnnotator.tsx",
                                    lineNumber: 1216,
                                    columnNumber: 16
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/app/components/ImageAnnotator.tsx",
                                lineNumber: 1215,
                                columnNumber: 14
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "text-base text-gray-700 whitespace-pre-wrap leading-relaxed",
                                children: analysis
                            }, void 0, false, {
                                fileName: "[project]/src/app/components/ImageAnnotator.tsx",
                                lineNumber: 1243,
                                columnNumber: 12
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/components/ImageAnnotator.tsx",
                        lineNumber: 1165,
                        columnNumber: 10
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "w-full bg-gray-50 p-4 rounded-lg border border-gray-200",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                className: "text-lg font-semibold mb-3",
                                children: "Prompt"
                            }, void 0, false, {
                                fileName: "[project]/src/app/components/ImageAnnotator.tsx",
                                lineNumber: 1250,
                                columnNumber: 10
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("textarea", {
                                value: prompt,
                                onChange: handlePromptChange,
                                placeholder: "Enter a prompt to guide the image analysis...",
                                className: "w-full h-32 p-3 text-base border rounded resize-none focus:outline-none focus:ring-2 focus:ring-blue-500 mb-3"
                            }, void 0, false, {
                                fileName: "[project]/src/app/components/ImageAnnotator.tsx",
                                lineNumber: 1251,
                                columnNumber: 10
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "mt-3",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                        htmlFor: "modelSelect",
                                        className: "block text-sm font-medium text-gray-700 mb-1",
                                        children: "Select Model:"
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/components/ImageAnnotator.tsx",
                                        lineNumber: 1260,
                                        columnNumber: 12
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                                        id: "modelSelect",
                                        value: selectedModel,
                                        onChange: handleModelChange,
                                        className: "w-full p-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                value: "claude-3-7-sonnet",
                                                children: "Claude 3.7 Sonnet"
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/components/ImageAnnotator.tsx",
                                                lineNumber: 1269,
                                                columnNumber: 14
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                value: "gpt-4o",
                                                children: "GPT-4o"
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/components/ImageAnnotator.tsx",
                                                lineNumber: 1270,
                                                columnNumber: 14
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                value: "internvl-2.5",
                                                children: "InternVL-2.5"
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/components/ImageAnnotator.tsx",
                                                lineNumber: 1271,
                                                columnNumber: 14
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/app/components/ImageAnnotator.tsx",
                                        lineNumber: 1263,
                                        columnNumber: 12
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/components/ImageAnnotator.tsx",
                                lineNumber: 1259,
                                columnNumber: 10
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/components/ImageAnnotator.tsx",
                        lineNumber: 1249,
                        columnNumber: 8
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "w-full bg-gray-50 p-4 rounded-lg border border-gray-200",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex items-center justify-between mb-3",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                        className: "text-lg font-semibold",
                                        children: "Ground Truth"
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/components/ImageAnnotator.tsx",
                                        lineNumber: 1280,
                                        columnNumber: 12
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "flex items-center",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                            className: "relative inline-flex items-center cursor-pointer",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                    type: "checkbox",
                                                    checked: useGroundTruth,
                                                    onChange: (e)=>setUseGroundTruth(e.target.checked),
                                                    className: "sr-only peer"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/app/components/ImageAnnotator.tsx",
                                                    lineNumber: 1283,
                                                    columnNumber: 16
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/app/components/ImageAnnotator.tsx",
                                                    lineNumber: 1289,
                                                    columnNumber: 16
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/app/components/ImageAnnotator.tsx",
                                            lineNumber: 1282,
                                            columnNumber: 14
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/components/ImageAnnotator.tsx",
                                        lineNumber: 1281,
                                        columnNumber: 12
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/components/ImageAnnotator.tsx",
                                lineNumber: 1279,
                                columnNumber: 10
                            }, this),
                            useGroundTruth && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("textarea", {
                                value: groundTruth,
                                onChange: handleGroundTruthChange,
                                placeholder: "Enter the ground truth bug description...",
                                className: "w-full h-32 p-3 text-base border rounded resize-none focus:outline-none focus:ring-2 focus:ring-blue-500"
                            }, void 0, false, {
                                fileName: "[project]/src/app/components/ImageAnnotator.tsx",
                                lineNumber: 1295,
                                columnNumber: 12
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/components/ImageAnnotator.tsx",
                        lineNumber: 1278,
                        columnNumber: 8
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/components/ImageAnnotator.tsx",
                lineNumber: 1128,
                columnNumber: 6
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: `flex flex-col items-center gap-4 ${accuracyEval && accuracyEval.accuracy !== null ? `border-8 rounded-lg ${accuracyEval.accuracy ? 'border-green-500' : 'border-red-500'} animate-[pulse_2s_ease-in-out_infinite]` : ''}`,
                style: {
                    '--result-color': accuracyEval?.accuracy ? '#22c55e' : '#ef4444',
                    width: 'max-content',
                    minWidth: '1230px'
                },
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "w-full bg-gray-50 p-4 rounded-lg border border-gray-200 flex items-center justify-between",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex items-center gap-2",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                        className: "font-medium text-sm whitespace-nowrap",
                                        children: "Tools:"
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/components/ImageAnnotator.tsx",
                                        lineNumber: 1326,
                                        columnNumber: 12
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "flex gap-2",
                                        children: [
                                            tools.map((tool)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                    onClick: ()=>{
                                                        setSelectedTool(tool.id);
                                                        setCurrentSegment([]); // Reset current segment when changing tools
                                                    },
                                                    className: `px-3 py-1.5 rounded flex items-center gap-2 ${selectedTool === tool.id ? 'bg-blue-100 text-blue-700' : 'hover:bg-gray-100'}`,
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            className: "text-lg",
                                                            children: tool.icon
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/app/components/ImageAnnotator.tsx",
                                                            lineNumber: 1341,
                                                            columnNumber: 18
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            className: "text-sm whitespace-nowrap",
                                                            children: tool.name
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/app/components/ImageAnnotator.tsx",
                                                            lineNumber: 1342,
                                                            columnNumber: 18
                                                        }, this)
                                                    ]
                                                }, tool.id, true, {
                                                    fileName: "[project]/src/app/components/ImageAnnotator.tsx",
                                                    lineNumber: 1329,
                                                    columnNumber: 16
                                                }, this)),
                                            selectedTool === 'mask' && currentSegment.length >= 3 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                onClick: handleCompleteMask,
                                                className: "px-3 py-1.5 rounded flex items-center gap-2 bg-green-500 text-white hover:bg-green-600 transition-colors",
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "text-lg",
                                                    children: "✓"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/app/components/ImageAnnotator.tsx",
                                                    lineNumber: 1350,
                                                    columnNumber: 18
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/components/ImageAnnotator.tsx",
                                                lineNumber: 1346,
                                                columnNumber: 16
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/app/components/ImageAnnotator.tsx",
                                        lineNumber: 1327,
                                        columnNumber: 12
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/components/ImageAnnotator.tsx",
                                lineNumber: 1325,
                                columnNumber: 10
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex items-center gap-2",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                        className: "font-medium text-sm whitespace-nowrap",
                                        children: "Color:"
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/components/ImageAnnotator.tsx",
                                        lineNumber: 1358,
                                        columnNumber: 12
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "flex gap-1",
                                        children: colors.map((color)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                onClick: ()=>setSelectedColor(color),
                                                className: `w-6 h-6 rounded-full border-2 ${selectedColor === color ? 'border-blue-500' : 'border-transparent'}`,
                                                style: {
                                                    backgroundColor: color
                                                }
                                            }, color, false, {
                                                fileName: "[project]/src/app/components/ImageAnnotator.tsx",
                                                lineNumber: 1361,
                                                columnNumber: 16
                                            }, this))
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/components/ImageAnnotator.tsx",
                                        lineNumber: 1359,
                                        columnNumber: 12
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/components/ImageAnnotator.tsx",
                                lineNumber: 1357,
                                columnNumber: 10
                            }, this),
                            selectedTool !== 'mask' && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex items-center gap-2",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                        className: "font-medium text-sm whitespace-nowrap",
                                        children: selectedTool === 'text' ? 'Font Size:' : 'Width:'
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/components/ImageAnnotator.tsx",
                                        lineNumber: 1376,
                                        columnNumber: 14
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                        type: "range",
                                        min: selectedTool === 'text' ? "12" : "1",
                                        max: selectedTool === 'text' ? "48" : "10",
                                        value: selectedTool === 'text' ? fontSize : strokeWidth,
                                        onChange: (e)=>{
                                            const value = Number(e.target.value);
                                            if (selectedTool === 'text') {
                                                setFontSize(value);
                                            } else {
                                                setStrokeWidth(value);
                                            }
                                        },
                                        className: "w-24"
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/components/ImageAnnotator.tsx",
                                        lineNumber: 1379,
                                        columnNumber: 14
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "text-sm w-8",
                                        children: selectedTool === 'text' ? `${fontSize}px` : `${strokeWidth}px`
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/components/ImageAnnotator.tsx",
                                        lineNumber: 1394,
                                        columnNumber: 14
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/components/ImageAnnotator.tsx",
                                lineNumber: 1375,
                                columnNumber: 12
                            }, this),
                            selectedTool === 'mask' && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex items-center gap-2",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                        className: "font-medium text-sm whitespace-nowrap",
                                        children: "Opacity:"
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/components/ImageAnnotator.tsx",
                                        lineNumber: 1403,
                                        columnNumber: 14
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                        type: "range",
                                        min: "0.1",
                                        max: "1.0",
                                        step: "0.1",
                                        value: maskOpacity,
                                        onChange: (e)=>{
                                            setMaskOpacity(Number(e.target.value));
                                            setTimeout(redrawCanvas, 0);
                                        },
                                        className: "w-24"
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/components/ImageAnnotator.tsx",
                                        lineNumber: 1404,
                                        columnNumber: 14
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "text-sm w-8",
                                        children: [
                                            Math.round(maskOpacity * 100),
                                            "%"
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/app/components/ImageAnnotator.tsx",
                                        lineNumber: 1416,
                                        columnNumber: 14
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/components/ImageAnnotator.tsx",
                                lineNumber: 1402,
                                columnNumber: 12
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex items-center gap-2",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                        type: "file",
                                        accept: ".json",
                                        onChange: handleImport,
                                        className: "hidden",
                                        id: "import-json"
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/components/ImageAnnotator.tsx",
                                        lineNumber: 1422,
                                        columnNumber: 12
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                        htmlFor: "import-json",
                                        className: "px-3 py-1.5 text-sm bg-blue-500 text-white rounded hover:bg-blue-600 transition-colors cursor-pointer whitespace-nowrap",
                                        children: "Import JSON"
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/components/ImageAnnotator.tsx",
                                        lineNumber: 1429,
                                        columnNumber: 12
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        onClick: handleExport,
                                        className: "px-3 py-1.5 text-sm bg-green-500 text-white rounded hover:bg-green-600 transition-colors whitespace-nowrap",
                                        children: "Export JSON"
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/components/ImageAnnotator.tsx",
                                        lineNumber: 1435,
                                        columnNumber: 12
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/components/ImageAnnotator.tsx",
                                lineNumber: 1421,
                                columnNumber: 10
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/components/ImageAnnotator.tsx",
                        lineNumber: 1323,
                        columnNumber: 8
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("canvas", {
                        ref: canvasRef,
                        className: "border border-gray-300",
                        onMouseDown: handleMouseDown,
                        onMouseMove: handleMouseMove,
                        onMouseUp: handleMouseUp,
                        onMouseLeave: ()=>setIsDrawing(false)
                    }, void 0, false, {
                        fileName: "[project]/src/app/components/ImageAnnotator.tsx",
                        lineNumber: 1445,
                        columnNumber: 8
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex gap-2",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                onClick: handleReset,
                                className: "px-3 py-1.5 text-sm bg-red-500 text-white rounded hover:bg-red-600 transition-colors",
                                children: "Reset"
                            }, void 0, false, {
                                fileName: "[project]/src/app/components/ImageAnnotator.tsx",
                                lineNumber: 1454,
                                columnNumber: 10
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                onClick: handleClearAll,
                                className: "px-3 py-1.5 text-sm bg-yellow-500 text-white rounded hover:bg-yellow-600 transition-colors",
                                children: "Clear Annotations"
                            }, void 0, false, {
                                fileName: "[project]/src/app/components/ImageAnnotator.tsx",
                                lineNumber: 1460,
                                columnNumber: 10
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                onClick: handleSaveImage,
                                className: "px-3 py-1.5 text-sm bg-purple-500 text-white rounded hover:bg-purple-600 transition-colors",
                                children: "Save Image"
                            }, void 0, false, {
                                fileName: "[project]/src/app/components/ImageAnnotator.tsx",
                                lineNumber: 1466,
                                columnNumber: 10
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                onClick: handleAnalyze,
                                disabled: isAnalyzing || useGroundTruth && !groundTruth.trim(),
                                className: "px-3 py-1.5 text-sm bg-blue-500 text-white rounded hover:bg-blue-600 transition-colors disabled:bg-gray-400",
                                children: isAnalyzing ? 'Analyzing...' : 'Analyze Image'
                            }, void 0, false, {
                                fileName: "[project]/src/app/components/ImageAnnotator.tsx",
                                lineNumber: 1472,
                                columnNumber: 10
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/components/ImageAnnotator.tsx",
                        lineNumber: 1453,
                        columnNumber: 8
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/components/ImageAnnotator.tsx",
                lineNumber: 1307,
                columnNumber: 6
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "w-72",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "w-full bg-gray-50 p-3 rounded-lg border border-gray-200",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                            className: "text-base font-semibold mb-2",
                            children: "Annotations"
                        }, void 0, false, {
                            fileName: "[project]/src/app/components/ImageAnnotator.tsx",
                            lineNumber: 1486,
                            columnNumber: 10
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "space-y-2",
                            children: annotations.length === 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "text-sm text-gray-500 italic",
                                children: "No annotations yet. Draw a box on the image to start."
                            }, void 0, false, {
                                fileName: "[project]/src/app/components/ImageAnnotator.tsx",
                                lineNumber: 1489,
                                columnNumber: 14
                            }, this) : annotations.map((annotation, index)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: `p-2 rounded-lg border text-sm ${selectedAnnotation === index ? 'border-blue-500 bg-blue-50' : 'border-gray-200 bg-white'} hover:border-blue-500 transition-colors cursor-pointer`,
                                    onClick: ()=>setSelectedAnnotation(index === selectedAnnotation ? null : index),
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "flex justify-between items-start",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "font-medium",
                                                    children: [
                                                        annotation.type === 'box' ? 'Bounding Box' : annotation.type === 'segment' ? 'Segment' : annotation.type === 'text' ? 'Text' : 'Mask',
                                                        " ",
                                                        index + 1
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/app/components/ImageAnnotator.tsx",
                                                    lineNumber: 1500,
                                                    columnNumber: 20
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                    onClick: (e)=>{
                                                        e.stopPropagation();
                                                        handleDeleteAnnotation(index);
                                                    },
                                                    className: "text-red-500 hover:text-red-700 transition-colors",
                                                    children: "✕"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/app/components/ImageAnnotator.tsx",
                                                    lineNumber: 1503,
                                                    columnNumber: 20
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/app/components/ImageAnnotator.tsx",
                                            lineNumber: 1499,
                                            columnNumber: 18
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "mt-1 space-y-1 text-xs",
                                            children: annotation.type === 'box' ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "grid grid-cols-2 gap-1",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                    className: "text-gray-500",
                                                                    children: "X:"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/app/components/ImageAnnotator.tsx",
                                                                    lineNumber: 1518,
                                                                    columnNumber: 28
                                                                }, this),
                                                                " ",
                                                                Math.round(annotation.x)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/src/app/components/ImageAnnotator.tsx",
                                                            lineNumber: 1517,
                                                            columnNumber: 26
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                    className: "text-gray-500",
                                                                    children: "Y:"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/app/components/ImageAnnotator.tsx",
                                                                    lineNumber: 1521,
                                                                    columnNumber: 28
                                                                }, this),
                                                                " ",
                                                                Math.round(annotation.y)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/src/app/components/ImageAnnotator.tsx",
                                                            lineNumber: 1520,
                                                            columnNumber: 26
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                    className: "text-gray-500",
                                                                    children: "Width:"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/app/components/ImageAnnotator.tsx",
                                                                    lineNumber: 1524,
                                                                    columnNumber: 28
                                                                }, this),
                                                                " ",
                                                                Math.round(annotation.width)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/src/app/components/ImageAnnotator.tsx",
                                                            lineNumber: 1523,
                                                            columnNumber: 26
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                    className: "text-gray-500",
                                                                    children: "Height:"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/app/components/ImageAnnotator.tsx",
                                                                    lineNumber: 1527,
                                                                    columnNumber: 28
                                                                }, this),
                                                                " ",
                                                                Math.round(annotation.height)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/src/app/components/ImageAnnotator.tsx",
                                                            lineNumber: 1526,
                                                            columnNumber: 26
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/app/components/ImageAnnotator.tsx",
                                                    lineNumber: 1516,
                                                    columnNumber: 24
                                                }, this)
                                            }, void 0, false) : annotation.type === 'segment' ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            className: "text-gray-500",
                                                            children: "Points:"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/app/components/ImageAnnotator.tsx",
                                                            lineNumber: 1534,
                                                            columnNumber: 26
                                                        }, this)
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/app/components/ImageAnnotator.tsx",
                                                        lineNumber: 1533,
                                                        columnNumber: 24
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "space-y-1",
                                                        children: annotation.points.map((point, pointIndex)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "grid grid-cols-2 gap-1",
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                        children: [
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                                className: "text-gray-500",
                                                                                children: "X:"
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/src/app/components/ImageAnnotator.tsx",
                                                                                lineNumber: 1540,
                                                                                columnNumber: 32
                                                                            }, this),
                                                                            " ",
                                                                            Math.round(point.x)
                                                                        ]
                                                                    }, void 0, true, {
                                                                        fileName: "[project]/src/app/components/ImageAnnotator.tsx",
                                                                        lineNumber: 1539,
                                                                        columnNumber: 30
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                        children: [
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                                className: "text-gray-500",
                                                                                children: "Y:"
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/src/app/components/ImageAnnotator.tsx",
                                                                                lineNumber: 1543,
                                                                                columnNumber: 32
                                                                            }, this),
                                                                            " ",
                                                                            Math.round(point.y)
                                                                        ]
                                                                    }, void 0, true, {
                                                                        fileName: "[project]/src/app/components/ImageAnnotator.tsx",
                                                                        lineNumber: 1542,
                                                                        columnNumber: 30
                                                                    }, this)
                                                                ]
                                                            }, pointIndex, true, {
                                                                fileName: "[project]/src/app/components/ImageAnnotator.tsx",
                                                                lineNumber: 1538,
                                                                columnNumber: 28
                                                            }, this))
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/app/components/ImageAnnotator.tsx",
                                                        lineNumber: 1536,
                                                        columnNumber: 24
                                                    }, this)
                                                ]
                                            }, void 0, true) : annotation.type === 'text' ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "space-y-1",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                    className: "text-gray-500",
                                                                    children: "Text:"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/app/components/ImageAnnotator.tsx",
                                                                    lineNumber: 1553,
                                                                    columnNumber: 28
                                                                }, this),
                                                                " ",
                                                                annotation.text
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/src/app/components/ImageAnnotator.tsx",
                                                            lineNumber: 1552,
                                                            columnNumber: 26
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                    className: "text-gray-500",
                                                                    children: "Font Size:"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/app/components/ImageAnnotator.tsx",
                                                                    lineNumber: 1556,
                                                                    columnNumber: 28
                                                                }, this),
                                                                " ",
                                                                annotation.fontSize,
                                                                "px"
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/src/app/components/ImageAnnotator.tsx",
                                                            lineNumber: 1555,
                                                            columnNumber: 26
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                    className: "text-gray-500",
                                                                    children: "Color:"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/app/components/ImageAnnotator.tsx",
                                                                    lineNumber: 1559,
                                                                    columnNumber: 28
                                                                }, this),
                                                                " ",
                                                                annotation.color
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/src/app/components/ImageAnnotator.tsx",
                                                            lineNumber: 1558,
                                                            columnNumber: 26
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/app/components/ImageAnnotator.tsx",
                                                    lineNumber: 1551,
                                                    columnNumber: 24
                                                }, this)
                                            }, void 0, false) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            className: "text-gray-500",
                                                            children: "Points:"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/app/components/ImageAnnotator.tsx",
                                                            lineNumber: 1566,
                                                            columnNumber: 26
                                                        }, this)
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/app/components/ImageAnnotator.tsx",
                                                        lineNumber: 1565,
                                                        columnNumber: 24
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "space-y-1",
                                                        children: annotation.points.map((point, pointIndex)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "grid grid-cols-2 gap-1",
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                        children: [
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                                className: "text-gray-500",
                                                                                children: "X:"
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/src/app/components/ImageAnnotator.tsx",
                                                                                lineNumber: 1572,
                                                                                columnNumber: 32
                                                                            }, this),
                                                                            " ",
                                                                            Math.round(point.x)
                                                                        ]
                                                                    }, void 0, true, {
                                                                        fileName: "[project]/src/app/components/ImageAnnotator.tsx",
                                                                        lineNumber: 1571,
                                                                        columnNumber: 30
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                        children: [
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                                className: "text-gray-500",
                                                                                children: "Y:"
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/src/app/components/ImageAnnotator.tsx",
                                                                                lineNumber: 1575,
                                                                                columnNumber: 32
                                                                            }, this),
                                                                            " ",
                                                                            Math.round(point.y)
                                                                        ]
                                                                    }, void 0, true, {
                                                                        fileName: "[project]/src/app/components/ImageAnnotator.tsx",
                                                                        lineNumber: 1574,
                                                                        columnNumber: 30
                                                                    }, this)
                                                                ]
                                                            }, pointIndex, true, {
                                                                fileName: "[project]/src/app/components/ImageAnnotator.tsx",
                                                                lineNumber: 1570,
                                                                columnNumber: 28
                                                            }, this))
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/app/components/ImageAnnotator.tsx",
                                                        lineNumber: 1568,
                                                        columnNumber: 24
                                                    }, this)
                                                ]
                                            }, void 0, true)
                                        }, void 0, false, {
                                            fileName: "[project]/src/app/components/ImageAnnotator.tsx",
                                            lineNumber: 1513,
                                            columnNumber: 18
                                        }, this)
                                    ]
                                }, index, true, {
                                    fileName: "[project]/src/app/components/ImageAnnotator.tsx",
                                    lineNumber: 1492,
                                    columnNumber: 16
                                }, this))
                        }, void 0, false, {
                            fileName: "[project]/src/app/components/ImageAnnotator.tsx",
                            lineNumber: 1487,
                            columnNumber: 10
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/app/components/ImageAnnotator.tsx",
                    lineNumber: 1485,
                    columnNumber: 8
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/app/components/ImageAnnotator.tsx",
                lineNumber: 1484,
                columnNumber: 6
            }, this),
            selectedTextAnnotation !== null && annotations[selectedTextAnnotation]?.type === 'text' && canvasRef.current && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                style: {
                    position: 'absolute',
                    left: `${canvasRef.current.offsetLeft + annotations[selectedTextAnnotation].x}px`,
                    top: `${canvasRef.current.offsetTop + annotations[selectedTextAnnotation].y}px`,
                    zIndex: 1000,
                    display: 'inline-block',
                    cursor: 'move'
                },
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                    type: "text",
                    value: annotations[selectedTextAnnotation].text,
                    //  placeholder="Type here and press Enter to complete..."
                    onChange: (e)=>{
                        handleTextEdit(selectedTextAnnotation, e.target.value);
                    },
                    style: {
                        fontSize: `${annotations[selectedTextAnnotation].fontSize}px`,
                        color: annotations[selectedTextAnnotation].color,
                        border: '1px dashed #666',
                        background: 'rgba(255, 255, 255, 0.8)',
                        padding: '2px',
                        minWidth: '100px',
                        width: 'auto',
                        cursor: 'text'
                    },
                    onKeyDown: (e)=>{
                        if (e.key === 'Enter') {
                            e.preventDefault();
                            handleTextComplete(selectedTextAnnotation);
                        }
                    },
                    autoFocus: true,
                    onFocus: (e)=>e.target.select()
                }, void 0, false, {
                    fileName: "[project]/src/app/components/ImageAnnotator.tsx",
                    lineNumber: 1602,
                    columnNumber: 10
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/app/components/ImageAnnotator.tsx",
                lineNumber: 1592,
                columnNumber: 8
            }, this),
            showHeatmap && analysisId && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(HeatmapViewer, {
                analysisId: analysisId,
                onClose: ()=>setShowHeatmap(false)
            }, void 0, false, {
                fileName: "[project]/src/app/components/ImageAnnotator.tsx",
                lineNumber: 1633,
                columnNumber: 8
            }, this),
            showCustomParser && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$components$2f$CustomHeatmapParser$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                analysisId: analysisId,
                response: analysis,
                onClose: ()=>setShowCustomParser(false),
                onParse: handleCustomParsedSegments
            }, void 0, false, {
                fileName: "[project]/src/app/components/ImageAnnotator.tsx",
                lineNumber: 1641,
                columnNumber: 8
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/app/components/ImageAnnotator.tsx",
        lineNumber: 1114,
        columnNumber: 4
    }, this);
};
_s(ImageAnnotator, "25KJE8rSM9xg1pdZ16v2PyYSgGs=");
_c1 = ImageAnnotator;
const __TURBOPACK__default__export__ = ImageAnnotator;
var _c, _c1;
__turbopack_refresh__.register(_c, "HeatmapViewer");
__turbopack_refresh__.register(_c1, "ImageAnnotator");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_refresh__.registerExports(module, globalThis.$RefreshHelpers$);
}
}}),
}]);

//# sourceMappingURL=src_app_components_1cf611._.js.map