"use client";
import { useState } from "react";
import { useI18n } from "@/i18n/provider";
import { dividerOutput } from "@/lib/signal";

export function DividerBench() {
  const { t } = useI18n();
  const d = t.lab.divider;
  const [r1, setR1] = useState(1000);
  const [r2, setR2] = useState(2000);
  const out = dividerOutput(5, r1, r2);
  const verdict = out > 3.6 ? d.high : out < 2.5 ? d.low : d.ok;
  const slider = (label: string, value: number, set: (v: number) => void) => (
    <label className="mt-4 block font-mono text-xs">
      {label}: <bdi dir="ltr" className="text-cyan">{value} Ω</bdi>
      <input type="range" min={220} max={10000} step={10} value={value} onChange={(e) => set(Number(e.target.value))} className="mt-2 block w-full accent-cyan" />
    </label>
  );
  return (
    <div className="panel">
      <p className="label">{d.label}</p>
      <p className="mt-2 text-sm text-mist">{d.intro}</p>
      {slider(d.r1, r1, setR1)}
      {slider(d.r2, r2, setR2)}
      <p className="mt-4 font-mono text-3xl" aria-live="polite"><bdi dir="ltr">{out.toFixed(2)} V</bdi></p>
      <p className={`mt-1 font-mono text-xs ${out > 3.6 || out < 2.5 ? "text-signal" : "text-cyan"}`}>{verdict}</p>
    </div>
  );
}
