module.exports = {

"[externals]/next/dist/compiled/next-server/app-page.runtime.dev.js [external] (next/dist/compiled/next-server/app-page.runtime.dev.js, cjs)": (function(__turbopack_context__) {

var { r: __turbopack_require__, f: __turbopack_module_context__, i: __turbopack_import__, s: __turbopack_esm__, v: __turbopack_export_value__, n: __turbopack_export_namespace__, c: __turbopack_cache__, M: __turbopack_modules__, l: __turbopack_load__, j: __turbopack_dynamic__, P: __turbopack_resolve_absolute_path__, U: __turbopack_relative_url__, R: __turbopack_resolve_module_id_path__, b: __turbopack_worker_blob_url__, g: global, __dirname, x: __turbopack_external_require__, y: __turbopack_external_import__, m: module, e: exports, t: __turbopack_require_real__ } = __turbopack_context__;
{
const mod = __turbopack_external_require__("next/dist/compiled/next-server/app-page.runtime.dev.js", () => require("next/dist/compiled/next-server/app-page.runtime.dev.js"));

module.exports = mod;
}}),
"[externals]/next/dist/server/app-render/work-async-storage.external.js [external] (next/dist/server/app-render/work-async-storage.external.js, cjs)": (function(__turbopack_context__) {

var { r: __turbopack_require__, f: __turbopack_module_context__, i: __turbopack_import__, s: __turbopack_esm__, v: __turbopack_export_value__, n: __turbopack_export_namespace__, c: __turbopack_cache__, M: __turbopack_modules__, l: __turbopack_load__, j: __turbopack_dynamic__, P: __turbopack_resolve_absolute_path__, U: __turbopack_relative_url__, R: __turbopack_resolve_module_id_path__, b: __turbopack_worker_blob_url__, g: global, __dirname, x: __turbopack_external_require__, y: __turbopack_external_import__, m: module, e: exports, t: __turbopack_require_real__ } = __turbopack_context__;
{
const mod = __turbopack_external_require__("next/dist/server/app-render/work-async-storage.external.js", () => require("next/dist/server/app-render/work-async-storage.external.js"));

module.exports = mod;
}}),
"[project]/src/app/components/BugDetectionPipeline.tsx [app-ssr] (ecmascript)": ((__turbopack_context__) => {
"use strict";

var { r: __turbopack_require__, f: __turbopack_module_context__, i: __turbopack_import__, s: __turbopack_esm__, v: __turbopack_export_value__, n: __turbopack_export_namespace__, c: __turbopack_cache__, M: __turbopack_modules__, l: __turbopack_load__, j: __turbopack_dynamic__, P: __turbopack_resolve_absolute_path__, U: __turbopack_relative_url__, R: __turbopack_resolve_module_id_path__, b: __turbopack_worker_blob_url__, g: global, __dirname, x: __turbopack_external_require__, y: __turbopack_external_import__, z: __turbopack_require_stub__ } = __turbopack_context__;
{
__turbopack_esm__({
    "default": (()=>__TURBOPACK__default__export__),
    "loadAnalysisData": (()=>loadAnalysisData)
});
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_import__("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_import__("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
'use client';
;
;
const BugDetectionPipeline = ({ imageFile, onClose, analysisId, initialState, onStateChange })=>{
    const [currentStep, setCurrentStep] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(initialState?.currentStep || 1);
    const [loadingStates, setLoadingStates] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])({
        description: false,
        hypotheses: false,
        localization: false,
        verification: false,
        completePipeline: false
    });
    const [uiDescription, setUiDescription] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(initialState?.uiDescription || '');
    const [hypotheses, setHypotheses] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(initialState?.hypotheses || []);
    const [verificationResult, setVerificationResult] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(initialState?.verificationResult || '');
    const [error, setError] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const [hypothesisAnalysisId, setHypothesisAnalysisId] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(initialState?.analysisId);
    const [localizationData, setLocalizationData] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(initialState?.localizationData || {
        labeled_image_path: "",
        hypotheses: []
    });
    const [selectedHypothesisId, setSelectedHypothesisId] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(initialState?.selectedHypothesisId || null);
    const [viewMode, setViewMode] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(initialState?.viewMode || 'heatmap');
    const [localizedAnalysisIds, setLocalizedAnalysisIds] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(new Set());
    const [verificationResults, setVerificationResults] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(initialState?.verificationResults || []);
    const [selectedVerificationHypothesis, setSelectedVerificationHypothesis] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(initialState?.selectedVerificationHypothesis || null);
    const [summaryVerification, setSummaryVerification] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])('');
    const [verificationInProgress, setVerificationInProgress] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const [abortController, setAbortController] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    // Add these additional state variables
    const [originalImageBugReport, setOriginalImageBugReport] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(initialState?.originalImageBugReport || '');
    const [annotatedImageBugReport, setAnnotatedImageBugReport] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(initialState?.annotatedImageBugReport || '');
    // Add a new state to manage the modal display instead of replacing content
    const [showAnalysisModal, setShowAnalysisModal] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        // Only trigger the state change if onStateChange is provided
        // AND if any of the state values have actually changed
        if (onStateChange && (initialState?.currentStep !== currentStep || initialState?.uiDescription !== uiDescription || JSON.stringify(initialState?.hypotheses) !== JSON.stringify(hypotheses) || initialState?.verificationResult !== verificationResult || initialState?.analysisId !== hypothesisAnalysisId || JSON.stringify(initialState?.localizationData) !== JSON.stringify(localizationData) || initialState?.selectedHypothesisId !== selectedHypothesisId || initialState?.viewMode !== viewMode || JSON.stringify(initialState?.verificationResults) !== JSON.stringify(verificationResults) || initialState?.selectedVerificationHypothesis !== selectedVerificationHypothesis || initialState?.originalImageBugReport !== originalImageBugReport || initialState?.annotatedImageBugReport !== annotatedImageBugReport || !initialState)) {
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
                selectedVerificationHypothesis,
                originalImageBugReport,
                annotatedImageBugReport
            });
        }
    }, [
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
        originalImageBugReport,
        annotatedImageBugReport,
        onStateChange,
        initialState
    ]);
    // Add useEffect to set the selected hypothesis when entering step 3 if data exists
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        if (currentStep === 3) {
            // If we have localization data but no selected hypothesis, select the first one
            if (localizationData.hypotheses.length > 0 && selectedHypothesisId === null) {
                setSelectedHypothesisId(localizationData.hypotheses[0].id);
            }
        }
    }, [
        currentStep,
        localizationData.hypotheses,
        selectedHypothesisId
    ]);
    // Add useEffect to set the selected verification hypothesis when entering step 4 if results exist
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        if (currentStep === 4) {
            // If we have verification results but no selected hypothesis, select the first one
            if (verificationResults.length > 0 && selectedVerificationHypothesis === null) {
                setSelectedVerificationHypothesis(verificationResults[0].hypothesisId);
            }
        }
    }, [
        currentStep,
        verificationResults,
        selectedVerificationHypothesis
    ]);
    // Add a useEffect to check data availability when changing steps
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        // When switching between steps, check if data is already available
        // to prevent showing loading indicators unnecessarily
        if (currentStep === 1 && uiDescription) {
            // If UI description is already available, make sure loading indicator is off
            setLoadingStates((prev)=>({
                    ...prev,
                    description: false
                }));
        } else if (currentStep === 2 && hypotheses.length > 0) {
            // If hypotheses are already available, make sure loading indicator is off
            setLoadingStates((prev)=>({
                    ...prev,
                    hypotheses: false
                }));
        } else if (currentStep === 3 && localizationData.hypotheses.length > 0) {
            // If localization data is already available, make sure loading indicator is off
            setLoadingStates((prev)=>({
                    ...prev,
                    localization: false
                }));
        } else if (currentStep === 4 && verificationResults.length > 0) {
            // If verification results are already available, make sure loading indicator is off
            setLoadingStates((prev)=>({
                    ...prev,
                    verification: false
                }));
        }
    }, [
        currentStep,
        uiDescription,
        hypotheses.length,
        localizationData.hypotheses.length,
        verificationResults.length
    ]);
    // Add this useEffect to log bug report values when on step 4
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        if (currentStep === 4) {
            console.log("Step 4 bug report values:", {
                originalImageBugReport,
                annotatedImageBugReport,
                verificationResult
            });
        }
    }, [
        currentStep,
        originalImageBugReport,
        annotatedImageBugReport,
        verificationResult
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
                selectedVerificationHypothesis,
                originalImageBugReport,
                annotatedImageBugReport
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
            // Step 4: Verify each hypothesis (annotated image only)
            setLoadingStates((prev)=>({
                    ...prev,
                    verification: true
                }));
            console.log("Step 4: Verifying hypotheses...");
            // Clear the previous verification results when starting new verifications
            setVerificationResults([]);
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
                    // Annotated image verification only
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
                    // Add to verification results directly using the state setter (store annotated result only)
                    setVerificationResults((prev)=>[
                            ...prev,
                            {
                                hypothesisId: hypothesis.id,
                                originalImageResult: '',
                                annotatedImageResult: annotatedResult || 'No annotated image data available'
                            }
                        ]);
                }
                // Clear verification in progress state
                setVerificationInProgress(null);
                // Select the first hypothesis for display
                setVerificationResults((prev)=>{
                    if (prev.length > 0) {
                        setSelectedVerificationHypothesis(prev[0].hypothesisId);
                    }
                    return prev;
                });
                // Add a short delay to allow the UI to update and state to be properly set
                await new Promise((resolve)=>setTimeout(resolve, 1000));
                // Reset verification loading state before generating summary
                setLoadingStates((prev)=>({
                        ...prev,
                        verification: false
                    }));
                // Add another short delay to ensure loading state is updated
                await new Promise((resolve)=>setTimeout(resolve, 500));
                // Now generate the bug report (from annotated results only) if we have verification results
                setVerificationResults((prev)=>{
                    if (prev.length > 0) {
                        console.log("Generating bug reports from verification results...");
                        try {
                            // Create a new scope for the summary generation to isolate error handling
                            generateVerificationSummary();
                            console.log("Bug reports generated successfully");
                        } catch (summaryError) {
                            console.error("Error generating bug reports:", summaryError);
                            setError(`Error generating bug reports: ${summaryError instanceof Error ? summaryError.message : 'Unknown error'}`);
                        }
                    }
                    return prev;
                });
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
            // Prepare prompts (annotated image only)
            const basePrompt = `Verify this hypothesis about inconsistency in the web screenshot image: ${sections.title}. \nCorrect Behavior: ${sections.correctBehavior} \nPossible Bug: ${sections.possibleBug}`;
            const annotatedPrompt = `${basePrompt} \nPlease focus on the highlighted areas (boxes) in the image to verify this hypothesis.`;
            // Annotated image verification only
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
                            originalImageResult: '',
                            annotatedImageResult: annotatedResult
                        } : r);
                }
                // Otherwise add a new result
                return [
                    ...prev,
                    {
                        hypothesisId,
                        originalImageResult: '',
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
            // Generate prompt for annotated image results only
            let basePrompt = "Based on the following verified hypotheses using the ANNOTATED images (with boxes), generate a CONCISE bug report. Focus ONLY on the most critical confirmed bug. Include:\n\n";
            basePrompt += "1. What the bug is\n";
            basePrompt += "2. Where it appears in the UI\n";
            basePrompt += "Create ONE unified report about the most important bug.\n\n";
            basePrompt += "### Annotated Verification Results:\n";
            // Add the annotated verification data for reference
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
                    // Add to annotated image prompt
                    basePrompt += `Hypothesis ${index + 1}: ${sections.title}\n`;
                    basePrompt += `- Expected: ${sections.correctBehavior}\n`;
                    basePrompt += `- Bug: ${sections.possibleBug}\n`;
                    basePrompt += `- Result: ${result.annotatedImageResult}\n\n`;
                }
            });
            // Add final instruction for clarity
            basePrompt += "REMEMBER: Provide a SHORT and CONCISE bug report about the MOST CRITICAL confirmed bug based on the ANNOTATED image analysis.";
            console.log("Prepared bug report prompts, calling API...");
            // Call the API to generate annotated image summary only
            const formData = new FormData();
            formData.append('prompt', basePrompt);
            const response = await fetch('http://localhost:8001/generate-verification-summary', {
                method: 'POST',
                body: formData
            });
            if (!response.ok) {
                throw new Error(`Annotated image summary generation failed with status: ${response.status}`);
            }
            const data = await response.json();
            if (!data.success) {
                throw new Error(data.error || 'Failed to generate annotated image bug report');
            }
            // Update state variables with the annotated report only
            setOriginalImageBugReport('');
            setAnnotatedImageBugReport(data.summary);
            setVerificationResult(data.summary);
            setSummaryVerification(data.summary);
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
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "bg-white rounded-lg shadow-lg w-11/12 max-w-7xl max-h-[90vh] overflow-hidden flex flex-col",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "p-4 border-b flex justify-between items-center bg-gray-50",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                            className: "text-xl font-bold",
                            children: "UI Bug Detection Pipeline"
                        }, void 0, false, {
                            fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                            lineNumber: 1085,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            onClick: handleClose,
                            className: "text-gray-500 hover:text-gray-700",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                xmlns: "http://www.w3.org/2000/svg",
                                className: "h-6 w-6",
                                fill: "none",
                                viewBox: "0 0 24 24",
                                stroke: "currentColor",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                    strokeLinecap: "round",
                                    strokeLinejoin: "round",
                                    strokeWidth: 2,
                                    d: "M6 18L18 6M6 6l12 12"
                                }, void 0, false, {
                                    fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                    lineNumber: 1091,
                                    columnNumber: 15
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                lineNumber: 1090,
                                columnNumber: 13
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                            lineNumber: 1086,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                    lineNumber: 1084,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "px-6 pt-4",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex mb-6",
                            children: steps.map((step)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex-1 relative",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: `flex flex-col items-center ${currentStep >= step.number ? 'text-blue-600' : 'text-gray-400'}`,
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: `rounded-full h-10 w-10 flex items-center justify-center border-2 ${currentStep > step.number ? 'bg-blue-600 text-white border-blue-600' : currentStep === step.number ? 'border-blue-600 text-blue-600' : 'border-gray-300'}`,
                                                    children: currentStep > step.number ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                                        className: "w-6 h-6",
                                                        fill: "none",
                                                        stroke: "currentColor",
                                                        viewBox: "0 0 24 24",
                                                        xmlns: "http://www.w3.org/2000/svg",
                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                                            strokeLinecap: "round",
                                                            strokeLinejoin: "round",
                                                            strokeWidth: "2",
                                                            d: "M5 13l4 4L19 7"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                                            lineNumber: 1108,
                                                            columnNumber: 25
                                                        }, this)
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                                        lineNumber: 1107,
                                                        columnNumber: 23
                                                    }, this) : step.number
                                                }, void 0, false, {
                                                    fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                                    lineNumber: 1102,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "text-center mt-2",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "text-sm font-medium",
                                                            children: step.name
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                                            lineNumber: 1115,
                                                            columnNumber: 21
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "text-xs max-w-[150px] text-center",
                                                            children: step.description
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                                            lineNumber: 1116,
                                                            columnNumber: 21
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                                    lineNumber: 1114,
                                                    columnNumber: 19
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                            lineNumber: 1101,
                                            columnNumber: 17
                                        }, this),
                                        step.number < steps.length && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: `absolute top-5 w-full left-1/2 h-0.5 ${currentStep > step.number ? 'bg-blue-600' : 'bg-gray-300'}`
                                        }, void 0, false, {
                                            fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                            lineNumber: 1120,
                                            columnNumber: 19
                                        }, this)
                                    ]
                                }, step.number, true, {
                                    fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                    lineNumber: 1100,
                                    columnNumber: 15
                                }, this))
                        }, void 0, false, {
                            fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                            lineNumber: 1098,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex justify-end mb-4 space-x-2",
                            children: abortController ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                onClick: stopPipeline,
                                className: "px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700 transition-colors flex items-center space-x-2",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                        xmlns: "http://www.w3.org/2000/svg",
                                        className: "h-5 w-5 mr-1",
                                        viewBox: "0 0 20 20",
                                        fill: "currentColor",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                            fillRule: "evenodd",
                                            d: "M10 18a8 8 0 100-16 8 8 0 000 16zM8 7a1 1 0 00-1 1v4a1 1 0 001 1h4a1 1 0 001-1V8a1 1 0 00-1-1H8z",
                                            clipRule: "evenodd"
                                        }, void 0, false, {
                                            fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                            lineNumber: 1136,
                                            columnNumber: 19
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                        lineNumber: 1135,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: "Stop Pipeline"
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                        lineNumber: 1138,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                lineNumber: 1131,
                                columnNumber: 15
                            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                onClick: runCompletePipeline,
                                disabled: loadingStates.completePipeline,
                                className: "px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700 transition-colors flex items-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed",
                                children: loadingStates.completePipeline ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                            className: "animate-spin h-4 w-4 mr-2",
                                            xmlns: "http://www.w3.org/2000/svg",
                                            fill: "none",
                                            viewBox: "0 0 24 24",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                                                    className: "opacity-25",
                                                    cx: "12",
                                                    cy: "12",
                                                    r: "10",
                                                    stroke: "currentColor",
                                                    strokeWidth: "4"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                                    lineNumber: 1149,
                                                    columnNumber: 23
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                                    className: "opacity-75",
                                                    fill: "currentColor",
                                                    d: "M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                                    lineNumber: 1150,
                                                    columnNumber: 23
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                            lineNumber: 1148,
                                            columnNumber: 21
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            children: "Running Pipeline..."
                                        }, void 0, false, {
                                            fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                            lineNumber: 1152,
                                            columnNumber: 21
                                        }, this)
                                    ]
                                }, void 0, true) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                            xmlns: "http://www.w3.org/2000/svg",
                                            className: "h-5 w-5 mr-1",
                                            viewBox: "0 0 20 20",
                                            fill: "currentColor",
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                                fillRule: "evenodd",
                                                d: "M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z",
                                                clipRule: "evenodd"
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                                lineNumber: 1157,
                                                columnNumber: 23
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                            lineNumber: 1156,
                                            columnNumber: 21
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            children: "Run Complete Pipeline"
                                        }, void 0, false, {
                                            fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                            lineNumber: 1159,
                                            columnNumber: 21
                                        }, this)
                                    ]
                                }, void 0, true)
                            }, void 0, false, {
                                fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                lineNumber: 1141,
                                columnNumber: 15
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                            lineNumber: 1129,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                    lineNumber: 1097,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "p-6 flex-1 overflow-y-auto",
                    children: [
                        currentStep === 1 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "space-y-4",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex flex-col md:flex-row gap-4",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "flex-1",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                    className: "font-semibold text-lg mb-2",
                                                    children: "Screenshot"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                                    lineNumber: 1174,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "border rounded-lg overflow-hidden h-80 flex items-center justify-center bg-gray-100",
                                                    children: imageFile && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                                        src: URL.createObjectURL(imageFile),
                                                        alt: "Screenshot",
                                                        className: "max-h-full max-w-full object-contain"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                                        lineNumber: 1177,
                                                        columnNumber: 23
                                                    }, this)
                                                }, void 0, false, {
                                                    fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                                    lineNumber: 1175,
                                                    columnNumber: 19
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                            lineNumber: 1173,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "flex-1",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                    className: "font-semibold text-lg mb-2",
                                                    children: "UI Description"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                                    lineNumber: 1186,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("textarea", {
                                                    className: "w-full h-80 p-2 border rounded-lg resize-none",
                                                    placeholder: loadingStates.description ? "Generating UI description..." : "UI description will appear here...",
                                                    value: uiDescription,
                                                    onChange: (e)=>setUiDescription(e.target.value),
                                                    readOnly: loadingStates.description
                                                }, void 0, false, {
                                                    fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                                    lineNumber: 1187,
                                                    columnNumber: 19
                                                }, this),
                                                loadingStates.description && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "mt-2 text-sm text-blue-600",
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "flex items-center",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                                                className: "animate-spin -ml-1 mr-2 h-4 w-4 text-blue-600",
                                                                xmlns: "http://www.w3.org/2000/svg",
                                                                fill: "none",
                                                                viewBox: "0 0 24 24",
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                                                                        className: "opacity-25",
                                                                        cx: "12",
                                                                        cy: "12",
                                                                        r: "10",
                                                                        stroke: "currentColor",
                                                                        strokeWidth: "4"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                                                        lineNumber: 1198,
                                                                        columnNumber: 27
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                                                        className: "opacity-75",
                                                                        fill: "currentColor",
                                                                        d: "M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                                                        lineNumber: 1199,
                                                                        columnNumber: 27
                                                                    }, this)
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                                                lineNumber: 1197,
                                                                columnNumber: 25
                                                            }, this),
                                                            "Analyzing image, please wait..."
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                                        lineNumber: 1196,
                                                        columnNumber: 23
                                                    }, this)
                                                }, void 0, false, {
                                                    fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                                    lineNumber: 1195,
                                                    columnNumber: 21
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                            lineNumber: 1185,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                    lineNumber: 1172,
                                    columnNumber: 15
                                }, this),
                                !uiDescription && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    className: `px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 ${loadingStates.description ? 'opacity-50 cursor-not-allowed' : ''}`,
                                    disabled: loadingStates.description,
                                    onClick: generateUiDescription,
                                    children: loadingStates.description ? 'Generating...' : 'Generate Description'
                                }, void 0, false, {
                                    fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                    lineNumber: 1208,
                                    columnNumber: 15
                                }, this),
                                error && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "mt-2 p-2 bg-red-100 border border-red-300 text-red-700 rounded",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "text-sm",
                                        children: error
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                        lineNumber: 1220,
                                        columnNumber: 19
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                    lineNumber: 1219,
                                    columnNumber: 17
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                            lineNumber: 1171,
                            columnNumber: 13
                        }, this),
                        currentStep === 2 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "space-y-4",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                    className: "font-semibold text-lg",
                                    children: "Generated Hypotheses"
                                }, void 0, false, {
                                    fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                    lineNumber: 1229,
                                    columnNumber: 15
                                }, this),
                                uiDescription && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "mb-4 p-3 bg-blue-50 border border-blue-100 rounded-lg",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h4", {
                                            className: "font-medium text-sm text-blue-700 mb-1",
                                            children: "UI Description:"
                                        }, void 0, false, {
                                            fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                            lineNumber: 1234,
                                            columnNumber: 19
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            className: "text-sm text-gray-700",
                                            children: uiDescription
                                        }, void 0, false, {
                                            fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                            lineNumber: 1235,
                                            columnNumber: 19
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                    lineNumber: 1233,
                                    columnNumber: 17
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "max-h-[500px] overflow-y-auto",
                                    children: loadingStates.hypotheses ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "flex items-center justify-center py-8",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                                className: "animate-spin -ml-1 mr-3 h-5 w-5 text-blue-600",
                                                xmlns: "http://www.w3.org/2000/svg",
                                                fill: "none",
                                                viewBox: "0 0 24 24",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                                                        className: "opacity-25",
                                                        cx: "12",
                                                        cy: "12",
                                                        r: "10",
                                                        stroke: "currentColor",
                                                        strokeWidth: "4"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                                        lineNumber: 1243,
                                                        columnNumber: 23
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                                        className: "opacity-75",
                                                        fill: "currentColor",
                                                        d: "M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                                        lineNumber: 1244,
                                                        columnNumber: 23
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                                lineNumber: 1242,
                                                columnNumber: 21
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                children: "Generating hypotheses..."
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                                lineNumber: 1246,
                                                columnNumber: 21
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                        lineNumber: 1241,
                                        columnNumber: 19
                                    }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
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
                                            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "p-4 border rounded-lg shadow-sm border-gray-200 hover:border-gray-300 hover:bg-gray-50",
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "flex-1",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h4", {
                                                            className: "font-medium text-base mb-2 text-blue-800",
                                                            children: [
                                                                hypothesis.id,
                                                                ". ",
                                                                sections.title || `Hypothesis ${hypothesis.id}`
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                                            lineNumber: 1290,
                                                            columnNumber: 31
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "space-y-3 text-sm",
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                    children: [
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h5", {
                                                                            className: "font-semibold text-gray-700 mb-1",
                                                                            children: "Correct Behavior:"
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                                                            lineNumber: 1296,
                                                                            columnNumber: 35
                                                                        }, this),
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                            className: "text-gray-700 ml-2",
                                                                            children: sections.correctBehavior
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                                                            lineNumber: 1297,
                                                                            columnNumber: 35
                                                                        }, this)
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                                                    lineNumber: 1295,
                                                                    columnNumber: 33
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                    children: [
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h5", {
                                                                            className: "font-semibold text-gray-700 mb-1",
                                                                            children: "Possible Bug:"
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                                                            lineNumber: 1301,
                                                                            columnNumber: 35
                                                                        }, this),
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                            className: "text-gray-700 ml-2",
                                                                            children: sections.possibleBug
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                                                            lineNumber: 1302,
                                                                            columnNumber: 35
                                                                        }, this)
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                                                    lineNumber: 1300,
                                                                    columnNumber: 33
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                    children: [
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h5", {
                                                                            className: "font-semibold text-gray-700 mb-1",
                                                                            children: "Components to Check:"
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                                                            lineNumber: 1306,
                                                                            columnNumber: 35
                                                                        }, this),
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                                                                            className: "list-disc ml-6 space-y-1 text-gray-700",
                                                                            children: sections.componentsToCheck.length > 0 ? sections.componentsToCheck.map((component, idx)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                                                    children: component
                                                                                }, idx, false, {
                                                                                    fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                                                                    lineNumber: 1310,
                                                                                    columnNumber: 41
                                                                                }, this)) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                                                className: "text-gray-500 italic",
                                                                                children: "No components listed"
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                                                                lineNumber: 1313,
                                                                                columnNumber: 39
                                                                            }, this)
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                                                            lineNumber: 1307,
                                                                            columnNumber: 35
                                                                        }, this)
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                                                    lineNumber: 1305,
                                                                    columnNumber: 33
                                                                }, this)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                                            lineNumber: 1294,
                                                            columnNumber: 31
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                                    lineNumber: 1289,
                                                    columnNumber: 29
                                                }, this)
                                            }, hypothesis.id, false, {
                                                fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                                lineNumber: 1285,
                                                columnNumber: 27
                                            }, this);
                                        }) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "text-center py-8 text-gray-500",
                                            children: "No hypotheses generated yet. Click the button below to generate."
                                        }, void 0, false, {
                                            fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                            lineNumber: 1323,
                                            columnNumber: 23
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                        lineNumber: 1249,
                                        columnNumber: 19
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                    lineNumber: 1239,
                                    columnNumber: 15
                                }, this),
                                hypotheses.length === 0 && !loadingStates.hypotheses && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    className: "px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors",
                                    disabled: !uiDescription.trim(),
                                    onClick: generateHypotheses,
                                    children: "Generate Hypotheses"
                                }, void 0, false, {
                                    fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                    lineNumber: 1333,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                            lineNumber: 1228,
                            columnNumber: 13
                        }, this),
                        currentStep === 3 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "space-y-4",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex flex-col md:flex-row gap-4",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "flex-1 md:w-2/5 md:flex-none",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                    className: "font-semibold text-lg mb-2",
                                                    children: "Hypotheses"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                                    lineNumber: 1349,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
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
                                                        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: `p-3 border rounded-lg cursor-pointer transition-colors ${selectedHypothesisId === hypothesis.id ? 'border-blue-500 bg-blue-50' : 'border-blue-200 hover:border-blue-300 hover:bg-blue-50'}`,
                                                            onClick: ()=>setSelectedHypothesisId(hypothesis.id),
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h4", {
                                                                    className: "font-medium text-base mb-2 text-blue-800",
                                                                    children: [
                                                                        hypothesis.id,
                                                                        ". ",
                                                                        sections.title || `Hypothesis ${hypothesis.id}`
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                                                    lineNumber: 1395,
                                                                    columnNumber: 31
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                    className: "space-y-2 text-sm",
                                                                    children: [
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                            children: [
                                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h5", {
                                                                                    className: "font-semibold text-gray-700 mb-1",
                                                                                    children: "Correct Behavior:"
                                                                                }, void 0, false, {
                                                                                    fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                                                                    lineNumber: 1401,
                                                                                    columnNumber: 33
                                                                                }, this),
                                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                                    className: "text-gray-700 ml-2",
                                                                                    children: sections.correctBehavior
                                                                                }, void 0, false, {
                                                                                    fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                                                                    lineNumber: 1402,
                                                                                    columnNumber: 33
                                                                                }, this)
                                                                            ]
                                                                        }, void 0, true, {
                                                                            fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                                                            lineNumber: 1400,
                                                                            columnNumber: 33
                                                                        }, this),
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                            children: [
                                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h5", {
                                                                                    className: "font-semibold text-gray-700 mb-1",
                                                                                    children: "Possible Bug:"
                                                                                }, void 0, false, {
                                                                                    fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                                                                    lineNumber: 1406,
                                                                                    columnNumber: 33
                                                                                }, this),
                                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                                    className: "text-gray-700 ml-2",
                                                                                    children: sections.possibleBug
                                                                                }, void 0, false, {
                                                                                    fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                                                                    lineNumber: 1407,
                                                                                    columnNumber: 33
                                                                                }, this)
                                                                            ]
                                                                        }, void 0, true, {
                                                                            fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                                                            lineNumber: 1405,
                                                                            columnNumber: 33
                                                                        }, this)
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                                                    lineNumber: 1399,
                                                                    columnNumber: 31
                                                                }, this)
                                                            ]
                                                        }, hypothesis.id, true, {
                                                            fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                                            lineNumber: 1386,
                                                            columnNumber: 27
                                                        }, this);
                                                    }) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "text-center py-8 text-gray-500",
                                                        children: "No hypotheses selected. Go back to select hypotheses."
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                                        lineNumber: 1414,
                                                        columnNumber: 23
                                                    }, this)
                                                }, void 0, false, {
                                                    fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                                    lineNumber: 1350,
                                                    columnNumber: 19
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                            lineNumber: 1348,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "flex-1 md:w-3/5 md:flex-none",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                    className: "font-semibold text-lg mb-2",
                                                    children: "Localization Visualization"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                                    lineNumber: 1421,
                                                    columnNumber: 19
                                                }, this),
                                                loadingStates.localization ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "border rounded-lg overflow-hidden h-96 flex items-center justify-center bg-gray-100",
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "flex flex-col items-center justify-center",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "animate-spin rounded-full h-12 w-12 border-b-2 border-blue-700 mb-4"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                                                lineNumber: 1426,
                                                                columnNumber: 25
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                className: "text-gray-600",
                                                                children: "Generating localization data..."
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                                                lineNumber: 1427,
                                                                columnNumber: 25
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                                        lineNumber: 1425,
                                                        columnNumber: 23
                                                    }, this)
                                                }, void 0, false, {
                                                    fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                                    lineNumber: 1424,
                                                    columnNumber: 21
                                                }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "h-96 flex flex-col",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "border rounded-lg overflow-hidden flex-1 flex items-center justify-center bg-gray-100 relative",
                                                            children: [
                                                                localizationData.hypotheses.length > 0 && selectedHypothesisId !== null ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                                                    src: `http://localhost:8001${viewMode === 'heatmap' ? localizationData.hypotheses.find((h)=>h.id === selectedHypothesisId)?.boxes_path : localizationData.hypotheses.find((h)=>h.id === selectedHypothesisId)?.boxes_only_path}`,
                                                                    alt: `${viewMode === 'heatmap' ? 'Heatmap' : 'Boxes only'} for hypothesis ${selectedHypothesisId}`,
                                                                    className: "max-h-full max-w-full object-contain"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                                                    lineNumber: 1435,
                                                                    columnNumber: 27
                                                                }, this) : imageFile ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                                                    src: URL.createObjectURL(imageFile),
                                                                    alt: "Screenshot",
                                                                    className: "max-h-full max-w-full object-contain"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                                                    lineNumber: 1445,
                                                                    columnNumber: 23
                                                                }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                    className: "text-gray-400",
                                                                    children: "No image available"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                                                    lineNumber: 1451,
                                                                    columnNumber: 27
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                    className: "absolute bottom-1 right-1 bg-black bg-opacity-70 text-white text-xs px-1 rounded",
                                                                    children: viewMode === 'heatmap' ? 'Heatmap View' : 'Boxes Only View'
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                                                    lineNumber: 1453,
                                                                    columnNumber: 25
                                                                }, this)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                                            lineNumber: 1433,
                                                            columnNumber: 23
                                                        }, this),
                                                        localizationData.hypotheses.length > 0 && selectedHypothesisId !== null && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "flex justify-center space-x-4 mt-2",
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                                    className: `px-3 py-1 text-sm rounded transition-colors ${viewMode === 'heatmap' ? 'bg-blue-600 text-white' : 'border border-blue-600 text-blue-600 hover:bg-blue-50'}`,
                                                                    onClick: ()=>setViewMode('heatmap'),
                                                                    children: "Heatmap View"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                                                    lineNumber: 1461,
                                                                    columnNumber: 27
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                                    className: `px-3 py-1 text-sm rounded transition-colors ${viewMode === 'boxes-only' ? 'bg-blue-600 text-white' : 'border border-blue-600 text-blue-600 hover:bg-blue-50'}`,
                                                                    onClick: ()=>setViewMode('boxes-only'),
                                                                    children: "Boxes Only View"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                                                    lineNumber: 1471,
                                                                    columnNumber: 27
                                                                }, this)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                                            lineNumber: 1460,
                                                            columnNumber: 25
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                                    lineNumber: 1431,
                                                    columnNumber: 21
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                            lineNumber: 1420,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                    lineNumber: 1347,
                                    columnNumber: 15
                                }, this),
                                localizationData.hypotheses.length === 0 && !loadingStates.localization && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    className: "px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors",
                                    disabled: hypotheses.length === 0 || !hypothesisAnalysisId,
                                    onClick: generateLocalizationData,
                                    children: "Generate Localization"
                                }, void 0, false, {
                                    fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                    lineNumber: 1490,
                                    columnNumber: 17
                                }, this),
                                error && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "mt-2 p-2 bg-red-100 border border-red-300 text-red-700 rounded",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "text-sm",
                                        children: error
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                        lineNumber: 1502,
                                        columnNumber: 19
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                    lineNumber: 1501,
                                    columnNumber: 17
                                }, this),
                                localizationData.hypotheses.length > 0 && selectedHypothesisId !== null && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "mt-4",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                            className: "font-semibold text-lg mb-2",
                                            children: "High Attention Components"
                                        }, void 0, false, {
                                            fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                            lineNumber: 1508,
                                            columnNumber: 19
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "border rounded-lg p-4 overflow-y-auto max-h-60",
                                            children: localizationData.hypotheses.find((h)=>h.id === selectedHypothesisId)?.high_attention_components.length ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "space-y-2",
                                                children: localizationData.hypotheses.find((h)=>h.id === selectedHypothesisId)?.high_attention_components.sort((a, b)=>b.attention - a.attention).map((component, index)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "p-2 border border-gray-200 rounded-lg flex items-center",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "flex-1",
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                        className: "text-sm font-medium",
                                                                        children: component.component.content || "Unnamed Component"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                                                        lineNumber: 1521,
                                                                        columnNumber: 33
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                        className: "text-xs text-gray-500",
                                                                        children: [
                                                                            "Attention Score: ",
                                                                            (component.attention * 100).toFixed(1),
                                                                            "%",
                                                                            component.proximity_match && ` (Proximity match: ${component.distance?.toFixed(1)}px)`
                                                                        ]
                                                                    }, void 0, true, {
                                                                        fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                                                        lineNumber: 1524,
                                                                        columnNumber: 33
                                                                    }, this)
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                                                lineNumber: 1520,
                                                                columnNumber: 31
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: `w-3 h-3 rounded-full ${component.type === 'direct_match' ? 'bg-green-500' : 'bg-orange-500'}`,
                                                                title: component.type === 'direct_match' ? 'Direct match' : 'Proximity match'
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                                                lineNumber: 1529,
                                                                columnNumber: 31
                                                            }, this)
                                                        ]
                                                    }, index, true, {
                                                        fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                                        lineNumber: 1519,
                                                        columnNumber: 29
                                                    }, this))
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                                lineNumber: 1513,
                                                columnNumber: 23
                                            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "text-center py-4 text-gray-500",
                                                children: "No high attention components found for this hypothesis."
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                                lineNumber: 1540,
                                                columnNumber: 23
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                            lineNumber: 1509,
                                            columnNumber: 19
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                    lineNumber: 1507,
                                    columnNumber: 17
                                }, this),
                                localizationData.labeled_image_path && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex justify-end",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        className: "px-4 py-2 border border-blue-600 text-blue-600 rounded hover:bg-blue-50 transition-colors",
                                        onClick: ()=>{
                                            window.open(`http://localhost:8001${localizationData.labeled_image_path}`, '_blank');
                                        },
                                        children: "View All UI Components"
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                        lineNumber: 1550,
                                        columnNumber: 17
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                    lineNumber: 1549,
                                    columnNumber: 17
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                            lineNumber: 1346,
                            columnNumber: 13
                        }, this),
                        currentStep === 4 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "space-y-4",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex flex-col gap-4",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "border rounded-lg p-4 bg-gray-50",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                    className: "font-semibold text-lg mb-2",
                                                    children: "Hypotheses to Verify"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                                    lineNumber: 1569,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2",
                                                    children: hypotheses.map((hypothesis)=>{
                                                        // Extract hypothesis title
                                                        const lines = hypothesis.description.split('\n');
                                                        const title = lines[0].replace(/^###\s*\d+\.\s*/, '').trim();
                                                        const isVerified = verificationResults.some((r)=>r.hypothesisId === hypothesis.id);
                                                        const isInProgress = verificationInProgress === hypothesis.id;
                                                        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: `p-3 border rounded-lg transition-colors ${isVerified ? 'border-green-500 bg-green-50' : isInProgress ? 'border-blue-500 bg-blue-50' : 'border-gray-300 hover:border-gray-400'}`,
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                    className: "flex justify-between items-start mb-2",
                                                                    children: [
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h4", {
                                                                            className: "font-medium text-sm text-gray-800",
                                                                            children: [
                                                                                hypothesis.id,
                                                                                ". ",
                                                                                title
                                                                            ]
                                                                        }, void 0, true, {
                                                                            fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                                                            lineNumber: 1591,
                                                                            columnNumber: 29
                                                                        }, this),
                                                                        isVerified && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                            className: "text-xs bg-green-500 text-white px-1.5 py-0.5 rounded-full",
                                                                            children: "Verified"
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                                                            lineNumber: 1595,
                                                                            columnNumber: 31
                                                                        }, this)
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                                                    lineNumber: 1590,
                                                                    columnNumber: 27
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                    className: "flex space-x-2",
                                                                    children: [
                                                                        isInProgress ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                            className: "px-2 py-1 text-xs rounded bg-gray-300 text-gray-600 flex items-center",
                                                                            children: [
                                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                                                                    className: "animate-spin mr-1 h-3 w-3",
                                                                                    xmlns: "http://www.w3.org/2000/svg",
                                                                                    fill: "none",
                                                                                    viewBox: "0 0 24 24",
                                                                                    children: [
                                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                                                                                            className: "opacity-25",
                                                                                            cx: "12",
                                                                                            cy: "12",
                                                                                            r: "10",
                                                                                            stroke: "currentColor",
                                                                                            strokeWidth: "4"
                                                                                        }, void 0, false, {
                                                                                            fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                                                                            lineNumber: 1606,
                                                                                            columnNumber: 37
                                                                                        }, this),
                                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                                                                            className: "opacity-75",
                                                                                            fill: "currentColor",
                                                                                            d: "M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                                                                                        }, void 0, false, {
                                                                                            fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                                                                            lineNumber: 1607,
                                                                                            columnNumber: 37
                                                                                        }, this)
                                                                                    ]
                                                                                }, void 0, true, {
                                                                                    fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                                                                    lineNumber: 1605,
                                                                                    columnNumber: 35
                                                                                }, this),
                                                                                "Verifying..."
                                                                            ]
                                                                        }, void 0, true, {
                                                                            fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                                                            lineNumber: 1604,
                                                                            columnNumber: 33
                                                                        }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                                            className: "px-2 py-1 text-xs rounded transition-colors bg-blue-600 text-white hover:bg-blue-700",
                                                                            onClick: ()=>verifyHypothesis(hypothesis.id),
                                                                            children: isVerified ? 'Re-verify' : 'Verify'
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                                                            lineNumber: 1613,
                                                                            columnNumber: 33
                                                                        }, this),
                                                                        isVerified && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                                            className: "px-2 py-1 text-xs rounded bg-gray-200 text-gray-700 hover:bg-gray-300 transition-colors",
                                                                            onClick: ()=>setSelectedVerificationHypothesis(hypothesis.id),
                                                                            children: "View Results"
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                                                            lineNumber: 1623,
                                                                            columnNumber: 31
                                                                        }, this)
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                                                    lineNumber: 1601,
                                                                    columnNumber: 27
                                                                }, this)
                                                            ]
                                                        }, hypothesis.id, true, {
                                                            fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                                            lineNumber: 1580,
                                                            columnNumber: 25
                                                        }, this);
                                                    })
                                                }, void 0, false, {
                                                    fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                                    lineNumber: 1570,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "mt-4 flex justify-between",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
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
                                                            children: loadingStates.verification ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "flex items-center",
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                                                        className: "animate-spin mr-2 h-4 w-4",
                                                                        xmlns: "http://www.w3.org/2000/svg",
                                                                        fill: "none",
                                                                        viewBox: "0 0 24 24",
                                                                        children: [
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                                                                                className: "opacity-25",
                                                                                cx: "12",
                                                                                cy: "12",
                                                                                r: "10",
                                                                                stroke: "currentColor",
                                                                                strokeWidth: "4"
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                                                                lineNumber: 1679,
                                                                                columnNumber: 29
                                                                            }, this),
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                                                                className: "opacity-75",
                                                                                fill: "currentColor",
                                                                                d: "M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                                                                lineNumber: 1680,
                                                                                columnNumber: 29
                                                                            }, this)
                                                                        ]
                                                                    }, void 0, true, {
                                                                        fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                                                        lineNumber: 1678,
                                                                        columnNumber: 27
                                                                    }, this),
                                                                    "Verifying All Hypotheses..."
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                                                lineNumber: 1677,
                                                                columnNumber: 25
                                                            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                                                        xmlns: "http://www.w3.org/2000/svg",
                                                                        className: "h-5 w-5 mr-1",
                                                                        viewBox: "0 0 20 20",
                                                                        fill: "currentColor",
                                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                                                            fillRule: "evenodd",
                                                                            d: "M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z",
                                                                            clipRule: "evenodd"
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                                                            lineNumber: 1687,
                                                                            columnNumber: 29
                                                                        }, this)
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                                                        lineNumber: 1686,
                                                                        columnNumber: 27
                                                                    }, this),
                                                                    "Verify All Hypotheses"
                                                                ]
                                                            }, void 0, true)
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                                            lineNumber: 1639,
                                                            columnNumber: 21
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                            className: "px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed",
                                                            disabled: loadingStates.verification || verificationResults.length === 0,
                                                            onClick: generateVerificationSummary,
                                                            children: loadingStates.verification ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "flex items-center",
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                                                        className: "animate-spin mr-2 h-4 w-4",
                                                                        xmlns: "http://www.w3.org/2000/svg",
                                                                        fill: "none",
                                                                        viewBox: "0 0 24 24",
                                                                        children: [
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                                                                                className: "opacity-25",
                                                                                cx: "12",
                                                                                cy: "12",
                                                                                r: "10",
                                                                                stroke: "currentColor",
                                                                                strokeWidth: "4"
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                                                                lineNumber: 1702,
                                                                                columnNumber: 29
                                                                            }, this),
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                                                                className: "opacity-75",
                                                                                fill: "currentColor",
                                                                                d: "M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                                                                lineNumber: 1703,
                                                                                columnNumber: 29
                                                                            }, this)
                                                                        ]
                                                                    }, void 0, true, {
                                                                        fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                                                        lineNumber: 1701,
                                                                        columnNumber: 27
                                                                    }, this),
                                                                    "Generating Bug Reports..."
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                                                lineNumber: 1700,
                                                                columnNumber: 25
                                                            }, this) : 'Generate Bug Reports'
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                                            lineNumber: 1694,
                                                            columnNumber: 21
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                                    lineNumber: 1637,
                                                    columnNumber: 19
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                            lineNumber: 1568,
                                            columnNumber: 17
                                        }, this),
                                        selectedVerificationHypothesis !== null && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "border rounded-lg p-4",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                    className: "font-semibold text-lg mb-4",
                                                    children: "Verification Results"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                                    lineNumber: 1715,
                                                    columnNumber: 21
                                                }, this),
                                                verificationResults.filter((r)=>r.hypothesisId === selectedVerificationHypothesis).map((result)=>{
                                                    const hypothesis = hypotheses.find((h)=>h.id === result.hypothesisId);
                                                    if (!hypothesis) return null;
                                                    // Extract hypothesis details
                                                    const lines = hypothesis.description.split('\n');
                                                    const title = lines[0].replace(/^###\s*\d+\.\s*/, '').trim();
                                                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "space-y-4",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h4", {
                                                                className: "font-medium text-base border-b pb-2",
                                                                children: [
                                                                    "Hypothesis ",
                                                                    result.hypothesisId,
                                                                    ": ",
                                                                    title
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                                                lineNumber: 1727,
                                                                columnNumber: 27
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "grid grid-cols-1 gap-4",
                                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                    className: "border rounded-lg p-3 bg-gray-50",
                                                                    children: [
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h5", {
                                                                            className: "font-medium text-sm mb-2 text-blue-800",
                                                                            children: "Verification with Annotated Image"
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                                                            lineNumber: 1734,
                                                                            columnNumber: 31
                                                                        }, this),
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                            className: "max-h-60 overflow-y-auto p-2 bg-white border rounded",
                                                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                                className: "text-sm text-gray-700 whitespace-pre-line",
                                                                                children: result.annotatedImageResult
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                                                                lineNumber: 1738,
                                                                                columnNumber: 33
                                                                            }, this)
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                                                            lineNumber: 1737,
                                                                            columnNumber: 31
                                                                        }, this)
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                                                    lineNumber: 1733,
                                                                    columnNumber: 29
                                                                }, this)
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                                                lineNumber: 1731,
                                                                columnNumber: 27
                                                            }, this)
                                                        ]
                                                    }, result.hypothesisId, true, {
                                                        fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                                        lineNumber: 1726,
                                                        columnNumber: 25
                                                    }, this);
                                                })
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                            lineNumber: 1714,
                                            columnNumber: 19
                                        }, this),
                                        annotatedImageBugReport && annotatedImageBugReport.length > 0 || initialState?.annotatedImageBugReport && initialState.annotatedImageBugReport.length > 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "border rounded-lg p-4 bg-blue-50",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                    className: "font-semibold text-lg mb-2 text-blue-800",
                                                    children: "Bug Report"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                                    lineNumber: 1765,
                                                    columnNumber: 21
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "border rounded-lg p-3 bg-gray-50",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h5", {
                                                            className: "font-medium text-sm mb-2 text-blue-800",
                                                            children: "Bug Report from Annotated Image Analysis"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                                            lineNumber: 1768,
                                                            columnNumber: 23
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "p-3 bg-white border border-blue-200 rounded-lg",
                                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                className: "text-sm text-gray-700 whitespace-pre-line",
                                                                children: annotatedImageBugReport || initialState?.annotatedImageBugReport || "No bug report generated for annotated image"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                                                lineNumber: 1772,
                                                                columnNumber: 25
                                                            }, this)
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                                            lineNumber: 1771,
                                                            columnNumber: 23
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                                    lineNumber: 1767,
                                                    columnNumber: 21
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "mt-2 text-xs text-gray-500 italic",
                                                    children: "Concise report generated from annotated image verification results"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                                    lineNumber: 1778,
                                                    columnNumber: 21
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                            lineNumber: 1764,
                                            columnNumber: 19
                                        }, this) : null
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                    lineNumber: 1566,
                                    columnNumber: 15
                                }, this),
                                error && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "mt-2 p-2 bg-red-100 border border-red-300 text-red-700 rounded",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "text-sm",
                                        children: error
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                        lineNumber: 1788,
                                        columnNumber: 19
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                                    lineNumber: 1787,
                                    columnNumber: 17
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                            lineNumber: 1565,
                            columnNumber: 13
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                    lineNumber: 1168,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "p-4 border-t bg-gray-50 flex justify-between",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            onClick: handlePrevStep,
                            className: "px-4 py-2 border rounded transition-colors disabled:text-gray-400 disabled:border-gray-200 disabled:cursor-not-allowed text-gray-700 border-gray-300 hover:bg-gray-100",
                            disabled: currentStep === 1,
                            children: "Previous"
                        }, void 0, false, {
                            fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                            lineNumber: 1797,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "text-sm text-gray-500",
                            children: [
                                "Step ",
                                currentStep,
                                " of 4"
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                            lineNumber: 1805,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            onClick: handleNextStep,
                            disabled: currentStep === 1 && !uiDescription.trim() || currentStep === 2 && hypotheses.length === 0,
                            className: "px-4 py-2 rounded transition-colors disabled:opacity-50 disabled:cursor-not-allowed bg-blue-600 text-white hover:bg-blue-700",
                            children: currentStep === 4 ? 'Finish' : 'Next'
                        }, void 0, false, {
                            fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                            lineNumber: 1809,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
                    lineNumber: 1796,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
            lineNumber: 1083,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/app/components/BugDetectionPipeline.tsx",
        lineNumber: 1082,
        columnNumber: 5
    }, this);
};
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
}}),
"[project]/src/app/page.tsx [app-ssr] (ecmascript)": ((__turbopack_context__) => {
"use strict";

var { r: __turbopack_require__, f: __turbopack_module_context__, i: __turbopack_import__, s: __turbopack_esm__, v: __turbopack_export_value__, n: __turbopack_export_namespace__, c: __turbopack_cache__, M: __turbopack_modules__, l: __turbopack_load__, j: __turbopack_dynamic__, P: __turbopack_resolve_absolute_path__, U: __turbopack_relative_url__, R: __turbopack_resolve_module_id_path__, b: __turbopack_worker_blob_url__, g: global, __dirname, x: __turbopack_external_require__, y: __turbopack_external_import__, z: __turbopack_require_stub__ } = __turbopack_context__;
{
__turbopack_esm__({
    "default": (()=>Home)
});
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_import__("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_import__("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$shared$2f$lib$2f$app$2d$dynamic$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_import__("[project]/node_modules/next/dist/shared/lib/app-dynamic.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$components$2f$BugDetectionPipeline$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_import__("[project]/src/app/components/BugDetectionPipeline.tsx [app-ssr] (ecmascript)");
'use client';
;
;
;
;
// Dynamically import the ImageAnnotator component to avoid SSR issues with canvas
const ImageAnnotator = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$shared$2f$lib$2f$app$2d$dynamic$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"])(async ()=>{
    typeof require.resolveWeak !== "undefined" && require.resolveWeak("./components/ImageAnnotator");
}, {
    loadableGenerated: {
        modules: [
            "src/app/page.tsx -> " + "./components/ImageAnnotator"
        ]
    },
    ssr: false
});
// Dynamically import the HeatmapViewer component
const HeatmapViewer = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$shared$2f$lib$2f$app$2d$dynamic$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"])(async ()=>{
    typeof require.resolveWeak !== "undefined" && require.resolveWeak("./components/HeatmapViewer");
}, {
    loadableGenerated: {
        modules: [
            "src/app/page.tsx -> " + "./components/HeatmapViewer"
        ]
    },
    ssr: false
});
// Dynamically import the BugDetectionPipeline component
const BugDetectionPipeline = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$shared$2f$lib$2f$app$2d$dynamic$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"])(async ()=>{
    typeof require.resolveWeak !== "undefined" && require.resolveWeak("./components/BugDetectionPipeline");
}, {
    loadableGenerated: {
        modules: [
            "src/app/page.tsx -> " + "./components/BugDetectionPipeline"
        ]
    },
    ssr: false
});
function Home() {
    const [images, setImages] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])([]);
    const [currentImageIndex, setCurrentImageIndex] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(-1);
    // Add a key state to force re-render of the file input
    const [fileInputKey, setFileInputKey] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(0);
    const fileInputRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    // Use a Map to track isParsedSentences for each image by its analysis ID
    const [parsedSentencesMap, setParsedSentencesMap] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(new Map());
    // State to track if heatmap viewer is open
    const [showHeatmap, setShowHeatmap] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    // State to track the current analysis ID
    const [currentAnalysisId, setCurrentAnalysisId] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])('');
    // New states for loading saved analyses
    const [analysisIdInput, setAnalysisIdInput] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])('');
    const [isLoading, setIsLoading] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const [loadError, setLoadError] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const [showBugDetectionPipeline, setShowBugDetectionPipeline] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const [pipelineData, setPipelineData] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    // Store loaded analysis IDs in local storage to allow quick access to previous analyses
    const [loadedAnalysisIds, setLoadedAnalysisIds] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])([]);
    // Load previously loaded analysis IDs from local storage on initial render
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        const storedIds = localStorage.getItem('loadedAnalysisIds');
        if (storedIds) {
            try {
                const parsedIds = JSON.parse(storedIds);
                if (Array.isArray(parsedIds)) {
                    setLoadedAnalysisIds(parsedIds);
                }
            } catch (e) {
                console.error('Error parsing stored analysis IDs:', e);
            }
        }
    }, []);
    // Save loaded analysis IDs to local storage when they change
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        if (loadedAnalysisIds.length > 0) {
            localStorage.setItem('loadedAnalysisIds', JSON.stringify(loadedAnalysisIds));
        }
    }, [
        loadedAnalysisIds
    ]);
    /**
   * Handles loading a saved analysis by ID
   */ const handleLoadAnalysis = async (analysisId)=>{
        if (!analysisId.trim()) {
            setLoadError('Please enter an analysis ID');
            return;
        }
        setIsLoading(true);
        setLoadError(null);
        try {
            // Load the analysis data
            const data = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$components$2f$BugDetectionPipeline$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["loadAnalysisData"])(analysisId);
            console.log('Loaded analysis data:', data);
            console.log('Bug reports in loaded data:', {
                originalImageBugReport: data.originalImageBugReport,
                annotatedImageBugReport: data.annotatedImageBugReport
            });
            // Load the original image file
            let imageFile;
            try {
                // Fetch the original image from the server
                const imageResponse = await fetch(`http://localhost:8001/get-original-image/${analysisId}`);
                if (!imageResponse.ok) {
                    throw new Error(`Failed to fetch image: ${imageResponse.statusText}`);
                }
                // Convert the response to a blob and then to a File
                const imageBlob = await imageResponse.blob();
                imageFile = new File([
                    imageBlob
                ], data.imageFileName || 'original.png', {
                    type: 'image/png'
                });
                console.log('Loaded original image file:', imageFile);
            } catch (imageError) {
                console.error('Error fetching original image:', imageError);
                // Create an empty placeholder file if we couldn't load the real image
                imageFile = new File([], data.imageFileName || 'placeholder.png', {
                    type: 'image/png'
                });
            }
            // Store the loaded data
            setPipelineData({
                ...data,
                imageFile
            });
            // Add this ID to the list of loaded analyses if it's not already there
            setLoadedAnalysisIds((prev)=>{
                if (!prev.includes(analysisId)) {
                    return [
                        analysisId,
                        ...prev.slice(0, 9)
                    ]; // Keep up to 10 most recent IDs
                }
                return prev;
            });
            // Show the bug detection pipeline with the loaded data
            setShowBugDetectionPipeline(true);
            // Clear the input field
            setAnalysisIdInput('');
        } catch (error) {
            console.error('Error loading analysis data:', error);
            setLoadError(`Error loading analysis: ${error instanceof Error ? error.message : 'Unknown error'}`);
        } finally{
            setIsLoading(false);
        }
    };
    /**
   * Handles closing the bug detection pipeline
   */ const handleClosePipeline = ()=>{
        setShowBugDetectionPipeline(false);
        setPipelineData(null);
    };
    /**
   * Handles image upload and adds it to the images array
   * @param {React.ChangeEvent<HTMLInputElement>} event - The file input change event
   */ const handleImageUpload = (event)=>{
        const files = event.target.files;
        if (!files) return;
        const newImages = Array.from(files).map((file)=>({
                id: Math.floor(Math.random() * 1000000),
                file,
                annotations: []
            }));
        setImages((prev)=>[
                ...prev,
                ...newImages
            ]);
        if (currentImageIndex === -1) {
            setCurrentImageIndex(0);
        }
        // Reset the file input by updating the key
        setFileInputKey((prev)=>prev + 1);
        // Also reset the value to ensure it's cleared
        if (fileInputRef.current) {
            fileInputRef.current.value = '';
        }
    };
    /**
   * Resets the entire application state
   */ const handleReset = (imageId)=>{
        // Only reset the specified image
        if (imageId !== undefined) {
            setImages((prev)=>{
                const newImages = [
                    ...prev
                ];
                const imageIndex = newImages.findIndex((img)=>img.id === imageId);
                if (imageIndex !== -1) {
                    newImages[imageIndex] = {
                        ...newImages[imageIndex],
                        annotations: []
                    };
                }
                return newImages;
            });
        }
    };
    /**
   * Deletes a specific image from the images array
   * @param {number} index - The index of the image to delete
   */ const handleDeleteImage = (index)=>{
        setImages((prev)=>{
            const newImages = prev.filter((_, i)=>i !== index);
            // If we're deleting the current image, adjust the current index
            if (index === currentImageIndex) {
                // If there are images after this one, stay at same index
                // Otherwise, go to previous image
                if (index >= newImages.length) {
                    setCurrentImageIndex(Math.max(newImages.length - 1, -1));
                }
            } else if (index < currentImageIndex) {
                // If we're deleting an image before the current one, decrement the index
                setCurrentImageIndex((prev)=>prev - 1);
            }
            return newImages;
        });
    };
    /**
   * Opens the heatmap viewer with the current analysis ID
   * @param {string} analysisId - The ID of the analysis to view
   */ const handleOpenHeatmap = (analysisId)=>{
        setCurrentAnalysisId(analysisId);
        setShowHeatmap(true);
    };
    /**
   * Closes the heatmap viewer
   */ const handleCloseHeatmap = ()=>{
        setShowHeatmap(false);
    };
    /**
   * Updates the parsed state when it changes in the HeatmapViewer
   * @param {boolean} isParsed - Whether the sentences are parsed
   */ const handleParsedStateChange = (isParsed)=>{
        // Get the current value from the map
        const currentValue = parsedSentencesMap.get(currentAnalysisId);
        // Only update if the value is actually changing
        if (currentValue !== isParsed) {
            // Update the parsed state in the map for the current analysis ID
            setParsedSentencesMap((prev)=>{
                const newMap = new Map(prev);
                newMap.set(currentAnalysisId, isParsed);
                return newMap;
            });
        }
    };
    // Get the current isParsedSentences value for the current analysis ID
    const currentIsParsedSentences = currentAnalysisId ? parsedSentencesMap.get(currentAnalysisId) || false : false;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "flex flex-col items-center min-h-screen p-8",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                className: "text-3xl font-bold mb-8",
                children: "UI Bug Detector"
            }, void 0, false, {
                fileName: "[project]/src/app/page.tsx",
                lineNumber: 275,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "w-full px-4",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex flex-col gap-4 mb-8",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex items-center gap-4",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                        ref: fileInputRef,
                                        type: "file",
                                        accept: "image/*",
                                        multiple: true,
                                        onChange: handleImageUpload,
                                        className: "flex-1 p-2 border rounded hover:border-blue-500 transition-colors cursor-pointer"
                                    }, fileInputKey, false, {
                                        fileName: "[project]/src/app/page.tsx",
                                        lineNumber: 280,
                                        columnNumber: 13
                                    }, this),
                                    images.length > 1 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "flex gap-2",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                onClick: ()=>setCurrentImageIndex((prev)=>Math.max(0, prev - 1)),
                                                className: "px-4 py-2 bg-blue-500 text-white rounded disabled:bg-gray-300 hover:bg-blue-600 transition-colors",
                                                disabled: currentImageIndex <= 0,
                                                children: "Previous"
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/page.tsx",
                                                lineNumber: 291,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                onClick: ()=>setCurrentImageIndex((prev)=>Math.min(images.length - 1, prev + 1)),
                                                className: "px-4 py-2 bg-blue-500 text-white rounded disabled:bg-gray-300 hover:bg-blue-600 transition-colors",
                                                disabled: currentImageIndex >= images.length - 1,
                                                children: "Next"
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/page.tsx",
                                                lineNumber: 298,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/app/page.tsx",
                                        lineNumber: 290,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/page.tsx",
                                lineNumber: 279,
                                columnNumber: 11
                            }, this),
                            images.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex gap-2 overflow-x-auto py-2",
                                children: images.map((image, index)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: `relative group ${index === currentImageIndex ? 'ring-2 ring-blue-500' : ''}`,
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                                src: URL.createObjectURL(image.file),
                                                alt: `Uploaded ${index + 1}`,
                                                className: "h-16 w-16 object-cover rounded cursor-pointer",
                                                onClick: ()=>setCurrentImageIndex(index)
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/page.tsx",
                                                lineNumber: 317,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                onClick: ()=>handleDeleteImage(index),
                                                className: "absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs opacity-0 group-hover:opacity-100 transition-opacity",
                                                title: "Delete image",
                                                children: "×"
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/page.tsx",
                                                lineNumber: 323,
                                                columnNumber: 19
                                            }, this)
                                        ]
                                    }, image.id, true, {
                                        fileName: "[project]/src/app/page.tsx",
                                        lineNumber: 313,
                                        columnNumber: 17
                                    }, this))
                            }, void 0, false, {
                                fileName: "[project]/src/app/page.tsx",
                                lineNumber: 311,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/page.tsx",
                        lineNumber: 278,
                        columnNumber: 9
                    }, this),
                    showBugDetectionPipeline && pipelineData ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(BugDetectionPipeline, {
                        imageFile: pipelineData.imageFile,
                        onClose: handleClosePipeline,
                        analysisId: pipelineData.analysisId,
                        initialState: {
                            currentStep: 4,
                            uiDescription: pipelineData.uiDescription,
                            hypotheses: pipelineData.hypotheses,
                            verificationResult: pipelineData.originalImageBugReport || pipelineData.annotatedImageBugReport,
                            analysisId: pipelineData.analysisId,
                            localizationData: pipelineData.localizationData,
                            selectedHypothesisId: pipelineData.localizationData.hypotheses[0]?.id || null,
                            verificationResults: pipelineData.verificationResults,
                            selectedVerificationHypothesis: pipelineData.verificationResults[0]?.hypothesisId || null,
                            originalImageBugReport: pipelineData.originalImageBugReport || '',
                            annotatedImageBugReport: pipelineData.annotatedImageBugReport || ''
                        }
                    }, void 0, false, {
                        fileName: "[project]/src/app/page.tsx",
                        lineNumber: 338,
                        columnNumber: 11
                    }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                        children: images.length > 0 && currentImageIndex >= 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(ImageAnnotator, {
                                    image: images[currentImageIndex],
                                    onAnnotationsUpdate: (annotations)=>{
                                        setImages((prev)=>{
                                            const newImages = [
                                                ...prev
                                            ];
                                            newImages[currentImageIndex] = {
                                                ...newImages[currentImageIndex],
                                                annotations
                                            };
                                            return newImages;
                                        });
                                    },
                                    onReset: handleReset,
                                    onOpenHeatmap: handleOpenHeatmap
                                }, void 0, false, {
                                    fileName: "[project]/src/app/page.tsx",
                                    lineNumber: 360,
                                    columnNumber: 17
                                }, this),
                                showHeatmap && currentAnalysisId && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(HeatmapViewer, {
                                    analysisId: currentAnalysisId,
                                    onClose: handleCloseHeatmap,
                                    initialParsedState: currentIsParsedSentences,
                                    onParsedStateChange: handleParsedStateChange
                                }, void 0, false, {
                                    fileName: "[project]/src/app/page.tsx",
                                    lineNumber: 378,
                                    columnNumber: 19
                                }, this)
                            ]
                        }, void 0, true) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex items-center justify-center h-[600px] border-2 border-dashed border-gray-300 rounded-lg",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "text-gray-500",
                                children: "Upload an image to start annotating or load a saved analysis"
                            }, void 0, false, {
                                fileName: "[project]/src/app/page.tsx",
                                lineNumber: 388,
                                columnNumber: 17
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/src/app/page.tsx",
                            lineNumber: 387,
                            columnNumber: 15
                        }, this)
                    }, void 0, false),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "w-full max-w-full mt-8 p-4 border rounded-lg bg-gray-50",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                className: "text-xl font-semibold mb-4",
                                children: "Load Saved Analysis"
                            }, void 0, false, {
                                fileName: "[project]/src/app/page.tsx",
                                lineNumber: 396,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex gap-2 mb-4",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                        type: "text",
                                        value: analysisIdInput,
                                        onChange: (e)=>setAnalysisIdInput(e.target.value),
                                        placeholder: "Enter analysis ID",
                                        className: "flex-1 p-2 border rounded"
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/page.tsx",
                                        lineNumber: 399,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        onClick: ()=>handleLoadAnalysis(analysisIdInput),
                                        disabled: isLoading || !analysisIdInput.trim(),
                                        className: "px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 disabled:bg-gray-400 transition-colors",
                                        children: isLoading ? 'Loading...' : 'Load Analysis'
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/page.tsx",
                                        lineNumber: 406,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/page.tsx",
                                lineNumber: 398,
                                columnNumber: 11
                            }, this),
                            loadError && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "p-2 mb-4 bg-red-100 border border-red-300 text-red-700 rounded",
                                children: loadError
                            }, void 0, false, {
                                fileName: "[project]/src/app/page.tsx",
                                lineNumber: 416,
                                columnNumber: 13
                            }, this),
                            loadedAnalysisIds.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                        className: "text-lg font-medium mb-2",
                                        children: "Recent Analyses"
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/page.tsx",
                                        lineNumber: 424,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "flex flex-wrap gap-2",
                                        children: loadedAnalysisIds.map((id)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                onClick: ()=>handleLoadAnalysis(id),
                                                className: "px-3 py-1 bg-gray-200 hover:bg-gray-300 rounded text-sm transition-colors",
                                                children: id
                                            }, id, false, {
                                                fileName: "[project]/src/app/page.tsx",
                                                lineNumber: 427,
                                                columnNumber: 19
                                            }, this))
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/page.tsx",
                                        lineNumber: 425,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/page.tsx",
                                lineNumber: 423,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/page.tsx",
                        lineNumber: 395,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/page.tsx",
                lineNumber: 277,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/app/page.tsx",
        lineNumber: 274,
        columnNumber: 5
    }, this);
}
}}),
"[project]/src/app/page.tsx [app-rsc] (ecmascript, Next.js server component, client modules ssr)": ((__turbopack_context__) => {

var { r: __turbopack_require__, f: __turbopack_module_context__, i: __turbopack_import__, s: __turbopack_esm__, v: __turbopack_export_value__, n: __turbopack_export_namespace__, c: __turbopack_cache__, M: __turbopack_modules__, l: __turbopack_load__, j: __turbopack_dynamic__, P: __turbopack_resolve_absolute_path__, U: __turbopack_relative_url__, R: __turbopack_resolve_module_id_path__, b: __turbopack_worker_blob_url__, g: global, __dirname, t: __turbopack_require_real__ } = __turbopack_context__;
{
}}),

};

//# sourceMappingURL=%5Broot%20of%20the%20server%5D__c02f75._.js.map