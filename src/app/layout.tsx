import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "@/app/globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "PDF Per Page Rotate - Professional PDF Rotation Tool",
  description: "Rotate PDF pages individually with precision. Upload your PDF and rotate specific pages by 90, 180, or 270 degrees. Perfect for documents, presentations, and forms.",
  keywords: "PDF, rotate, pages, document, editor, tool, online, free",
  authors: [{ name: "PDF Rotation Tool" }],
  robots: "index, follow",
  openGraph: {
    title: "PDF Per Page Rotate",
    description: "Professional PDF page rotation tool",
    type: "website",
  },
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full">
      <head>
        <meta name="theme-color" content="#2563eb" />
        <link rel="icon" href="/favicon.ico" />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased h-full bg-gradient-to-br from-slate-50 to-blue-50`}
      >
        <div className="h-full">
          {children}
        </div>
      </body>
    </html>
  );
}
