# 📄 PDF Page Rotate

A modern, feature-rich PDF viewer and page rotation application built with Next.js, React, and PDF.js. This application allows users to upload PDF documents, view them with advanced controls, and rotate individual pages with real-time preview.

## ✨ Features

### 🎯 Core Functionality
- **PDF Upload & Viewing**: Support for all PDF formats with fast rendering
- **Individual Page Rotation**: Rotate specific pages (90°, 180°, 270°, 360°)
- **Real-time Preview**: See rotation changes instantly without PDF modification
- **Multi-page Navigation**: Navigate through PDF pages with intuitive controls

### 🎨 User Interface
- **Responsive Design**: Optimized for desktop, tablet, and mobile devices
- **Modern UI**: Clean, professional interface with Tailwind CSS
- **Dark/Light Theme**: Easy on the eyes with proper contrast
- **Accessibility**: Screen reader support and keyboard navigation

### 🔧 Advanced Controls
- **Zoom Controls**: Zoom in/out with precise control (10% increments)
- **Fit Options**: Fit to width, fit to page, or custom zoom levels
- **Page Navigation**: Jump to specific pages or use arrow keys
- **Keyboard Shortcuts**:
  - `←/→` - Navigate pages
  - `+/-` - Zoom in/out
  - `0/Home` - Go to first page
  - `End` - Go to last page

### ⚡ Performance
- **Background Processing**: PDF parsing happens off the main thread
- **Worker Architecture**: Optimized PDF.js worker for smooth performance
- **Lazy Loading**: Pages load only when needed
- **Memory Efficient**: Smart memory management for large PDFs

## 🚀 Tech Stack

### PDF Processing
- **react-pdf v10.1.0** - High-performance PDF rendering
- **PDF.js v5.3.93** - Mozilla's PDF processing engine
- **pdf-lib v1.17.1** - PDF manipulation utilities

## 📦 Installation & Setup

### Prerequisites
- **Node.js 18+** - JavaScript runtime
- **npm/yarn/pnpm/bun** - Package manager

### Quick Start

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd pdf-page-rotate
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   # or
   pnpm install
   # or
   bun install
   ```

3. **Start development server**
   ```bash
   npm run dev
   # or
   yarn dev
   # or
   pnpm dev
   # or
   bun dev
   ```

4. **Open in browser**
   ```
   http://localhost:3000
   ```

### Build for Production

```bash
npm run build
npm run start
```

## 🎮 Usage Guide

### Uploading PDFs
1. Click the upload area or drag & drop a PDF file
2. Wait for the PDF to load and process
3. Use navigation controls to browse pages

### Rotating Pages
1. Navigate to the desired page
2. Click the rotation buttons (↺ left, ↻ right) on each page
3. Rotation is applied immediately with visual feedback
4. Use the degree indicator to see current rotation

### Navigation Controls
- **Page Navigation**: Use Previous/Next buttons or page input
- **Zoom Controls**: Use +/- buttons or preset zoom levels
- **Fit Options**: Choose between Fit Width, Fit Page, or 100%
- **Mobile Navigation**: Touch-friendly controls for mobile devices

### Keyboard Shortcuts
- `Arrow Left/Right` - Navigate between pages
- `+/-` - Zoom in/out
- `0` or `Home` - Go to first page
- `End` - Go to last page

## 🏗️ Project Structure

```
pdf-page-rotate/
├── public/                 # Static assets
│   └── pdfs/              # PDF storage directory
├── src/
│   ├── app/               # Next.js app directory
│   ├── components/        # React components
│   │   ├── PDFViewerClient.tsx  # Main PDF viewer
│   │   └── ui/            # Reusable UI components
│   ├── lib/               # Utility libraries
│   ├── types/             # TypeScript type definitions
│   └── utils/             # Helper functions
├── package.json           # Dependencies and scripts
├── tailwind.config.js     # Tailwind CSS configuration
├── tsconfig.json          # TypeScript configuration
└── README.md              # This file
```

### Key Components

- **PDFViewerClient**: Main PDF viewing and interaction component
- **Document**: PDF.js document wrapper with loading states
- **Page**: Individual page renderer with rotation controls
- **Zoom Controls**: Comprehensive zoom and fit options
- **Navigation**: Page navigation with input controls

## 🔧 Technical Details

### PDF.js Configuration
The application uses a **CDN-based worker architecture** for optimal performance:

```typescript
// Worker configured via CDN for version synchronization
pdfjs.GlobalWorkerOptions.workerSrc = `https://unpkg.com/pdfjs-dist@${pdfjs.version}/build/pdf.worker.min.mjs`;
```

### Page Rotation Implementation
- Rotations are applied at the **component level** (not PDF modification)
- Each page maintains its own **rotation state**
- **Real-time updates** without PDF reprocessing
- **Memory efficient** state management

### Performance Optimizations
- **Worker-based processing** for non-blocking PDF operations
- **Lazy page loading** to reduce initial load time
- **Component-level caching** for rendered pages
- **Optimized re-renders** with React.memo and useCallback

## 🤝 Contributing

### Development Setup
1. Fork the repository
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Install dependencies: `npm install`
4. Start development: `npm run dev`
5. Make your changes and test thoroughly
6. Commit changes: `git commit -m 'Add amazing feature'`
7. Push to branch: `git push origin feature/amazing-feature`
8. Open a Pull Request

### Code Style
- Use **TypeScript** for all new code
- Follow **ESLint** configuration
- Use **functional components** with hooks
- Write **descriptive commit messages**

### Testing
- Test with various PDF file types and sizes
- Verify responsive design on different screen sizes
- Test accessibility features (keyboard navigation, screen readers)
- Check performance with large multi-page documents

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **Mozilla PDF.js** - Core PDF processing engine
- **React-PDF** - React wrapper for PDF.js
- **Next.js** - React framework
- **Tailwind CSS** - Utility-first CSS framework
- **Vercel** - Deployment platform

## 🆘 Support

If you encounter any issues or have questions:

1. Check the [Issues](../../issues) section
2. Review the [Discussions](../../discussions) for common questions
3. Create a new issue with detailed information about your problem

## 🔄 Updates

This README is maintained alongside the codebase. For the most up-to-date information, check the repository regularly.

---

**Built with ❤️ using modern web technologies**
