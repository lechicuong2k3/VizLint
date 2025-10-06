'use client';

import React, { useState, useEffect } from 'react';

interface BugDetectionPipelineProps {
  imageFile: File;
  onClose: () => void;
  analysisId?: string;
  initialState?: {
    currentStep: number;
    uiDescription: string;
    hypotheses: Array<{id: number, description: string, selected: boolean}>;
    verificationResult: string;
    analysisId?: string;
    localizationData?: {
      labeled_image_path: string;
      hypotheses: HypothesisLocalization[];
    };
    selectedHypothesisId?: number | null;
    viewMode?: 'heatmap' | 'boxes-only';
    verificationResults?: VerificationResult[];
    selectedVerificationHypothesis?: number | null;
    originalImageBugReport?: string;
    annotatedImageBugReport?: string;
  };
  onStateChange?: (state: {
    currentStep: number;
    uiDescription: string;
    hypotheses: Array<{id: number, description: string, selected: boolean}>;
    verificationResult: string;
    analysisId?: string;
    localizationData?: {
      labeled_image_path: string;
      hypotheses: HypothesisLocalization[];
    };
    selectedHypothesisId?: number | null;
    viewMode?: 'heatmap' | 'boxes-only';
    verificationResults?: VerificationResult[];
    selectedVerificationHypothesis?: number | null;
    originalImageBugReport?: string;
    annotatedImageBugReport?: string;
  }) => void;
}

// Add these types for the localization data
interface LocalizationComponent {
  component: {
    content: string;
    bbox: number[];
  };
  attention: number;
  type: string;
  proximity_match?: boolean;
  distance?: number;
}

interface HypothesisLocalization {
  id: number;
  title: string;
  heatmap_path: string;
  boxes_path: string;
  boxes_only_path: string;
  high_attention_components: LocalizationComponent[];
}

// First, add additional state variables for verification
interface VerificationResult {
  hypothesisId: number;
  originalImageResult: string;
  annotatedImageResult: string;
}

const BugDetectionPipeline: React.FC<BugDetectionPipelineProps> = ({ 
  imageFile, 
  onClose,
  analysisId,
  initialState,
  onStateChange 
}) => {
  const [currentStep, setCurrentStep] = useState(initialState?.currentStep || 1);
  const [loadingStates, setLoadingStates] = useState({
    description: false,
    hypotheses: false,
    localization: false,
    verification: false,
    completePipeline: false
  });
  const [uiDescription, setUiDescription] = useState(initialState?.uiDescription || '');
  const [hypotheses, setHypotheses] = useState<Array<{id: number, description: string, selected: boolean}>>(
    initialState?.hypotheses || []
  );
  const [verificationResult, setVerificationResult] = useState(initialState?.verificationResult || '');
  const [error, setError] = useState<string | null>(null);
  const [hypothesisAnalysisId, setHypothesisAnalysisId] = useState<string | undefined>(initialState?.analysisId);
  const [localizationData, setLocalizationData] = useState<{
    labeled_image_path: string;
    hypotheses: HypothesisLocalization[];
  }>(initialState?.localizationData || { labeled_image_path: "", hypotheses: [] });
  const [selectedHypothesisId, setSelectedHypothesisId] = useState<number | null>(
    initialState?.selectedHypothesisId || null
  );
  const [viewMode, setViewMode] = useState<'heatmap' | 'boxes-only'>(
    initialState?.viewMode || 'heatmap'
  );
  const [localizedAnalysisIds, setLocalizedAnalysisIds] = useState<Set<string>>(new Set());
  const [verificationResults, setVerificationResults] = useState<VerificationResult[]>(initialState?.verificationResults || []);
  const [selectedVerificationHypothesis, setSelectedVerificationHypothesis] = useState<number | null>(initialState?.selectedVerificationHypothesis || null);
  const [summaryVerification, setSummaryVerification] = useState<string>('');
  const [verificationInProgress, setVerificationInProgress] = useState<number | null>(null);
  const [abortController, setAbortController] = useState<AbortController | null>(null);
  // Add these additional state variables
  const [originalImageBugReport, setOriginalImageBugReport] = useState<string>(initialState?.originalImageBugReport || '');
  const [annotatedImageBugReport, setAnnotatedImageBugReport] = useState<string>(initialState?.annotatedImageBugReport || '');
  // Add a new state to manage the modal display instead of replacing content
  const [showAnalysisModal, setShowAnalysisModal] = useState<boolean>(false);
  
  useEffect(() => {
    // Only trigger the state change if onStateChange is provided
    // AND if any of the state values have actually changed
    if (onStateChange && 
        (initialState?.currentStep !== currentStep ||
         initialState?.uiDescription !== uiDescription ||
         JSON.stringify(initialState?.hypotheses) !== JSON.stringify(hypotheses) ||
         initialState?.verificationResult !== verificationResult ||
         initialState?.analysisId !== hypothesisAnalysisId ||
         JSON.stringify(initialState?.localizationData) !== JSON.stringify(localizationData) ||
         initialState?.selectedHypothesisId !== selectedHypothesisId ||
         initialState?.viewMode !== viewMode ||
         JSON.stringify(initialState?.verificationResults) !== JSON.stringify(verificationResults) ||
         initialState?.selectedVerificationHypothesis !== selectedVerificationHypothesis ||
         initialState?.originalImageBugReport !== originalImageBugReport ||
         initialState?.annotatedImageBugReport !== annotatedImageBugReport ||
         !initialState)) {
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
  useEffect(() => {
    if (currentStep === 3) {
      // If we have localization data but no selected hypothesis, select the first one
      if (localizationData.hypotheses.length > 0 && selectedHypothesisId === null) {
        setSelectedHypothesisId(localizationData.hypotheses[0].id);
      }
    }
  }, [currentStep, localizationData.hypotheses, selectedHypothesisId]);

  // Add useEffect to set the selected verification hypothesis when entering step 4 if results exist
  useEffect(() => {
    if (currentStep === 4) {
      // If we have verification results but no selected hypothesis, select the first one
      if (verificationResults.length > 0 && selectedVerificationHypothesis === null) {
        setSelectedVerificationHypothesis(verificationResults[0].hypothesisId);
      }
    }
  }, [currentStep, verificationResults, selectedVerificationHypothesis]);

  // Add a useEffect to check data availability when changing steps
  useEffect(() => {
    // When switching between steps, check if data is already available
    // to prevent showing loading indicators unnecessarily
    if (currentStep === 1 && uiDescription) {
      // If UI description is already available, make sure loading indicator is off
      setLoadingStates(prev => ({
        ...prev,
        description: false
      }));
    } else if (currentStep === 2 && hypotheses.length > 0) {
      // If hypotheses are already available, make sure loading indicator is off
      setLoadingStates(prev => ({
        ...prev,
        hypotheses: false
      }));
    } else if (currentStep === 3 && localizationData.hypotheses.length > 0) {
      // If localization data is already available, make sure loading indicator is off
      setLoadingStates(prev => ({
        ...prev,
        localization: false
      }));
    } else if (currentStep === 4 && verificationResults.length > 0) {
      // If verification results are already available, make sure loading indicator is off
      setLoadingStates(prev => ({
        ...prev,
        verification: false
      }));
    }
  }, [currentStep, uiDescription, hypotheses.length, localizationData.hypotheses.length, verificationResults.length]);

  // Add this useEffect to log bug report values when on step 4
  useEffect(() => {
    if (currentStep === 4) {
      console.log("Step 4 bug report values:", { 
        originalImageBugReport, 
        annotatedImageBugReport,
        verificationResult
      });
    }
  }, [currentStep, originalImageBugReport, annotatedImageBugReport, verificationResult]);

  const steps = [
    { number: 1, name: "Generate UI Descriptions", description: "Generate description of UI in screenshot image" },
    { number: 2, name: "Hypothesis Generation", description: "Generate possible UI errors based on the descriptions" },
    { number: 3, name: "Localization", description: "Use heatmaps and bounding boxes to guide the model's attention" },
    { number: 4, name: "Verification", description: "Verify detected issues through structured prompts" },
  ];

  const handleNextStep = () => {
    if (currentStep < 4) {
      setCurrentStep(currentStep + 1);
    } else if (currentStep === 4) {
      // When finishing at step 4, save all data
      saveAnalysisData().then(() => {
        if (onClose) {
      onClose();
        }
      });
    }
  };

  const handlePrevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleClose = () => {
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
  const generateUiDescription = async () => {
    try {
      setLoadingStates(prev => ({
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
        body: formData,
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
    } finally {
      // Make sure loading state is always set to false when finished
      setLoadingStates(prev => ({
        ...prev,
        description: false
      }));
    }
  };

  // Function to generate hypotheses using the API
  const generateHypotheses = async () => {
    try {
      setLoadingStates(prev => ({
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
        body: formData,
      });
      
      console.log("API response status:", response.status);
      const data = await response.json();
      console.log("API response data:", data);
      
      if (data.success) {
        setHypotheses(data.hypotheses.map((h: {id: number, description: string, selected?: boolean}) => ({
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
    } finally {
      setLoadingStates(prev => ({
        ...prev,
        hypotheses: false
      }));
    }
  };

  // Add this function in the component to generate localization data
  const generateLocalizationData = async () => {
    try {
      setLoadingStates(prev => ({
        ...prev,
        localization: true
      }));
      setError(null);
      
      console.log("Generating localization data...");
      
      if (!hypothesisAnalysisId) {
        setError("No analysis ID available. Please regenerate hypotheses first.");
        setLoadingStates(prev => ({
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
        setLocalizedAnalysisIds(prev => {
          const updated = new Set(prev);
          updated.add(hypothesisAnalysisId!);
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
    } finally {
      setLoadingStates(prev => ({
        ...prev,
        localization: false
      }));
    }
  };

  // Modify the runCompletePipeline function to properly reset loading states
  const runCompletePipeline = async () => {
    // Create a new AbortController for this pipeline run
    const controller = new AbortController();
    setAbortController(controller);

    setLoadingStates(prev => ({
      ...prev,
      completePipeline: true
    }));
    setError(null);
    
    try {
      // Move to Step 1 and show progress
      setCurrentStep(1);
      
      // Step 1: Generate UI Description
      setLoadingStates(prev => ({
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
      setLoadingStates(prev => ({
        ...prev,
        description: false
      }));
      
      // Add a short delay to show the result before moving to the next step
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Check if the operation was aborted
      if (controller.signal.aborted) {
        throw new Error('Pipeline was stopped by user');
      }
      
      // Move to Step 2 and show progress
      setCurrentStep(2);
      
      // Step 2: Generate Hypotheses
      setLoadingStates(prev => ({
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
      
      const newHypotheses = data2.hypotheses.map((h: {id: number, description: string, selected?: boolean}) => ({
        id: h.id,
        description: h.description,
        selected: h.selected !== undefined ? h.selected : true
      }));
      
      setHypotheses(newHypotheses);
      setHypothesisAnalysisId(data2.analysis_id);
      
      // Reset loading state for step 2
      setLoadingStates(prev => ({
        ...prev,
        hypotheses: false
      }));
      
      // Add a short delay to show the result before moving to the next step
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Check if aborted before proceeding to step 3
      if (controller.signal.aborted) {
        throw new Error('Pipeline was stopped by user');
      }

      // Move to Step 3 and show progress
      setCurrentStep(3);
      
      // Step 3: Generate Localization
      setLoadingStates(prev => ({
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
      setLoadingStates(prev => ({
        ...prev,
        localization: false
      }));
      
      // Add a short delay to show the result before moving to the next step
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Check if aborted before proceeding to step 4
      if (controller.signal.aborted) {
        throw new Error('Pipeline was stopped by user');
      }

      // Move to Step 4 and generate final results
      setCurrentStep(4);
      
      // Step 4: Verify each hypothesis (annotated image only)
      setLoadingStates(prev => ({
        ...prev,
        verification: true
      }));
      console.log("Step 4: Verifying hypotheses...");
      
      // Clear the previous verification results when starting new verifications
      setVerificationResults([]);
      
      try {
        // For each hypothesis:
        for (const hypothesis of newHypotheses) {
          setVerificationInProgress(hypothesis.id);
          
          // Parse the hypothesis description to extract sections
          const sections = {
            title: '',
            correctBehavior: '',
            possibleBug: '',
            componentsToCheck: [] as string[]
          };
          
          // Extract title (first line)
          const lines = hypothesis.description.split('\n');
          sections.title = lines[0].replace(/^###\s*\d+\.\s*/, '').trim();
          
          let currentSection = '';
          lines.forEach((line: string) => {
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
              const hypothesisLoc = data3.hypotheses.find((h: HypothesisLocalization) => h.id === hypothesis.id);
              if (hypothesisLoc) {
                // Get the annotated image URL
                const annotatedImageUrl = `http://localhost:8001${hypothesisLoc.boxes_only_path}`;
                
                // Fetch the image as a blob
                const imageResponse = await fetch(annotatedImageUrl);
                const imageBlob = await imageResponse.blob();
                
                // Create a new File object from the blob
                const annotatedImageFile = new File([imageBlob], 'annotated_image.png', { type: 'image/png' });
                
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
          setVerificationResults(prev => [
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
        setVerificationResults(prev => {
          if (prev.length > 0) {
            setSelectedVerificationHypothesis(prev[0].hypothesisId);
          }
          return prev;
        });
        
        // Add a short delay to allow the UI to update and state to be properly set
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        // Reset verification loading state before generating summary
        setLoadingStates(prev => ({
          ...prev,
          verification: false
        }));
        
        // Add another short delay to ensure loading state is updated
        await new Promise(resolve => setTimeout(resolve, 500));
        
        // Now generate the bug report (from annotated results only) if we have verification results
        setVerificationResults(prev => {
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
        setLoadingStates(prev => ({
          ...prev,
          verification: false
        }));
      } finally {
        // Ensure verification in progress is cleared
        setVerificationInProgress(null);
        // Ensure verification loading state is cleared
        setLoadingStates(prev => ({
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
    } finally {
      // Clear the AbortController
      setAbortController(null);
      
      // Make sure to reset all loading states when the pipeline is done
      setLoadingStates(prev => ({
        ...prev,
        completePipeline: false
      }));
    }
  };

  // Update the loading setter functions
  const setStepLoading = (step: 'description' | 'hypotheses' | 'localization' | 'verification' | 'completePipeline', isLoading: boolean) => {
    setLoadingStates(prev => ({
      ...prev,
      [step]: isLoading
    }));
  };

  // Add the verification function with abort support
  const verifyHypothesis = async (hypothesisId: number) => {
    // Create a controller for this specific operation
    const controller = new AbortController();
    setAbortController(controller);
    
    setVerificationInProgress(hypothesisId);
    setError(null);
    
    try {
      const hypothesis = hypotheses.find(h => h.id === hypothesisId);
      if (!hypothesis) {
        throw new Error(`Hypothesis with ID ${hypothesisId} not found.`);
      }
      
      // Parse the hypothesis description to extract sections
      const sections = {
        title: '',
        correctBehavior: '',
        possibleBug: '',
        componentsToCheck: [] as string[]
      };
      
      // Extract title (first line)
      const lines = hypothesis.description.split('\n');
      sections.title = lines[0].replace(/^###\s*\d+\.\s*/, '').trim();
      
      // Extract sections
      let currentSection = '';
      lines.forEach((line: string) => {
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
        const hypothesisLoc = localizationData.hypotheses.find((h: HypothesisLocalization) => h.id === hypothesisId);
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
            const annotatedImageFile = new File([imageBlob], 'annotated_image.png', { type: 'image/png' });
            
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
      setVerificationResults(prev => {
        // If result for this hypothesis already exists, update it
        const exists = prev.some(r => r.hypothesisId === hypothesisId);
        if (exists) {
          return prev.map(r => r.hypothesisId === hypothesisId ? {
            hypothesisId,
            originalImageResult: '',
            annotatedImageResult: annotatedResult
          } : r);
        }
        // Otherwise add a new result
        return [...prev, {
          hypothesisId,
          originalImageResult: '',
          annotatedImageResult: annotatedResult
        }];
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
    } finally {
      setVerificationInProgress(null);
      setAbortController(null);
    }
  };

  // Function to generate summary from all verified hypotheses
  const generateVerificationSummary = async () => {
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
      verificationResults.forEach((result, index) => {
        const hypothesis = hypotheses.find(h => h.id === result.hypothesisId);
        if (hypothesis) {
          // Parse the hypothesis again to get sections
          const sections = {
            title: '',
            correctBehavior: '',
            possibleBug: '',
          };
          
          const lines = hypothesis.description.split('\n');
          sections.title = lines[0].replace(/^###\s*\d+\.\s*/, '').trim();
          
          let currentSection = '';
          lines.forEach((line: string) => {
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
        body: formData,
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
    } finally {
      setStepLoading('verification', false);
    }
  };

  // Add a new function to stop the pipeline
  const stopPipeline = () => {
    if (abortController) {
      abortController.abort();
      console.log("Pipeline execution aborted by user");
    }
  };

  // Add this function to save all analysis data
  const saveAnalysisData = async () => {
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
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(analysisData),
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

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-lg w-11/12 max-w-7xl max-h-[90vh] overflow-hidden flex flex-col">
        <div className="p-4 border-b flex justify-between items-center bg-gray-50">
          <h2 className="text-xl font-bold">UI Bug Detection Pipeline</h2>
          <button 
            onClick={handleClose}
            className="text-gray-500 hover:text-gray-700"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        
        {/* Steps indicator */}
        <div className="px-6 pt-4">
          <div className="flex mb-6">
            {steps.map((step) => (
              <div key={step.number} className="flex-1 relative">
                <div className={`flex flex-col items-center ${currentStep >= step.number ? 'text-blue-600' : 'text-gray-400'}`}>
                  <div className={`rounded-full h-10 w-10 flex items-center justify-center border-2 ${
                    currentStep > step.number ? 'bg-blue-600 text-white border-blue-600' : 
                    currentStep === step.number ? 'border-blue-600 text-blue-600' : 'border-gray-300'
                  }`}>
                    {currentStep > step.number ? (
                      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                      </svg>
                    ) : (
                      step.number
                    )}
                  </div>
                  <div className="text-center mt-2">
                    <div className="text-sm font-medium">{step.name}</div>
                    <div className="text-xs max-w-[150px] text-center">{step.description}</div>
                  </div>
                </div>
                {step.number < steps.length && (
                  <div className={`absolute top-5 w-full left-1/2 h-0.5 ${
                    currentStep > step.number ? 'bg-blue-600' : 'bg-gray-300'
                  }`}></div>
                )}
              </div>
            ))}
          </div>
          
          {/* Add Run Complete Pipeline button and Stop button */}
          <div className="flex justify-end mb-4 space-x-2">
            {abortController ? (
              <button
                onClick={stopPipeline}
                className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700 transition-colors flex items-center space-x-2"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-1" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8 7a1 1 0 00-1 1v4a1 1 0 001 1h4a1 1 0 001-1V8a1 1 0 00-1-1H8z" clipRule="evenodd" />
                </svg>
                <span>Stop Pipeline</span>
              </button>
            ) : (
              <button
                onClick={runCompletePipeline}
                disabled={loadingStates.completePipeline}
                className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700 transition-colors flex items-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loadingStates.completePipeline ? (
                  <>
                    <svg className="animate-spin h-4 w-4 mr-2" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    <span>Running Pipeline...</span>
                  </>
                ) : (
                  <>
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-1" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    <span>Run Complete Pipeline</span>
                  </>
                )}
              </button>
            )}
          </div>
        </div>
        
        {/* Content area */}
        <div className="p-6 flex-1 overflow-y-auto">
          {/* Step 1: Generate UI Descriptions */}
          {currentStep === 1 && (
            <div className="space-y-4">
              <div className="flex flex-col md:flex-row gap-4">
                <div className="flex-1">
                  <h3 className="font-semibold text-lg mb-2">Screenshot</h3>
                  <div className="border rounded-lg overflow-hidden h-80 flex items-center justify-center bg-gray-100">
                    {imageFile && (
                      <img 
                        src={URL.createObjectURL(imageFile)} 
                        alt="Screenshot" 
                        className="max-h-full max-w-full object-contain" 
                      />
                    )}
                  </div>
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-lg mb-2">UI Description</h3>
                  <textarea
                    className="w-full h-80 p-2 border rounded-lg resize-none"
                    placeholder={loadingStates.description ? "Generating UI description..." : "UI description will appear here..."}
                    value={uiDescription}
                    onChange={(e) => setUiDescription(e.target.value)}
                    readOnly={loadingStates.description}
                  />
                  {loadingStates.description && (
                    <div className="mt-2 text-sm text-blue-600">
                      <div className="flex items-center">
                        <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-blue-600" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        Analyzing image, please wait...
                      </div>
                    </div>
                  )}
                </div>
              </div>
              {!uiDescription && (
              <button
                  className={`px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 ${loadingStates.description ? 'opacity-50 cursor-not-allowed' : ''}`}
                  disabled={loadingStates.description}
                onClick={generateUiDescription}
              >
                  {loadingStates.description ? 'Generating...' : 'Generate Description'}
              </button>
              )}
              
              {/* Error message */}
              {error && (
                <div className="mt-2 p-2 bg-red-100 border border-red-300 text-red-700 rounded">
                  <p className="text-sm">{error}</p>
                </div>
              )}
            </div>
          )}
          
          {/* Step 2: Hypothesis Generation */}
          {currentStep === 2 && (
            <div className="space-y-4">
              <h3 className="font-semibold text-lg">Generated Hypotheses</h3>
              
              {/* Show UI description from previous step */}
              {uiDescription && (
                <div className="mb-4 p-3 bg-blue-50 border border-blue-100 rounded-lg">
                  <h4 className="font-medium text-sm text-blue-700 mb-1">UI Description:</h4>
                  <p className="text-sm text-gray-700">{uiDescription}</p>
                </div>
              )}
              
              <div className="max-h-[500px] overflow-y-auto">
                {loadingStates.hypotheses ? (
                  <div className="flex items-center justify-center py-8">
                    <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-blue-600" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    <span>Generating hypotheses...</span>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {hypotheses.length > 0 ? (
                      hypotheses.map((hypothesis) => {
                        // Parse the hypothesis description to extract sections
                        const sections = {
                          title: '',
                          correctBehavior: '',
                          possibleBug: '',
                          componentsToCheck: [] as string[]
                        };
                        
                        // Extract title (first line)
                        const lines = hypothesis.description.split('\n');
                        sections.title = lines[0].replace(/^###\s*\d+\.\s*/, '').trim();
                        
                        // Extract sections
                        let currentSection = '';
                        lines.forEach((line: string) => {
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
                        
                        return (
                          <div 
                            key={hypothesis.id} 
                            className="p-4 border rounded-lg shadow-sm border-gray-200 hover:border-gray-300 hover:bg-gray-50"
                          >
                            <div className="flex-1">
                              <h4 className="font-medium text-base mb-2 text-blue-800">
                                {hypothesis.id}. {sections.title || `Hypothesis ${hypothesis.id}`}
                              </h4>
                              
                              <div className="space-y-3 text-sm">
                                <div>
                                  <h5 className="font-semibold text-gray-700 mb-1">Correct Behavior:</h5>
                                  <p className="text-gray-700 ml-2">{sections.correctBehavior}</p>
                                </div>
                                
                                <div>
                                  <h5 className="font-semibold text-gray-700 mb-1">Possible Bug:</h5>
                                  <p className="text-gray-700 ml-2">{sections.possibleBug}</p>
                                </div>
                                
                                <div>
                                  <h5 className="font-semibold text-gray-700 mb-1">Components to Check:</h5>
                                  <ul className="list-disc ml-6 space-y-1 text-gray-700">
                                    {sections.componentsToCheck.length > 0 ? (
                                      sections.componentsToCheck.map((component, idx) => (
                                        <li key={idx}>{component}</li>
                                      ))
                                    ) : (
                                      <li className="text-gray-500 italic">No components listed</li>
                                    )}
                                  </ul>
                                </div>
                              </div>
                            </div>
                          </div>
                        );
                      })
                    ) : (
                      <div className="text-center py-8 text-gray-500">
                        No hypotheses generated yet. Click the button below to generate.
                      </div>
                    )}
                  </div>
                )}
              </div>
              
              {/* Only show the Generate Hypotheses button if no hypotheses exist and not in loading state */}
              {hypotheses.length === 0 && !loadingStates.hypotheses && (
              <button
                  className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors"
                  disabled={!uiDescription.trim()}
                onClick={generateHypotheses}
              >
                  Generate Hypotheses
              </button>
              )}
            </div>
          )}
          
          {/* Step 3: Localization */}
          {currentStep === 3 && (
            <div className="space-y-4">
              <div className="flex flex-col md:flex-row gap-4">
                <div className="flex-1 md:w-2/5 md:flex-none">
                  <h3 className="font-semibold text-lg mb-2">Hypotheses</h3>
                  <div className="border rounded-lg p-4 h-96 overflow-y-auto">
                    {hypotheses.length > 0 ? (
                      hypotheses.map((hypothesis) => {
                        // Parse the hypothesis description to extract sections
                          const sections = {
                            title: '',
                            correctBehavior: '',
                            possibleBug: '',
                            componentsToCheck: [] as string[]
                          };
                          
                          // Extract title (first line)
                          const lines = hypothesis.description.split('\n');
                          sections.title = lines[0].replace(/^###\s*\d+\.\s*/, '').trim();
                          
                          // Extract sections
                          let currentSection = '';
                        lines.forEach((line: string) => {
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
                          
                          return (
                          <div 
                            key={hypothesis.id}
                            className={`p-3 border rounded-lg cursor-pointer transition-colors ${
                              selectedHypothesisId === hypothesis.id 
                                ? 'border-blue-500 bg-blue-50' 
                                : 'border-blue-200 hover:border-blue-300 hover:bg-blue-50'
                            }`}
                            onClick={() => setSelectedHypothesisId(hypothesis.id)}
                          >
                              <h4 className="font-medium text-base mb-2 text-blue-800">
                                {hypothesis.id}. {sections.title || `Hypothesis ${hypothesis.id}`}
                              </h4>
                              
                              <div className="space-y-2 text-sm">
                                <div>
                                <h5 className="font-semibold text-gray-700 mb-1">Correct Behavior:</h5>
                                <p className="text-gray-700 ml-2">{sections.correctBehavior}</p>
                                </div>
                                
                                <div>
                                <h5 className="font-semibold text-gray-700 mb-1">Possible Bug:</h5>
                                <p className="text-gray-700 ml-2">{sections.possibleBug}</p>
                                </div>
                              </div>
                            </div>
                          );
                      })
                    ) : (
                      <div className="text-center py-8 text-gray-500">
                        No hypotheses selected. Go back to select hypotheses.
                      </div>
                    )}
                  </div>
                </div>
                <div className="flex-1 md:w-3/5 md:flex-none">
                  <h3 className="font-semibold text-lg mb-2">Localization Visualization</h3>
                  
                  {loadingStates.localization ? (
                    <div className="border rounded-lg overflow-hidden h-96 flex items-center justify-center bg-gray-100">
                      <div className="flex flex-col items-center justify-center">
                        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-700 mb-4"></div>
                        <p className="text-gray-600">Generating localization data...</p>
                      </div>
                    </div>
                  ) : (
                    <div className="h-96 flex flex-col">
                      {/* Image view with conditional source */}
                      <div className="border rounded-lg overflow-hidden flex-1 flex items-center justify-center bg-gray-100 relative">
                        {localizationData.hypotheses.length > 0 && selectedHypothesisId !== null ? (
                          <img 
                            src={`http://localhost:8001${
                              viewMode === 'heatmap'
                                ? localizationData.hypotheses.find(h => h.id === selectedHypothesisId)?.boxes_path
                                : localizationData.hypotheses.find(h => h.id === selectedHypothesisId)?.boxes_only_path
                            }`}
                            alt={`${viewMode === 'heatmap' ? 'Heatmap' : 'Boxes only'} for hypothesis ${selectedHypothesisId}`}
                            className="max-h-full max-w-full object-contain"
                          />
                        ) : imageFile ? (
                      <img 
                        src={URL.createObjectURL(imageFile)} 
                        alt="Screenshot" 
                        className="max-h-full max-w-full object-contain" 
                      />
                        ) : (
                          <div className="text-gray-400">No image available</div>
                    )}
                        <div className="absolute bottom-1 right-1 bg-black bg-opacity-70 text-white text-xs px-1 rounded">
                          {viewMode === 'heatmap' ? 'Heatmap View' : 'Boxes Only View'}
                  </div>
                      </div>
                      
                      {/* View toggle buttons */}
                      {localizationData.hypotheses.length > 0 && selectedHypothesisId !== null && (
                        <div className="flex justify-center space-x-4 mt-2">
                          <button
                            className={`px-3 py-1 text-sm rounded transition-colors ${
                              viewMode === 'heatmap' 
                                ? 'bg-blue-600 text-white' 
                                : 'border border-blue-600 text-blue-600 hover:bg-blue-50'
                            }`}
                            onClick={() => setViewMode('heatmap')}
                          >
                            Heatmap View
                          </button>
                          <button
                            className={`px-3 py-1 text-sm rounded transition-colors ${
                              viewMode === 'boxes-only' 
                                ? 'bg-blue-600 text-white' 
                                : 'border border-blue-600 text-blue-600 hover:bg-blue-50'
                            }`}
                            onClick={() => setViewMode('boxes-only')}
                          >
                            Boxes Only View
                          </button>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </div>
              
              {/* Show Generate Localization button only if needed and not loading */}
              {localizationData.hypotheses.length === 0 && !loadingStates.localization && (
                <button
                  className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors"
                  disabled={hypotheses.length === 0 || !hypothesisAnalysisId}
                  onClick={generateLocalizationData}
                >
                  Generate Localization
                </button>
              )}
              
              {/* Error message */}
              {error && (
                <div className="mt-2 p-2 bg-red-100 border border-red-300 text-red-700 rounded">
                  <p className="text-sm">{error}</p>
                </div>
              )}
              
              {localizationData.hypotheses.length > 0 && selectedHypothesisId !== null && (
                <div className="mt-4">
                  <h3 className="font-semibold text-lg mb-2">High Attention Components</h3>
                  <div className="border rounded-lg p-4 overflow-y-auto max-h-60">
                    {localizationData.hypotheses
                      .find(h => h.id === selectedHypothesisId)
                      ?.high_attention_components.length ? (
                      <div className="space-y-2">
                        {localizationData.hypotheses
                          .find(h => h.id === selectedHypothesisId)
                          ?.high_attention_components
                          .sort((a, b) => b.attention - a.attention)
                          .map((component, index) => (
                            <div key={index} className="p-2 border border-gray-200 rounded-lg flex items-center">
                              <div className="flex-1">
                                <div className="text-sm font-medium">
                                  {component.component.content || "Unnamed Component"}
                                </div>
                                <div className="text-xs text-gray-500">
                                  Attention Score: {(component.attention * 100).toFixed(1)}%
                                  {component.proximity_match && ` (Proximity match: ${component.distance?.toFixed(1)}px)`}
                                </div>
                              </div>
                              <div 
                                className={`w-3 h-3 rounded-full ${
                                  component.type === 'direct_match' ? 'bg-green-500' : 'bg-orange-500'
                                }`} 
                                title={component.type === 'direct_match' ? 'Direct match' : 'Proximity match'}
                              ></div>
                            </div>
                          ))
                        }
                      </div>
                    ) : (
                      <div className="text-center py-4 text-gray-500">
                        No high attention components found for this hypothesis.
                      </div>
                    )}
                  </div>
                </div>
              )}
              
              {localizationData.labeled_image_path && (
                <div className="flex justify-end">
                <button
                  className="px-4 py-2 border border-blue-600 text-blue-600 rounded hover:bg-blue-50 transition-colors"
                  onClick={() => {
                      window.open(`http://localhost:8001${localizationData.labeled_image_path}`, '_blank');
                  }}
                >
                    View All UI Components
                </button>
              </div>
              )}
            </div>
          )}
          
          {/* Step 4: Verification */}
          {currentStep === 4 && (
            <div className="space-y-4">
              <div className="flex flex-col gap-4">
                {/* Hypothesis Selection for Verification */}
                <div className="border rounded-lg p-4 bg-gray-50">
                  <h3 className="font-semibold text-lg mb-2">Hypotheses to Verify</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2">
                          {hypotheses.map((hypothesis) => {
                      // Extract hypothesis title
                            const lines = hypothesis.description.split('\n');
                      const title = lines[0].replace(/^###\s*\d+\.\s*/, '').trim();
                      
                      const isVerified = verificationResults.some(r => r.hypothesisId === hypothesis.id);
                      const isInProgress = verificationInProgress === hypothesis.id;
                            
                            return (
                        <div
                          key={hypothesis.id}
                          className={`p-3 border rounded-lg transition-colors ${
                            isVerified 
                              ? 'border-green-500 bg-green-50' 
                              : isInProgress
                                ? 'border-blue-500 bg-blue-50'
                                : 'border-gray-300 hover:border-gray-400'
                          }`}
                        >
                          <div className="flex justify-between items-start mb-2">
                            <h4 className="font-medium text-sm text-gray-800">
                              {hypothesis.id}. {title}
                            </h4>
                            {isVerified && (
                              <span className="text-xs bg-green-500 text-white px-1.5 py-0.5 rounded-full">
                                Verified
                              </span>
                            )}
                </div>
                          
                          <div className="flex space-x-2">
                            {isInProgress 
                              ? (
                                <div className="px-2 py-1 text-xs rounded bg-gray-300 text-gray-600 flex items-center">
                                  <svg className="animate-spin mr-1 h-3 w-3" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                  </svg>
                                  Verifying...
                                </div>
                              ) 
                              : (
                                <button
                                  className="px-2 py-1 text-xs rounded transition-colors bg-blue-600 text-white hover:bg-blue-700"
                                  onClick={() => verifyHypothesis(hypothesis.id)}
                                >
                                  {isVerified ? 'Re-verify' : 'Verify'}
                                </button>
                              )
                            }
                            
                            {isVerified && (
                              <button
                                className="px-2 py-1 text-xs rounded bg-gray-200 text-gray-700 hover:bg-gray-300 transition-colors"
                                onClick={() => setSelectedVerificationHypothesis(hypothesis.id)}
                              >
                                View Results
                              </button>
                            )}
                                </div>
                              </div>
                            );
                          })}
                        </div>
                        
                  {/* Overall verification buttons */}
                  <div className="mt-4 flex justify-between">
                    {/* Add Verify All Hypotheses button */}
                    <button
                      className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center"
                      disabled={loadingStates.verification || verificationInProgress !== null || hypotheses.length === 0}
                      onClick={async () => {
                        // Set verification loading state
                        setStepLoading('verification', true);
                        setError(null);
                        
                        try {
                          // Process all hypotheses one by one
                          for (const hypothesis of hypotheses) {
                            // Skip already verified hypotheses to save time
                            if (!verificationResults.some(r => r.hypothesisId === hypothesis.id)) {
                              await verifyHypothesis(hypothesis.id);
                              // Add a small delay between verifications to prevent overwhelming the server
                              await new Promise(resolve => setTimeout(resolve, 500));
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
                        } finally {
                          // Always reset the loading state when done
                          setStepLoading('verification', false);
                        }
                      }}
                    >
                      {loadingStates.verification ? (
                        <div className="flex items-center">
                          <svg className="animate-spin mr-2 h-4 w-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                          </svg>
                          Verifying All Hypotheses...
                        </div>
                      ) : (
                        <>
                          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-1" viewBox="0 0 20 20" fill="currentColor">
                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                          </svg>
                          Verify All Hypotheses
                        </>
                      )}
                    </button>
                    
                    <button
                      className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                      disabled={loadingStates.verification || verificationResults.length === 0}
                      onClick={generateVerificationSummary}
                    >
                      {loadingStates.verification ? (
                        <div className="flex items-center">
                          <svg className="animate-spin mr-2 h-4 w-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                          </svg>
                          Generating Bug Reports...
                        </div>
                      ) : 'Generate Bug Reports'}
                    </button>
                  </div>
                </div>
                
                {/* Hypothesis Verification Results (Annotated only) */}
                {selectedVerificationHypothesis !== null && (
                  <div className="border rounded-lg p-4">
                    <h3 className="font-semibold text-lg mb-4">Verification Results</h3>
                    
                    {verificationResults.filter(r => r.hypothesisId === selectedVerificationHypothesis).map((result) => {
                      const hypothesis = hypotheses.find(h => h.id === result.hypothesisId);
                      if (!hypothesis) return null;
                      
                      // Extract hypothesis details
                      const lines = hypothesis.description.split('\n');
                      const title = lines[0].replace(/^###\s*\d+\.\s*/, '').trim();
                            
                            return (
                        <div key={result.hypothesisId} className="space-y-4">
                          <h4 className="font-medium text-base border-b pb-2">
                            Hypothesis {result.hypothesisId}: {title}
                          </h4>
                          
                          <div className="grid grid-cols-1 gap-4">
                            {/* Annotated Image Verification */}
                            <div className="border rounded-lg p-3 bg-gray-50">
                              <h5 className="font-medium text-sm mb-2 text-blue-800">
                                Verification with Annotated Image
                              </h5>
                              <div className="max-h-60 overflow-y-auto p-2 bg-white border rounded">
                                <p className="text-sm text-gray-700 whitespace-pre-line">{result.annotatedImageResult}</p>
                              </div>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
                
                {/* Final Verification Summary */}
                {/* {verificationResult && (
                  <div className="border rounded-lg p-4 bg-blue-50">
                    <h3 className="font-semibold text-lg mb-2 text-blue-800">Bug Report</h3>
                    <div className="p-3 bg-white border border-blue-200 rounded-lg">
                            <p className="text-gray-700 whitespace-pre-line">{verificationResult}</p>
                          </div>
                    <div className="mt-2 text-xs text-gray-500 italic">
                      This is a concise summary of the most critical confirmed bug found in the UI.
                        </div>
                      </div>
                    )} */}
                
                {/* Final Verification Summaries - Display both reports */}
                {(annotatedImageBugReport && annotatedImageBugReport.length > 0) || 
                  (initialState?.annotatedImageBugReport && initialState.annotatedImageBugReport.length > 0) ? (
                  <div className="border rounded-lg p-4 bg-blue-50">
                    <h3 className="font-semibold text-lg mb-2 text-blue-800">Bug Report</h3>
                    
                    <div className="border rounded-lg p-3 bg-gray-50">
                      <h5 className="font-medium text-sm mb-2 text-blue-800">
                        Bug Report from Annotated Image Analysis
                      </h5>
                      <div className="p-3 bg-white border border-blue-200 rounded-lg">
                        <p className="text-sm text-gray-700 whitespace-pre-line">
                          {annotatedImageBugReport || initialState?.annotatedImageBugReport || "No bug report generated for annotated image"}
                        </p>
                      </div>
                    </div>
              
                    <div className="mt-2 text-xs text-gray-500 italic">
                      Concise report generated from annotated image verification results
                    </div>
                  </div>
                ) : null}
              </div>
              
              {/* Error message */}
              {error && (
                <div className="mt-2 p-2 bg-red-100 border border-red-300 text-red-700 rounded">
                  <p className="text-sm">{error}</p>
                </div>
              )}
            </div>
          )}
        </div>
        
        {/* Footer with navigation buttons */}
        <div className="p-4 border-t bg-gray-50 flex justify-between">
          <button
            onClick={handlePrevStep}
            className="px-4 py-2 border rounded transition-colors disabled:text-gray-400 disabled:border-gray-200 disabled:cursor-not-allowed text-gray-700 border-gray-300 hover:bg-gray-100"
            disabled={currentStep === 1}
          >
            Previous
          </button>
          
          <div className="text-sm text-gray-500">
            Step {currentStep} of 4
          </div>
          
          <button
            onClick={handleNextStep}
            disabled={
              (currentStep === 1 && !uiDescription.trim()) ||
              (currentStep === 2 && hypotheses.length === 0)
            }
            className="px-4 py-2 rounded transition-colors disabled:opacity-50 disabled:cursor-not-allowed bg-blue-600 text-white hover:bg-blue-700"
          >
            {currentStep === 4 ? 'Finish' : 'Next'}
          </button>
        </div>
      </div>
    </div>
  );
};

// Add this function to load analysis data by ID
// This is a public function that can be called from outside the component
export const loadAnalysisData = async (analysisId: string) => {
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

export default BugDetectionPipeline; 