import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-dm-cream px-4 text-dm-ink">
      <div className="dm-card relative max-w-lg p-8 text-center sm:p-12">
        <h1 className="font-display text-8xl font-bold leading-none sm:text-9xl">404</h1>
        <span className="dm-sticker absolute -right-4 -top-5 bg-dm-pink px-3 py-2 text-sm">This page ate your PDF</span>
        <h2 className="mt-5 font-display text-2xl font-bold">Well, this is awkward.</h2>
        <p className="mt-3 text-sm">There’s nothing on this page. The PDF probably ran off.</p>
        <div className="mt-7">
          <Link href="/" className="dm-button bg-dm-yellow px-5 py-3 text-dm-ink">
            Back to DocuMind
          </Link>
        </div>
      </div>
    </div>
  );
}
