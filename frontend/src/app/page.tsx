import type { Metadata } from "next";
import { LandingPage } from "@/components/documind/landing";

export const metadata: Metadata = {
  title: "DocuMind — Stop reading. Start asking.",
  description: "Upload any PDF, ask anything, and get answers with page-number citations. Free for students.",
  openGraph: {
    title: "DocuMind — Stop reading. Start asking.",
    description: "Chat with your PDFs and get answers with page-number citations.",
    type: "website",
  },
};

export default function Page() {
  return <LandingPage />;
}
