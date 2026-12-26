import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Toaster } from "sonner";
import { ThemeProvider } from "@/components/documind/ui";
import "./globals.css";

export const metadata: Metadata = {
  title: "DocuMind — Chat with your PDFs",
  description: "Upload a PDF, ask anything, and get answers with page-number citations.",
  openGraph: {
    title: "DocuMind — Chat with your PDFs",
    description: "Upload a PDF, ask anything, and get answers with page-number citations.",
    type: "website",
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&family=Space+Mono:wght@400;700&display=swap"
        />
      </head>
      <body>
        <ThemeProvider>
          {children}
          <Toaster position="top-right" toastOptions={{ className: "dm-toast" }} />
        </ThemeProvider>
      </body>
    </html>
  );
}
