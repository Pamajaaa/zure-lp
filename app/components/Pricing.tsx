"use client";

import { Check, ArrowRight } from "lucide-react";

type Plan = {
  name: string;
  jp: string;
  price: number;
  features: string[];
  highlight?: boolean;
  cta: string;
};

const PLANS: Plan[] = [
  {
    name: "Barebone",
    jp: "スイッチなし",
    price: 21000,
    features: [
      "完成済み PCB / 筐体",
      "アナログスティック キャリブレーション済み",
      "QMK / VIA 対応",
      "お好みのスイッチを差し込むだけ",
    ],
    cta: "ベアボーンを購入",
  },
  {
    name: "Complete",
    jp: "スイッチあり (完全完成品)",
    price: 25000,
    features: [
      "Barebone の全機能",
      "Lofree Void スイッチ × 30 搭載",
      "潤滑 + フィルム貼り済み",
      "箱から出してすぐに最高のフィール",
    ],
    highlight: true,
    cta: "完全完成品を購入",
  },
];

export function Pricing() {
  return (
    <section
      id="pricing"
      className="relative py-24 md:py-32 border-t border-border bg-white"
    >
      <div className="mx-auto max-w-7xl px-6">
        <div className="max-w-2xl mx-auto text-center">
          <div className="text-xs text-muted font-mono tracking-widest uppercase">
            // pricing &amp; order
          </div>
          <h2 className="mt-3 text-3xl md:text-5xl font-semibold tracking-tight">
            あなたのプレイスタイルに、
            <br />
            ぴったりの一台を。
          </h2>
          <p className="mt-5 text-muted">
            すべてのモデルに 6ヶ月の初期不良保証 / オープンソースファームウェアが付属します。
          </p>
        </div>

        <div className="mt-14 grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {PLANS.map((plan) => (
            <div
              key={plan.name}
              className={`relative rounded-3xl p-8 border transition ${
                plan.highlight
                  ? "border-foreground bg-foreground text-white shadow-[0_30px_80px_-20px_rgba(15,23,42,0.4)]"
                  : "border-border bg-white hover:border-foreground/30 shadow-[0_10px_40px_-20px_rgba(15,23,42,0.15)]"
              }`}
            >
              {plan.highlight && (
                <div className="absolute -top-3 left-8 inline-flex items-center gap-1.5 rounded-full bg-accent text-foreground text-[11px] font-semibold px-3 py-1">
                  <span className="h-1.5 w-1.5 rounded-full bg-foreground" />
                  RECOMMENDED
                </div>
              )}

              <div
                className={`text-xs font-mono tracking-widest uppercase ${
                  plan.highlight ? "text-white/60" : "text-muted"
                }`}
              >
                {plan.name}
              </div>
              <h3 className="mt-1 text-2xl font-semibold tracking-tight">
                {plan.jp}
              </h3>

              <div className="mt-6 flex items-baseline gap-2">
                <span className="text-5xl font-semibold tracking-tight">
                  ¥{plan.price.toLocaleString()}
                </span>
                <span
                  className={`text-sm ${
                    plan.highlight ? "text-white/60" : "text-muted"
                  }`}
                >
                  税込
                </span>
              </div>

              <ul className="mt-8 space-y-3">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-start gap-3 text-sm">
                    <span
                      className={`mt-0.5 inline-flex h-5 w-5 items-center justify-center rounded-full ${
                        plan.highlight
                          ? "bg-accent text-foreground"
                          : "bg-accent-soft text-accent"
                      }`}
                    >
                      <Check className="h-3 w-3" strokeWidth={3} />
                    </span>
                    <span className={plan.highlight ? "text-white/90" : ""}>
                      {f}
                    </span>
                  </li>
                ))}
              </ul>

              <a
                href="https://example.com/checkout"
                target="_blank"
                rel="noreferrer"
                className={`mt-8 inline-flex w-full items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-medium transition ${
                  plan.highlight
                    ? "bg-accent text-foreground hover:bg-accent/90"
                    : "bg-foreground text-white hover:opacity-90"
                }`}
              >
                {plan.cta}
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          ))}
        </div>

        <p className="mt-12 text-center text-xs text-muted">
          ※ 受注生産のため、お届けまで通常 2〜4 週間ほどお時間をいただきます。
        </p>
      </div>
    </section>
  );
}
