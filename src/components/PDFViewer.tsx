import React from 'react';
import dynamic from 'next/dynamic';
import { PDFViewerProps, PageRotationState } from '@/types/pdf';

// Create a client-side only PDFViewer component
const PDFViewerClient = dynamic(() => import('./PDFViewerClient'), {
  ssr: false,
  loading: () => (
    <div className="w-full h-full bg-gray-100 rounded-lg border-2 border-dashed border-gray-300 flex items-center justify-center">
      <div className="text-center p-8">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto mb-4"></div>
        <h3 className="text-lg font-semibold text-gray-700 mb-2">Loading PDF Viewer</h3>
        <p className="text-gray-500">Please wait...</p>
      </div>
    </div>
  )
});

export default function PDFViewer(props: PDFViewerProps & {
  currentPage?: number;
  zoom?: number;
  pageRotations?: PageRotationState;
  onPageRotationsChange?: (rotations: PageRotationState) => void;
  onCurrentPageChange?: (page: number) => void;
  onZoomChange?: (zoom: number) => void;
}) {
  return <PDFViewerClient {...props} />;
}