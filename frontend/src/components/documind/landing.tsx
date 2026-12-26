"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowDown, ArrowRight, BookOpen, Check, ChevronDown, FileText, MessageSquareText, Sparkles, Zap } from "lucide-react";
import { toast } from "sonner";
import { Badge, Button, ButtonLink, Card, LogoLink, Reveal, SectionHeading, Sticker, ThemeToggle } from "@/components/documind/ui";

const steps = [
  { number: "01", title: "Drop the PDF", text: "Lecture notes, a textbook, that 97-page reading. Feed the brain machine.", color: "bg-dm-yellow", icon: FileText },
  { number: "02", title: "Ask like a human", text: "No special prompts. No weird robot rituals. Just ask your question.", color: "bg-dm-pink", icon: MessageSquareText },
  { number: "03", title: "Get the receipts", text: "Clear answers with page numbers, so you can check the source yourself.", color: "bg-dm-mint", icon: Check },
];

const features = [
  { title: "Citations, every time", text: "Answers come with page numbers. Receipts included.", color: "bg-dm-pink", icon: BookOpen },
  { title: "Honest robot", text: "If your PDF doesn’t know, DocuMind says so. Wild concept.", color: "bg-dm-yellow", icon: Check },
  { title: "Your files stay yours", text: "Private study space. No public PDF museum.", color: "bg-dm-mint", icon: FileText },
  { title: "Quick like a quiz panic", text: "Fast, streaming replies while your coffee is still warm.", color: "bg-dm-blue", icon: Zap },
  { title: "20 questions, every day", text: "Enough to get through the reading without opening 42 tabs.", color: "bg-dm-orange", icon: MessageSquareText },
  { title: "Any class, any PDF", text: "Notes, books, reports, handouts. If it’s a PDF, bring it.", color: "bg-dm-pink", icon: Sparkles },
];

const faqs = [
  { question: "Is DocuMind actually free?", answer: "Yep. You get 20 questions every day, free. No credit card jump-scare." },
  { question: "Can it make up answers?", answer: "It’s designed to stick to your documents and show its sources. If it can’t find an answer, it should say so instead of bluffing." },
  { question: "What kind of PDFs work?", answer: "Class notes, textbooks, research papers, reports, and most text-based PDFs. Scanned pages may be harder to read." },
  { question: "Are my files public?", answer: "No public library of your uploads here. This demo uses mock data and doesn’t upload files to a server." },
];

export function LandingPage() {
  return (
    <div className="min-h-screen bg-dm-cream text-dm-ink">
      <header className="sticky top-0 z-30 border-b-[3px] border-dm-ink bg-dm-cream/95 backdrop-blur-sm">
        <nav className="mx-auto flex h-[72px] max-w-7xl items-center justify-between gap-4 px-4 sm:px-7" aria-label="Main navigation">
          <LogoLink />
          <div className="hidden items-center gap-7 font-display text-sm font-bold md:flex">
            <a href="#features" className="hover:underline">Features</a>
            <a href="#how-it-works" className="hover:underline">How it works</a>
            <a href="#pricing" className="hover:underline">Pricing</a>
            <a href="#faq" className="hover:underline">FAQ</a>
          </div>
          <div className="flex items-center gap-2 sm:gap-3">
            <ThemeToggle className="hidden sm:inline-flex" />
            <ButtonLink href="/login" variant="pink" className="px-3 py-2 text-sm sm:px-4">Start free <ArrowRight size={16} aria-hidden="true" /></ButtonLink>
          </div>
        </nav>
      </header>

      <main>
        <section className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 pb-20 pt-16 sm:px-7 sm:pt-24 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10 lg:pb-28 lg:pt-24">
          <div className="relative z-10">
            <Badge color="mint" className="mb-6 rotate-[-2deg]">For students with 19 tabs open</Badge>
            <h1 className="max-w-3xl font-display text-[clamp(3.3rem,8vw,7.1rem)] font-bold leading-[0.88] tracking-[-0.075em]">Stop reading.<br /><span className="text-dm-pink">Start asking.</span></h1>
            <p className="mt-7 max-w-xl text-sm leading-7 text-dm-muted sm:text-base sm:leading-8">Upload any PDF. Ask anything. Get answers with page numbers. Your study session just got a plot twist.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href="/login" variant="pink" className="px-6 py-4 text-base">Try DocuMind <ArrowRight size={18} aria-hidden="true" /></ButtonLink>
              <a href="#how-it-works" className="dm-button bg-dm-paper px-6 py-4 text-base text-dm-ink">See how it works <ArrowDown size={17} aria-hidden="true" /></a>
            </div>
            <p className="mt-5 text-xs text-dm-muted">✦ Free forever for your first 20 questions a day.</p>
          </div>

          <div className="relative mx-auto w-full max-w-[540px] lg:ml-auto">
            <div className="dm-bob absolute -right-2 top-1 z-10 hidden sm:block" aria-hidden="true"><Sticker color="yellow">100% FREE</Sticker></div>
            <div className="dm-bob absolute -left-5 top-20 z-10 text-4xl" aria-hidden="true">✳</div>
            <div className="absolute -bottom-7 right-7 z-10 rotate-12 text-5xl" aria-hidden="true">✦</div>
            <Card className="overflow-hidden bg-dm-blue p-3 sm:p-5">
              <div className="mb-3 flex items-center justify-between gap-3 border-b-[3px] border-dm-ink pb-3">
                <div className="flex min-w-0 items-center gap-2">
                  <span className="grid size-9 shrink-0 place-items-center border-[3px] border-dm-ink bg-dm-yellow"><FileText size={17} aria-hidden="true" /></span>
                  <span className="truncate font-display text-sm font-bold">BIO 204 Lecture Notes.pdf</span>
                </div>
                <Badge color="mint">Ready</Badge>
              </div>
              <div className="flex flex-col gap-3 py-2">
                <div className="ml-auto max-w-[88%] border-[3px] border-dm-ink bg-dm-pink p-3 text-xs leading-6 shadow-[3px_3px_0_var(--dm-shadow)] sm:text-sm">
                  What do mitochondria actually do?
                </div>
                <div className="flex max-w-[94%] gap-2">
                  <span className="grid size-8 shrink-0 place-items-center border-[3px] border-dm-ink bg-dm-yellow font-display font-bold" aria-label="DocuMind mascot">D</span>
                  <div className="border-[3px] border-dm-ink bg-dm-paper p-3 text-xs leading-6 shadow-[3px_3px_0_var(--dm-shadow)] sm:text-sm">
                    They make most of the cell’s usable energy — basically tiny power plants with excellent branding.
                    <div className="mt-2 flex flex-wrap gap-2">
                      <span className="border-[3px] border-dm-ink bg-dm-yellow px-2 py-1 font-display text-[11px] font-bold">[notes.pdf, p.12]</span>
                      <span className="border-[3px] border-dm-ink bg-dm-yellow px-2 py-1 font-display text-[11px] font-bold">[notes.pdf, p.14]</span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="mt-3 flex items-center gap-2 border-[3px] border-dm-ink bg-dm-paper p-2">
                <span className="min-w-0 flex-1 truncate px-2 text-xs text-dm-muted">Ask your PDF anything…</span>
                <span className="grid size-9 shrink-0 place-items-center border-[3px] border-dm-ink bg-dm-pink" aria-hidden="true"><ArrowRight size={17} /></span>
              </div>
            </Card>
            <p className="mt-5 text-center font-display text-xs font-bold uppercase tracking-widest text-dm-muted">real answers, imaginary stress reduction</p>
          </div>
        </section>

        <Marquee />

        <section id="how-it-works" className="scroll-mt-24 px-4 py-20 sm:px-7 sm:py-28">
          <div className="mx-auto max-w-7xl">
            <Reveal><SectionHeading eyebrow="Easy as 1, 2, PDF" title="Three steps. Zero spiral." description="Less tab-hopping. More ‘ohhh, now I get it.’" /></Reveal>
            <div className="mt-10 grid gap-5 md:grid-cols-3">
              {steps.map((step, index) => {
                const Icon = step.icon;
                return (
                  <Reveal key={step.number} delay={index * 0.08}>
                    <Card className={`${step.color} h-full p-6 sm:p-7`}>
                      <div className="flex items-start justify-between">
                        <span className="font-display text-6xl font-bold leading-none tracking-[-0.08em]">{step.number}</span>
                        <span className="grid size-12 place-items-center border-[3px] border-dm-ink bg-dm-paper"><Icon size={22} aria-hidden="true" /></span>
                      </div>
                      <h3 className="mt-8 font-display text-2xl font-bold">{step.title}</h3>
                      <p className="mt-3 max-w-xs text-sm leading-6">{step.text}</p>
                    </Card>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>

        <section id="features" className="scroll-mt-24 border-y-[3px] border-dm-ink bg-dm-paper px-4 py-20 sm:px-7 sm:py-28">
          <div className="mx-auto max-w-7xl">
            <Reveal><SectionHeading eyebrow="Tiny brain, big help" title="Made for the ‘wait, what?’ moments." description="A study sidekick with receipts, boundaries, and a suspiciously good memory for page numbers." /></Reveal>
            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {features.map((feature, index) => {
                const Icon = feature.icon;
                return (
                  <Reveal key={feature.title} delay={(index % 3) * 0.06}>
                    <article className={`dm-card ${feature.color} h-full p-5`}>
                      <div className="mb-5 grid size-11 place-items-center border-[3px] border-dm-ink bg-dm-paper"><Icon size={20} aria-hidden="true" /></div>
                      <h3 className="font-display text-xl font-bold">{feature.title}</h3>
                      <p className="mt-2 text-sm leading-6">{feature.text}</p>
                    </article>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>

        <section id="pricing" className="scroll-mt-24 px-4 py-20 sm:px-7 sm:py-28">
          <div className="mx-auto max-w-7xl">
            <Reveal><SectionHeading eyebrow="No wallet jumpscare" title="The price is: free." description="Your student budget can unclench." /></Reveal>
            <div className="mt-10 grid gap-5 md:grid-cols-2">
              <Reveal><Card className="bg-dm-mint p-6 sm:p-8">
                <div className="flex items-start justify-between gap-3"><h3 className="font-display text-3xl font-bold">Free</h3><Sticker color="yellow">yep, $0</Sticker></div>
                <p className="mt-2 text-sm">All the essentials. None of the ‘start a trial’ nonsense.</p>
                <p className="mt-7 font-display text-5xl font-bold">$0 <span className="text-base font-normal">forever</span></p>
                <ul className="my-7 space-y-3 text-sm">
                  <li className="flex gap-2"><Check size={17} /> 20 questions a day</li>
                  <li className="flex gap-2"><Check size={17} /> Cited answers</li>
                  <li className="flex gap-2"><Check size={17} /> Your own study space</li>
                </ul>
                <ButtonLink href="/login" variant="pink" className="w-full">Start studying <ArrowRight size={17} /></ButtonLink>
              </Card></Reveal>
              <Reveal delay={0.1}><Card className="bg-dm-blue p-6 sm:p-8">
                <div className="flex items-start justify-between gap-3"><h3 className="font-display text-3xl font-bold">Pro</h3><Badge color="yellow">Coming soon</Badge></div>
                <p className="mt-2 text-sm">For the people with a syllabus that has its own table of contents.</p>
                <p className="mt-7 font-display text-5xl font-bold">More <span className="text-base font-normal">soon-ish</span></p>
                <ul className="my-7 space-y-3 text-sm">
                  <li className="flex gap-2"><Check size={17} /> More questions for deep-dives</li>
                  <li className="flex gap-2"><Check size={17} /> Extra room for your PDFs</li>
                  <li className="flex gap-2"><Check size={17} /> Still absolutely no robot jargon</li>
                </ul>
                <Button variant="paper" className="w-full" onClick={() => toast.success("You’re on the very imaginary VIP list. We’ll save you a seat.")}>Join waitlist <ArrowRight size={17} /></Button>
              </Card></Reveal>
            </div>
          </div>
        </section>

        <section id="faq" className="scroll-mt-24 border-y-[3px] border-dm-ink bg-dm-yellow px-4 py-20 sm:px-7 sm:py-28">
          <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.8fr_1.2fr]">
            <Reveal><SectionHeading eyebrow="The tiny print, but fun" title="Good questions." description="We see you, responsible student." /></Reveal>
            <div className="space-y-3">
              {faqs.map((faq, index) => (
                <Reveal key={faq.question} delay={index * 0.04}>
                  <details className="group border-[3px] border-dm-ink bg-dm-paper px-4 py-4 shadow-[3px_3px_0_var(--dm-shadow)]">
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-3 font-display font-bold [&::-webkit-details-marker]:hidden">{faq.question}<ChevronDown size={19} className="shrink-0 transition-transform group-open:rotate-180" aria-hidden="true" /></summary>
                    <p className="max-w-2xl pb-1 pt-3 text-sm leading-6 text-dm-muted">{faq.answer}</p>
                  </details>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="px-4 py-20 sm:px-7 sm:py-28">
          <Reveal>
            <div className="mx-auto max-w-7xl border-[3px] border-dm-ink bg-dm-pink p-7 shadow-[6px_6px_0_var(--dm-shadow)] sm:p-12 lg:flex lg:items-center lg:justify-between lg:gap-10">
              <div><p className="font-display text-xs font-bold uppercase tracking-[0.18em]">Your PDF is waiting</p><h2 className="mt-3 max-w-3xl font-display text-4xl font-bold leading-[0.96] tracking-[-0.05em] sm:text-6xl">Go on. Ask it the thing.</h2><p className="mt-4 max-w-xl text-sm leading-6">It’s free, it has citations, and it won’t judge your highlighting system.</p></div>
              <ButtonLink href="/login" variant="yellow" className="mt-7 shrink-0 px-6 py-4 text-base lg:mt-0">Try DocuMind <ArrowRight size={18} /></ButtonLink>
            </div>
          </Reveal>
        </section>
      </main>

      <footer className="border-t-[3px] border-dm-ink bg-dm-ink px-4 py-9 text-dm-cream sm:px-7">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-5 sm:flex-row sm:items-center">
          <div><span className="font-display text-xl font-bold">DocuMind</span><p className="mt-1 text-xs text-dm-cream/70">Your PDFs have a new study buddy.</p></div>
          <div className="flex flex-wrap gap-5 text-xs"><a href="#features" className="underline">Features</a><a href="#faq" className="underline">FAQ</a><Link href="/login" className="underline">Open the demo</Link></div>
          <p className="text-xs text-dm-cream/70">Built for the curious. © 2025 DocuMind</p>
        </div>
      </footer>
    </div>
  );
}

function Marquee() {
  const words = ["CHAT WITH YOUR PDFs", "CITED ANSWERS", "NO HALLUCINATIONS", "FREE FOREVER"];
  return (
    <div className="dm-marquee" aria-label={words.join(" • ")}>
      <motion.div className="dm-marquee-track" aria-hidden="true" whileHover={{ animationPlayState: "paused" }}>
        {[0, 1].map((copy) => <div key={copy} className="flex">{words.map((word) => <span key={`${copy}-${word}`} className="dm-marquee-item">{word} <span aria-hidden="true">•</span></span>)}</div>)}
      </motion.div>
    </div>
  );
}
