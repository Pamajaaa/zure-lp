"use client";

import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";

export function Hero() {
  return (
    <section className="relative pt-32 pb-24 md:pt-44 md:pb-32 overflow-hidden">
      <div className="absolute inset-0 -z-10 bg-grid" />
      <div className="absolute inset-0 -z-10 bg-radial-mint" />

      <div className="mx-auto max-w-7xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="mx-auto max-w-3xl text-center"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-border bg-white/80 px-4 py-1.5 text-xs text-muted shadow-sm">
            <Sparkles className="h-3.5 w-3.5 text-accent" />
            <span className="font-medium tracking-wide">
              Open Source · Analog Stick · Oonishi Layout
            </span>
          </div>

          <h1 className="mt-6 text-4xl sm:text-5xl md:text-7xl font-semibold tracking-tight leading-[1.05] text-balance">
            WASDからの脱却。
            <br className="hidden sm:block" />
            <span className="bg-gradient-to-r from-accent to-accent-2 bg-clip-text text-transparent">
              次世代のキャラコン
            </span>
            をその手に。
          </h1>

          <p className="mt-7 text-base md:text-lg text-muted leading-relaxed text-balance">
            アナログスティックと大西配列を融合させた、
            <br className="hidden sm:block" />
            完全オープンソースのゲーミングキーボード『zure』
          </p>

          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-3">
            <a
              href="#pricing"
              className="group inline-flex items-center gap-2 rounded-full bg-foreground text-white px-7 py-3.5 text-sm font-medium hover:bg-foreground/90 transition shadow-[0_10px_30px_-10px_rgba(11,18,32,0.5)]"
            >
              購入する
              <span className="text-white/70 font-mono">¥25,000〜</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </a>
            <a
              href="#customizer"
              className="inline-flex items-center gap-2 rounded-full bg-white border border-border px-7 py-3.5 text-sm font-medium hover:border-foreground/30 transition"
            >
              3Dで配色をカスタマイズ
            </a>
          </div>

          <div className="mt-12 flex items-center justify-center gap-6 text-xs text-muted">
            <div className="flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" />
              <span>はんだ付け不要</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-accent-2" />
              <span>QMK / VIA 対応</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-foreground" />
              <span>3Dプリント筐体</span>
            </div>
          </div>
        </motion.div>

        {/* Floating decorative card */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="relative mx-auto mt-20 max-w-5xl"
        >
          <div className="relative rounded-3xl border border-border bg-white p-2 shadow-[0_30px_80px_-20px_rgba(15,23,42,0.18)]">
            <div className="rounded-2xl bg-gradient-to-br from-surface-muted via-white to-accent-soft p-12 md:p-20 overflow-hidden relative">
              <KeyboardSilhouette />
            </div>
          </div>
          <div className="absolute -inset-x-10 -bottom-10 h-40 bg-gradient-to-t from-background to-transparent" />
        </motion.div>
      </div>
    </section>
  );
}

function KeyboardSilhouette() {
  // Decorative 2D SVG silhouette of the keyboard for the hero.
  return (
    <div className="relative mx-auto w-full max-w-3xl aspect-[16/8]">
      <svg
        viewBox="0 0 800 360"
        className="w-full h-full drop-shadow-[0_20px_30px_rgba(15,23,42,0.08)]"
      >
        <defs>
          <linearGradient id="plate" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="100%" stopColor="#e8edf5" />
          </linearGradient>
          <linearGradient id="key" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#fafbfd" />
            <stop offset="100%" stopColor="#dde3ee" />
          </linearGradient>
        </defs>

        {/* base plate */}
        <rect x="40" y="80" width="720" height="220" rx="28" fill="url(#plate)" stroke="#dde3ee" />

        {/* left analog stick area */}
        <circle cx="170" cy="190" r="78" fill="#0b1220" />
        <circle cx="170" cy="190" r="58" fill="#1c2638" />
        <circle cx="170" cy="190" r="38" fill="url(#key)" />
        <circle cx="170" cy="190" r="6" fill="#34d4c0" />

        {/* right key cluster - 3 rows */}
        {Array.from({ length: 3 }).map((_, row) =>
          Array.from({ length: 10 }).map((_, col) => (
            <rect
              key={`${row}-${col}`}
              x={310 + col * 42}
              y={120 + row * 50}
              width={38}
              height={38}
              rx={7}
              fill="url(#key)"
              stroke="#dde3ee"
            />
          ))
        )}
        {/* thumb row */}
        {Array.from({ length: 4 }).map((_, col) => (
          <rect
            key={col}
            x={360 + col * 42}
            y={270}
            width={38}
            height={26}
            rx={6}
            fill="url(#key)"
            stroke="#dde3ee"
          />
        ))}

        {/* accent key */}
        <rect x={310 + 9 * 42} y={120} width={38} height={38} rx={7} fill="#34d4c0" />
      </svg>
    </div>
  );
}
