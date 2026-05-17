"use client";

import { motion } from "framer-motion";
import { GitFork, Heart, Code2 } from "lucide-react";

const BOM = [
  { item: "PCB / マイコン", cost: 2200 },
  { item: "Lofree Void スイッチ × 30", cost: 1800 },
  { item: "アナログスティックモジュール", cost: 900 },
  { item: "3Dプリント筐体 (PETG)", cost: 700 },
  { item: "ケーブル・ねじ・その他", cost: 400 },
];
const BOM_TOTAL = BOM.reduce((s, b) => s + b.cost, 0);

export function OpenSource() {
  return (
    <section
      id="story"
      className="relative py-24 md:py-32 border-t border-border bg-gradient-to-b from-surface-muted to-white"
    >
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5">
            <div className="text-xs text-muted font-mono tracking-widest uppercase">
              // open source · transparency
            </div>
            <h2 className="mt-3 text-3xl md:text-5xl font-semibold tracking-tight">
              なぜ
              <span className="bg-gradient-to-r from-accent to-accent-2 bg-clip-text text-transparent">
                ¥25,000
              </span>
              <br />
              なのか？
            </h2>
            <p className="mt-6 text-muted leading-relaxed">
              zure は、ゲーミングコミュニティのための完全オープンソースプロジェクトです。
              ファームウェア、回路、筐体データのすべてを GitHub で公開しています。
            </p>
            <p className="mt-4 text-muted leading-relaxed">
              原価はおよそ <span className="font-semibold text-foreground">¥6,000</span>。
              残りの ¥19,000 は、1台ずつ手作業で行う組み立て、スイッチの潤滑とフィルム貼り、
              アナログスティックのキャリブレーション、そして
              <span className="text-foreground font-medium">「最高の状態でユーザーに届けたい」</span>
              という情熱に対する対価です。
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="https://github.com/"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-foreground text-white px-5 py-2.5 text-sm font-medium hover:opacity-90 transition"
              >
                <GitFork className="h-4 w-4" />
                GitHubでソースを見る
              </a>
              <a
                href="#pricing"
                className="inline-flex items-center gap-2 rounded-full border border-border bg-white px-5 py-2.5 text-sm font-medium hover:border-foreground/30 transition"
              >
                <Heart className="h-4 w-4 text-accent" />
                作者を応援する
              </a>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7"
          >
            <div className="rounded-3xl border border-border bg-white p-6 md:p-8 shadow-[0_30px_80px_-30px_rgba(15,23,42,0.18)]">
              <div className="flex items-center justify-between">
                <div className="text-xs text-muted font-mono tracking-widest uppercase">
                  Bill of Materials
                </div>
                <div className="inline-flex items-center gap-1.5 text-xs text-muted">
                  <Code2 className="h-3.5 w-3.5" />
                  <span className="font-mono">v1.0</span>
                </div>
              </div>

              <ul className="mt-6 divide-y divide-border">
                {BOM.map((b) => (
                  <li
                    key={b.item}
                    className="flex items-center justify-between py-3 text-sm"
                  >
                    <span className="text-foreground/80">{b.item}</span>
                    <span className="font-mono tabular-nums text-muted">
                      ¥{b.cost.toLocaleString()}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 rounded-2xl bg-surface-muted p-5">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted">部材合計 (BOM)</span>
                  <span className="font-mono text-lg font-semibold">
                    ¥{BOM_TOTAL.toLocaleString()}
                  </span>
                </div>
                <div className="mt-2 flex items-center justify-between text-xs text-muted">
                  <span>+ 組み立て・調整・梱包・サポート</span>
                  <span className="font-mono">¥19,000</span>
                </div>
                <div className="mt-4 h-2 w-full rounded-full bg-white overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-accent to-accent-2"
                    style={{ width: `${(BOM_TOTAL / 25000) * 100}%` }}
                  />
                </div>
                <div className="mt-2 flex justify-between text-[10px] text-muted font-mono">
                  <span>原価 {Math.round((BOM_TOTAL / 25000) * 100)}%</span>
                  <span>販売価格 ¥25,000</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
