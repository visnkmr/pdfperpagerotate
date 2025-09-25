'use client';

import { useState } from 'react';
import { PDFViewer, PDFUpload, PDFToolbar, ErrorBoundary } from '@/components';
import { PDFDocument, PageRotationState } from '@/types/pdf';
import { PDFDocument as PDFLibDocument, degrees } from 'pdf-lib';

export default function Home() {
  const [selectedDocument, setSelectedDocument] = useState<PDFDocument | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [zoom, setZoom] = useState(1);
  const [pageRotations, setPageRotations] = useState<PageRotationState>({});

  const handleFileUpload = (file: File) => {
    // Create a mock document object for now
    const mockDocument: PDFDocument = {
      id: `pdf_${Date.now()}`,
      name: file.name,
      url: URL.createObjectURL(file),
      size: file.size,
      pages: 1, // This would be determined by the actual PDF
      uploadedAt: new Date(),
    };
    
    setSelectedDocument(mockDocument);
    setCurrentPage(1);
    setZoom(1);
  };

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  const handleZoomChange = (newZoom: number) => {
    setZoom(newZoom);
  };

  const handleRotate = (pageNumber: number, rotation: number) => {
    // Update page rotation state
    setPageRotations(prev => ({
      ...prev,
      [pageNumber]: rotation
    }));
    console.log(`Page ${pageNumber} rotated to ${rotation}°`);
  };

  const handlePageRotationsChange = (rotations: PageRotationState) => {
    setPageRotations(rotations);
  };

  const handleDownload = async () => {
    if (!selectedDocument) return;

    try {
      // Show loading state
      console.log('Processing PDF for download...');

      // Fetch the original PDF
      const response = await fetch(selectedDocument.url);
      const arrayBuffer = await response.arrayBuffer();

      // Load PDF with pdf-lib
      const pdfDoc = await PDFLibDocument.load(arrayBuffer);

      // Apply rotations to each page
      Object.entries(pageRotations).forEach(([pageNumStr, rotation]) => {
        const pageNum = parseInt(pageNumStr);
        if (pageNum >= 1 && pageNum <= pdfDoc.getPageCount()) {
          const page = pdfDoc.getPage(pageNum - 1); // pdf-lib uses 0-based indexing
          const currentRotation = page.getRotation();

          // Only rotate if there's an actual change
          if (currentRotation.angle !== rotation) {
            page.setRotation(degrees(rotation));
          }
        }
      });

      // Save the modified PDF
      const modifiedPdfBytes = await pdfDoc.save();

      // Create download link
      const blob = new Blob([new Uint8Array(modifiedPdfBytes)], { type: 'application/pdf' });
      const url = URL.createObjectURL(blob);

      const link = document.createElement('a');
      link.href = url;
      link.download = `rotated_${selectedDocument.name}`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      // Clean up
      URL.revokeObjectURL(url);

      console.log('PDF downloaded successfully with rotations applied');
    } catch (error) {
      console.error('Error downloading PDF:', error);
      alert('Error processing PDF for download. Please try again.');
    }
  };

  return (
    <ErrorBoundary>
      <div className="min-h-screen">
        {/* Professional Header */}
        <header className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-blue-700 rounded-lg flex items-center justify-center">
                <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4-4m0 0L8 8m4 0H8m4 0v8" />
                </svg>
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">
                  PDF Per Page Rotate
                </h1>
                <p className="text-sm text-gray-600 hidden sm:block">
                  Professional PDF rotation tool
                </p>
              </div>
            </div>
            <div className="hidden md:flex items-center space-x-6 text-sm text-gray-500">
              <span className="flex items-center">
                <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                Free to use
              </span>
              <span className="flex items-center">
                <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
                Instant processing
              </span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 lg:py-8">
        {!selectedDocument ? (
          // Enhanced Upload Area
          <div className="min-h-[calc(100vh-200px)] flex flex-col justify-center">
            <div className="text-center max-w-2xl mx-auto">
              <div className="mb-8">
                <div className="w-16 h-16 bg-gradient-to-r from-blue-600 to-blue-700 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M9 19l3 3m0 0l3-3m-3 3V10" />
                  </svg>
                </div>
                <h2 className="text-4xl font-bold text-gray-900 mb-4">
                  Upload Your PDF
                </h2>
                <p className="text-xl text-gray-600 mb-2">
                  Select a PDF file to start rotating pages individually
                </p>
                <p className="text-sm text-gray-500 mb-8">
                  Rotate specific pages by 90°, 180°, or 270° with precision
                </p>
              </div>

              <div className="mb-8">
                <PDFUpload onUpload={handleFileUpload} />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-3xl mx-auto">
                <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-100">
                  <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-3">
                    <svg className="w-4 h-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                  </div>
                  <h3 className="font-semibold text-gray-900 mb-2">Easy Upload</h3>
                  <p className="text-sm text-gray-600">Simply drag and drop your PDF file or click to browse</p>
                </div>

                <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-100">
                  <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center mx-auto mb-3">
                    <svg className="w-4 h-4 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                    </svg>
                  </div>
                  <h3 className="font-semibold text-gray-900 mb-2">Individual Rotation</h3>
                  <p className="text-sm text-gray-600">Rotate each page independently with precise control</p>
                </div>

                <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-100">
                  <div className="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center mx-auto mb-3">
                    <svg className="w-4 h-4 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                  </div>
                  <h3 className="font-semibold text-gray-900 mb-2">Instant Download</h3>
                  <p className="text-sm text-gray-600">Download your modified PDF instantly after processing</p>
                </div>
              </div>
            </div>
          </div>
        ) : (
          // Enhanced PDF Viewer Layout
          <div className="space-y-6">
            {/* Enhanced Toolbar */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
              <PDFToolbar
                document={selectedDocument}
                currentPage={currentPage}
                totalPages={selectedDocument.pages}
                zoom={zoom}
                onPageChange={handlePageChange}
                onZoomChange={handleZoomChange}
                onRotate={handleRotate}
                onDownload={handleDownload}
              />
            </div>

            {/* Enhanced PDF Viewer */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
              <div className="p-4 lg:p-6">
                <PDFViewer
                  document={selectedDocument}
                  currentPage={currentPage}
                  zoom={zoom}
                  pageRotations={pageRotations}
                  onPageChange={handlePageChange}
                  onRotate={handleRotate}
                  onZoom={(z) => setZoom(z)}
                  onCurrentPageChange={setCurrentPage}
                  onZoomChange={setZoom}
                  onPageRotationsChange={setPageRotations}
                />
              </div>
            </div>

            {/* Enhanced Upload New PDF */}
            <div className="bg-gray-50 rounded-lg p-4 text-center">
              <button
                onClick={() => setSelectedDocument(null)}
                className="inline-flex items-center px-4 py-2 bg-white border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 hover:border-gray-400 transition-colors duration-200 shadow-sm"
              >
                <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M9 19l3 3m0 0l3-3m-3 3V10" />
                </svg>
                Upload a different PDF
              </button>
            </div>
          </div>
        )}
      </main>
    </div>
    </ErrorBoundary>
  );
}
