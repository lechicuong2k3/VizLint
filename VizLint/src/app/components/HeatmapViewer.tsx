'use client';

import React, { useState, useEffect } from 'react';

interface Sentence {
  num: number;
  title: string;
  content?: string;
  elements?: string[];
}

interface HeatmapViewerProps {
  analysisId: string;
  onClose: () => void;
  initialParsedState?: boolean;
  onParsedStateChange?: (isParsed: boolean) => void;
}

const HeatmapViewer: React.FC<HeatmapViewerProps> = ({ analysisId, onClose, initialParsedState = false, onParsedStateChange }) => {
  const [rawResponse, setRawResponse] = useState<string>('');
  const [selectedText, setSelectedText] = useState<string>('');
  const [parsedSentences, setParsedSentences] = useState<Sentence[]>([]);
  const [sentences, setSentences] = useState<Sentence[]>([]);
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [generatedHeatmaps, setGeneratedHeatmaps] = useState<Set<number>>(new Set());
  const [currentHeatmapLoading, setCurrentHeatmapLoading] = useState<boolean>(false);
  const [heatmapError, setHeatmapError] = useState<string | null>(null);
  const [showHeatmaps, setShowHeatmaps] = useState<boolean>(false);
  const [originalResponse, setOriginalResponse] = useState<string>('');
  const [isParsedSentences, setIsParsedSentences] = useState<boolean>(initialParsedState);

  // Track the previous initialParsedState to detect when it changes from the parent
  const [prevInitialParsedState, setPrevInitialParsedState] = useState<boolean>(initialParsedState);

  // Update local state when initialParsedState prop changes
  useEffect(() => {
    if (prevInitialParsedState !== initialParsedState) {
      setIsParsedSentences(initialParsedState);
      setPrevInitialParsedState(initialParsedState);
    }
  }, [initialParsedState, prevInitialParsedState]);

  // Fetch raw response on component mount
  useEffect(() => {
    const fetchRawResponse = async () => {
      try {
        setLoading(true);
        const response = await fetch(`http://localhost:8001/get-response/${analysisId}`);
        const data = await response.json();
        
        if (data.success) {
          // Store the original response without any parsing
          setOriginalResponse(data.response);
          setRawResponse(data.response);
          
          // If we already have parsed sentences, fetch them and show heatmaps directly
          console.log("Cuong 3 isParsedSentences", isParsedSentences)
          if (isParsedSentences) {
            setShowHeatmaps(true);
            const response = await fetch(`http://localhost:8001/get-parsed-sentences/${analysisId}`);
            const data = await response.json();
            setSentences(data.sentences);
          }
        } else {
          setError(data.error || 'Failed to fetch response');
        }
      } catch (err) {
        setError('Error fetching response');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchRawResponse();
  }, [analysisId, isParsedSentences]);

  // Handle auto-parsing - only parse, don't generate heatmaps
  const handleAutoParse = async () => {
    try {
      setLoading(true);
      const response = await fetch(`http://localhost:8001/get-all-sentences/${analysisId}`);
      const data = await response.json();

      if (data.success) {
        // Update parsed sentences with the auto-parsed sentences
        setParsedSentences(data.sentences);
        // Store sentences for later use but don't show heatmaps yet
        setSentences(data.sentences);
      } else {
        setError(data.error || 'Failed to parse sentences');
      }
    } catch (err) {
      setError('Error parsing sentences');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  // Handle proceeding with manual parsing
  const handleProceedWithManualParse = async () => {
    if (parsedSentences.length === 0) {
      alert('Please add at least one sentence before generating heatmaps');
      return;
    }
    
    console.log('Proceeding with manual parse, sentences:', parsedSentences);
    
    // Ensure each sentence has a unique number
    const numberedSentences = parsedSentences.map((sentence, index) => ({
      ...sentence,
      num: index + 1,
      title: `Sentence ${index + 1}`
    }));
    
    console.log('Numbered sentences:', numberedSentences);
    
    // Save the parsed sentences to the server
    try {
      const saveResponse = await fetch(`http://localhost:8001/save-parsed-sentences/${analysisId}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          parsed_sentences: numberedSentences
        }),
      });
      
      const saveData = await saveResponse.json();
      if (!saveData.success) {
        console.error('Error saving parsed sentences:', saveData.error);
      } else {
        console.log('Parsed sentences saved successfully:', saveData.message);
        setIsParsedSentences(true);
        console.log("Cuong 1 isParsedSentences", isParsedSentences)
      }
    } catch (err) {
      console.error('Error saving parsed sentences:', err);
    }
    
    setSentences(numberedSentences);
    setShowHeatmaps(true);
    
    // Generate heatmaps immediately after setting up sentences
    setTimeout(() => {
      console.log('Calling handleGenerateHeatmaps from setTimeout');
      handleGenerateHeatmaps();
    }, 100); // Small delay to ensure state updates have completed
  };

  // Check for heatmaps only when in heatmap view mode
  useEffect(() => {
    if (showHeatmaps && sentences && sentences.length > 0) {
      setCurrentHeatmapLoading(true);
      setHeatmapError(null);
      
      // Create an image element to check if the heatmap exists
      const img = new Image();
      const timestamp = Date.now();
      img.src = `http://localhost:8001/get-sentence-heatmap/${analysisId}/${sentences[currentIndex].num}?t=${timestamp}`;
      
      img.onload = () => {
        // If the image loads successfully, mark this heatmap as generated
        setGeneratedHeatmaps(prev => new Set([...prev, sentences[currentIndex].num]));
        setCurrentHeatmapLoading(false);
      };
      
      img.onerror = async () => {
        // If there's an error, try to get more information
        try {
          const response = await fetch(`http://localhost:8001/get-sentence-heatmap/${analysisId}/${sentences[currentIndex].num}`);
          const data = await response.json();
          if (data.error) {
            setHeatmapError(data.error);
          } else {
            setHeatmapError('Failed to load heatmap image');
          }
        } catch (err) {
          setHeatmapError('Failed to load heatmap image');
        }
        setCurrentHeatmapLoading(false);
      };
    }
  }, [currentIndex, sentences, analysisId, showHeatmaps]);

  // Automatically generate heatmaps when entering heatmap view
  useEffect(() => {
    if (showHeatmaps && sentences && sentences.length > 0) {
      console.log('showHeatmaps changed to true, sentences:', sentences);
      
      // Check if heatmaps are already generated for the current sentence
      const isHeatmapGenerated = generatedHeatmaps.has(sentences[currentIndex].num);
      console.log('Is heatmap already generated?', isHeatmapGenerated);
      
      if (!isHeatmapGenerated) {
        console.log('Calling handleGenerateHeatmaps from useEffect');
        // Generate heatmaps if not already generated
        handleGenerateHeatmaps();
      }
    }
  }, [showHeatmaps, sentences, currentIndex, generatedHeatmaps]);

  const handlePrevious = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  };

  const handleNext = () => {
    if (sentences && currentIndex < sentences.length - 1) {
      setCurrentIndex(currentIndex + 1);
    }
  };

  const handleGenerateHeatmaps = async () => {
    console.log('handleGenerateHeatmaps called, sentences:', sentences);
    setIsParsedSentences(true);
    
    if (!sentences || sentences.length === 0) {
      console.error('No sentences to generate heatmaps for');
      setHeatmapError('No sentences to generate heatmaps for. Please go back and add some sentences.');
      return;
    }
    
    try {
      setCurrentHeatmapLoading(true);
      setHeatmapError(null);
      
      // Call the endpoint to generate attention data with parsed sentences
      console.log('Sending request to generate-attention-data with:', {
        parsed_sentences: sentences
      });
      
      const response = await fetch(`http://localhost:8001/generate-attention-data/${analysisId}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          parsed_sentences: sentences
        }),
      });
      
      const data = await response.json();
      console.log('Response from generate-attention-data:', data);
      
      if (!data.success) {
        console.error('Error generating heatmaps:', data.error);
        setHeatmapError(data.error || 'Failed to generate heatmaps. Check console for details.');
      } else {
        console.log('Heatmaps generated successfully:', data.message);
        
        // Refresh the current heatmap
        const img = new Image();
        const timestamp = Date.now();
        img.src = `http://localhost:8001/get-sentence-heatmap/${analysisId}/${sentences[currentIndex].num}?t=${timestamp}`;
        
        img.onload = () => {
          console.log('Heatmap image loaded successfully');
          setGeneratedHeatmaps(prev => new Set([...prev, sentences[currentIndex].num]));
          setHeatmapError(null);
          setCurrentHeatmapLoading(false);
        };
        
        img.onerror = () => {
          console.error('Failed to load generated heatmap');
          setHeatmapError('Failed to load generated heatmap. The heatmap may not exist or there was an error generating it.');
          setCurrentHeatmapLoading(false);
        };
      }
    } catch (err) {
      console.error('Error generating heatmaps:', err);
      setHeatmapError('Error generating heatmaps. Check console for details.');
      setCurrentHeatmapLoading(false);
    }
  };

  // // Handle keyboard navigation
  // useEffect(() => {
  //   const handleKeyDown = (e: KeyboardEvent) => {
  //     if (e.key === 'ArrowLeft') {
  //       handlePrevious();
  //     } else if (e.key === 'ArrowRight') {
  //       handleNext();
  //     } else if (e.key === 'Escape') {
  //       onClose();
  //     }
  //   };

  //   window.addEventListener('keydown', handleKeyDown);
  //   return () => {
  //     window.removeEventListener('keydown', handleKeyDown);
  //   };
  // }, [currentIndex, sentences.length, onClose]);

  // Add function to handle manual text selection
  const handleTextSelection = () => {
    const selection = window.getSelection();
    if (selection && selection.toString().trim()) {
      setSelectedText(selection.toString().trim());
    }
  };

  // Add function to add selected text as a new sentence
  const handleAddSentence = () => {
    if (selectedText) {
      const newSentence: Sentence = {
        num: parsedSentences.length + 1,
        title: `Sentence ${parsedSentences.length + 1}`,
        content: selectedText
      };
      setParsedSentences([...parsedSentences, newSentence]);
      setSelectedText('');
    }
  };

  // Add a function to handle removing a sentence
  const handleRemoveSentence = (index: number) => {
    setParsedSentences(prev => {
      const filtered = prev.filter((_, i) => i !== index);
      // Renumber the remaining sentences
      return filtered.map((sentence, i) => ({
        ...sentence,
        num: i + 1,
        title: `Sentence ${i + 1}`
      }));
    });
  };

  // Update parent component when isParsedSentences changes
  useEffect(() => {
    if (onParsedStateChange) {
      // Only notify the parent when isParsedSentences is different from initialParsedState
      if (isParsedSentences !== initialParsedState) {
        onParsedStateChange(isParsedSentences);
      }
    }
  }, [isParsedSentences, onParsedStateChange, initialParsedState]);

  // Add this function to handle going back to parsing
  const handleBackToParsing = async () => {
    try {
      // First reset UI state to prevent any errors from accessing sentences
      setShowHeatmaps(false);
      setIsParsedSentences(false);
      setParsedSentences([]);
      setSentences([]); // Initialize with empty array instead of undefined
      setGeneratedHeatmaps(new Set());
      setCurrentIndex(0);
      setHeatmapError(null);
      setCurrentHeatmapLoading(false);
      
      // Then call the API to delete heatmap data
      const response = await fetch(`http://localhost:8001/delete-heatmap-data/${analysisId}`, {
        method: 'DELETE',
      });
      
      // Removed redundant call to onParsedStateChange since useEffect will handle it
      // when isParsedSentences changes
    } catch (err) {
      console.error('Error deleting heatmap data:', err);
    }
  };

  if (loading) {
    return (
      <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4 overflow-auto">
        <div className="bg-white p-6 rounded-lg shadow-xl max-w-4xl w-full">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-2xl font-bold">Loading Response</h2>
            <button onClick={onClose} className="text-gray-500 hover:text-gray-700">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
          <div className="flex items-center justify-center h-96">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4 overflow-auto">
        <div className="bg-white p-6 rounded-lg shadow-xl max-w-4xl w-full">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-2xl font-bold">Error</h2>
            <button onClick={onClose} className="text-gray-500 hover:text-gray-700">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
          <div className="text-red-500 mb-4">{error}</div>
          <button
            onClick={onClose}
            className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    );
  }

  // Show heatmap view only if showHeatmaps is true and we have sentences
  if (showHeatmaps) {
    if (!sentences || sentences.length === 0) {
      return (
        <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4 overflow-auto">
          <div className="bg-white p-6 rounded-lg shadow-xl max-w-4xl w-full">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-2xl font-bold">No Sentences Found</h2>
              <button onClick={onClose} className="text-gray-500 hover:text-gray-700">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            <div className="mb-4">No sentences were found in the analysis.</div>
            <div className="flex gap-2">
              <button
                onClick={handleBackToParsing}
                className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
              >
                Back to Parsing
              </button>
              <button
                onClick={onClose}
                className="px-4 py-2 bg-gray-500 text-white rounded hover:bg-gray-600 transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      );
    }

    const currentSentence = sentences[currentIndex];

    return (
      <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4 overflow-auto">
        <div className="bg-white p-6 rounded-lg shadow-xl max-w-5xl w-full max-h-[90vh] flex flex-col relative">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-2xl font-bold">Attention Heatmap</h2>
            <div className="flex items-center gap-4">
              <button
                onClick={handleBackToParsing}
                className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
              >
                Back to Parsing
              </button>
              <button onClick={onClose} className="text-gray-500 hover:text-gray-700">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
          </div>
          
          <div className="flex flex-col h-full overflow-hidden">
            {/* Fixed height image container */}
            <div className="relative w-full h-[500px] mb-4 bg-gray-100 flex items-center justify-center flex-shrink-0 overflow-hidden">
              {currentHeatmapLoading ? (
                <div className="flex flex-col items-center justify-center">
                  <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500 mb-4"></div>
                  <p className="text-gray-600">Loading heatmap...</p>
                </div>
              ) : heatmapError ? (
                <div className="flex flex-col items-center justify-center p-6">
                  <div className="text-red-500 mb-4">{heatmapError}</div>
                  <button
                    onClick={handleGenerateHeatmaps}
                    className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition-colors"
                  >
                    Generate Heatmaps
                  </button>
                </div>
              ) : (
                <img 
                  src={`http://localhost:8001/get-sentence-heatmap/${analysisId}/${currentSentence.num}?t=${Date.now()}`} 
                  alt={`Heatmap for ${currentSentence.title}`}
                  className="max-h-full max-w-full object-contain"
                />
              )}
              
              {/* Navigation buttons */}
              <button 
                onClick={handlePrevious}
                disabled={currentIndex === 0}
                className="absolute left-2 top-1/2 transform -translate-y-1/2 bg-white bg-opacity-75 p-2 rounded-full shadow-md disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </button>
              
              <button 
                onClick={handleNext}
                disabled={!sentences || currentIndex === sentences.length - 1}
                className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-white bg-opacity-75 p-2 rounded-full shadow-md disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>
            
            {/* Sentence title and counter (fixed) */}
            <div className="w-full bg-gray-100 p-4 rounded-t-lg">
              <div className="flex justify-between items-center">
                <p className="text-lg font-medium">Image {currentIndex + 1} of {sentences ? sentences.length : 0}</p>
                <div className="flex gap-2">
                  <button 
                    onClick={handlePrevious}
                    disabled={currentIndex === 0}
                    className="px-3 py-1 bg-gray-200 text-gray-700 rounded hover:bg-gray-300 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Previous
                  </button>
                  <button 
                    onClick={handleNext}
                    disabled={!sentences || currentIndex === sentences.length - 1}
                    className="px-3 py-1 bg-gray-200 text-gray-700 rounded hover:bg-gray-300 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Next
                  </button>
                </div>
              </div>
              <p className="text-xl font-semibold text-blue-700 mt-2">{currentSentence.title}</p>
            </div>
            
            {/* Scrollable content area */}
            <div className="w-full bg-gray-50 rounded-b-lg overflow-y-auto max-h-[200px] p-4 border-t border-gray-200">
              <div className="whitespace-pre-wrap">{currentSentence.content}</div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Default view: Parsing interface
  return (
    <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4 overflow-auto">
      <div className="bg-white p-6 rounded-lg shadow-xl max-w-5xl w-full max-h-[90vh] flex flex-col relative">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-2xl font-bold">Parse Response</h2>
          <div className="flex items-center gap-4">
            <button
              onClick={handleAutoParse}
              className="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600"
            >
              Auto Parse
            </button>
            <button
              onClick={handleProceedWithManualParse}
              className={`px-4 py-2 rounded ${
                parsedSentences.length > 0 
                  ? 'bg-blue-500 text-white hover:bg-blue-600' 
                  : 'bg-gray-300 text-gray-500 cursor-not-allowed'
              }`}
              disabled={parsedSentences.length === 0}
            >
              Generate Heatmaps
            </button>
            <button onClick={onClose} className="text-gray-500 hover:text-gray-700">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>
        
        {/* Parsing interface */}
        <div className="flex flex-col h-full gap-4 overflow-hidden">
          {/* Raw text for selection */}
          <div 
            className="flex-1 p-4 border rounded bg-gray-50 overflow-y-auto min-h-[300px] max-h-[400px]"
            onMouseUp={handleTextSelection}
          >
            <pre className="whitespace-pre-wrap">{originalResponse}</pre>
          </div>

          {/* Selected text and add button */}
          {selectedText && (
            <div className="flex items-center gap-2 p-4 bg-blue-50 rounded">
              <p className="flex-1 overflow-y-auto max-h-[100px]">{selectedText}</p>
              <button
                onClick={handleAddSentence}
                className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 flex-shrink-0"
              >
                Add as Sentence
              </button>
            </div>
          )}

          {/* Manually parsed sentences */}
          <div className="border-t pt-4 overflow-hidden">
            <h3 className="text-lg font-semibold mb-2">
              Parsed Sentences ({parsedSentences.length})
            </h3>
            <div className="space-y-2 max-h-[200px] overflow-y-auto border rounded p-2">
              {parsedSentences.length > 0 ? (
                parsedSentences.map((sentence, index) => (
                  <div key={index} className="p-2 bg-gray-50 rounded border relative group">
                    <button 
                      onClick={() => handleRemoveSentence(index)}
                      className="absolute top-1 right-1 text-gray-400 hover:text-red-500 transition-colors"
                      title="Remove sentence"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                      </svg>
                    </button>
                    <p className="font-medium">Sentence {sentence.num}</p>
                    <p className="break-words pr-6">{sentence.content}</p>
                  </div>
                ))
              ) : (
                <p className="text-gray-500 p-2">No sentences parsed yet. Select text above and click "Add as Sentence" or use "Auto Parse".</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeatmapViewer; 