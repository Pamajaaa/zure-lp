"use client";

import { motion } from "framer-motion";
import { Joystick, Keyboard, Wrench } from "lucide-react";
import type { ReactNode } from "react";

type Feature = {
  icon: ReactNode;
  tag: string;
  title: string;
  desc: string;
  accent: string;
};

const FEATURES: Feature[] = [
  {
    icon: <Joystick className="h-6 w-6" />,
    tag: "01 / Analog Stick",
    title: "左手アナログスティック",
    desc: "歩きからダッシュまでシームレスな移動操作。デジタル入力では表現できない繊細なキャラクターコントロールを左手に。",
    accent: "from-accent to-accent-2",
  },
  {
    icon: <Keyboard className="h-6 w-6" />,
    tag: "02 / Oonishi Layout",
    title: "ゲーミング特化の大西配列",
    desc: "ホームポジションから指がほとんど動かない、合理的な配列を採用。長時間のプレイでも疲労を最小限に抑えます。",
    accent: "from-accent-2 to-accent",
  },
  {
    icon: <Wrench className="h-6 w-6" />,
    tag: "03 / Ready to Play",
    title: "すぐに戦える完成品",
    desc: "面倒なはんだ付けは不要。Lofree Void スイッチ搭載モデルなら、箱から出したその瞬間に最高のフィールが手に入ります。",
    accent: "from-foreground to-foreground/70",
  },
];

export function Features() {
  return (
    <section
      id="features"
      className="relative py-24 md:py-32 border-t border-border bg-white"
    >
      <div className="mx-auto max-w-7xl px-6">
        <div className="max-w-2xl">
          <div className="text-xs text-muted font-mono tracking-widest uppercase">
            // zureの強み
          </div>
          <h2 className="mt-3 text-3xl md:text-5xl font-semibold tracking-tight">
            勝つために、
            <br />
            設計された3つの理由。
          </h2>
        </div>

        <div className="mt-16 grid md:grid-cols-3 gap-6">
          {FEATURES.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group relative rounded-3xl border border-border bg-surface-muted/40 p-8 hover:bg-white transition shadow-[0_1px_0_rgba(255,255,255,0.6)_inset] hover:shadow-[0_30px_60px_-30px_rgba(15,23,42,0.18)]"
            >
              <div
                className={`inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br ${f.accent} text-white shadow-lg`}
              >
                {f.icon}
              </div>
              <div className="mt-6 text-xs text-muted font-mono">{f.tag}</div>
              <h3 className="mt-2 text-xl font-semibold tracking-tight">
                {f.title}
              </h3>
              <p className="mt-3 text-sm text-muted leading-relaxed">
                {f.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
