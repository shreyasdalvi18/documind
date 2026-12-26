"use client";

import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { FileText, Gauge, MessageSquareText, Moon, Sun } from "lucide-react";
import { createContext, useContext, useEffect, useMemo, useState, type ButtonHTMLAttributes, type ReactNode } from "react";

type ThemeContextValue = { darkMode: boolean; toggleDarkMode: () => void };
const ThemeContext = createContext<ThemeContextValue | null>(null);

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [darkMode, setDarkMode] = useState(false);
  useEffect(() => {
    document.documentElement.classList.toggle("dark", darkMode);
  }, [darkMode]);
  const value = useMemo(() => ({ darkMode, toggleDarkMode: () => setDarkMode((current) => !current) }), [darkMode]);
  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useDocuMindTheme() {
  const context = useContext(ThemeContext);
  if (!context) throw new Error("DocuMind theme is not available");
  return context;
}

type ButtonVariant = "pink" | "yellow" | "mint" | "blue" | "orange" | "paper" | "ink";
const variantClasses: Record<ButtonVariant, string> = {
  pink: "bg-dm-pink text-dm-ink",
  yellow: "bg-dm-yellow text-dm-ink",
  mint: "bg-dm-mint text-dm-ink",
  blue: "bg-dm-blue text-dm-ink",
  orange: "bg-dm-orange text-dm-ink",
  paper: "bg-dm-paper text-dm-ink",
  ink: "bg-dm-ink text-dm-cream",
};

export function Button({ variant = "pink", className = "", type = "button", ...props }: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: ButtonVariant }) {
  return <button type={type} className={`dm-button px-4 py-3 ${variantClasses[variant]} ${className}`} {...props} />;
}

export function ButtonLink({ href, variant = "pink", className = "", children }: { href: "/" | "/login" | "/dashboard" | "/chat"; variant?: ButtonVariant; className?: string; children: ReactNode }) {
  return <Link href={href} className={`dm-button px-4 py-3 ${variantClasses[variant]} ${className}`}>{children}</Link>;
}

export function Card({ children, className = "", ...props }: { children: ReactNode; className?: string } & React.HTMLAttributes<HTMLDivElement>) {
  return <div className={`dm-card ${className}`} {...props}>{children}</div>;
}

export function Badge({ children, color = "yellow", className = "" }: { children: ReactNode; color?: ButtonVariant; className?: string }) {
  return <span className={`inline-flex items-center gap-1 border-[3px] border-dm-ink px-2.5 py-1 font-display text-[11px] font-bold uppercase tracking-wide text-dm-ink ${variantClasses[color]} ${className}`}>{children}</span>;
}

export function Sticker({ children, color = "yellow", className = "" }: { children: ReactNode; color?: ButtonVariant; className?: string }) {
  return <span className={`dm-sticker px-3 py-2 text-sm ${variantClasses[color]} ${className}`}>{children}</span>;
}

export function ThemeToggle({ className = "" }: { className?: string }) {
  const { darkMode, toggleDarkMode } = useDocuMindTheme();
  return (
    <Button
      variant="paper"
      className={`px-3 py-2 ${className}`}
      aria-label={darkMode ? "Switch to light mode" : "Switch to dark mode"}
      aria-pressed={darkMode}
      onClick={toggleDarkMode}
    >
      {darkMode ? <Sun size={18} aria-hidden="true" /> : <Moon size={18} aria-hidden="true" />}
      <span className="sr-only">{darkMode ? "Light mode" : "Dark mode"}</span>
    </Button>
  );
}

export function LogoLink({ className = "" }: { className?: string }) {
  return <Link href="/" className={`inline-flex items-center border-[3px] border-dm-ink bg-dm-yellow px-3 py-2 font-display text-xl font-bold tracking-tight text-dm-ink shadow-[3px_3px_0_var(--dm-shadow)] ${className}`}>DocuMind<span className="ml-1 text-xs">®</span></Link>;
}

export function PageMotion({ children, className = "" }: { children: ReactNode; className?: string }) {
  const reduceMotion = useReducedMotion();
  return (
    <AnimatePresence mode="wait">
      <motion.div
        className={className}
        initial={reduceMotion ? false : { opacity: 0, clipPath: "inset(0 100% 0 0)" }}
        animate={{ opacity: 1, clipPath: "inset(0 0 0 0)" }}
        transition={{ duration: reduceMotion ? 0 : 0.32, ease: "easeOut" }}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
}

export function Reveal({ children, className = "", delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const reduceMotion = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduceMotion ? false : { opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: reduceMotion ? 0 : 0.42, delay: reduceMotion ? 0 : delay, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
}

const navigation = [
  { id: "documents", label: "Documents", to: "/dashboard", icon: FileText },
  { id: "chat", label: "Chat", to: "/chat", icon: MessageSquareText },
  { id: "usage", label: "Usage", to: "/dashboard#usage", icon: Gauge },
];

export function ProductShell({ active, children }: { active: "documents" | "chat" | "usage"; children: ReactNode }) {
  return (
    <div className="min-h-screen bg-dm-cream text-dm-ink">
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-64 flex-col border-r-[3px] border-dm-ink bg-dm-yellow p-5 md:flex">
        <LogoLink className="w-fit" />
        <p className="mb-3 mt-10 font-display text-xs font-bold uppercase tracking-[0.18em]">Your study zone</p>
        <nav className="flex flex-col gap-3" aria-label="Main navigation">
          {navigation.map((item) => {
            const Icon = item.icon;
            const selected = active === item.id;
            return (
              <Link
                key={item.id}
                href={item.to}
                aria-current={selected ? "page" : undefined}
                className={`flex items-center gap-3 border-[3px] border-dm-ink px-3 py-3 font-display font-bold transition-transform ${selected ? "bg-dm-pink shadow-[4px_4px_0_var(--dm-shadow)]" : "bg-dm-paper hover:-translate-x-0.5 hover:-translate-y-0.5"}`}
              >
                <Icon size={19} aria-hidden="true" />{item.label}
              </Link>
            );
          })}
        </nav>
        <div className="mt-auto border-[3px] border-dm-ink bg-dm-mint p-4 text-sm leading-relaxed shadow-[4px_4px_0_var(--dm-shadow)]">
          <strong className="font-display">Tiny reminder</strong>
          <p className="mt-1">Your brain called. It wants fewer tabs open.</p>
        </div>
      </aside>
      <div className="md:pl-64">
        <header className="sticky top-0 z-20 flex h-16 items-center justify-between border-b-[3px] border-dm-ink bg-dm-cream/95 px-4 backdrop-blur-sm sm:px-7">
          <LogoLink className="md:hidden" />
          <span className="hidden font-display text-sm font-bold md:block">Hey, study buddy <span aria-hidden="true">✦</span></span>
          <div className="ml-auto flex items-center gap-3">
            <span className="hidden text-xs sm:block">Demo mode · no account needed</span>
            <ThemeToggle />
          </div>
        </header>
        <main className="mx-auto min-h-[calc(100vh-4rem)] max-w-[1500px] px-4 pb-24 pt-7 sm:px-7 md:pb-10">{children}</main>
      </div>
      <nav className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-3 border-t-[3px] border-dm-ink bg-dm-paper pb-[env(safe-area-inset-bottom)] md:hidden" aria-label="Mobile navigation">
        {navigation.map((item) => {
          const Icon = item.icon;
          const selected = active === item.id;
          return (
            <Link
              key={item.id}
              href={item.to}
              aria-current={selected ? "page" : undefined}
              className={`flex min-h-16 flex-col items-center justify-center gap-1 font-display text-xs font-bold ${selected ? "bg-dm-pink" : "bg-dm-paper"}`}
            >
              <Icon size={18} aria-hidden="true" />{item.label}
            </Link>
          );
        })}
      </nav>
    </div>
  );
}

export function SectionHeading({ eyebrow, title, description, className = "" }: { eyebrow: string; title: string; description?: string; className?: string }) {
  return (
    <div className={className}>
      <p className="mb-3 font-display text-xs font-bold uppercase tracking-[0.18em] text-dm-muted">{eyebrow}</p>
      <h2 className="font-display text-4xl font-bold leading-[0.98] tracking-[-0.05em] sm:text-5xl">{title}</h2>
      {description ? <p className="mt-4 max-w-2xl text-sm leading-7 text-dm-muted sm:text-base">{description}</p> : null}
    </div>
  );
}