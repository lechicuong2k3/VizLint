'use client';

import React, { useState, useRef } from 'react';
import dynamic from 'next/dynamic';

// Dynamically import the pipeline-only component to avoid SSR issues
const BugDetectionPipeline = dynamic(() => import('../components/BugDetectionPipeline'), {
  ssr: false,
});

export default function PipelineOnlyPage() {
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [showPipeline, setShowPipeline] = useState<boolean>(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;
    setImageFile(files[0]);
    setShowPipeline(true);
  };

  const handleClosePipeline = () => {
    setShowPipeline(false);
  };

  const handleReset = () => {
    setImageFile(null);
    setShowPipeline(false);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <div className="min-h-screen w-full flex flex-col items-center p-8">
      <h1 className="text-3xl font-bold mb-6">UI Bug Detection Pipeline</h1>

      {!showPipeline && (
        <div className="w-full max-w-2xl p-6 border rounded-lg bg-gray-50">
          <h2 className="text-xl font-semibold mb-3">Upload Screenshot</h2>
          <p className="text-sm text-gray-600 mb-4">Choose a single UI screenshot image to run the 4-step pipeline.</p>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            className="w-full p-3 border rounded hover:border-blue-500 transition-colors cursor-pointer"
          />
        </div>
      )}

      {imageFile && showPipeline && (
        <div className="w-full">
          <div className="mb-4 flex items-center justify-between w-full max-w-7xl mx-auto">
            <div className="text-sm text-gray-600">File: {imageFile.name}</div>
            <button
              onClick={handleReset}
              className="px-3 py-1.5 text-sm bg-gray-200 rounded hover:bg-gray-300 transition-colors"
            >
              Change Image
            </button>
          </div>
          <BugDetectionPipeline
            imageFile={imageFile}
            onClose={handleClosePipeline}
          />
        </div>
      )}
    </div>
  );
}















