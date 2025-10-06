'use client';

import { useState, useRef, useEffect } from 'react';
import dynamic from 'next/dynamic';
import { loadAnalysisData } from './components/BugDetectionPipeline';

// Dynamically import the ImageAnnotator component to avoid SSR issues with canvas
const ImageAnnotator = dynamic(() => import('./components/ImageAnnotator'), {
  ssr: false,
});

// Dynamically import the HeatmapViewer component
const HeatmapViewer = dynamic(() => import('./components/HeatmapViewer'), {
  ssr: false,
});

// Dynamically import the BugDetectionPipeline component
const BugDetectionPipeline = dynamic(() => import('./components/BugDetectionPipeline'), {
  ssr: false,
});

// Type definition for saved analysis data
interface SavedAnalysisData {
  timestamp: string;
  analysisId: string;
  uiDescription: string;
  hypotheses: Array<{id: number, description: string, selected: boolean}>;
  localizationData: {
    labeled_image_path: string;
    hypotheses: any[];
  };
  verificationResults: any[];
  originalImageBugReport: string;
  annotatedImageBugReport: string;
  imageFileName: string;
  imageFile: File;
}

/**
 * Home page component that handles image annotation functionality
 * @returns {JSX.Element} The rendered home page
 */
export default function Home() {
  const [images, setImages] = useState<Array<{ id: number; file: File; annotations: any[] }>>([]);
  const [currentImageIndex, setCurrentImageIndex] = useState<number>(-1);
  // Add a key state to force re-render of the file input
  const [fileInputKey, setFileInputKey] = useState<number>(0);
  const fileInputRef = useRef<HTMLInputElement>(null);
  
  // Use a Map to track isParsedSentences for each image by its analysis ID
  const [parsedSentencesMap, setParsedSentencesMap] = useState<Map<string, boolean>>(new Map());
  
  // State to track if heatmap viewer is open
  const [showHeatmap, setShowHeatmap] = useState<boolean>(false);
  // State to track the current analysis ID
  const [currentAnalysisId, setCurrentAnalysisId] = useState<string>('');
  
  // New states for loading saved analyses
  const [analysisIdInput, setAnalysisIdInput] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [showBugDetectionPipeline, setShowBugDetectionPipeline] = useState<boolean>(false);
  const [pipelineData, setPipelineData] = useState<SavedAnalysisData | null>(null);
  
  // Store loaded analysis IDs in local storage to allow quick access to previous analyses
  const [loadedAnalysisIds, setLoadedAnalysisIds] = useState<string[]>([]);
  
  // Load previously loaded analysis IDs from local storage on initial render
  useEffect(() => {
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
  useEffect(() => {
    if (loadedAnalysisIds.length > 0) {
      localStorage.setItem('loadedAnalysisIds', JSON.stringify(loadedAnalysisIds));
    }
  }, [loadedAnalysisIds]);

  /**
   * Handles loading a saved analysis by ID
   */
  const handleLoadAnalysis = async (analysisId: string) => {
    if (!analysisId.trim()) {
      setLoadError('Please enter an analysis ID');
      return;
    }
    
    setIsLoading(true);
    setLoadError(null);
    
    try {
      // Load the analysis data
      const data = await loadAnalysisData(analysisId);
      console.log('Loaded analysis data:', data);
      console.log('Bug reports in loaded data:', {
        originalImageBugReport: data.originalImageBugReport,
        annotatedImageBugReport: data.annotatedImageBugReport
      });
      
      // Load the original image file
      let imageFile: File;
      try {
        // Fetch the original image from the server
        const imageResponse = await fetch(`http://localhost:8001/get-original-image/${analysisId}`);
        if (!imageResponse.ok) {
          throw new Error(`Failed to fetch image: ${imageResponse.statusText}`);
        }
        
        // Convert the response to a blob and then to a File
        const imageBlob = await imageResponse.blob();
        imageFile = new File([imageBlob], data.imageFileName || 'original.png', { type: 'image/png' });
        console.log('Loaded original image file:', imageFile);
      } catch (imageError) {
        console.error('Error fetching original image:', imageError);
        // Create an empty placeholder file if we couldn't load the real image
        imageFile = new File([], data.imageFileName || 'placeholder.png', { type: 'image/png' });
      }
      
      // Store the loaded data
      setPipelineData({
        ...data,
        imageFile // Add the image file to the pipeline data
      });
      
      // Add this ID to the list of loaded analyses if it's not already there
      setLoadedAnalysisIds(prev => {
        if (!prev.includes(analysisId)) {
          return [analysisId, ...prev.slice(0, 9)]; // Keep up to 10 most recent IDs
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
    } finally {
      setIsLoading(false);
    }
  };
  
  /**
   * Handles closing the bug detection pipeline
   */
  const handleClosePipeline = () => {
    setShowBugDetectionPipeline(false);
    setPipelineData(null);
  };

  /**
   * Handles image upload and adds it to the images array
   * @param {React.ChangeEvent<HTMLInputElement>} event - The file input change event
   */
  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;
    if (!files) return;

    const newImages = Array.from(files).map((file) => ({
      id: Math.floor(Math.random() * 1000000),
      file,
      annotations: [],
    }));

    setImages((prev) => [...prev, ...newImages]);
    if (currentImageIndex === -1) {
      setCurrentImageIndex(0);
    }
    
    // Reset the file input by updating the key
    setFileInputKey(prev => prev + 1);
    // Also reset the value to ensure it's cleared
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  /**
   * Resets the entire application state
   */
  const handleReset = (imageId?: number) => {
    // Only reset the specified image
    if (imageId !== undefined) {
      setImages((prev) => {
        const newImages = [...prev];
        const imageIndex = newImages.findIndex(img => img.id === imageId);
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
   */
  const handleDeleteImage = (index: number) => {
    setImages((prev) => {
      const newImages = prev.filter((_, i) => i !== index);
      // If we're deleting the current image, adjust the current index
      if (index === currentImageIndex) {
        // If there are images after this one, stay at same index
        // Otherwise, go to previous image
        if (index >= newImages.length) {
          setCurrentImageIndex(Math.max(newImages.length - 1, -1));
        }
      } else if (index < currentImageIndex) {
        // If we're deleting an image before the current one, decrement the index
        setCurrentImageIndex(prev => prev - 1);
      }
      return newImages;
    });
  };

  /**
   * Opens the heatmap viewer with the current analysis ID
   * @param {string} analysisId - The ID of the analysis to view
   */
  const handleOpenHeatmap = (analysisId: string) => {
    setCurrentAnalysisId(analysisId);
    setShowHeatmap(true);
  };

  /**
   * Closes the heatmap viewer
   */
  const handleCloseHeatmap = () => {
    setShowHeatmap(false);
  };

  /**
   * Updates the parsed state when it changes in the HeatmapViewer
   * @param {boolean} isParsed - Whether the sentences are parsed
   */
  const handleParsedStateChange = (isParsed: boolean) => {
    // Get the current value from the map
    const currentValue = parsedSentencesMap.get(currentAnalysisId);
    
    // Only update if the value is actually changing
    if (currentValue !== isParsed) {
      // Update the parsed state in the map for the current analysis ID
      setParsedSentencesMap(prev => {
        const newMap = new Map(prev);
        newMap.set(currentAnalysisId, isParsed);
        return newMap;
      });
    }
  };

  // Get the current isParsedSentences value for the current analysis ID
  const currentIsParsedSentences = currentAnalysisId ? 
    parsedSentencesMap.get(currentAnalysisId) || false : false;

  return (
    <div className="flex flex-col items-center min-h-screen p-8">
      <h1 className="text-3xl font-bold mb-8">UI Bug Detector</h1>
      
      <div className="w-full px-4">
        <div className="flex flex-col gap-4 mb-8">
          <div className="flex items-center gap-4">
            <input
              key={fileInputKey}
              ref={fileInputRef}
              type="file"
              accept="image/*"
              multiple
              onChange={handleImageUpload}
              className="flex-1 p-2 border rounded hover:border-blue-500 transition-colors cursor-pointer"
            />
            {images.length > 1 && (
              <div className="flex gap-2">
                <button
                  onClick={() => setCurrentImageIndex((prev) => Math.max(0, prev - 1))}
                  className="px-4 py-2 bg-blue-500 text-white rounded disabled:bg-gray-300 hover:bg-blue-600 transition-colors"
                  disabled={currentImageIndex <= 0}
                >
                  Previous
                </button>
                <button
                  onClick={() => setCurrentImageIndex((prev) => Math.min(images.length - 1, prev + 1))}
                  className="px-4 py-2 bg-blue-500 text-white rounded disabled:bg-gray-300 hover:bg-blue-600 transition-colors"
                  disabled={currentImageIndex >= images.length - 1}
                >
                  Next
                </button>
              </div>
            )}
          </div>

          {/* Add image thumbnails with delete buttons */}
          {images.length > 0 && (
            <div className="flex gap-2 overflow-x-auto py-2">
              {images.map((image, index) => (
                <div 
                  key={image.id}
                  className={`relative group ${index === currentImageIndex ? 'ring-2 ring-blue-500' : ''}`}
                >
                  <img
                    src={URL.createObjectURL(image.file)}
                    alt={`Uploaded ${index + 1}`}
                    className="h-16 w-16 object-cover rounded cursor-pointer"
                    onClick={() => setCurrentImageIndex(index)}
                  />
                  <button
                    onClick={() => handleDeleteImage(index)}
                    className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs opacity-0 group-hover:opacity-100 transition-opacity"
                    title="Delete image"
                  >
                    ×
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Show either the ImageAnnotator or the BugDetectionPipeline */}
        {showBugDetectionPipeline && pipelineData ? (
          <BugDetectionPipeline
            imageFile={pipelineData.imageFile}
            onClose={handleClosePipeline}
            analysisId={pipelineData.analysisId}
            initialState={{
              currentStep: 4, // Start at verification step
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
            }}
          />
        ) : (
          <>
            {images.length > 0 && currentImageIndex >= 0 ? (
              <>
                <ImageAnnotator
                  image={images[currentImageIndex]}
                  onAnnotationsUpdate={(annotations) => {
                    setImages((prev) => {
                      const newImages = [...prev];
                      newImages[currentImageIndex] = {
                        ...newImages[currentImageIndex],
                        annotations,
                      };
                      return newImages;
                    });
                  }}
                  onReset={handleReset}
                  onOpenHeatmap={handleOpenHeatmap}
                />
                
                {/* Render HeatmapViewer when showHeatmap is true */}
                {showHeatmap && currentAnalysisId && (
                  <HeatmapViewer
                    analysisId={currentAnalysisId}
                    onClose={handleCloseHeatmap}
                    initialParsedState={currentIsParsedSentences}
                    onParsedStateChange={handleParsedStateChange}
                  />
                )}
              </>
            ) : (
              <div className="flex items-center justify-center h-[600px] border-2 border-dashed border-gray-300 rounded-lg">
                <p className="text-gray-500">Upload an image to start annotating or load a saved analysis</p>
              </div>
            )}
          </>
        )}
        
        {/* Load saved analysis section - moved below the main content */}
        <div className="w-full max-w-full mt-8 p-4 border rounded-lg bg-gray-50">
          <h2 className="text-xl font-semibold mb-4">Load Saved Analysis</h2>
          
          <div className="flex gap-2 mb-4">
            <input
              type="text"
              value={analysisIdInput}
              onChange={(e) => setAnalysisIdInput(e.target.value)}
              placeholder="Enter analysis ID"
              className="flex-1 p-2 border rounded"
            />
            <button
              onClick={() => handleLoadAnalysis(analysisIdInput)}
              disabled={isLoading || !analysisIdInput.trim()}
              className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 disabled:bg-gray-400 transition-colors"
            >
              {isLoading ? 'Loading...' : 'Load Analysis'}
            </button>
          </div>
          
          {loadError && (
            <div className="p-2 mb-4 bg-red-100 border border-red-300 text-red-700 rounded">
              {loadError}
            </div>
          )}
          
          {/* Recently loaded analyses */}
          {loadedAnalysisIds.length > 0 && (
            <div>
              <h3 className="text-lg font-medium mb-2">Recent Analyses</h3>
              <div className="flex flex-wrap gap-2">
                {loadedAnalysisIds.map((id) => (
                  <button
                    key={id}
                    onClick={() => handleLoadAnalysis(id)}
                    className="px-3 py-1 bg-gray-200 hover:bg-gray-300 rounded text-sm transition-colors"
                  >
                    {id}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
