// PDF-related type definitions
export interface PDFDocument {
  id: string;
  name: string;
  url: string;
  size: number;
  pages: number;
  uploadedAt: Date;
}

export interface PDFPage {
  pageNumber: number;
  width: number;
  height: number;
  rotation: number;
  scale: number;
  loading: boolean;
  error?: string;
}

export interface PageRotationState {
  [pageNumber: number]: number; // page number -> rotation angle
}

export interface PDFViewerState {
  currentPage: number;
  zoom: number;
  pageRotations: PageRotationState;
  loadingPages: Set<number>;
  errorPages: Set<number>;
}

export interface PDFViewerProps {
  document: PDFDocument;
  onPageChange?: (page: number) => void;
  onRotate?: (page: number, rotation: number) => void;
  onZoom?: (zoom: number) => void;
}

export interface PDFUploadProps {
  onUpload: (file: File) => void;
  accept?: string;
  maxSize?: number;
}

export interface PDFToolbarProps {
  document: PDFDocument;
  currentPage: number;
  totalPages: number;
  zoom: number;
  onPageChange: (page: number) => void;
  onZoomChange: (zoom: number) => void;
  onRotate: (pageNumber: number, rotation: number) => void;
  onDownload: () => void;
}