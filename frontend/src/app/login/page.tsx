import type { Metadata } from "next";
import { LoginPage } from "@/components/documind/login-form";

export const metadata: Metadata = {
  title: "Sign in to DocuMind",
  description: "Open the DocuMind student PDF chat demo.",
  openGraph: {
    title: "Sign in to DocuMind",
    description: "Open the DocuMind student PDF chat demo.",
    type: "website",
  },
};

export default function Page() {
  return <LoginPage />;
}
