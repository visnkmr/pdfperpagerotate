'use client';

import React, { useState, useCallback, useEffect, useRef } from 'react';
import { Document, Page, pdfjs } from 'react-pdf';
import { PDFViewerProps, PageRotationState } from '@/types/pdf';
import { getZoomLevel, clampZoom, isValidPageNumber } from '@/utils/pdfUtils';

// Configure PDF.js worker using CDN (recommended for Next.js)
if (typeof window !== 'undefined') {
  pdfjs.GlobalWorkerOptions.workerSrc = `https://unpkg.com/pdfjs-dist@${pdfjs.version}/build/pdf.worker.min.mjs`;
}

interface ExtendedPDFViewerProps extends PDFViewerProps {
  currentPage?: number;
  zoom?: number;
  pageRotations?: PageRotationState;
  onPageRotationsChange?: (rotations: PageRotationState) => void;
  onCurrentPageChange?: (page: number) => void;
  onZoomChange?: (zoom: number) => void;
}

export default function PDFViewerClient({
  document,
  onPageChange,
  onRotate,
  onZoom,
  currentPage = 1,
  zoom = 1,
  pageRotations = {},
  onPageRotationsChange,
  onCurrentPageChange,
  onZoomChange
}: ExtendedPDFViewerProps) {
  const [numPages, setNumPages] = useState<number>(0);
  const [loadingPages, setLoadingPages] = useState<Set<number>>(new Set());
  const [errorPages, setErrorPages] = useState<Set<number>>(new Set());
  const [containerWidth, setContainerWidth] = useState<number>(800);
  const containerRef = useRef<HTMLDivElement>(null);

  // Handle container resize
  useEffect(() => {
    const updateContainerWidth = () => {
      if (containerRef.current) {
        setContainerWidth(containerRef.current.offsetWidth - 32); // Account for padding
      }
    };

    updateContainerWidth();
    window.addEventListener('resize', updateContainerWidth);
    return () => window.removeEventListener('resize', updateContainerWidth);
  }, []);

  const handlePageChange = useCallback((page: number) => {
    if (isValidPageNumber(page, numPages)) {
      onCurrentPageChange?.(page);
      onPageChange?.(page);
    }
  }, [numPages, onCurrentPageChange, onPageChange]);

  const handleZoomChange = useCallback((newZoom: number) => {
    const clampedZoom = clampZoom(newZoom);
    onZoomChange?.(clampedZoom);
    onZoom?.(clampedZoom);
  }, [onZoomChange, onZoom]);

  const handlePageRotation = useCallback((pageNumber: number, rotation: number) => {
    const newRotations = {
      ...pageRotations,
      [pageNumber]: rotation
    };
    onPageRotationsChange?.(newRotations);
    onRotate?.(pageNumber, rotation);
  }, [pageRotations, onPageRotationsChange, onRotate]);

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      switch (e.key) {
        case 'ArrowLeft':
          e.preventDefault();
          handlePageChange(Math.max(1, currentPage - 1));
          break;
        case 'ArrowRight':
          e.preventDefault();
          handlePageChange(Math.min(numPages, currentPage + 1));
          break;
        case '+':
        case '=':
          e.preventDefault();
          handleZoomChange(zoom + 0.1);
          break;
        case '-':
          e.preventDefault();
          handleZoomChange(zoom - 0.1);
          break;
        case '0':
        case 'Home':
          e.preventDefault();
          handlePageChange(1);
          break;
        case 'End':
          e.preventDefault();
          handlePageChange(numPages);
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentPage, zoom, numPages, handlePageChange, handleZoomChange]);

  const handlePageLoadSuccess = useCallback((pageNumber: number) => {
    setLoadingPages(prev => {
      const newSet = new Set(prev);
      newSet.delete(pageNumber);
      return newSet;
    });
  }, []);

  const handlePageLoadError = useCallback((pageNumber: number, error: Error) => {
    setLoadingPages(prev => {
      const newSet = new Set(prev);
      newSet.delete(pageNumber);
      return newSet;
    });
    setErrorPages(prev => new Set(prev).add(pageNumber));
  }, []);

  const handlePageLoadStart = useCallback((pageNumber: number) => {
    setLoadingPages(prev => new Set(prev).add(pageNumber));
  }, []);

  const handleDocumentLoadSuccess = useCallback(({ numPages }: { numPages: number }) => {
    setNumPages(numPages);
  }, []);

  const rotatePage = (pageNumber: number, direction: 'left' | 'right') => {
    const currentRotation = pageRotations[pageNumber] || 0;
    const newRotation = direction === 'left'
      ? (currentRotation - 90 + 360) % 360
      : (currentRotation + 90) % 360;
    handlePageRotation(pageNumber, newRotation);
  };

  const getPageRotation = (pageNumber: number): number => {
    return pageRotations[pageNumber] || 0;
  };

  return (
    <div className="w-full h-full overflow-auto bg-gray-50" ref={containerRef}>
      <div className="min-h-full p-2 sm:p-4">
        {/* Enhanced Zoom Controls - Mobile First */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-3 mb-4">
          <div className="flex flex-wrap justify-center items-center gap-2">
            <button
              onClick={() => handleZoomChange(zoom - 0.1)}
              className="px-3 py-2 text-sm bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors font-medium"
              aria-label="Zoom out"
            >
              <span className="hidden sm:inline">−</span>
              <span className="sm:hidden">−</span>
            </button>

            <span className="px-3 py-2 text-sm bg-blue-50 text-blue-700 rounded-lg min-w-[60px] text-center font-medium">
              {getZoomLevel(zoom)}
            </span>

            <button
              onClick={() => handleZoomChange(zoom + 0.1)}
              className="px-3 py-2 text-sm bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors font-medium"
              aria-label="Zoom in"
            >
              <span className="hidden sm:inline">+</span>
              <span className="sm:hidden">+</span>
            </button>

            <div className="h-6 w-px bg-gray-300 hidden sm:block"></div>

            <button
              onClick={() => handleZoomChange(1)}
              className="px-3 py-2 text-sm bg-blue-100 hover:bg-blue-200 text-blue-700 rounded-lg transition-colors"
              aria-label="Reset zoom to 100%"
            >
              <span className="hidden sm:inline">100%</span>
              <span className="sm:hidden">Reset</span>
            </button>

            <button
              onClick={() => handleZoomChange(0.8)}
              className="px-3 py-2 text-sm bg-green-100 hover:bg-green-200 text-green-700 rounded-lg transition-colors"
              aria-label="Fit to width"
            >
              <span className="hidden sm:inline">Fit Width</span>
              <span className="sm:hidden">Fit</span>
            </button>

            <button
              onClick={() => handleZoomChange(0.6)}
              className="px-3 py-2 text-sm bg-purple-100 hover:bg-purple-200 text-purple-700 rounded-lg transition-colors"
              aria-label="Fit to page"
            >
              <span className="hidden sm:inline">Fit Page</span>
              <span className="sm:hidden">Page</span>
            </button>
          </div>
        </div>

        {/* Enhanced PDF Document */}
        <Document
          file={document.url}
          onLoadSuccess={handleDocumentLoadSuccess}
          loading={
            <div className="flex flex-col justify-center items-center h-64 bg-white rounded-lg shadow-sm border border-gray-200">
              <div className="relative">
                <div className="animate-spin rounded-full h-12 w-12 border-4 border-blue-100 border-t-blue-600"></div>
              </div>
              <span className="mt-4 text-gray-600 font-medium">Loading PDF...</span>
              <span className="text-sm text-gray-500 mt-1">Please wait while we process your document</span>
            </div>
          }
          error={
            <div className="flex flex-col justify-center items-center h-64 text-red-600 bg-red-50 rounded-lg border border-red-200">
              <svg className="w-12 h-12 mb-4 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z" />
              </svg>
              <span className="font-medium">Error loading PDF</span>
              <span className="text-sm text-red-500 mt-1">{document.name}</span>
            </div>
          }
          className="flex flex-col items-center space-y-6"
        >
          {Array.from({ length: numPages }, (_, i) => i + 1).map((pageNumber) => {
            const rotation = getPageRotation(pageNumber);
            const isLoading = loadingPages.has(pageNumber);
            const hasError = errorPages.has(pageNumber);

            return (
              <div
                key={pageNumber}
                className="relative bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden transition-all duration-200 hover:shadow-md"
                style={{ width: 'fit-content', maxWidth: '100%' }}
              >
                {/* Enhanced Page Header */}
                <div className="flex justify-between items-center p-3 bg-gray-50 border-b border-gray-200">
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    <span className="text-sm font-semibold text-gray-700">
                      Page {pageNumber}
                    </span>
                  </div>

                  <div className="flex items-center space-x-2">
                    <button
                      onClick={() => rotatePage(pageNumber, 'left')}
                      className="px-3 py-1.5 text-xs bg-white hover:bg-gray-100 border border-gray-300 rounded-lg transition-colors font-medium shadow-sm"
                      aria-label={`Rotate page ${pageNumber} left`}
                    >
                      <span className="hidden sm:inline">↺</span>
                      <span className="sm:hidden">Left</span>
                    </button>

                    <span className="px-3 py-1.5 text-xs bg-blue-50 text-blue-700 rounded-lg min-w-[45px] text-center font-medium border border-blue-200">
                      {rotation}°
                    </span>

                    <button
                      onClick={() => rotatePage(pageNumber, 'right')}
                      className="px-3 py-1.5 text-xs bg-white hover:bg-gray-100 border border-gray-300 rounded-lg transition-colors font-medium shadow-sm"
                      aria-label={`Rotate page ${pageNumber} right`}
                    >
                      <span className="hidden sm:inline">↻</span>
                      <span className="sm:hidden">Right</span>
                    </button>
                  </div>
                </div>

                {/* Enhanced Page Content */}
                <div className="relative p-4">
                  {isLoading && (
                    <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-gray-50 to-gray-100 rounded-lg">
                      <div className="flex flex-col items-center">
                        <div className="animate-spin rounded-full h-8 w-8 border-4 border-blue-200 border-t-blue-600"></div>
                        <span className="text-sm text-gray-600 mt-3 font-medium">Loading page...</span>
                      </div>
                    </div>
                  )}

                  {hasError ? (
                    <div className="flex flex-col items-center justify-center h-32 text-red-600 bg-red-50 rounded-lg border border-red-200">
                      <svg className="w-8 h-8 mb-2 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      <span className="font-medium text-sm">Error loading page {pageNumber}</span>
                    </div>
                  ) : (
                    <Page
                      pageNumber={pageNumber}
                      scale={zoom}
                      rotate={rotation}
                      loading=""
                      onLoadStart={() => handlePageLoadStart(pageNumber)}
                      onLoadSuccess={() => handlePageLoadSuccess(pageNumber)}
                      onLoadError={(error) => handlePageLoadError(pageNumber, error)}
                      className="shadow-sm transition-opacity duration-200"
                      renderTextLayer={true}
                      renderAnnotationLayer={true}
                    />
                  )}
                </div>
              </div>
            );
          })}
        </Document>

        {/* Enhanced Page Navigation */}
        {numPages > 1 && (
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 mt-6">
            <div className="flex flex-col sm:flex-row justify-between items-center space-y-3 sm:space-y-0">
              <button
                onClick={() => handlePageChange(currentPage - 1)}
                disabled={currentPage <= 1}
                className="w-full sm:w-auto px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors font-medium shadow-sm"
                aria-label="Previous page"
              >
                <span className="flex items-center justify-center">
                  <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                  </svg>
                  Previous
                </span>
              </button>

              <div className="flex items-center space-x-3">
                <span className="text-sm text-gray-600 hidden sm:inline">Go to page:</span>
                <div className="flex items-center space-x-2">
                  <input
                    type="number"
                    min={1}
                    max={numPages}
                    value={currentPage}
                    onChange={(e) => handlePageChange(parseInt(e.target.value) || 1)}
                    className="w-16 px-3 py-2 text-center border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                    aria-label="Go to page"
                  />
                  <span className="text-gray-600 font-medium">of {numPages}</span>
                </div>
              </div>

              <button
                onClick={() => handlePageChange(currentPage + 1)}
                disabled={currentPage >= numPages}
                className="w-full sm:w-auto px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors font-medium shadow-sm"
                aria-label="Next page"
              >
                <span className="flex items-center justify-center">
                  Next
                  <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </span>
              </button>
            </div>

            {/* Quick page navigation for mobile */}
            <div className="mt-4 pt-4 border-t border-gray-200 sm:hidden">
              <div className="grid grid-cols-4 gap-2">
                {[1, 2, 3, 4].map((pageOffset) => {
                  const targetPage = currentPage + pageOffset - 2;
                  if (targetPage < 1 || targetPage > numPages) return null;

                  return (
                    <button
                      key={targetPage}
                      onClick={() => handlePageChange(targetPage)}
                      className={`px-3 py-2 text-sm rounded-lg transition-colors ${
                        targetPage === currentPage
                          ? 'bg-blue-600 text-white font-medium'
                          : 'bg-gray-100 hover:bg-gray-200 text-gray-700'
                      }`}
                    >
                      {targetPage}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}