"use client";

import { GitFork } from "lucide-react";
import Link from "next/link";

export function Header() {
  return (
    <header className="fixed top-0 inset-x-0 z-50 backdrop-blur-md bg-white/70 border-b border-border/60">
      <div className="mx-auto max-w-7xl px-6 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <span className="inline-block h-2.5 w-2.5 rounded-full bg-accent shadow-[0_0_12px_var(--color-accent)]" />
          <span className="font-semibold tracking-tight text-lg">zure</span>
          <span className="text-xs text-muted font-mono ml-1">/ ˈzuːrə /</span>
        </Link>
        <nav className="hidden md:flex items-center gap-8 text-sm text-muted">
          <a href="#customizer" className="hover:text-foreground transition">Customize</a>
          <a href="#features" className="hover:text-foreground transition">Features</a>
          <a href="#story" className="hover:text-foreground transition">Story</a>
          <a href="#pricing" className="hover:text-foreground transition">Pricing</a>
        </nav>
        <div className="flex items-center gap-3">
          <a
            href="https://github.com/"
            target="_blank"
            rel="noreferrer"
            className="hidden sm:inline-flex items-center gap-1.5 text-sm text-muted hover:text-foreground transition"
          >
            <GitFork className="h-4 w-4" />
            <span>Source</span>
          </a>
          <a
            href="#pricing"
            className="inline-flex items-center rounded-full bg-foreground text-white text-sm px-4 py-2 font-medium hover:opacity-90 transition"
          >
            Order
          </a>
        </div>
      </div>
    </header>
  );
}
