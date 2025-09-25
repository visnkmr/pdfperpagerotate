'use client';

import { PDFToolbarProps } from '@/types/pdf';

export default function PDFToolbar({
  document,
  currentPage,
  totalPages,
  zoom,
  onPageChange,
  onZoomChange,
  onRotate,
  onDownload
}: PDFToolbarProps) {
  const handleRotateAllPages = () => {
    // Rotate all pages by 90 degrees
    for (let i = 1; i <= totalPages; i++) {
      onRotate(i, 90);
    }
  };
  return (
    <div className="bg-white border-b border-gray-200">
      {/* Mobile-first responsive toolbar */}
      <div className="px-4 py-3">
        {/* Document info and page navigation */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-4">
          <div className="flex items-center space-x-3">
            <div className="w-2 h-2 bg-green-500 rounded-full"></div>
            <div className="min-w-0 flex-1">
              <h3 className="text-sm font-semibold text-gray-900 truncate">
                {document.name}
              </h3>
              <p className="text-xs text-gray-500">
                Page {currentPage} of {totalPages}
              </p>
            </div>
          </div>

          {/* Mobile page navigation */}
          <div className="flex items-center space-x-2 sm:hidden">
            <button
              onClick={() => onPageChange(Math.max(1, currentPage - 1))}
              disabled={currentPage <= 1}
              className="px-3 py-2 text-sm bg-gray-100 hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed rounded-lg transition-colors"
            >
              ←
            </button>
            <span className="text-sm font-medium text-gray-700 px-2">
              {currentPage}/{totalPages}
            </span>
            <button
              onClick={() => onPageChange(Math.min(totalPages, currentPage + 1))}
              disabled={currentPage >= totalPages}
              className="px-3 py-2 text-sm bg-gray-100 hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed rounded-lg transition-colors"
            >
              →
            </button>
          </div>
        </div>

        {/* Desktop controls */}
        <div className="hidden sm:flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <button
              onClick={() => onPageChange(Math.max(1, currentPage - 1))}
              disabled={currentPage <= 1}
              className="px-4 py-2 text-sm bg-gray-100 hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed rounded-lg transition-colors font-medium"
            >
              ← Previous
            </button>

            <button
              onClick={() => onPageChange(Math.min(totalPages, currentPage + 1))}
              disabled={currentPage >= totalPages}
              className="px-4 py-2 text-sm bg-gray-100 hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed rounded-lg transition-colors font-medium"
            >
              Next →
            </button>
          </div>

          <div className="flex items-center space-x-3">
            {/* Zoom controls */}
            <div className="flex items-center space-x-2 bg-gray-50 rounded-lg p-1">
              <button
                onClick={() => onZoomChange(Math.max(0.5, zoom - 0.1))}
                className="px-3 py-1 text-sm bg-white hover:bg-gray-100 rounded border border-gray-200 transition-colors"
                title="Zoom out"
              >
                −
              </button>
              <span className="text-sm text-gray-700 font-medium min-w-[3.5rem] text-center">
                {Math.round(zoom * 100)}%
              </span>
              <button
                onClick={() => onZoomChange(Math.min(2, zoom + 0.1))}
                className="px-3 py-1 text-sm bg-white hover:bg-gray-100 rounded border border-gray-200 transition-colors"
                title="Zoom in"
              >
                +
              </button>
            </div>

            {/* Rotate all button */}
            <button
              onClick={handleRotateAllPages}
              className="px-4 py-2 text-sm bg-blue-600 text-white hover:bg-blue-700 rounded-lg transition-colors font-medium shadow-sm hover:shadow"
              title="Rotate all pages 90 degrees"
            >
              <span className="hidden lg:inline">Rotate All</span>
              <span className="lg:hidden">Rotate</span>
            </button>

            {/* Download button */}
            <button
              onClick={onDownload}
              className="px-4 py-2 text-sm bg-green-600 text-white hover:bg-green-700 rounded-lg transition-colors font-medium shadow-sm hover:shadow"
              title="Download PDF"
            >
              <span className="hidden md:inline">Download</span>
              <svg className="w-4 h-4 md:hidden" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile controls */}
        <div className="sm:hidden flex items-center justify-between">
          {/* Zoom controls */}
          <div className="flex items-center space-x-2 bg-gray-50 rounded-lg p-1">
            <button
              onClick={() => onZoomChange(Math.max(0.5, zoom - 0.1))}
              className="px-3 py-1 text-sm bg-white hover:bg-gray-100 rounded border border-gray-200 transition-colors"
            >
              −
            </button>
            <span className="text-sm text-gray-700 font-medium min-w-[3rem] text-center">
              {Math.round(zoom * 100)}%
            </span>
            <button
              onClick={() => onZoomChange(Math.min(2, zoom + 0.1))}
              className="px-3 py-1 text-sm bg-white hover:bg-gray-100 rounded border border-gray-200 transition-colors"
            >
              +
            </button>
          </div>

          {/* Action buttons */}
          <div className="flex items-center space-x-2">
            <button
              onClick={handleRotateAllPages}
              className="px-3 py-2 text-sm bg-blue-600 text-white hover:bg-blue-700 rounded-lg transition-colors shadow-sm"
              title="Rotate all pages"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
              </svg>
            </button>

            <button
              onClick={onDownload}
              className="px-3 py-2 text-sm bg-green-600 text-white hover:bg-green-700 rounded-lg transition-colors shadow-sm"
              title="Download PDF"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}