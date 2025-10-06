(globalThis.TURBOPACK = globalThis.TURBOPACK || []).push(["static/chunks/src_app_components_8a81d6._.js", {

"[project]/src/app/components/BugDetectionPipeline.tsx [app-client] (ecmascript)": ((__turbopack_context__) => {
"use strict";

var { r: __turbopack_require__, f: __turbopack_module_context__, i: __turbopack_import__, s: __turbopack_esm__, v: __turbopack_export_value__, n: __turbopack_export_namespace__, c: __turbopack_cache__, M: __turbopack_modules__, l: __turbopack_load__, j: __turbopack_dynamic__, P: __turbopack_resolve_absolute_path__, U: __turbopack_relative_url__, R: __turbopack_resolve_module_id_path__, b: __turbopack_worker_blob_url__, g: global, __dirname, k: __turbopack_refresh__, m: module, z: __turbopack_require_stub__ } = __turbopack_context__;
{
__turbopack_esm__({
    "default": (()=>__TURBOPACK__default__export__),
    "loadAnalysisData": (()=>loadAnalysisData)
});
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_import__("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_import__("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
;
var _s = __turbopack_refresh__.signature();
'use client';
;
const BugDetectionPipeline = ({ imageFile, onClose, analysisId, initialState, onStateChange })=>{
    _s();
    const [currentStep, setCurrentStep] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(initialState?.currentStep || 1);
    const [loadingStates, setLoadingStates] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])({
        description: false,
        hypotheses: false,
        localization: false,
        verification: false,
        completePipeline: false
    });
    const [uiDescription, setUiDescription] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(initialState?.uiDescription || '');
    const [hypotheses, setHypotheses] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(initialState?.hypotheses || []);
    const [verificationResult, setVerificationResult] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(initialState?.verificationResult || '');
    const [error, setError] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [hypothesisAnalysisId, setHypothesisAnalysisId] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(initialState?.analysisId);
    const [localizationData, setLocalizationData] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(initialState?.localizationData || {
        labeled_image_path: "",
        hypotheses: []
    });
    const [selectedHypothesisId, setSelectedHypothesisId] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(initialState?.selectedHypothesisId || null);
    const [viewMode, setViewMode] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(initialState?.viewMode || 'heatmap');
    const [localizedAnalysisIds, setLocalizedAnalysisIds] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(new Set());
    const [verificationResults, setVerificationResults] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(initialState?.verificationResults || []);
    const [selectedVerificationHypothesis, setSelectedVerificationHypothesis] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(initialState?.selectedVerificationHypothesis || null);
    const [summaryVerification, setSummaryVerification] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])('');
    const [verificationInProgress, setVerificationInProgress] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [abortController, setAbortController] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    // Add these additional state variables
    const [originalImageBugReport, setOriginalImageBugReport] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])('');
    const [annotatedImageBugReport, setAnnotatedImageBugReport] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])('');
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "BugDetectionPipeline.useEffect": ()=>{
            // Only trigger the state change if onStateChange is provided
            // AND if any of the state values have actually changed
            if (onStateChange && (initialState?.currentStep !== currentStep || initialState?.uiDescription !== uiDescription || JSON.stringify(initialState?.hypotheses) !== JSON.stringify(hypotheses) || initialState?.verificationResult !== verificationResult || initialState?.analysisId !== hypothesisAnalysisId || JSON.stringify(initialState?.localizationData) !== JSON.stringify(localizationData) || initialState?.selectedHypothesisId !== selectedHypothesisId || initialState?.viewMode !== viewMode || JSON.stringify(initialState?.verificationResults) !== JSON.stringify(verificationResults) || initialState?.selectedVerificationHypothesis !== selectedVerificationHypothesis || !initialState)) {
                onStateChange({
                    currentStep,
                    uiDescription,
                    hypotheses,
                    verificationResult,
                    analysisId: hypothesisAnalysisId,
                    localizationData,
                    selectedHypothesisId,
                    viewMode,
                    verificationResults,
                    selectedVerificationHypothesis
                });
            }
        }
    }["BugDetectionPipeline.useEffect"], [
        currentStep,
        uiDescription,
        hypotheses,
        verificationResult,
        hypothesisAnalysisId,
        localizationData,
        selectedHypothesisId,
        viewMode,
        verificationResults,
        selectedVerificationHypothesis,
        onStateChange,
        initialState
    ]);
    // Add useEffect to set the selected hypothesis when entering step 3 if data exists
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "BugDetectionPipeline.useEffect": ()=>{
            if (currentStep === 3) {
                // If we have localization data but no selected hypothesis, select the first one
                if (localizationData.hypotheses.length > 0 && selectedHypothesisId === null) {
                    setSelectedHypothesisId(localizationData.hypotheses[0].id);
                }
            }
        }
    }["BugDetectionPipeline.useEffect"], [
        currentStep,
        localizationData.hypotheses,
        selectedHypothesisId
    ]);
    // Add useEffect to set the selected verification hypothesis when entering step 4 if results exist
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "BugDetectionPipeline.useEffect": ()=>{
            if (currentStep === 4) {
                // If we have verification results but no selected hypothesis, select the first one
                if (verificationResults.length > 0 && selectedVerificationHypothesis === null) {
                    setSelectedVerificationHypothesis(verificationResults[0].hypothesisId);
                }
            }
        }
    }["BugDetectionPipeline.useEffect"], [
        currentStep,
        verificationResults,
        selectedVerificationHypothesis
    ]);
    // Add a useEffect to check data availability when changing steps
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "BugDetectionPipeline.useEffect": ()=>{
            // When switching between steps, check if data is already available
            // to prevent showing loading indicators unnecessarily
            if (currentStep === 1 && uiDescription) {
                // If UI description is already available, make sure loading indicator is off
                setLoadingStates({
                    "BugDetectionPipeline.useEffect": (prev)=>({
                            ...prev,
                            description: false
                        })
                }["BugDetectionPipeline.useEffect"]);
            } else if (currentStep === 2 && hypotheses.length > 0) {
                // If hypotheses are already available, make sure loading indicator is off
                setLoadingStates({
                    "BugDetectionPipeline.useEffect": (prev)=>({
                            ...prev,
                            hypotheses: false
                        })
                }["BugDetectionPipeline.useEffect"]);
            } else if (currentStep === 3 && localizationData.hypotheses.length > 0) {
                // If localization data is already available, make sure loading indicator is off
                setLoadingStates({
                    "BugDetectionPipeline.useEffect": (prev)=>({
                            ...prev,
                            localization: false
                        })
                }["BugDetectionPipeline.useEffect"]);
            } else if (currentStep === 4 && verificationResults.length > 0) {
                // If verification results are already available, make sure loading indicator is off
                setLoadingStates({
                    "BugDetectionPipeline.useEffect": (prev)=>({
                            ...prev,
                            verification: false
                        })
                }["BugDetectionPipeline.useEffect"]);
            }
        }
    }["BugDetectionPipeline.useEffect"], [
        currentStep,
        uiDescription,
        hypotheses.length,
        localizationData.hypotheses.length,
        verificationResults.length
    ]);
    const steps = [
        {
            number: 1,
            name: "Generate UI Descriptions",
            description: "Generate description of UI in screenshot image"
        },
        {
            number: 2,
            name: "Hypothesis Generation",
            description: "Generate possible UI errors based on the descriptions"
        },
        {
            number: 3,
            name: "Localization",
            description: "Use heatmaps and bounding boxes to guide the model's attention"
        },
        {
            number: 4,
            name: "Verification",
            description: "Verify detected issues through structured prompts"
        }
    ];
    const handleNextStep = ()=>{
        if (currentStep < 4) {
            setCurrentStep(currentStep + 1);
        } else if (currentStep === 4) {
            // When finishing at step 4, save all data
            saveAnalysisData().then(()=>{
                if (onClose) {
                    onClose();
                }
            });
        }
    };
    const handlePrevStep = ()=>{
        if (currentStep > 1) {
            setCurrentStep(currentStep - 1);
        }
    };
    const handleClose = ()=>{
        // Make sure state is saved before closing
        if (onStateChange) {
            onStateChange({
                currentStep,
                uiDescription,
                hypotheses,
                verificationResult,
                analysisId: hypothesisAnalysisId,
                localizationData,
                selectedHypothesisId,
                viewMode,
                verificationResults,
                selectedVerificationHypothesis
            });
        }
        if (onClose) {
            onClose();
        }
    };
    // Function to generate UI description using the API
    const generateUiDescription = async ()=>{
        try {
            setLoadingStates((prev)=>({
                    ...prev,
                    description: true
                }));
            setError(null);
            console.log("Generating UI description...");
            console.log("Image file:", imageFile.name, "Size:", imageFile.size);
            // Create form data with the image
            const formData = new FormData();
            formData.append('image', imageFile);
            // Call the API
            console.log("Calling API endpoint...");
            const response = await fetch('http://localhost:8001/generate-ui-description', {
                method: 'POST',
                body: formData
            });
            console.log("API response status:", response.status);
            const data = await response.json();
            console.log("API response data:", data);
            if (data.success) {
                setUiDescription(data.description);
                console.log("UI description generated successfully");
            } else {
                setError(data.error || 'Failed to generate UI description');
                console.error('Error:', data.error);
            }
        } catch (error) {
            console.error('Error generating UI description:', error);
            setError('Error connecting to server. Please check if the server is running.');
        } finally{
            // Make sure loading state is always set to false when finished
            setLoadingStates((prev)=>({
                    ...prev,
                    description: false
                }));
        }
    };
    // Function to generate hypotheses using the API
    const generateHypotheses = async ()=>{
        try {
            setLoadingStates((prev)=>({
                    ...prev,
                    hypotheses: true
                }));
            setError(null);
            console.log("Generating hypotheses...");
            // Create form data with the image and description
            const formData = new FormData();
            formData.append('image', imageFile);
            formData.append('description', uiDescription);
            // Call the API
            console.log("Calling hypotheses API endpoint...");
            const response = await fetch('http://localhost:8001/generate-hypotheses', {
                method: 'POST',
                body: formData
            });
            console.log("API response status:", response.status);
            const data = await response.json();
            console.log("API response data:", data);
            if (data.success) {
                setHypotheses(data.hypotheses.map((h)=>({
                        id: h.id,
                        description: h.description,
                        selected: h.selected !== undefined ? h.selected : true
                    })));
                // Store analysis ID for later use with heatmap generation
                if (data.analysis_id) {
                    setHypothesisAnalysisId(data.analysis_id);
                }
                console.log("Hypotheses generated successfully");
            } else {
                setError(data.error || 'Failed to generate hypotheses');
                console.error('Error:', data.error);
            }
        } catch (error) {
            console.error('Error generating hypotheses:', error);
            setError('Error connecting to server. Please check if the server is running.');
        } finally{
            setLoadingStates((prev)=>({
                    ...prev,
                    hypotheses: false
                }));
        }
    };
    // Add this function in the component to generate localization data
    const generateLocalizationData = async ()=>{
        try {
            setLoadingStates((prev)=>({
                    ...prev,
                    localization: true
                }));
            setError(null);
            console.log("Generating localization data...");
            if (!hypothesisAnalysisId) {
                setError("No analysis ID available. Please regenerate hypotheses first.");
                setLoadingStates((prev)=>({
                        ...prev,
                        localization: false
                    }));
                return;
            }
            // Call the API
            console.log("Calling localization API endpoint...");
            const response = await fetch(`http://localhost:8001/localize-hypotheses/${hypothesisAnalysisId}`, {
                method: 'POST'
            });
            console.log("API response status:", response.status);
            const data = await response.json();
            console.log("API response data:", data);
            if (data.success) {
                setLocalizationData(data);
                // Add this analysis ID to our localized cache
                setLocalizedAnalysisIds((prev)=>{
                    const updated = new Set(prev);
                    updated.add(hypothesisAnalysisId);
                    return updated;
                });
                // Set the first hypothesis as selected
                if (data.hypotheses && data.hypotheses.length > 0) {
                    setSelectedHypothesisId(data.hypotheses[0].id);
                }
                console.log("Localization data generated successfully");
            } else {
                setError(data.error || 'Failed to generate localization data');
                console.error('Error:', data.error);
            }
        } catch (error) {
            console.error('Error generating localization data:', error);
            setError('Error connecting to server. Please check if the server is running.');
        } finally{
            setLoadingStates((prev)=>({
                    ...prev,
                    localization: false
                }));
        }
    };
    // Modify the runCompletePipeline function to properly reset loading states
    const runCompletePipeline = async ()=>{
        // Create a new AbortController for this pipeline run
        const controller = new AbortController();
        setAbortController(controller);
        setLoadingStates((prev)=>({
                ...prev,
                completePipeline: true
            }));
        setError(null);
        try {
            // Move to Step 1 and show progress
            setCurrentStep(1);
            // Step 1: Generate UI Description
            setLoadingStates((prev)=>({
                    ...prev,
                    description: true
                }));
            console.log("Step 1: Generating UI description...");
            const formData1 = new FormData();
            formData1.append('image', imageFile);
            const response1 = await fetch('http://localhost:8001/generate-ui-description', {
                method: 'POST',
                body: formData1,
                signal: controller.signal // Add the abort signal here
            });
            const data1 = await response1.json();
            if (!data1.success) {
                throw new Error(data1.error || 'Failed to generate UI description');
            }
            setUiDescription(data1.description);
            // Reset loading state for step 1
            setLoadingStates((prev)=>({
                    ...prev,
                    description: false
                }));
            // Add a short delay to show the result before moving to the next step
            await new Promise((resolve)=>setTimeout(resolve, 1000));
            // Check if the operation was aborted
            if (controller.signal.aborted) {
                throw new Error('Pipeline was stopped by user');
            }
            // Move to Step 2 and show progress
            setCurrentStep(2);
            // Step 2: Generate Hypotheses
            setLoadingStates((prev)=>({
                    ...prev,
                    hypotheses: true
                }));
            console.log("Step 2: Generating hypotheses...");
            const formData2 = new FormData();
            formData2.append('image', imageFile);
            formData2.append('description', data1.description);
            const response2 = await fetch('http://localhost:8001/generate-hypotheses', {
                method: 'POST',
                body: formData2,
                signal: controller.signal // Add abort signal
            });
            const data2 = await response2.json();
            if (!data2.success) {
                throw new Error(data2.error || 'Failed to generate hypotheses');
            }
            const newHypotheses = data2.hypotheses.map((h)=>({
                    id: h.id,
                    description: h.description,
                    selected: h.selected !== undefined ? h.selected : true
                }));
            setHypotheses(newHypotheses);
            setHypothesisAnalysisId(data2.analysis_id);
            // Reset loading state for step 2
            setLoadingStates((prev)=>({
                    ...prev,
                    hypotheses: false
                }));
            // Add a short delay to show the result before moving to the next step
            await new Promise((resolve)=>setTimeout(resolve, 1000));
            // Check if aborted before proceeding to step 3
            if (controller.signal.aborted) {
                throw new Error('Pipeline was stopped by user');
            }
            // Move to Step 3 and show progress
            setCurrentStep(3);
            // Step 3: Generate Localization
            setLoadingStates((prev)=>({
                    ...prev,
                    localization: true
                }));
            console.log("Step 3: Generating localization data...");
            if (!data2.analysis_id) {
                throw new Error("No analysis ID available after generating hypotheses");
            }
            const response3 = await fetch(`http://localhost:8001/localize-hypotheses/${data2.analysis_id}`, {
                method: 'POST'
            });
            const data3 = await response3.json();
            if (!data3.success) {
                throw new Error(data3.error || 'Failed to generate localization data');
            }
            setLocalizationData(data3);
            if (data3.hypotheses && data3.hypotheses.length > 0) {
                setSelectedHypothesisId(data3.hypotheses[0].id);
            }
            // Reset loading state for step 3
            setLoadingStates((prev)=>({
                    ...prev,
                    localization: false
                }));
            // Add a short delay to show the result before moving to the next step
            await new Promise((resolve)=>setTimeout(resolve, 1000));
            // Check if aborted before proceeding to step 4
            if (controller.signal.aborted) {
                throw new Error('Pipeline was stopped by user');
            }
            // Move to Step 4 and generate final results
            setCurrentStep(4);
            // Step 4: Verify each hypothesis
            setLoadingStates((prev)=>({
                    ...prev,
                    verification: true
                }));
            console.log("Step 4: Verifying hypotheses...");
            const verifiedResults = [];
            try {
                // For each hypothesis:
                for (const hypothesis of newHypotheses){
                    setVerificationInProgress(hypothesis.id);
                    // Parse the hypothesis description to extract sections
                    const sections = {
                        title: '',
                        correctBehavior: '',
                        possibleBug: '',
                        componentsToCheck: []
                    };
                    // Extract title (first line)
                    const lines = hypothesis.description.split('\n');
                    sections.title = lines[0].replace(/^###\s*\d+\.\s*/, '').trim();
                    let currentSection = '';
                    lines.forEach((line)=>{
                        if (line.includes('**Correct Behavior:**')) {
                            currentSection = 'correctBehavior';
                            sections.correctBehavior = line.replace(/.*\*\*Correct Behavior:\*\*\s*/, '').trim();
                        } else if (line.includes('**Possible Bug:**')) {
                            currentSection = 'possibleBug';
                            sections.possibleBug = line.replace(/.*\*\*Possible Bug:\*\*\s*/, '').trim();
                        } else if (line.includes('**Components to Check:**')) {
                            currentSection = 'componentsToCheck';
                        } else if (currentSection === 'correctBehavior' && !line.includes('**Possible Bug:**')) {
                            sections.correctBehavior += ' ' + line.trim();
                        } else if (currentSection === 'possibleBug' && !line.includes('**Components to Check:**')) {
                            sections.possibleBug += ' ' + line.trim();
                        } else if (currentSection === 'componentsToCheck' && line.trim().startsWith('-')) {
                            sections.componentsToCheck.push(line.trim().replace(/^-\s*/, ''));
                        }
                    });
                    // Prepare prompts
                    const basePrompt = `Verify this hypothesis about inconsistency in the web screenshot image: ${sections.title}. Correct Behavior: ${sections.correctBehavior} Possible Bug: ${sections.possibleBug}`;
                    const annotatedPrompt = `${basePrompt} Please focus on the highlighted areas (boxes) in the image to verify this hypothesis.`;
                    // Original image verification
                    let originalResult = '';
                    try {
                        const formData = new FormData();
                        formData.append('image', imageFile);
                        formData.append('prompt', basePrompt);
                        const response = await fetch('http://localhost:8001/verify-hypothesis-original', {
                            method: 'POST',
                            body: formData,
                            signal: controller.signal
                        });
                        if (response.ok) {
                            const data = await response.json();
                            originalResult = data.success ? data.verification : 'Verification failed';
                        } else {
                            originalResult = 'API request failed';
                        }
                    } catch (error) {
                        console.error('Error in original image verification:', error);
                        originalResult = `Error: ${error instanceof Error ? error.message : 'Unknown error'}`;
                    }
                    // Annotated image verification
                    let annotatedResult = '';
                    try {
                        if (data3.hypotheses.length > 0) {
                            const hypothesisLoc = data3.hypotheses.find((h)=>h.id === hypothesis.id);
                            if (hypothesisLoc) {
                                // Get the annotated image URL
                                const annotatedImageUrl = `http://localhost:8001${hypothesisLoc.boxes_only_path}`;
                                // Fetch the image as a blob
                                const imageResponse = await fetch(annotatedImageUrl);
                                const imageBlob = await imageResponse.blob();
                                // Create a new File object from the blob
                                const annotatedImageFile = new File([
                                    imageBlob
                                ], 'annotated_image.png', {
                                    type: 'image/png'
                                });
                                // Create form data with the annotated image
                                const formData = new FormData();
                                formData.append('image', annotatedImageFile);
                                formData.append('prompt', annotatedPrompt);
                                // Call the API for annotated image
                                const response = await fetch('http://localhost:8001/verify-hypothesis-annotated', {
                                    method: 'POST',
                                    body: formData,
                                    signal: controller.signal
                                });
                                if (response.ok) {
                                    const data = await response.json();
                                    annotatedResult = data.success ? data.verification : 'Verification failed';
                                } else {
                                    annotatedResult = 'API request failed';
                                }
                            } else {
                                annotatedResult = 'No localization data found for this hypothesis';
                            }
                        } else {
                            annotatedResult = 'No localization data available';
                        }
                    } catch (error) {
                        console.error('Error in annotated image verification:', error);
                        annotatedResult = `Error: ${error instanceof Error ? error.message : 'Unknown error'}`;
                    }
                    // Add to verification results with real data only
                    verifiedResults.push({
                        hypothesisId: hypothesis.id,
                        originalImageResult: originalResult,
                        annotatedImageResult: annotatedResult || 'No annotated image data available'
                    });
                }
                // Clear verification in progress state
                setVerificationInProgress(null);
                // Update state with all verification results
                setVerificationResults(verifiedResults);
                // Select the first hypothesis for display
                if (verifiedResults.length > 0) {
                    setSelectedVerificationHypothesis(verifiedResults[0].hypothesisId);
                }
                // Add a short delay to allow the UI to update and state to be properly set
                await new Promise((resolve)=>setTimeout(resolve, 1000));
                // Reset verification loading state before generating summary
                setLoadingStates((prev)=>({
                        ...prev,
                        verification: false
                    }));
                // Add another short delay to ensure loading state is updated
                await new Promise((resolve)=>setTimeout(resolve, 500));
                // Now generate the bug report if we have verification results
                if (verifiedResults.length > 0) {
                    console.log("Generating bug reports from verification results...");
                    try {
                        // Create a new scope for the summary generation to isolate error handling
                        await generateVerificationSummary();
                        console.log("Bug reports generated successfully");
                    } catch (summaryError) {
                        console.error("Error generating bug reports:", summaryError);
                        setError(`Error generating bug reports: ${summaryError instanceof Error ? summaryError.message : 'Unknown error'}`);
                    }
                }
                console.log("Complete pipeline run successfully");
            } catch (error) {
                console.error('Error verifying hypotheses:', error);
                setError(`Error verifying hypotheses: ${error instanceof Error ? error.message : 'Unknown error'}`);
                // Reset verification states in case of error
                setVerificationInProgress(null);
                setLoadingStates((prev)=>({
                        ...prev,
                        verification: false
                    }));
            } finally{
                // Ensure verification in progress is cleared
                setVerificationInProgress(null);
                // Ensure verification loading state is cleared
                setLoadingStates((prev)=>({
                        ...prev,
                        verification: false
                    }));
            }
        } catch (error) {
            console.error('Error running complete pipeline:', error);
            // Handle the abort error differently
            if (error instanceof DOMException && error.name === 'AbortError') {
                setError('Pipeline execution was stopped by user');
            } else {
                setError(`Error running pipeline: ${error instanceof Error ? error.message : 'Unknown error'}`);
            }
            // Reset all loading states in case of error
            setLoadingStates({
                description: false,
                hypotheses: false,
                localization: false,
                verification: false,
                completePipeline: false
            });
        } finally{
            // Clear the AbortController
            setAbortController(null);
            // Make sure to reset all loading states when the pipeline is done
            setLoadingStates((prev)=>({
                    ...prev,
                    completePipeline: false
                }));
        }
    };
    // Update the loading setter functions
    const setStepLoading = (step, isLoading)=>{
        setLoadingStates((prev)=>({
                ...prev,
                [step]: isLoading
            }));
    };
    // Add the verification function with abort support
    const verifyHypothesis = async (hypothesisId)=>{
        // Create a controller for this specific operation
        const controller = new AbortController();
        setAbortController(controller);
        setVerificationInProgress(hypothesisId);
        setError(null);
        try {
            const hypothesis = hypotheses.find((h)=>h.id === hypothesisId);
            if (!hypothesis) {
                throw new Error(`Hypothesis with ID ${hypothesisId} not found.`);
            }
            // Parse the hypothesis description to extract sections
            const sections = {
                title: '',
                correctBehavior: '',
                possibleBug: '',
                componentsToCheck: []
            };
            // Extract title (first line)
            const lines = hypothesis.description.split('\n');
            sections.title = lines[0].replace(/^###\s*\d+\.\s*/, '').trim();
            // Extract sections
            let currentSection = '';
            lines.forEach((line)=>{
                if (line.includes('**Correct Behavior:**')) {
                    currentSection = 'correctBehavior';
                    sections.correctBehavior = line.replace(/.*\*\*Correct Behavior:\*\*\s*/, '').trim();
                } else if (line.includes('**Possible Bug:**')) {
                    currentSection = 'possibleBug';
                    sections.possibleBug = line.replace(/.*\*\*Possible Bug:\*\*\s*/, '').trim();
                } else if (line.includes('**Components to Check:**')) {
                    currentSection = 'componentsToCheck';
                } else if (currentSection === 'correctBehavior' && !line.includes('**Possible Bug:**')) {
                    sections.correctBehavior += ' ' + line.trim();
                } else if (currentSection === 'possibleBug' && !line.includes('**Components to Check:**')) {
                    sections.possibleBug += ' ' + line.trim();
                } else if (currentSection === 'componentsToCheck' && line.trim().startsWith('-')) {
                    sections.componentsToCheck.push(line.trim().replace(/^-\s*/, ''));
                }
            });
            // Prepare prompts for both verification approaches
            const basePrompt = `Verify this hypothesis about inconsistency in the web screenshot image: ${sections.title}. \nCorrect Behavior: ${sections.correctBehavior} \nPossible Bug: ${sections.possibleBug}`;
            const annotatedPrompt = `${basePrompt} \nPlease focus on the highlighted areas (boxes) in the image to verify this hypothesis.`;
            // Original image verification
            const formData1 = new FormData();
            formData1.append('image', imageFile);
            formData1.append('prompt', basePrompt);
            // Call the API for original image
            const response1 = await fetch('http://localhost:8001/verify-hypothesis-original', {
                method: 'POST',
                body: formData1,
                signal: controller.signal
            });
            if (!response1.ok) {
                throw new Error(`Original image verification failed with status: ${response1.status}`);
            }
            const data1 = await response1.json();
            console.log("Original image verification data:", data1);
            const originalResult = data1.success ? data1.verification : 'Verification failed';
            // Annotated image verification
            let annotatedResult = '';
            if (localizationData.hypotheses.length > 0) {
                const hypothesisLoc = localizationData.hypotheses.find((h)=>h.id === hypothesisId);
                if (hypothesisLoc) {
                    // Get the annotated image URL
                    const annotatedImageUrl = `http://localhost:8001${hypothesisLoc.boxes_only_path}`;
                    try {
                        // Fetch the image as a blob
                        const imageResponse = await fetch(annotatedImageUrl);
                        if (!imageResponse.ok) {
                            throw new Error(`Failed to fetch annotated image with status: ${imageResponse.status}`);
                        }
                        const imageBlob = await imageResponse.blob();
                        // Create a new File object from the blob
                        const annotatedImageFile = new File([
                            imageBlob
                        ], 'annotated_image.png', {
                            type: 'image/png'
                        });
                        // Create form data with the annotated image
                        const formData2 = new FormData();
                        formData2.append('image', annotatedImageFile);
                        formData2.append('prompt', annotatedPrompt);
                        // Call the API for annotated image
                        const response2 = await fetch('http://localhost:8001/verify-hypothesis-annotated', {
                            method: 'POST',
                            body: formData2,
                            signal: controller.signal
                        });
                        if (!response2.ok) {
                            throw new Error(`Annotated image verification failed with status: ${response2.status}`);
                        }
                        const data2 = await response2.json();
                        annotatedResult = data2.success ? data2.verification : 'Verification with annotated image failed';
                    } catch (error) {
                        console.error('Error in annotated image verification:', error);
                        annotatedResult = `Error with annotated image: ${error instanceof Error ? error.message : 'Unknown error'}`;
                    }
                } else {
                    annotatedResult = `No localization data found for hypothesis ${hypothesisId}`;
                }
            }
            // Store the results
            setVerificationResults((prev)=>{
                // If result for this hypothesis already exists, update it
                const exists = prev.some((r)=>r.hypothesisId === hypothesisId);
                if (exists) {
                    return prev.map((r)=>r.hypothesisId === hypothesisId ? {
                            hypothesisId,
                            originalImageResult: originalResult,
                            annotatedImageResult: annotatedResult
                        } : r);
                }
                // Otherwise add a new result
                return [
                    ...prev,
                    {
                        hypothesisId,
                        originalImageResult: originalResult,
                        annotatedImageResult: annotatedResult
                    }
                ];
            });
            // Select this hypothesis for viewing
            setSelectedVerificationHypothesis(hypothesisId);
        } catch (error) {
            console.error('Error verifying hypothesis:', error);
            // Handle the abort error differently
            if (error instanceof DOMException && error.name === 'AbortError') {
                setError('Verification was stopped by user');
            } else {
                setError(`Error verifying hypothesis: ${error instanceof Error ? error.message : 'Unknown error'}`);
            }
        } finally{
            setVerificationInProgress(null);
            setAbortController(null);
        }
    };
    // Function to generate summary from all verified hypotheses
    const generateVerificationSummary = async ()=>{
        console.log("Starting bug report generation...");
        setStepLoading('verification', true);
        setError(null);
        try {
            if (verificationResults.length === 0) {
                throw new Error('No verification results to summarize');
            }
            // Generate separate prompts for original and annotated image results
            let basePrompt = "Based on the following verifications of UI bug hypotheses, generate a CONCISE bug report. Focus ONLY on the most critical confirmed bug. Include:\n\n";
            basePrompt += "1. What the bug is\n";
            basePrompt += "2. Where it appears in the UI\n";
            basePrompt += "Create ONE unified report about the most important bug.\n\n";
            basePrompt += "### Verification Results:\n";
            // Add the verification data for reference, separating original and annotated results
            verificationResults.forEach((result, index)=>{
                const hypothesis = hypotheses.find((h)=>h.id === result.hypothesisId);
                if (hypothesis) {
                    // Parse the hypothesis again to get sections
                    const sections = {
                        title: '',
                        correctBehavior: '',
                        possibleBug: ''
                    };
                    const lines = hypothesis.description.split('\n');
                    sections.title = lines[0].replace(/^###\s*\d+\.\s*/, '').trim();
                    let currentSection = '';
                    lines.forEach((line)=>{
                        if (line.includes('**Correct Behavior:**')) {
                            currentSection = 'correctBehavior';
                            sections.correctBehavior = line.replace(/.*\*\*Correct Behavior:\*\*\s*/, '').trim();
                        } else if (line.includes('**Possible Bug:**')) {
                            currentSection = 'possibleBug';
                            sections.possibleBug = line.replace(/.*\*\*Possible Bug:\*\*\s*/, '').trim();
                        } else if (currentSection === 'correctBehavior' && !line.includes('**Possible Bug:**')) {
                            sections.correctBehavior += ' ' + line.trim();
                        } else if (currentSection === 'possibleBug' && !line.includes('**Components to Check:**')) {
                            sections.possibleBug += ' ' + line.trim();
                        }
                    });
                    // Add to original image prompt
                    basePrompt += `Hypothesis ${index + 1}: ${sections.title}\n`;
                    basePrompt += `- Expected: ${sections.correctBehavior}\n`;
                    basePrompt += `- Bug: ${sections.possibleBug}\n`;
                    basePrompt += `- Result: ${result.originalImageResult}\n\n`;
                }
            });
            // Add final instruction for clarity
            basePrompt += "REMEMBER: Provide a SHORT and CONCISE bug report about the MOST CRITICAL confirmed bug only from the ORIGINAL image analysis.";
            console.log("Prepared bug report prompts, calling API...");
            // Call the API to generate original image summary
            const formData1 = new FormData();
            formData1.append('prompt', basePrompt);
            const response1 = await fetch('http://localhost:8001/generate-verification-summary', {
                method: 'POST',
                body: formData1
            });
            if (!response1.ok) {
                throw new Error(`Original image summary generation failed with status: ${response1.status}`);
            }
            const data1 = await response1.json();
            if (!data1.success) {
                throw new Error(data1.error || 'Failed to generate original image bug report');
            }
            // Call the API to generate annotated image summary
            const formData2 = new FormData();
            formData2.append('prompt', basePrompt);
            const response2 = await fetch('http://localhost:8001/generate-verification-summary', {
                method: 'POST',
                body: formData2
            });
            if (!response2.ok) {
                throw new Error(`Annotated image summary generation failed with status: ${response2.status}`);
            }
            const data2 = await response2.json();
            if (!data2.success) {
                throw new Error(data2.error || 'Failed to generate annotated image bug report');
            }
            // Update state variables with both reports
            setOriginalImageBugReport(data1.summary);
            setAnnotatedImageBugReport(data2.summary);
            // Also keep the traditional verification result (using the annotated image report as the primary)
            setVerificationResult(data2.summary);
            setSummaryVerification(data2.summary);
            console.log("Bug reports generation completed successfully");
        } catch (error) {
            console.error('Error generating verification summaries:', error);
            setError(`Error generating verification summaries: ${error instanceof Error ? error.message : 'Unknown error'}`);
            // Set error messages in the UI when summary generation fails
            setOriginalImageBugReport('Failed to generate bug reports');
            setAnnotatedImageBugReport('Failed to generate bug reports');
            setVerificationResult('Failed to generate bug reports');
            setSummaryVerification('Failed to generate bug reports');
        } finally{
            setStepLoading('verification', false);
        }
    };
    // Add a new function to stop the pipeline
    const stopPipeline = ()=>{
        if (abortController) {
            abortController.abort();
            console.log("Pipeline execution aborted by user");
        }
    };
    // Add this function to save all analysis data
    const saveAnalysisData = async ()=>{
        if (!hypothesisAnalysisId) {
            console.error("Cannot save analysis data: No analysis ID available");
            setError("Failed to save analysis data: No analysis ID");
            return false;
        }
        try {
            setError(null);
            console.log(`Saving analysis data with ID: ${hypothesisAnalysisId}`);
            // Prepare the data to save
            const analysisData = {
                timestamp: new Date().toISOString(),
                analysisId: hypothesisAnalysisId,
                uiDescription,
                hypotheses,
                localizationData,
                verificationResults,
                originalImageBugReport,
                annotatedImageBugReport,
                imageFileName: imageFile.name
            };
            // Call the API to save the data
            const response = await fetch(`http://localhost:8001/save-analysis-data/${hypothesisAnalysisId}`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(analysisData)
            });
            const data = await response.json();
            if (data.success) {
                console.log("Analysis data saved successfully");
                return true;
            } else {
                console.error('Error saving analysis data:', data.error);
                setError(`Failed to save analysis data: ${data.error}`);
                return false;
            }
        } catch (error) {
            console.error('Error saving analysis data:', error);
            setError(`Failed to save analysis data: ${error instanceof Error ? error.message : 'Unknown error'}`);
            return false;
        }
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "bg-white rounded-lg shadow-lg w-11/12 max-w-7xl max-h-[90vh] overflow-hidden flex flex-col",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "p-4 border-b flex justify-between items-center bg-gray-50",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                            className: "text-xl font-bold",
                            children: "UI Bug Detection Pipeline"
                        }, void 0, false, {
                            fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                            lineNumber: 1118,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            onClick: handleClose,
                            className: "text-gray-500 hover:text-gray-700",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                xmlns: "http://www.w3.org/2000/svg",
                                className: "h-6 w-6",
                                fill: "none",
                                viewBox: "0 0 24 24",
                                stroke: "currentColor",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                    strokeLinecap: "round",
                                    strokeLinejoin: "round",
                                    strokeWidth: 2,
                                    d: "M6 18L18 6M6 6l12 12"
                                }, void 0, false, {
                                    fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                    lineNumber: 1124,
                                    columnNumber: 15
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                lineNumber: 1123,
                                columnNumber: 13
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                            lineNumber: 1119,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                    lineNumber: 1117,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "px-6 pt-4",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex mb-6",
                            children: steps.map((step)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex-1 relative",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: `flex flex-col items-center ${currentStep >= step.number ? 'text-blue-600' : 'text-gray-400'}`,
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: `rounded-full h-10 w-10 flex items-center justify-center border-2 ${currentStep > step.number ? 'bg-blue-600 text-white border-blue-600' : currentStep === step.number ? 'border-blue-600 text-blue-600' : 'border-gray-300'}`,
                                                    children: currentStep > step.number ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                                        className: "w-6 h-6",
                                                        fill: "none",
                                                        stroke: "currentColor",
                                                        viewBox: "0 0 24 24",
                                                        xmlns: "http://www.w3.org/2000/svg",
                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                                            strokeLinecap: "round",
                                                            strokeLinejoin: "round",
                                                            strokeWidth: "2",
                                                            d: "M5 13l4 4L19 7"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                                            lineNumber: 1141,
                                                            columnNumber: 25
                                                        }, this)
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                                        lineNumber: 1140,
                                                        columnNumber: 23
                                                    }, this) : step.number
                                                }, void 0, false, {
                                                    fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                                    lineNumber: 1135,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "text-center mt-2",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "text-sm font-medium",
                                                            children: step.name
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                                            lineNumber: 1148,
                                                            columnNumber: 21
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "text-xs max-w-[150px] text-center",
                                                            children: step.description
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                                            lineNumber: 1149,
                                                            columnNumber: 21
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                                    lineNumber: 1147,
                                                    columnNumber: 19
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                            lineNumber: 1134,
                                            columnNumber: 17
                                        }, this),
                                        step.number < steps.length && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: `absolute top-5 w-full left-1/2 h-0.5 ${currentStep > step.number ? 'bg-blue-600' : 'bg-gray-300'}`
                                        }, void 0, false, {
                                            fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                            lineNumber: 1153,
                                            columnNumber: 19
                                        }, this)
                                    ]
                                }, step.number, true, {
                                    fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                    lineNumber: 1133,
                                    columnNumber: 15
                                }, this))
                        }, void 0, false, {
                            fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                            lineNumber: 1131,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex justify-end mb-4 space-x-2",
                            children: abortController ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                onClick: stopPipeline,
                                className: "px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700 transition-colors flex items-center space-x-2",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                        xmlns: "http://www.w3.org/2000/svg",
                                        className: "h-5 w-5 mr-1",
                                        viewBox: "0 0 20 20",
                                        fill: "currentColor",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                            fillRule: "evenodd",
                                            d: "M10 18a8 8 0 100-16 8 8 0 000 16zM8 7a1 1 0 00-1 1v4a1 1 0 001 1h4a1 1 0 001-1V8a1 1 0 00-1-1H8z",
                                            clipRule: "evenodd"
                                        }, void 0, false, {
                                            fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                            lineNumber: 1169,
                                            columnNumber: 19
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                        lineNumber: 1168,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: "Stop Pipeline"
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                        lineNumber: 1171,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                lineNumber: 1164,
                                columnNumber: 15
                            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                onClick: runCompletePipeline,
                                disabled: loadingStates.completePipeline,
                                className: "px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700 transition-colors flex items-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed",
                                children: loadingStates.completePipeline ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                            className: "animate-spin h-4 w-4 mr-2",
                                            xmlns: "http://www.w3.org/2000/svg",
                                            fill: "none",
                                            viewBox: "0 0 24 24",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                                                    className: "opacity-25",
                                                    cx: "12",
                                                    cy: "12",
                                                    r: "10",
                                                    stroke: "currentColor",
                                                    strokeWidth: "4"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                                    lineNumber: 1182,
                                                    columnNumber: 23
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                                    className: "opacity-75",
                                                    fill: "currentColor",
                                                    d: "M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                                    lineNumber: 1183,
                                                    columnNumber: 23
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                            lineNumber: 1181,
                                            columnNumber: 21
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            children: "Running Pipeline..."
                                        }, void 0, false, {
                                            fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                            lineNumber: 1185,
                                            columnNumber: 21
                                        }, this)
                                    ]
                                }, void 0, true) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                            xmlns: "http://www.w3.org/2000/svg",
                                            className: "h-5 w-5 mr-1",
                                            viewBox: "0 0 20 20",
                                            fill: "currentColor",
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                                fillRule: "evenodd",
                                                d: "M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z",
                                                clipRule: "evenodd"
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                                lineNumber: 1190,
                                                columnNumber: 23
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                            lineNumber: 1189,
                                            columnNumber: 21
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            children: "Run Complete Pipeline"
                                        }, void 0, false, {
                                            fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                            lineNumber: 1192,
                                            columnNumber: 21
                                        }, this)
                                    ]
                                }, void 0, true)
                            }, void 0, false, {
                                fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                lineNumber: 1174,
                                columnNumber: 15
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                            lineNumber: 1162,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                    lineNumber: 1130,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "p-6 flex-1 overflow-y-auto",
                    children: [
                        currentStep === 1 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "space-y-4",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex flex-col md:flex-row gap-4",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "flex-1",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                    className: "font-semibold text-lg mb-2",
                                                    children: "Screenshot"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                                    lineNumber: 1207,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "border rounded-lg overflow-hidden h-80 flex items-center justify-center bg-gray-100",
                                                    children: imageFile && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                                        src: URL.createObjectURL(imageFile),
                                                        alt: "Screenshot",
                                                        className: "max-h-full max-w-full object-contain"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                                        lineNumber: 1210,
                                                        columnNumber: 23
                                                    }, this)
                                                }, void 0, false, {
                                                    fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                                    lineNumber: 1208,
                                                    columnNumber: 19
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                            lineNumber: 1206,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "flex-1",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                    className: "font-semibold text-lg mb-2",
                                                    children: "UI Description"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                                    lineNumber: 1219,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("textarea", {
                                                    className: "w-full h-80 p-2 border rounded-lg resize-none",
                                                    placeholder: loadingStates.description ? "Generating UI description..." : "UI description will appear here...",
                                                    value: uiDescription,
                                                    onChange: (e)=>setUiDescription(e.target.value),
                                                    readOnly: loadingStates.description
                                                }, void 0, false, {
                                                    fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                                    lineNumber: 1220,
                                                    columnNumber: 19
                                                }, this),
                                                loadingStates.description && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "mt-2 text-sm text-blue-600",
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "flex items-center",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                                                className: "animate-spin -ml-1 mr-2 h-4 w-4 text-blue-600",
                                                                xmlns: "http://www.w3.org/2000/svg",
                                                                fill: "none",
                                                                viewBox: "0 0 24 24",
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                                                                        className: "opacity-25",
                                                                        cx: "12",
                                                                        cy: "12",
                                                                        r: "10",
                                                                        stroke: "currentColor",
                                                                        strokeWidth: "4"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                                                        lineNumber: 1231,
                                                                        columnNumber: 27
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                                                        className: "opacity-75",
                                                                        fill: "currentColor",
                                                                        d: "M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                                                        lineNumber: 1232,
                                                                        columnNumber: 27
                                                                    }, this)
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                                                lineNumber: 1230,
                                                                columnNumber: 25
                                                            }, this),
                                                            "Analyzing image, please wait..."
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                                        lineNumber: 1229,
                                                        columnNumber: 23
                                                    }, this)
                                                }, void 0, false, {
                                                    fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                                    lineNumber: 1228,
                                                    columnNumber: 21
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                            lineNumber: 1218,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                    lineNumber: 1205,
                                    columnNumber: 15
                                }, this),
                                !uiDescription && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    className: `px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 ${loadingStates.description ? 'opacity-50 cursor-not-allowed' : ''}`,
                                    disabled: loadingStates.description,
                                    onClick: runCompletePipeline,
                                    children: loadingStates.description ? 'Generating...' : 'Generate Description'
                                }, void 0, false, {
                                    fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                    lineNumber: 1241,
                                    columnNumber: 15
                                }, this),
                                error && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "mt-2 p-2 bg-red-100 border border-red-300 text-red-700 rounded",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "text-sm",
                                        children: error
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                        lineNumber: 1253,
                                        columnNumber: 19
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                    lineNumber: 1252,
                                    columnNumber: 17
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                            lineNumber: 1204,
                            columnNumber: 13
                        }, this),
                        currentStep === 2 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "space-y-4",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                    className: "font-semibold text-lg",
                                    children: "Generated Hypotheses"
                                }, void 0, false, {
                                    fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                    lineNumber: 1262,
                                    columnNumber: 15
                                }, this),
                                uiDescription && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "mb-4 p-3 bg-blue-50 border border-blue-100 rounded-lg",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h4", {
                                            className: "font-medium text-sm text-blue-700 mb-1",
                                            children: "UI Description:"
                                        }, void 0, false, {
                                            fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                            lineNumber: 1267,
                                            columnNumber: 19
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            className: "text-sm text-gray-700",
                                            children: uiDescription
                                        }, void 0, false, {
                                            fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                            lineNumber: 1268,
                                            columnNumber: 19
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                    lineNumber: 1266,
                                    columnNumber: 17
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "max-h-[500px] overflow-y-auto",
                                    children: loadingStates.hypotheses ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "flex items-center justify-center py-8",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                                className: "animate-spin -ml-1 mr-3 h-5 w-5 text-blue-600",
                                                xmlns: "http://www.w3.org/2000/svg",
                                                fill: "none",
                                                viewBox: "0 0 24 24",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                                                        className: "opacity-25",
                                                        cx: "12",
                                                        cy: "12",
                                                        r: "10",
                                                        stroke: "currentColor",
                                                        strokeWidth: "4"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                                        lineNumber: 1276,
                                                        columnNumber: 23
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                                        className: "opacity-75",
                                                        fill: "currentColor",
                                                        d: "M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                                        lineNumber: 1277,
                                                        columnNumber: 23
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                                lineNumber: 1275,
                                                columnNumber: 21
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                children: "Generating hypotheses..."
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                                lineNumber: 1279,
                                                columnNumber: 21
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                        lineNumber: 1274,
                                        columnNumber: 19
                                    }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "space-y-4",
                                        children: hypotheses.length > 0 ? hypotheses.map((hypothesis)=>{
                                            // Parse the hypothesis description to extract sections
                                            const sections = {
                                                title: '',
                                                correctBehavior: '',
                                                possibleBug: '',
                                                componentsToCheck: []
                                            };
                                            // Extract title (first line)
                                            const lines = hypothesis.description.split('\n');
                                            sections.title = lines[0].replace(/^###\s*\d+\.\s*/, '').trim();
                                            // Extract sections
                                            let currentSection = '';
                                            lines.forEach((line)=>{
                                                if (line.includes('**Correct Behavior:**')) {
                                                    currentSection = 'correctBehavior';
                                                    sections.correctBehavior = line.replace(/.*\*\*Correct Behavior:\*\*\s*/, '').trim();
                                                } else if (line.includes('**Possible Bug:**')) {
                                                    currentSection = 'possibleBug';
                                                    sections.possibleBug = line.replace(/.*\*\*Possible Bug:\*\*\s*/, '').trim();
                                                } else if (line.includes('**Components to Check:**')) {
                                                    currentSection = 'componentsToCheck';
                                                } else if (currentSection === 'correctBehavior' && !line.includes('**Possible Bug:**')) {
                                                    sections.correctBehavior += ' ' + line.trim();
                                                } else if (currentSection === 'possibleBug' && !line.includes('**Components to Check:**')) {
                                                    sections.possibleBug += ' ' + line.trim();
                                                } else if (currentSection === 'componentsToCheck' && line.trim().startsWith('-')) {
                                                    sections.componentsToCheck.push(line.trim().replace(/^-\s*/, ''));
                                                }
                                            });
                                            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "p-4 border rounded-lg shadow-sm border-gray-200 hover:border-gray-300 hover:bg-gray-50",
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "flex-1",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h4", {
                                                            className: "font-medium text-base mb-2 text-blue-800",
                                                            children: [
                                                                hypothesis.id,
                                                                ". ",
                                                                sections.title || `Hypothesis ${hypothesis.id}`
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                                            lineNumber: 1323,
                                                            columnNumber: 31
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "space-y-3 text-sm",
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                    children: [
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h5", {
                                                                            className: "font-semibold text-gray-700 mb-1",
                                                                            children: "Correct Behavior:"
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                                                            lineNumber: 1329,
                                                                            columnNumber: 35
                                                                        }, this),
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                            className: "text-gray-700 ml-2",
                                                                            children: sections.correctBehavior
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                                                            lineNumber: 1330,
                                                                            columnNumber: 35
                                                                        }, this)
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                                                    lineNumber: 1328,
                                                                    columnNumber: 33
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                    children: [
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h5", {
                                                                            className: "font-semibold text-gray-700 mb-1",
                                                                            children: "Possible Bug:"
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                                                            lineNumber: 1334,
                                                                            columnNumber: 35
                                                                        }, this),
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                            className: "text-gray-700 ml-2",
                                                                            children: sections.possibleBug
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                                                            lineNumber: 1335,
                                                                            columnNumber: 35
                                                                        }, this)
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                                                    lineNumber: 1333,
                                                                    columnNumber: 33
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                    children: [
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h5", {
                                                                            className: "font-semibold text-gray-700 mb-1",
                                                                            children: "Components to Check:"
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                                                            lineNumber: 1339,
                                                                            columnNumber: 35
                                                                        }, this),
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                                                                            className: "list-disc ml-6 space-y-1 text-gray-700",
                                                                            children: sections.componentsToCheck.length > 0 ? sections.componentsToCheck.map((component, idx)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                                                    children: component
                                                                                }, idx, false, {
                                                                                    fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                                                                    lineNumber: 1343,
                                                                                    columnNumber: 41
                                                                                }, this)) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                                                className: "text-gray-500 italic",
                                                                                children: "No components listed"
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                                                                lineNumber: 1346,
                                                                                columnNumber: 39
                                                                            }, this)
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                                                            lineNumber: 1340,
                                                                            columnNumber: 35
                                                                        }, this)
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                                                    lineNumber: 1338,
                                                                    columnNumber: 33
                                                                }, this)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                                            lineNumber: 1327,
                                                            columnNumber: 31
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                                    lineNumber: 1322,
                                                    columnNumber: 29
                                                }, this)
                                            }, hypothesis.id, false, {
                                                fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                                lineNumber: 1318,
                                                columnNumber: 27
                                            }, this);
                                        }) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "text-center py-8 text-gray-500",
                                            children: "No hypotheses generated yet. Click the button below to generate."
                                        }, void 0, false, {
                                            fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                            lineNumber: 1356,
                                            columnNumber: 23
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                        lineNumber: 1282,
                                        columnNumber: 19
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                    lineNumber: 1272,
                                    columnNumber: 15
                                }, this),
                                hypotheses.length === 0 && !loadingStates.hypotheses && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    className: "px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors",
                                    disabled: !uiDescription.trim(),
                                    onClick: runCompletePipeline,
                                    children: "Generate Hypotheses"
                                }, void 0, false, {
                                    fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                    lineNumber: 1366,
                                    columnNumber: 15
                                }, this),
                                hypotheses.length === 0 && loadingStates.hypotheses && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "text-sm text-blue-600 italic",
                                    children: "Generating hypotheses..."
                                }, void 0, false, {
                                    fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                    lineNumber: 1376,
                                    columnNumber: 17
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                            lineNumber: 1261,
                            columnNumber: 13
                        }, this),
                        currentStep === 3 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "space-y-4",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex flex-col md:flex-row gap-4",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "flex-1 md:w-2/5 md:flex-none",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                    className: "font-semibold text-lg mb-2",
                                                    children: "Hypotheses"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                                    lineNumber: 1388,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "border rounded-lg p-4 h-96 overflow-y-auto",
                                                    children: hypotheses.length > 0 ? hypotheses.map((hypothesis)=>{
                                                        // Parse the hypothesis description to extract sections
                                                        const sections = {
                                                            title: '',
                                                            correctBehavior: '',
                                                            possibleBug: '',
                                                            componentsToCheck: []
                                                        };
                                                        // Extract title (first line)
                                                        const lines = hypothesis.description.split('\n');
                                                        sections.title = lines[0].replace(/^###\s*\d+\.\s*/, '').trim();
                                                        // Extract sections
                                                        let currentSection = '';
                                                        lines.forEach((line)=>{
                                                            if (line.includes('**Correct Behavior:**')) {
                                                                currentSection = 'correctBehavior';
                                                                sections.correctBehavior = line.replace(/.*\*\*Correct Behavior:\*\*\s*/, '').trim();
                                                            } else if (line.includes('**Possible Bug:**')) {
                                                                currentSection = 'possibleBug';
                                                                sections.possibleBug = line.replace(/.*\*\*Possible Bug:\*\*\s*/, '').trim();
                                                            } else if (line.includes('**Components to Check:**')) {
                                                                currentSection = 'componentsToCheck';
                                                            } else if (currentSection === 'correctBehavior' && !line.includes('**Possible Bug:**')) {
                                                                sections.correctBehavior += ' ' + line.trim();
                                                            } else if (currentSection === 'possibleBug' && !line.includes('**Components to Check:**')) {
                                                                sections.possibleBug += ' ' + line.trim();
                                                            } else if (currentSection === 'componentsToCheck' && line.trim().startsWith('-')) {
                                                                sections.componentsToCheck.push(line.trim().replace(/^-\s*/, ''));
                                                            }
                                                        });
                                                        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: `p-3 border rounded-lg cursor-pointer transition-colors ${selectedHypothesisId === hypothesis.id ? 'border-blue-500 bg-blue-50' : 'border-blue-200 hover:border-blue-300 hover:bg-blue-50'}`,
                                                            onClick: ()=>setSelectedHypothesisId(hypothesis.id),
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h4", {
                                                                    className: "font-medium text-base mb-2 text-blue-800",
                                                                    children: [
                                                                        hypothesis.id,
                                                                        ". ",
                                                                        sections.title || `Hypothesis ${hypothesis.id}`
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                                                    lineNumber: 1434,
                                                                    columnNumber: 31
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                    className: "space-y-2 text-sm",
                                                                    children: [
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                            children: [
                                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h5", {
                                                                                    className: "font-semibold text-gray-700 mb-1",
                                                                                    children: "Correct Behavior:"
                                                                                }, void 0, false, {
                                                                                    fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                                                                    lineNumber: 1440,
                                                                                    columnNumber: 33
                                                                                }, this),
                                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                                    className: "text-gray-700 ml-2",
                                                                                    children: sections.correctBehavior
                                                                                }, void 0, false, {
                                                                                    fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                                                                    lineNumber: 1441,
                                                                                    columnNumber: 33
                                                                                }, this)
                                                                            ]
                                                                        }, void 0, true, {
                                                                            fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                                                            lineNumber: 1439,
                                                                            columnNumber: 33
                                                                        }, this),
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                            children: [
                                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h5", {
                                                                                    className: "font-semibold text-gray-700 mb-1",
                                                                                    children: "Possible Bug:"
                                                                                }, void 0, false, {
                                                                                    fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                                                                    lineNumber: 1445,
                                                                                    columnNumber: 33
                                                                                }, this),
                                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                                    className: "text-gray-700 ml-2",
                                                                                    children: sections.possibleBug
                                                                                }, void 0, false, {
                                                                                    fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                                                                    lineNumber: 1446,
                                                                                    columnNumber: 33
                                                                                }, this)
                                                                            ]
                                                                        }, void 0, true, {
                                                                            fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                                                            lineNumber: 1444,
                                                                            columnNumber: 33
                                                                        }, this)
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                                                    lineNumber: 1438,
                                                                    columnNumber: 31
                                                                }, this)
                                                            ]
                                                        }, hypothesis.id, true, {
                                                            fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                                            lineNumber: 1425,
                                                            columnNumber: 27
                                                        }, this);
                                                    }) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "text-center py-8 text-gray-500",
                                                        children: "No hypotheses selected. Go back to select hypotheses."
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                                        lineNumber: 1453,
                                                        columnNumber: 23
                                                    }, this)
                                                }, void 0, false, {
                                                    fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                                    lineNumber: 1389,
                                                    columnNumber: 19
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                            lineNumber: 1387,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "flex-1 md:w-3/5 md:flex-none",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                    className: "font-semibold text-lg mb-2",
                                                    children: "Localization Visualization"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                                    lineNumber: 1460,
                                                    columnNumber: 19
                                                }, this),
                                                loadingStates.localization ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "border rounded-lg overflow-hidden h-96 flex items-center justify-center bg-gray-100",
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "flex flex-col items-center justify-center",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "animate-spin rounded-full h-12 w-12 border-b-2 border-blue-700 mb-4"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                                                lineNumber: 1465,
                                                                columnNumber: 25
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                className: "text-gray-600",
                                                                children: "Generating localization data..."
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                                                lineNumber: 1466,
                                                                columnNumber: 25
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                                        lineNumber: 1464,
                                                        columnNumber: 23
                                                    }, this)
                                                }, void 0, false, {
                                                    fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                                    lineNumber: 1463,
                                                    columnNumber: 21
                                                }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "h-96 flex flex-col",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "border rounded-lg overflow-hidden flex-1 flex items-center justify-center bg-gray-100 relative",
                                                            children: [
                                                                localizationData.hypotheses.length > 0 && selectedHypothesisId !== null ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                                                    src: `http://localhost:8001${viewMode === 'heatmap' ? localizationData.hypotheses.find((h)=>h.id === selectedHypothesisId)?.boxes_path : localizationData.hypotheses.find((h)=>h.id === selectedHypothesisId)?.boxes_only_path}`,
                                                                    alt: `${viewMode === 'heatmap' ? 'Heatmap' : 'Boxes only'} for hypothesis ${selectedHypothesisId}`,
                                                                    className: "max-h-full max-w-full object-contain"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                                                    lineNumber: 1474,
                                                                    columnNumber: 27
                                                                }, this) : imageFile ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                                                    src: URL.createObjectURL(imageFile),
                                                                    alt: "Screenshot",
                                                                    className: "max-h-full max-w-full object-contain"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                                                    lineNumber: 1484,
                                                                    columnNumber: 23
                                                                }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                    className: "text-gray-400",
                                                                    children: "No image available"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                                                    lineNumber: 1490,
                                                                    columnNumber: 27
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                    className: "absolute bottom-1 right-1 bg-black bg-opacity-70 text-white text-xs px-1 rounded",
                                                                    children: viewMode === 'heatmap' ? 'Heatmap View' : 'Boxes Only View'
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                                                    lineNumber: 1492,
                                                                    columnNumber: 25
                                                                }, this)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                                            lineNumber: 1472,
                                                            columnNumber: 23
                                                        }, this),
                                                        localizationData.hypotheses.length > 0 && selectedHypothesisId !== null && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "flex justify-center space-x-4 mt-2",
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                                    className: `px-3 py-1 text-sm rounded transition-colors ${viewMode === 'heatmap' ? 'bg-blue-600 text-white' : 'border border-blue-600 text-blue-600 hover:bg-blue-50'}`,
                                                                    onClick: ()=>setViewMode('heatmap'),
                                                                    children: "Heatmap View"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                                                    lineNumber: 1500,
                                                                    columnNumber: 27
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                                    className: `px-3 py-1 text-sm rounded transition-colors ${viewMode === 'boxes-only' ? 'bg-blue-600 text-white' : 'border border-blue-600 text-blue-600 hover:bg-blue-50'}`,
                                                                    onClick: ()=>setViewMode('boxes-only'),
                                                                    children: "Boxes Only View"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                                                    lineNumber: 1510,
                                                                    columnNumber: 27
                                                                }, this)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                                            lineNumber: 1499,
                                                            columnNumber: 25
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                                    lineNumber: 1470,
                                                    columnNumber: 21
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                            lineNumber: 1459,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                    lineNumber: 1386,
                                    columnNumber: 15
                                }, this),
                                localizationData.hypotheses.length === 0 && !loadingStates.localization && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    className: "px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors",
                                    disabled: hypotheses.length === 0 || !hypothesisAnalysisId,
                                    onClick: runCompletePipeline,
                                    children: "Generate Localization"
                                }, void 0, false, {
                                    fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                    lineNumber: 1529,
                                    columnNumber: 17
                                }, this),
                                localizationData.hypotheses.length === 0 && loadingStates.localization && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "text-sm text-blue-600 italic",
                                    children: "Generating localization data..."
                                }, void 0, false, {
                                    fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                    lineNumber: 1539,
                                    columnNumber: 17
                                }, this),
                                error && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "mt-2 p-2 bg-red-100 border border-red-300 text-red-700 rounded",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "text-sm",
                                        children: error
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                        lineNumber: 1547,
                                        columnNumber: 19
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                    lineNumber: 1546,
                                    columnNumber: 17
                                }, this),
                                localizationData.hypotheses.length > 0 && selectedHypothesisId !== null && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "mt-4",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                            className: "font-semibold text-lg mb-2",
                                            children: "High Attention Components"
                                        }, void 0, false, {
                                            fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                            lineNumber: 1553,
                                            columnNumber: 19
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "border rounded-lg p-4 overflow-y-auto max-h-60",
                                            children: localizationData.hypotheses.find((h)=>h.id === selectedHypothesisId)?.high_attention_components.length ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "space-y-2",
                                                children: localizationData.hypotheses.find((h)=>h.id === selectedHypothesisId)?.high_attention_components.sort((a, b)=>b.attention - a.attention).map((component, index)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "p-2 border border-gray-200 rounded-lg flex items-center",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "flex-1",
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                        className: "text-sm font-medium",
                                                                        children: component.component.content || "Unnamed Component"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                                                        lineNumber: 1566,
                                                                        columnNumber: 33
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                        className: "text-xs text-gray-500",
                                                                        children: [
                                                                            "Attention Score: ",
                                                                            (component.attention * 100).toFixed(1),
                                                                            "%",
                                                                            component.proximity_match && ` (Proximity match: ${component.distance?.toFixed(1)}px)`
                                                                        ]
                                                                    }, void 0, true, {
                                                                        fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                                                        lineNumber: 1569,
                                                                        columnNumber: 33
                                                                    }, this)
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                                                lineNumber: 1565,
                                                                columnNumber: 31
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: `w-3 h-3 rounded-full ${component.type === 'direct_match' ? 'bg-green-500' : 'bg-orange-500'}`,
                                                                title: component.type === 'direct_match' ? 'Direct match' : 'Proximity match'
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                                                lineNumber: 1574,
                                                                columnNumber: 31
                                                            }, this)
                                                        ]
                                                    }, index, true, {
                                                        fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                                        lineNumber: 1564,
                                                        columnNumber: 29
                                                    }, this))
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                                lineNumber: 1558,
                                                columnNumber: 23
                                            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "text-center py-4 text-gray-500",
                                                children: "No high attention components found for this hypothesis."
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                                lineNumber: 1585,
                                                columnNumber: 23
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                            lineNumber: 1554,
                                            columnNumber: 19
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                    lineNumber: 1552,
                                    columnNumber: 17
                                }, this),
                                localizationData.labeled_image_path && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex justify-end",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        className: "px-4 py-2 border border-blue-600 text-blue-600 rounded hover:bg-blue-50 transition-colors",
                                        onClick: ()=>{
                                            window.open(`http://localhost:8001${localizationData.labeled_image_path}`, '_blank');
                                        },
                                        children: "View All UI Components"
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                        lineNumber: 1595,
                                        columnNumber: 17
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                    lineNumber: 1594,
                                    columnNumber: 17
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                            lineNumber: 1385,
                            columnNumber: 13
                        }, this),
                        currentStep === 4 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "space-y-4",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex flex-col gap-4",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "border rounded-lg p-4 bg-gray-50",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                    className: "font-semibold text-lg mb-2",
                                                    children: "Hypotheses to Verify"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                                    lineNumber: 1614,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2",
                                                    children: hypotheses.map((hypothesis)=>{
                                                        // Extract hypothesis title
                                                        const lines = hypothesis.description.split('\n');
                                                        const title = lines[0].replace(/^###\s*\d+\.\s*/, '').trim();
                                                        const isVerified = verificationResults.some((r)=>r.hypothesisId === hypothesis.id);
                                                        const isInProgress = verificationInProgress === hypothesis.id;
                                                        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: `p-3 border rounded-lg transition-colors ${isVerified ? 'border-green-500 bg-green-50' : isInProgress ? 'border-blue-500 bg-blue-50' : 'border-gray-300 hover:border-gray-400'}`,
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                    className: "flex justify-between items-start mb-2",
                                                                    children: [
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h4", {
                                                                            className: "font-medium text-sm text-gray-800",
                                                                            children: [
                                                                                hypothesis.id,
                                                                                ". ",
                                                                                title
                                                                            ]
                                                                        }, void 0, true, {
                                                                            fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                                                            lineNumber: 1636,
                                                                            columnNumber: 29
                                                                        }, this),
                                                                        isVerified && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                            className: "text-xs bg-green-500 text-white px-1.5 py-0.5 rounded-full",
                                                                            children: "Verified"
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                                                            lineNumber: 1640,
                                                                            columnNumber: 31
                                                                        }, this)
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                                                    lineNumber: 1635,
                                                                    columnNumber: 27
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                    className: "flex space-x-2",
                                                                    children: [
                                                                        isInProgress ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                            className: "px-2 py-1 text-xs rounded bg-gray-300 text-gray-600 flex items-center",
                                                                            children: [
                                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                                                                    className: "animate-spin mr-1 h-3 w-3",
                                                                                    xmlns: "http://www.w3.org/2000/svg",
                                                                                    fill: "none",
                                                                                    viewBox: "0 0 24 24",
                                                                                    children: [
                                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                                                                                            className: "opacity-25",
                                                                                            cx: "12",
                                                                                            cy: "12",
                                                                                            r: "10",
                                                                                            stroke: "currentColor",
                                                                                            strokeWidth: "4"
                                                                                        }, void 0, false, {
                                                                                            fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                                                                            lineNumber: 1651,
                                                                                            columnNumber: 37
                                                                                        }, this),
                                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                                                                            className: "opacity-75",
                                                                                            fill: "currentColor",
                                                                                            d: "M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                                                                                        }, void 0, false, {
                                                                                            fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                                                                            lineNumber: 1652,
                                                                                            columnNumber: 37
                                                                                        }, this)
                                                                                    ]
                                                                                }, void 0, true, {
                                                                                    fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                                                                    lineNumber: 1650,
                                                                                    columnNumber: 35
                                                                                }, this),
                                                                                "Verifying..."
                                                                            ]
                                                                        }, void 0, true, {
                                                                            fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                                                            lineNumber: 1649,
                                                                            columnNumber: 33
                                                                        }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                                            className: "px-2 py-1 text-xs rounded transition-colors bg-blue-600 text-white hover:bg-blue-700",
                                                                            onClick: ()=>verifyHypothesis(hypothesis.id),
                                                                            children: isVerified ? 'Re-verify' : 'Verify'
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                                                            lineNumber: 1658,
                                                                            columnNumber: 33
                                                                        }, this),
                                                                        isVerified && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                                            className: "px-2 py-1 text-xs rounded bg-gray-200 text-gray-700 hover:bg-gray-300 transition-colors",
                                                                            onClick: ()=>setSelectedVerificationHypothesis(hypothesis.id),
                                                                            children: "View Results"
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                                                            lineNumber: 1668,
                                                                            columnNumber: 31
                                                                        }, this)
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                                                    lineNumber: 1646,
                                                                    columnNumber: 27
                                                                }, this)
                                                            ]
                                                        }, hypothesis.id, true, {
                                                            fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                                            lineNumber: 1625,
                                                            columnNumber: 25
                                                        }, this);
                                                    })
                                                }, void 0, false, {
                                                    fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                                    lineNumber: 1615,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "mt-4 flex justify-between",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                            className: "px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center",
                                                            disabled: loadingStates.verification || verificationInProgress !== null || hypotheses.length === 0,
                                                            onClick: async ()=>{
                                                                // Set verification loading state
                                                                setStepLoading('verification', true);
                                                                setError(null);
                                                                try {
                                                                    // Process all hypotheses one by one
                                                                    for (const hypothesis of hypotheses){
                                                                        // Skip already verified hypotheses to save time
                                                                        if (!verificationResults.some((r)=>r.hypothesisId === hypothesis.id)) {
                                                                            await verifyHypothesis(hypothesis.id);
                                                                            // Add a small delay between verifications to prevent overwhelming the server
                                                                            await new Promise((resolve)=>setTimeout(resolve, 500));
                                                                        }
                                                                    }
                                                                    // Ensure verification in progress is cleared
                                                                    setVerificationInProgress(null);
                                                                    // After all hypotheses are verified, select the first one for display if none is selected
                                                                    if (verificationResults.length > 0 && selectedVerificationHypothesis === null) {
                                                                        setSelectedVerificationHypothesis(verificationResults[0].hypothesisId);
                                                                    }
                                                                } catch (error) {
                                                                    console.error('Error verifying all hypotheses:', error);
                                                                    setError(`Error verifying all hypotheses: ${error instanceof Error ? error.message : 'Unknown error'}`);
                                                                    // Ensure verification in progress is cleared in case of error
                                                                    setVerificationInProgress(null);
                                                                } finally{
                                                                    // Always reset the loading state when done
                                                                    setStepLoading('verification', false);
                                                                }
                                                            },
                                                            children: loadingStates.verification ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "flex items-center",
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                                                        className: "animate-spin mr-2 h-4 w-4",
                                                                        xmlns: "http://www.w3.org/2000/svg",
                                                                        fill: "none",
                                                                        viewBox: "0 0 24 24",
                                                                        children: [
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                                                                                className: "opacity-25",
                                                                                cx: "12",
                                                                                cy: "12",
                                                                                r: "10",
                                                                                stroke: "currentColor",
                                                                                strokeWidth: "4"
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                                                                lineNumber: 1724,
                                                                                columnNumber: 29
                                                                            }, this),
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                                                                className: "opacity-75",
                                                                                fill: "currentColor",
                                                                                d: "M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                                                                lineNumber: 1725,
                                                                                columnNumber: 29
                                                                            }, this)
                                                                        ]
                                                                    }, void 0, true, {
                                                                        fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                                                        lineNumber: 1723,
                                                                        columnNumber: 27
                                                                    }, this),
                                                                    "Verifying All Hypotheses..."
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                                                lineNumber: 1722,
                                                                columnNumber: 25
                                                            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                                                        xmlns: "http://www.w3.org/2000/svg",
                                                                        className: "h-5 w-5 mr-1",
                                                                        viewBox: "0 0 20 20",
                                                                        fill: "currentColor",
                                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                                                            fillRule: "evenodd",
                                                                            d: "M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z",
                                                                            clipRule: "evenodd"
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                                                            lineNumber: 1732,
                                                                            columnNumber: 29
                                                                        }, this)
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                                                        lineNumber: 1731,
                                                                        columnNumber: 27
                                                                    }, this),
                                                                    "Verify All Hypotheses"
                                                                ]
                                                            }, void 0, true)
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                                            lineNumber: 1684,
                                                            columnNumber: 21
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                            className: "px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed",
                                                            disabled: loadingStates.verification || verificationResults.length === 0,
                                                            onClick: generateVerificationSummary,
                                                            children: loadingStates.verification ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "flex items-center",
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                                                        className: "animate-spin mr-2 h-4 w-4",
                                                                        xmlns: "http://www.w3.org/2000/svg",
                                                                        fill: "none",
                                                                        viewBox: "0 0 24 24",
                                                                        children: [
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                                                                                className: "opacity-25",
                                                                                cx: "12",
                                                                                cy: "12",
                                                                                r: "10",
                                                                                stroke: "currentColor",
                                                                                strokeWidth: "4"
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                                                                lineNumber: 1747,
                                                                                columnNumber: 29
                                                                            }, this),
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                                                                className: "opacity-75",
                                                                                fill: "currentColor",
                                                                                d: "M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                                                                lineNumber: 1748,
                                                                                columnNumber: 29
                                                                            }, this)
                                                                        ]
                                                                    }, void 0, true, {
                                                                        fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                                                        lineNumber: 1746,
                                                                        columnNumber: 27
                                                                    }, this),
                                                                    "Generating Bug Reports..."
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                                                lineNumber: 1745,
                                                                columnNumber: 25
                                                            }, this) : 'Generate Bug Reports'
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                                            lineNumber: 1739,
                                                            columnNumber: 21
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                                    lineNumber: 1682,
                                                    columnNumber: 19
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                            lineNumber: 1613,
                                            columnNumber: 17
                                        }, this),
                                        selectedVerificationHypothesis !== null && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "border rounded-lg p-4",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                    className: "font-semibold text-lg mb-4",
                                                    children: "Verification Results"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                                    lineNumber: 1760,
                                                    columnNumber: 21
                                                }, this),
                                                verificationResults.filter((r)=>r.hypothesisId === selectedVerificationHypothesis).map((result)=>{
                                                    const hypothesis = hypotheses.find((h)=>h.id === result.hypothesisId);
                                                    if (!hypothesis) return null;
                                                    // Extract hypothesis details
                                                    const lines = hypothesis.description.split('\n');
                                                    const title = lines[0].replace(/^###\s*\d+\.\s*/, '').trim();
                                                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "space-y-4",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h4", {
                                                                className: "font-medium text-base border-b pb-2",
                                                                children: [
                                                                    "Hypothesis ",
                                                                    result.hypothesisId,
                                                                    ": ",
                                                                    title
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                                                lineNumber: 1772,
                                                                columnNumber: 27
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "grid grid-cols-1 lg:grid-cols-2 gap-4",
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                        className: "border rounded-lg p-3 bg-gray-50",
                                                                        children: [
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h5", {
                                                                                className: "font-medium text-sm mb-2 text-blue-800",
                                                                                children: "Verification with Original Image"
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                                                                lineNumber: 1779,
                                                                                columnNumber: 31
                                                                            }, this),
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                                className: "max-h-60 overflow-y-auto p-2 bg-white border rounded",
                                                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                                    className: "text-sm text-gray-700 whitespace-pre-line",
                                                                                    children: result.originalImageResult
                                                                                }, void 0, false, {
                                                                                    fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                                                                    lineNumber: 1783,
                                                                                    columnNumber: 33
                                                                                }, this)
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                                                                lineNumber: 1782,
                                                                                columnNumber: 31
                                                                            }, this)
                                                                        ]
                                                                    }, void 0, true, {
                                                                        fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                                                        lineNumber: 1778,
                                                                        columnNumber: 29
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                        className: "border rounded-lg p-3 bg-gray-50",
                                                                        children: [
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h5", {
                                                                                className: "font-medium text-sm mb-2 text-blue-800",
                                                                                children: "Verification with Annotated Image"
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                                                                lineNumber: 1789,
                                                                                columnNumber: 31
                                                                            }, this),
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                                className: "max-h-60 overflow-y-auto p-2 bg-white border rounded",
                                                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                                    className: "text-sm text-gray-700 whitespace-pre-line",
                                                                                    children: result.annotatedImageResult
                                                                                }, void 0, false, {
                                                                                    fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                                                                    lineNumber: 1793,
                                                                                    columnNumber: 33
                                                                                }, this)
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                                                                lineNumber: 1792,
                                                                                columnNumber: 31
                                                                            }, this)
                                                                        ]
                                                                    }, void 0, true, {
                                                                        fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                                                        lineNumber: 1788,
                                                                        columnNumber: 29
                                                                    }, this)
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                                                lineNumber: 1776,
                                                                columnNumber: 27
                                                            }, this)
                                                        ]
                                                    }, result.hypothesisId, true, {
                                                        fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                                        lineNumber: 1771,
                                                        columnNumber: 25
                                                    }, this);
                                                })
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                            lineNumber: 1759,
                                            columnNumber: 19
                                        }, this),
                                        (originalImageBugReport || annotatedImageBugReport) && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "border rounded-lg p-4 bg-blue-50",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                    className: "font-semibold text-lg mb-2 text-blue-800",
                                                    children: "Bug Reports"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                                    lineNumber: 1819,
                                                    columnNumber: 21
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "grid grid-cols-1 lg:grid-cols-2 gap-4",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "border rounded-lg p-3 bg-gray-50",
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h5", {
                                                                    className: "font-medium text-sm mb-2 text-blue-800",
                                                                    children: "Bug Report from Original Image Analysis"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                                                    lineNumber: 1824,
                                                                    columnNumber: 25
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                    className: "p-3 bg-white border border-blue-200 rounded-lg",
                                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                        className: "text-sm text-gray-700 whitespace-pre-line",
                                                                        children: originalImageBugReport
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                                                        lineNumber: 1828,
                                                                        columnNumber: 27
                                                                    }, this)
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                                                    lineNumber: 1827,
                                                                    columnNumber: 25
                                                                }, this)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                                            lineNumber: 1823,
                                                            columnNumber: 23
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "border rounded-lg p-3 bg-gray-50",
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h5", {
                                                                    className: "font-medium text-sm mb-2 text-blue-800",
                                                                    children: "Bug Report from Annotated Image Analysis"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                                                    lineNumber: 1834,
                                                                    columnNumber: 25
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                    className: "p-3 bg-white border border-blue-200 rounded-lg",
                                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                        className: "text-sm text-gray-700 whitespace-pre-line",
                                                                        children: annotatedImageBugReport
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                                                        lineNumber: 1838,
                                                                        columnNumber: 27
                                                                    }, this)
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                                                    lineNumber: 1837,
                                                                    columnNumber: 25
                                                                }, this)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                                            lineNumber: 1833,
                                                            columnNumber: 23
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                                    lineNumber: 1821,
                                                    columnNumber: 21
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "mt-2 text-xs text-gray-500 italic",
                                                    children: "Compare these concise reports to see how localization affects bug detection"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                                    lineNumber: 1843,
                                                    columnNumber: 21
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                            lineNumber: 1818,
                                            columnNumber: 19
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                    lineNumber: 1611,
                                    columnNumber: 15
                                }, this),
                                error && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "mt-2 p-2 bg-red-100 border border-red-300 text-red-700 rounded",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "text-sm",
                                        children: error
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                        lineNumber: 1853,
                                        columnNumber: 19
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                    lineNumber: 1852,
                                    columnNumber: 17
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                            lineNumber: 1610,
                            columnNumber: 13
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                    lineNumber: 1201,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "p-4 border-t bg-gray-50 flex justify-between",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            onClick: handlePrevStep,
                            className: "px-4 py-2 border rounded transition-colors disabled:text-gray-400 disabled:border-gray-200 disabled:cursor-not-allowed text-gray-700 border-gray-300 hover:bg-gray-100",
                            disabled: currentStep === 1,
                            children: "Previous"
                        }, void 0, false, {
                            fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                            lineNumber: 1862,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "text-sm text-gray-500",
                            children: [
                                "Step ",
                                currentStep,
                                " of 4"
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                            lineNumber: 1870,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            onClick: handleNextStep,
                            disabled: currentStep === 1 && !uiDescription.trim() || currentStep === 2 && hypotheses.length === 0,
                            className: "px-4 py-2 rounded transition-colors disabled:opacity-50 disabled:cursor-not-allowed bg-blue-600 text-white hover:bg-blue-700",
                            children: currentStep === 4 ? 'Finish' : 'Next'
                        }, void 0, false, {
                            fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                            lineNumber: 1874,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                    lineNumber: 1861,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
            lineNumber: 1116,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
        lineNumber: 1115,
        columnNumber: 5
    }, this);
};
_s(BugDetectionPipeline, "8wOUuUtsPYA2xvJ9i4GxcHbcVEw=");
_c = BugDetectionPipeline;
const loadAnalysisData = async (analysisId)=>{
    try {
        console.log(`Loading analysis data with ID: ${analysisId}`);
        // Call the API to load the data
        const response = await fetch(`http://localhost:8001/load-analysis-data/${analysisId}`);
        if (!response.ok) {
            throw new Error(`Failed to load analysis data: Server returned ${response.status}`);
        }
        const data = await response.json();
        if (data.success) {
            console.log("Analysis data loaded successfully");
            return data.analysisData;
        } else {
            console.error('Error loading analysis data:', data.error);
            throw new Error(`Failed to load analysis data: ${data.error}`);
        }
    } catch (error) {
        console.error('Error loading analysis data:', error);
        throw new Error(`Failed to load analysis data: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
};
const __TURBOPACK__default__export__ = BugDetectionPipeline;
var _c;
__turbopack_refresh__.register(_c, "BugDetectionPipeline");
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
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$components$2f$BugDetectionPipeline$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_import__("[project]/src/app/components/BugDetectionPipeline.tsx [app-client] (ecmascript)");
;
var _s = __turbopack_refresh__.signature();
'use client';
;
;
;
// Dynamically import the HeatmapViewer component to avoid SSR issues
const HeatmapViewer = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$shared$2f$lib$2f$app$2d$dynamic$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(_c = ()=>__turbopack_require__("[project]/src/app/components/HeatmapViewer.tsx [app-client] (ecmascript, async loader)")(__turbopack_import__), {
    loadableGenerated: {
        modules: [
            "src/app/components/ImageAnnotator.tsx -> " + "./HeatmapViewer"
        ]
    },
    ssr: false
});
_c1 = HeatmapViewer;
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
*/ const ImageAnnotator = ({ image, onAnnotationsUpdate, onReset, onOpenHeatmap })=>{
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
    // Add state for heatmap generation
    const [isGeneratingHeatmap, setIsGeneratingHeatmap] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    // Add state for bug detection pipeline
    const [showBugDetector, setShowBugDetector] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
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
    const [isParsedSentences, setIsParsedSentences] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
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
                        accuracyEval: null,
                        isParsedSentences: false
                    };
                    newMap.set(imageId, {
                        ...existingData,
                        analysis: newAnalysis,
                        accuracyEval: newAccuracyEval,
                        analysisId: data.analysis_id || null,
                        modelUsed: newModelUsed,
                        isParsedSentences: false // Reset isParsedSentences when analyzing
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
    const handleHeatmapClick = ()=>{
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
    // Add a function to update isParsedSentences both locally and in the map
    const updateIsParsedSentences = (value)=>{
        setIsParsedSentences(value);
        // Update the value in the map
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
                isParsedSentences: value
            });
            return newMap;
        });
    };
    // Handle opening the bug detector pipeline
    const handleOpenBugDetector = ()=>{
        setShowBugDetector(true);
    };
    // Handle closing the bug detector pipeline
    const handleCloseBugDetector = ()=>{
        setShowBugDetector(false);
    };
    // Handle saving bug detector state
    const handleBugDetectorStateChange = (state)=>{
        // Save the state in the image data map
        const imageId = image.id?.toString() || '';
        setImageDataMap((prev)=>{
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
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "flex gap-4 w-full relative",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("style", {
                children: pulseAnimation
            }, void 0, false, {
                fileName: "[project]/src/app/components/ImageAnnotator.tsx",
                lineNumber: 1097,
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
                            lineNumber: 1103,
                            columnNumber: 12
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "text-lg font-medium text-gray-700",
                            children: "Analyzing image..."
                        }, void 0, false, {
                            fileName: "[project]/src/app/components/ImageAnnotator.tsx",
                            lineNumber: 1104,
                            columnNumber: 12
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/app/components/ImageAnnotator.tsx",
                    lineNumber: 1102,
                    columnNumber: 10
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/app/components/ImageAnnotator.tsx",
                lineNumber: 1101,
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
                                lineNumber: 1115,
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
                                        lineNumber: 1118,
                                        columnNumber: 16
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "text-sm text-gray-600",
                                                children: "Evaluation Result:"
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/components/ImageAnnotator.tsx",
                                                lineNumber: 1124,
                                                columnNumber: 18
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "text-base font-medium mt-1",
                                                children: accuracyEval.evaluation === 'yes' ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "text-green-600",
                                                    children: "Match found"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/app/components/ImageAnnotator.tsx",
                                                    lineNumber: 1127,
                                                    columnNumber: 22
                                                }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "text-red-600",
                                                    children: "No match found"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/app/components/ImageAnnotator.tsx",
                                                    lineNumber: 1129,
                                                    columnNumber: 22
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/components/ImageAnnotator.tsx",
                                                lineNumber: 1125,
                                                columnNumber: 18
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/app/components/ImageAnnotator.tsx",
                                        lineNumber: 1123,
                                        columnNumber: 16
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "text-sm text-gray-600",
                                                children: "Ground Truth:"
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/components/ImageAnnotator.tsx",
                                                lineNumber: 1134,
                                                columnNumber: 18
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "text-base text-gray-800 mt-1",
                                                children: groundTruth
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/components/ImageAnnotator.tsx",
                                                lineNumber: 1135,
                                                columnNumber: 18
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/app/components/ImageAnnotator.tsx",
                                        lineNumber: 1133,
                                        columnNumber: 16
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/components/ImageAnnotator.tsx",
                                lineNumber: 1117,
                                columnNumber: 14
                            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "text-base text-gray-600 italic",
                                children: accuracyEval.message || 'No evaluation available'
                            }, void 0, false, {
                                fileName: "[project]/src/app/components/ImageAnnotator.tsx",
                                lineNumber: 1139,
                                columnNumber: 14
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/components/ImageAnnotator.tsx",
                        lineNumber: 1114,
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
                                        lineNumber: 1149,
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
                                                lineNumber: 1152,
                                                columnNumber: 18
                                            }, this),
                                            analysisId && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                onClick: handleHeatmapClick,
                                                disabled: isGeneratingHeatmap,
                                                className: `px-2 py-1 ${isGeneratingHeatmap ? 'bg-gray-100 text-gray-500' : 'bg-green-100 text-green-800 hover:bg-green-200'} text-xs font-medium rounded transition-colors flex items-center gap-1`,
                                                title: "View attention heatmaps",
                                                children: isGeneratingHeatmap ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "animate-spin h-3 w-3 border border-gray-500 rounded-full border-t-transparent"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/app/components/ImageAnnotator.tsx",
                                                            lineNumber: 1165,
                                                            columnNumber: 24
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            children: "Processing..."
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/app/components/ImageAnnotator.tsx",
                                                            lineNumber: 1166,
                                                            columnNumber: 24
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
                                                                lineNumber: 1171,
                                                                columnNumber: 26
                                                            }, this)
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/app/components/ImageAnnotator.tsx",
                                                            lineNumber: 1170,
                                                            columnNumber: 24
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            children: "Heatmap"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/app/components/ImageAnnotator.tsx",
                                                            lineNumber: 1173,
                                                            columnNumber: 24
                                                        }, this)
                                                    ]
                                                }, void 0, true)
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/components/ImageAnnotator.tsx",
                                                lineNumber: 1157,
                                                columnNumber: 18
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/app/components/ImageAnnotator.tsx",
                                        lineNumber: 1150,
                                        columnNumber: 14
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/components/ImageAnnotator.tsx",
                                lineNumber: 1148,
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
                                                lineNumber: 1196,
                                                columnNumber: 22
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                children: "Unloading..."
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/components/ImageAnnotator.tsx",
                                                lineNumber: 1197,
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
                                                    lineNumber: 1202,
                                                    columnNumber: 24
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/components/ImageAnnotator.tsx",
                                                lineNumber: 1201,
                                                columnNumber: 22
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                children: "Unload Model"
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/components/ImageAnnotator.tsx",
                                                lineNumber: 1204,
                                                columnNumber: 22
                                            }, this)
                                        ]
                                    }, void 0, true)
                                }, void 0, false, {
                                    fileName: "[project]/src/app/components/ImageAnnotator.tsx",
                                    lineNumber: 1184,
                                    columnNumber: 16
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/app/components/ImageAnnotator.tsx",
                                lineNumber: 1183,
                                columnNumber: 14
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "text-base text-gray-700 whitespace-pre-wrap leading-relaxed",
                                children: analysis
                            }, void 0, false, {
                                fileName: "[project]/src/app/components/ImageAnnotator.tsx",
                                lineNumber: 1211,
                                columnNumber: 12
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/components/ImageAnnotator.tsx",
                        lineNumber: 1147,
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
                                lineNumber: 1218,
                                columnNumber: 10
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("textarea", {
                                value: prompt,
                                onChange: handlePromptChange,
                                placeholder: "Enter a prompt to guide the image analysis...",
                                className: "w-full h-32 p-3 text-base border rounded resize-none focus:outline-none focus:ring-2 focus:ring-blue-500 mb-3"
                            }, void 0, false, {
                                fileName: "[project]/src/app/components/ImageAnnotator.tsx",
                                lineNumber: 1219,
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
                                        lineNumber: 1228,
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
                                                lineNumber: 1237,
                                                columnNumber: 14
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                value: "gpt-4o",
                                                children: "GPT-4o"
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/components/ImageAnnotator.tsx",
                                                lineNumber: 1238,
                                                columnNumber: 14
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                value: "internvl-2.5",
                                                children: "InternVL-2.5"
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/components/ImageAnnotator.tsx",
                                                lineNumber: 1239,
                                                columnNumber: 14
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/app/components/ImageAnnotator.tsx",
                                        lineNumber: 1231,
                                        columnNumber: 12
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/components/ImageAnnotator.tsx",
                                lineNumber: 1227,
                                columnNumber: 10
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/components/ImageAnnotator.tsx",
                        lineNumber: 1217,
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
                                        lineNumber: 1248,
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
                                                    lineNumber: 1251,
                                                    columnNumber: 16
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/app/components/ImageAnnotator.tsx",
                                                    lineNumber: 1257,
                                                    columnNumber: 16
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/app/components/ImageAnnotator.tsx",
                                            lineNumber: 1250,
                                            columnNumber: 14
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/components/ImageAnnotator.tsx",
                                        lineNumber: 1249,
                                        columnNumber: 12
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/components/ImageAnnotator.tsx",
                                lineNumber: 1247,
                                columnNumber: 10
                            }, this),
                            useGroundTruth && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("textarea", {
                                value: groundTruth,
                                onChange: handleGroundTruthChange,
                                placeholder: "Enter the ground truth bug description...",
                                className: "w-full h-32 p-3 text-base border rounded resize-none focus:outline-none focus:ring-2 focus:ring-blue-500"
                            }, void 0, false, {
                                fileName: "[project]/src/app/components/ImageAnnotator.tsx",
                                lineNumber: 1263,
                                columnNumber: 12
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/components/ImageAnnotator.tsx",
                        lineNumber: 1246,
                        columnNumber: 8
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/components/ImageAnnotator.tsx",
                lineNumber: 1110,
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
                                        lineNumber: 1294,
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
                                                            lineNumber: 1309,
                                                            columnNumber: 18
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            className: "text-sm whitespace-nowrap",
                                                            children: tool.name
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/app/components/ImageAnnotator.tsx",
                                                            lineNumber: 1310,
                                                            columnNumber: 18
                                                        }, this)
                                                    ]
                                                }, tool.id, true, {
                                                    fileName: "[project]/src/app/components/ImageAnnotator.tsx",
                                                    lineNumber: 1297,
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
                                                    lineNumber: 1318,
                                                    columnNumber: 18
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/components/ImageAnnotator.tsx",
                                                lineNumber: 1314,
                                                columnNumber: 16
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/app/components/ImageAnnotator.tsx",
                                        lineNumber: 1295,
                                        columnNumber: 12
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/components/ImageAnnotator.tsx",
                                lineNumber: 1293,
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
                                        lineNumber: 1326,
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
                                                lineNumber: 1329,
                                                columnNumber: 16
                                            }, this))
                                    }, void 0, false, {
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
                            selectedTool !== 'mask' && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex items-center gap-2",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                        className: "font-medium text-sm whitespace-nowrap",
                                        children: selectedTool === 'text' ? 'Font Size:' : 'Width:'
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/components/ImageAnnotator.tsx",
                                        lineNumber: 1344,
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
                                        lineNumber: 1347,
                                        columnNumber: 14
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "text-sm w-8",
                                        children: selectedTool === 'text' ? `${fontSize}px` : `${strokeWidth}px`
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/components/ImageAnnotator.tsx",
                                        lineNumber: 1362,
                                        columnNumber: 14
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/components/ImageAnnotator.tsx",
                                lineNumber: 1343,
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
                                        lineNumber: 1371,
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
                                        lineNumber: 1372,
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
                                        lineNumber: 1384,
                                        columnNumber: 14
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/components/ImageAnnotator.tsx",
                                lineNumber: 1370,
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
                                        lineNumber: 1390,
                                        columnNumber: 12
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                        htmlFor: "import-json",
                                        className: "px-3 py-1.5 text-sm bg-blue-500 text-white rounded hover:bg-blue-600 transition-colors cursor-pointer whitespace-nowrap",
                                        children: "Import JSON"
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/components/ImageAnnotator.tsx",
                                        lineNumber: 1397,
                                        columnNumber: 12
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        onClick: handleExport,
                                        className: "px-3 py-1.5 text-sm bg-green-500 text-white rounded hover:bg-green-600 transition-colors whitespace-nowrap",
                                        children: "Export JSON"
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/components/ImageAnnotator.tsx",
                                        lineNumber: 1403,
                                        columnNumber: 12
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/components/ImageAnnotator.tsx",
                                lineNumber: 1389,
                                columnNumber: 10
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/components/ImageAnnotator.tsx",
                        lineNumber: 1291,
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
                        lineNumber: 1413,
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
                                lineNumber: 1422,
                                columnNumber: 10
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                onClick: handleClearAll,
                                className: "px-3 py-1.5 text-sm bg-yellow-500 text-white rounded hover:bg-yellow-600 transition-colors",
                                children: "Clear Annotations"
                            }, void 0, false, {
                                fileName: "[project]/src/app/components/ImageAnnotator.tsx",
                                lineNumber: 1428,
                                columnNumber: 10
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                onClick: handleSaveImage,
                                className: "px-3 py-1.5 text-sm bg-purple-500 text-white rounded hover:bg-purple-600 transition-colors",
                                children: "Save Image"
                            }, void 0, false, {
                                fileName: "[project]/src/app/components/ImageAnnotator.tsx",
                                lineNumber: 1434,
                                columnNumber: 10
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                onClick: handleAnalyze,
                                disabled: isAnalyzing || useGroundTruth && !groundTruth.trim(),
                                className: "px-3 py-1.5 text-sm bg-blue-500 text-white rounded hover:bg-blue-600 transition-colors disabled:bg-gray-400",
                                children: isAnalyzing ? 'Analyzing...' : 'Analyze Image'
                            }, void 0, false, {
                                fileName: "[project]/src/app/components/ImageAnnotator.tsx",
                                lineNumber: 1440,
                                columnNumber: 10
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                onClick: handleOpenBugDetector,
                                className: "px-3 py-1.5 text-sm bg-purple-600 text-white rounded hover:bg-purple-700 transition-colors flex items-center gap-1",
                                children: [
                                    "UI Bug Detector",
                                    imageDataMap.get(image.id?.toString() || '')?.bugDetectorState && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "inline-flex h-2 w-2 rounded-full bg-green-400",
                                        title: "Has saved data"
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/components/ImageAnnotator.tsx",
                                        lineNumber: 1453,
                                        columnNumber: 14
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/components/ImageAnnotator.tsx",
                                lineNumber: 1447,
                                columnNumber: 10
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/components/ImageAnnotator.tsx",
                        lineNumber: 1421,
                        columnNumber: 8
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/components/ImageAnnotator.tsx",
                lineNumber: 1275,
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
                            lineNumber: 1463,
                            columnNumber: 10
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "space-y-2",
                            children: annotations.length === 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "text-sm text-gray-500 italic",
                                children: "No annotations yet. Draw a box on the image to start."
                            }, void 0, false, {
                                fileName: "[project]/src/app/components/ImageAnnotator.tsx",
                                lineNumber: 1466,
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
                                                    lineNumber: 1477,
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
                                                    lineNumber: 1480,
                                                    columnNumber: 20
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/app/components/ImageAnnotator.tsx",
                                            lineNumber: 1476,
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
                                                                    lineNumber: 1495,
                                                                    columnNumber: 28
                                                                }, this),
                                                                " ",
                                                                Math.round(annotation.x)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/src/app/components/ImageAnnotator.tsx",
                                                            lineNumber: 1494,
                                                            columnNumber: 26
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                    className: "text-gray-500",
                                                                    children: "Y:"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/app/components/ImageAnnotator.tsx",
                                                                    lineNumber: 1498,
                                                                    columnNumber: 28
                                                                }, this),
                                                                " ",
                                                                Math.round(annotation.y)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/src/app/components/ImageAnnotator.tsx",
                                                            lineNumber: 1497,
                                                            columnNumber: 26
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                    className: "text-gray-500",
                                                                    children: "Width:"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/app/components/ImageAnnotator.tsx",
                                                                    lineNumber: 1501,
                                                                    columnNumber: 28
                                                                }, this),
                                                                " ",
                                                                Math.round(annotation.width)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/src/app/components/ImageAnnotator.tsx",
                                                            lineNumber: 1500,
                                                            columnNumber: 26
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                    className: "text-gray-500",
                                                                    children: "Height:"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/app/components/ImageAnnotator.tsx",
                                                                    lineNumber: 1504,
                                                                    columnNumber: 28
                                                                }, this),
                                                                " ",
                                                                Math.round(annotation.height)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/src/app/components/ImageAnnotator.tsx",
                                                            lineNumber: 1503,
                                                            columnNumber: 26
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/app/components/ImageAnnotator.tsx",
                                                    lineNumber: 1493,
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
                                                            lineNumber: 1511,
                                                            columnNumber: 26
                                                        }, this)
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/app/components/ImageAnnotator.tsx",
                                                        lineNumber: 1510,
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
                                                                                lineNumber: 1517,
                                                                                columnNumber: 32
                                                                            }, this),
                                                                            " ",
                                                                            Math.round(point.x)
                                                                        ]
                                                                    }, void 0, true, {
                                                                        fileName: "[project]/src/app/components/ImageAnnotator.tsx",
                                                                        lineNumber: 1516,
                                                                        columnNumber: 30
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                        children: [
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                                className: "text-gray-500",
                                                                                children: "Y:"
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/src/app/components/ImageAnnotator.tsx",
                                                                                lineNumber: 1520,
                                                                                columnNumber: 32
                                                                            }, this),
                                                                            " ",
                                                                            Math.round(point.y)
                                                                        ]
                                                                    }, void 0, true, {
                                                                        fileName: "[project]/src/app/components/ImageAnnotator.tsx",
                                                                        lineNumber: 1519,
                                                                        columnNumber: 30
                                                                    }, this)
                                                                ]
                                                            }, pointIndex, true, {
                                                                fileName: "[project]/src/app/components/ImageAnnotator.tsx",
                                                                lineNumber: 1515,
                                                                columnNumber: 28
                                                            }, this))
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/app/components/ImageAnnotator.tsx",
                                                        lineNumber: 1513,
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
                                                                    lineNumber: 1530,
                                                                    columnNumber: 28
                                                                }, this),
                                                                " ",
                                                                annotation.text
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/src/app/components/ImageAnnotator.tsx",
                                                            lineNumber: 1529,
                                                            columnNumber: 26
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                    className: "text-gray-500",
                                                                    children: "Font Size:"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/app/components/ImageAnnotator.tsx",
                                                                    lineNumber: 1533,
                                                                    columnNumber: 28
                                                                }, this),
                                                                " ",
                                                                annotation.fontSize,
                                                                "px"
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/src/app/components/ImageAnnotator.tsx",
                                                            lineNumber: 1532,
                                                            columnNumber: 26
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                    className: "text-gray-500",
                                                                    children: "Color:"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/app/components/ImageAnnotator.tsx",
                                                                    lineNumber: 1536,
                                                                    columnNumber: 28
                                                                }, this),
                                                                " ",
                                                                annotation.color
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/src/app/components/ImageAnnotator.tsx",
                                                            lineNumber: 1535,
                                                            columnNumber: 26
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/app/components/ImageAnnotator.tsx",
                                                    lineNumber: 1528,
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
                                                            lineNumber: 1543,
                                                            columnNumber: 26
                                                        }, this)
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/app/components/ImageAnnotator.tsx",
                                                        lineNumber: 1542,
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
                                                                                lineNumber: 1549,
                                                                                columnNumber: 32
                                                                            }, this),
                                                                            " ",
                                                                            Math.round(point.x)
                                                                        ]
                                                                    }, void 0, true, {
                                                                        fileName: "[project]/src/app/components/ImageAnnotator.tsx",
                                                                        lineNumber: 1548,
                                                                        columnNumber: 30
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                        children: [
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                                className: "text-gray-500",
                                                                                children: "Y:"
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/src/app/components/ImageAnnotator.tsx",
                                                                                lineNumber: 1552,
                                                                                columnNumber: 32
                                                                            }, this),
                                                                            " ",
                                                                            Math.round(point.y)
                                                                        ]
                                                                    }, void 0, true, {
                                                                        fileName: "[project]/src/app/components/ImageAnnotator.tsx",
                                                                        lineNumber: 1551,
                                                                        columnNumber: 30
                                                                    }, this)
                                                                ]
                                                            }, pointIndex, true, {
                                                                fileName: "[project]/src/app/components/ImageAnnotator.tsx",
                                                                lineNumber: 1547,
                                                                columnNumber: 28
                                                            }, this))
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/app/components/ImageAnnotator.tsx",
                                                        lineNumber: 1545,
                                                        columnNumber: 24
                                                    }, this)
                                                ]
                                            }, void 0, true)
                                        }, void 0, false, {
                                            fileName: "[project]/src/app/components/ImageAnnotator.tsx",
                                            lineNumber: 1490,
                                            columnNumber: 18
                                        }, this)
                                    ]
                                }, index, true, {
                                    fileName: "[project]/src/app/components/ImageAnnotator.tsx",
                                    lineNumber: 1469,
                                    columnNumber: 16
                                }, this))
                        }, void 0, false, {
                            fileName: "[project]/src/app/components/ImageAnnotator.tsx",
                            lineNumber: 1464,
                            columnNumber: 10
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/app/components/ImageAnnotator.tsx",
                    lineNumber: 1462,
                    columnNumber: 8
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/app/components/ImageAnnotator.tsx",
                lineNumber: 1461,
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
                    lineNumber: 1579,
                    columnNumber: 10
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/app/components/ImageAnnotator.tsx",
                lineNumber: 1569,
                columnNumber: 8
            }, this),
            showBugDetector && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$components$2f$BugDetectionPipeline$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                imageFile: image.file,
                onClose: handleCloseBugDetector,
                analysisId: analysisId || undefined,
                initialState: imageDataMap.get(image.id?.toString() || '')?.bugDetectorState,
                onStateChange: handleBugDetectorStateChange
            }, void 0, false, {
                fileName: "[project]/src/app/components/ImageAnnotator.tsx",
                lineNumber: 1610,
                columnNumber: 8
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/app/components/ImageAnnotator.tsx",
        lineNumber: 1096,
        columnNumber: 4
    }, this);
};
_s(ImageAnnotator, "lKCiMycFrItQ849MIUceRoiOA3g=");
_c2 = ImageAnnotator;
const __TURBOPACK__default__export__ = ImageAnnotator;
var _c, _c1, _c2;
__turbopack_refresh__.register(_c, "HeatmapViewer$dynamic");
__turbopack_refresh__.register(_c1, "HeatmapViewer");
__turbopack_refresh__.register(_c2, "ImageAnnotator");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_refresh__.registerExports(module, globalThis.$RefreshHelpers$);
}
}}),
}]);

//# sourceMappingURL=src_app_components_8a81d6._.js.map