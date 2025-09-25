// PDF utility functions
export const formatFileSize = (bytes: number): string => {
  if (bytes === 0) return '0 Bytes';

  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));

  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
};

export const validatePDFFile = (file: File): boolean => {
  return file.type === 'application/pdf' || file.name.toLowerCase().endsWith('.pdf');
};

export const generatePDFId = (): string => {
  return `pdf_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
};

export const getRotationAngle = (currentRotation: number, direction: 'left' | 'right' = 'right'): number => {
  return direction === 'right'
    ? (currentRotation + 90) % 360
    : (currentRotation - 90 + 360) % 360;
};

export const isValidRotation = (rotation: number): boolean => {
  return rotation >= 0 && rotation < 360 && rotation % 90 === 0;
};

export const normalizeRotation = (rotation: number): number => {
  return ((rotation % 360) + 360) % 360;
};

export const getRotationDirection = (from: number, to: number): 'left' | 'right' | 'none' => {
  const diff = normalizeRotation(to - from);
  if (diff === 90) return 'right';
  if (diff === 270) return 'left';
  return 'none';
};

export const clampZoom = (zoom: number, min: number = 0.5, max: number = 3): number => {
  return Math.max(min, Math.min(max, zoom));
};

export const getZoomLevel = (zoom: number): string => {
  return `${Math.round(zoom * 100)}%`;
};

export const isValidPageNumber = (page: number, totalPages: number): boolean => {
  return Number.isInteger(page) && page >= 1 && page <= totalPages;
};

export const calculateOptimalZoom = (
  containerWidth: number,
  containerHeight: number,
  pageWidth: number,
  pageHeight: number,
  fit: 'width' | 'height' | 'page' = 'width'
): number => {
  switch (fit) {
    case 'width':
      return containerWidth / pageWidth;
    case 'height':
      return containerHeight / pageHeight;
    case 'page':
      return Math.min(containerWidth / pageWidth, containerHeight / pageHeight);
    default:
      return 1;
  }
};