
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";

export default function AuthCallbackPage() {
  const router = useRouter();
  const [error, setError] = useState("");

  useEffect(() => {
    const completeAuthentication = async () => {
      const params = new URLSearchParams(window.location.search);
      const code = params.get("code");

      if (code) {
        const { error } = await supabase.auth.exchangeCodeForSession(code);

        if (error) {
          setError(error.message);
          return;
        }

        router.replace("/dashboard");
        return;
      }

      const { data, error } = await supabase.auth.getSession();

      if (error || !data.session) {
        setError("Confirmation failed. Please request a fresh confirmation email.");
        return;
      }

      router.replace("/dashboard");
    };

    completeAuthentication();
  }, [router]);

  return (
    <main className="flex min-h-screen items-center justify-center bg-dm-cream p-6">
      <div className="text-center">
        {error ? (
          <p className="text-red-600">{error}</p>
        ) : (
          <p className="text-dm-ink">Completing your sign-in...</p>
        )}
      </div>
    </main>
  );
}
