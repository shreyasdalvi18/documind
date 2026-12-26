
"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, ArrowRight, Sparkles } from "lucide-react";
import { FaChrome } from "react-icons/fa";
import { useState, type FormEvent } from "react";
import { supabase } from "@/lib/supabase";
import {
  Button,
  Card,
  LogoLink,
  PageMotion,
  ThemeToggle,
} from "@/components/documind/ui";

export function LoginPage() {
  const [signup, setSignup] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const router = useRouter();

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    setError("");
    setMessage("");
    setLoading(true);

    const formData = new FormData(event.currentTarget);

    const email = String(formData.get("email"));
    const password = String(formData.get("password"));
    const name = String(formData.get("name") || "");

    try {
      if (signup) {
        const { data, error } = await supabase.auth.signUp({
          email,
          password,
          options: {
            data: {
              full_name: name,
            },
            emailRedirectTo: `${window.location.origin}/auth/callback`,
          },
        });

        if (error) throw error;

        if (!data.session) {
          setMessage(
            "Account created! Please check your email to confirm your account."
          );
          return;
        }

        router.push("/dashboard");
        router.refresh();
      } else {
        const { error } = await supabase.auth.signInWithPassword({
          email,
          password,
        });

        if (error) throw error;

        router.push("/dashboard");
        router.refresh();
      }
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    setError("");
    setMessage("");
    setLoading(true);

    try {
      const { error } = await supabase.auth.signInWithOAuth({
        provider: "google",
        options: {
          redirectTo: `${window.location.origin}/auth/callback`,
        },
      });

      if (error) throw error;
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Google login failed."
      );
      setLoading(false);
    }
  };

  return (
    <PageMotion className="min-h-screen bg-dm-cream px-4 py-6 text-dm-ink sm:px-7">
      <div className="mx-auto flex max-w-6xl items-center justify-between">
        <LogoLink />
        <div className="flex items-center gap-3">
          <span className="hidden text-xs text-dm-muted sm:inline">
            You’re one PDF away from a breakthrough.
          </span>
          <ThemeToggle />
        </div>
      </div>

      <main className="mx-auto grid min-h-[calc(100vh-7rem)] max-w-6xl items-center gap-12 py-10 lg:grid-cols-[1fr_0.8fr]">
        <section className="hidden lg:block">
          <span className="dm-sticker bg-dm-mint px-4 py-2">
            STUDY SMARTER, NOT LONGER
          </span>

          <h1 className="mt-8 max-w-2xl font-display text-7xl font-bold leading-[0.9] tracking-[-0.07em]">
            Welcome back,
            <br />
            <span className="text-dm-pink">legend.</span>
          </h1>

          <p className="mt-6 max-w-lg text-base leading-8 text-dm-muted">
            Your notes are still here. Your tabs are still open. Let’s fix one of those things.
          </p>

          <div className="mt-8 flex gap-3">
            <span className="grid size-12 place-items-center border-[3px] border-dm-ink bg-dm-yellow shadow-[3px_3px_0_var(--dm-shadow)]">
              <Sparkles size={22} />
            </span>
            <span className="max-w-xs self-center text-sm leading-6">
              Cited answers, no guesswork, and less staring at page 47.
            </span>
          </div>
        </section>

        <Card className="mx-auto w-full max-w-[500px] bg-dm-paper p-5 sm:p-8">
          <div className="mb-6 flex items-start justify-between gap-4">
            <div>
              <p className="font-display text-xs font-bold uppercase tracking-[0.17em] text-dm-muted">
                Welcome back, legend.
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold">
                {signup ? "Make it official-ish" : "Pick up where you left off"}
              </h2>
            </div>

            <span className="grid size-12 shrink-0 place-items-center border-[3px] border-dm-ink bg-dm-pink">
              <Sparkles size={22} />
            </span>
          </div>

          <div className="mb-6 grid grid-cols-2 border-[3px] border-dm-ink p-1">
            <button
              type="button"
              className={`px-3 py-2 font-display text-sm font-bold ${signup ? "bg-dm-paper" : "bg-dm-yellow"}`}
              aria-pressed={!signup}
              onClick={() => {
                setSignup(false);
                setError("");
                setMessage("");
              }}
            >
              Log in
            </button>

            <button
              type="button"
              className={`px-3 py-2 font-display text-sm font-bold ${signup ? "bg-dm-yellow" : "bg-dm-paper"}`}
              aria-pressed={signup}
              onClick={() => {
                setSignup(true);
                setError("");
                setMessage("");
              }}
            >
              Sign up
            </button>
          </div>

          <form className="space-y-4" onSubmit={handleSubmit}>
            {signup && (
              <div>
                <label htmlFor="display-name" className="mb-2 block font-display text-sm font-bold">
                  Your name
                </label>
                <input
                  id="display-name"
                  name="name"
                  autoComplete="name"
                  required
                  className="dm-input px-3 py-3 text-sm"
                  placeholder="Study legend"
                />
              </div>
            )}

            <div>
              <label htmlFor="email" className="mb-2 block font-display text-sm font-bold">
                Email address
              </label>
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                required
                className="dm-input px-3 py-3 text-sm"
                placeholder="you@college.edu"
              />
            </div>

            <div>
              <label htmlFor="password" className="mb-2 block font-display text-sm font-bold">
                Password
              </label>
              <input
                id="password"
                name="password"
                type="password"
                autoComplete={signup ? "new-password" : "current-password"}
                required
                minLength={6}
                className="dm-input px-3 py-3 text-sm"
                placeholder="At least 6 characters"
              />
            </div>

            {error && (
              <p role="alert" className="border-2 border-red-500 bg-red-50 p-3 text-sm text-red-700">
                {error}
              </p>
            )}

            {message && (
              <p role="status" className="border-2 border-dm-ink bg-dm-mint p-3 text-sm">
                {message}
              </p>
            )}

            <Button
              type="submit"
              variant="pink"
              className="w-full py-3.5"
              disabled={loading}
            >
              {loading ? "Please wait..." : signup ? "Create my account" : "Log in to DocuMind"}
              <ArrowRight size={17} aria-hidden="true" />
            </Button>
          </form>

          <div className="my-5 flex items-center gap-3 text-xs text-dm-muted">
            <span className="h-[2px] flex-1 bg-dm-ink" />
            or take the express lane
            <span className="h-[2px] flex-1 bg-dm-ink" />
          </div>

          <Button
            variant="paper"
            className="w-full py-3"
            onClick={handleGoogleLogin}
            disabled={loading}
          >
            <FaChrome size={18} aria-hidden="true" />
            Continue with Google
          </Button>

          <p className="mt-5 border-[3px] border-dm-ink bg-dm-yellow p-3 text-xs leading-5">
            Your account is securely managed by Supabase. Your documents and conversations will be private to your account.
          </p>

          <div className="mt-6 text-center">
            <Link href="/" className="inline-flex items-center gap-2 text-sm font-bold underline">
              <ArrowLeft size={15} />
              Back to the good stuff
            </Link>
          </div>
        </Card>
      </main>
    </PageMotion>
  );
}
