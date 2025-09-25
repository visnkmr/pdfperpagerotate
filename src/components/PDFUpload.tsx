'use client';

import { useState, useCallback, useRef } from 'react';
import { PDFUploadProps } from '@/types/pdf';
import { validatePDFFile, formatFileSize } from '@/utils/pdfUtils';

type UploadState = 'idle' | 'dragover' | 'uploading' | 'success' | 'error';

export default function PDFUpload({ onUpload, accept = '.pdf', maxSize = 10 * 1024 * 1024 }: PDFUploadProps) {
  const [uploadState, setUploadState] = useState<UploadState>('idle');
  const [errorMessage, setErrorMessage] = useState<string>('');
  const [isDragActive, setIsDragActive] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const validateFile = useCallback((file: File): string | null => {
    if (!validatePDFFile(file)) {
      return 'Please select a valid PDF file (.pdf)';
    }

    if (file.size > maxSize) {
      return `File size exceeds the maximum limit of ${formatFileSize(maxSize)}`;
    }

    if (file.size === 0) {
      return 'The selected file is empty';
    }

    return null;
  }, [maxSize]);

  const processFile = useCallback(async (file: File) => {
    const validationError = validateFile(file);
    if (validationError) {
      setUploadState('error');
      setErrorMessage(validationError);
      return;
    }

    setUploadState('uploading');
    setErrorMessage('');

    try {
      // Simulate processing time for better UX
      await new Promise(resolve => setTimeout(resolve, 1000));
      onUpload(file);
      setUploadState('success');
    } catch (error) {
      setUploadState('error');
      setErrorMessage('An error occurred while processing the file');
    }
  }, [validateFile, onUpload]);

  const handleFileChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      processFile(file);
    }
  }, [processFile]);

  const handleDragEnter = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragActive(true);
    setUploadState('dragover');
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragActive(false);
    if (uploadState === 'dragover') {
      setUploadState('idle');
    }
  }, [uploadState]);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragActive(false);

    const files = Array.from(e.dataTransfer.files);
    if (files.length > 0) {
      processFile(files[0]);
    } else {
      setUploadState('idle');
    }
  }, [processFile]);

  const handleClick = useCallback(() => {
    fileInputRef.current?.click();
  }, []);

  const handleReset = useCallback(() => {
    setUploadState('idle');
    setErrorMessage('');
    setIsDragActive(false);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  }, []);

  const getContainerClasses = () => {
    const baseClasses = 'w-full max-w-md mx-auto border-2 border-dashed rounded-xl transition-all duration-300 cursor-pointer shadow-sm hover:shadow-md';

    switch (uploadState) {
      case 'dragover':
        return `${baseClasses} border-blue-400 bg-gradient-to-br from-blue-50 to-blue-100 scale-105 shadow-lg`;
      case 'uploading':
        return `${baseClasses} border-gray-300 bg-gradient-to-br from-gray-50 to-gray-100`;
      case 'success':
        return `${baseClasses} border-green-400 bg-gradient-to-br from-green-50 to-green-100`;
      case 'error':
        return `${baseClasses} border-red-400 bg-gradient-to-br from-red-50 to-red-100`;
      default:
        return `${baseClasses} border-gray-300 hover:border-blue-400 hover:bg-gradient-to-br hover:from-gray-50 hover:to-gray-100`;
    }
  };

  const getIcon = () => {
    const baseClasses = 'w-12 h-12 mb-4 transition-all duration-300';

    switch (uploadState) {
      case 'uploading':
        return (
          <div className={`${baseClasses} relative`}>
            <div className="animate-spin rounded-full h-12 w-12 border-4 border-blue-200 border-t-blue-600"></div>
            <div className="absolute inset-0 rounded-full bg-blue-100 animate-pulse opacity-20"></div>
          </div>
        );
      case 'success':
        return (
          <div className={`${baseClasses} relative`}>
            <svg className="text-green-600 animate-fade-in" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
            <div className="absolute inset-0 rounded-full bg-green-200 animate-ping opacity-20"></div>
          </div>
        );
      case 'error':
        return (
          <div className={`${baseClasses} relative`}>
            <svg className="text-red-600 animate-fade-in" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
            </svg>
            <div className="absolute inset-0 rounded-full bg-red-200 animate-pulse opacity-30"></div>
          </div>
        );
      default:
        return (
          <div className={`${baseClasses} relative`}>
            <svg className="text-blue-600 transition-transform duration-300 hover:scale-110" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-8.293l-3-3a1 1 0 00-1.414 0l-3 3a1 1 0 001.414 1.414L9 9.414V13a1 1 0 102 0V9.414l1.293 1.293a1 1 0 001.414-1.414z" clipRule="evenodd" />
            </svg>
            <div className="absolute inset-0 rounded-full bg-blue-100 opacity-0 hover:opacity-20 transition-opacity duration-300"></div>
          </div>
        );
    }
  };

  const getTitle = () => {
    switch (uploadState) {
      case 'uploading':
        return 'Processing PDF...';
      case 'success':
        return 'PDF uploaded successfully!';
      case 'error':
        return 'Upload failed';
      case 'dragover':
        return 'Drop your PDF here';
      default:
        return 'Select or drag PDF file';
    }
  };

  const getSubtitle = () => {
    switch (uploadState) {
      case 'uploading':
        return 'Please wait while we process your file';
      case 'success':
        return 'Your PDF is ready to view';
      case 'error':
        return errorMessage;
      default:
        return `Maximum file size: ${formatFileSize(maxSize)}`;
    }
  };

  return (
    <div className="w-full max-w-md mx-auto">
      <div
        className={getContainerClasses()}
        onDragEnter={handleDragEnter}
        onDragLeave={handleDragLeave}
        onDragOver={handleDragOver}
        onDrop={handleDrop}
        onClick={uploadState === 'idle' || uploadState === 'error' ? handleClick : undefined}
        role="button"
        tabIndex={uploadState === 'idle' || uploadState === 'error' ? 0 : -1}
        aria-label={`${getTitle()}. ${getSubtitle()}`}
        onKeyDown={(e) => {
          if ((e.key === 'Enter' || e.key === ' ') && (uploadState === 'idle' || uploadState === 'error')) {
            e.preventDefault();
            handleClick();
          }
        }}
      >
        <div className="flex flex-col items-center px-6 py-8 text-center">
          {getIcon()}

          <h3 className="text-lg font-medium text-gray-900 mb-2">
            {getTitle()}
          </h3>

          <p className={`text-sm mb-4 ${
            uploadState === 'error' ? 'text-red-600' :
            uploadState === 'success' ? 'text-green-600' :
            'text-gray-500'
          }`}>
            {getSubtitle()}
          </p>

          {uploadState === 'success' && (
            <button
              onClick={(e) => {
                e.stopPropagation();
                handleReset();
              }}
              className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-all duration-200 text-sm font-medium shadow-sm hover:shadow focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 animate-fade-in"
            >
              Upload Another PDF
            </button>
          )}

          {uploadState === 'error' && (
            <button
              onClick={(e) => {
                e.stopPropagation();
                handleReset();
              }}
              className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-all duration-200 text-sm font-medium shadow-sm hover:shadow focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 animate-fade-in"
            >
              Try Again
            </button>
          )}
        </div>
      </div>

      <input
        ref={fileInputRef}
        type="file"
        className="hidden"
        accept={accept}
        onChange={handleFileChange}
        aria-label="Select PDF file"
      />
    </div>
  );
}