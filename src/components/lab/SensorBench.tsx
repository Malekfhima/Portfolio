"use client";
import { Pause, Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "@/hooks/useMediaQuery";
import { format } from "@/i18n/config";
import { useI18n } from "@/i18n/provider";
import { debounce, median, type DebounceState } from "@/lib/signal";

const SAMPLE_MS = 200;
const THRESHOLD = 80;
const HOLD_MS = 4000;
const POINTS = 60;

interface Reading {
  raw: number;
  filtered: number;
}

export function SensorBench() {
  const { t } = useI18n();
  const s = t.lab.scope;
  const reduced = useReducedMotion();
  const [choice, setChoice] = useState<boolean | null>(null);
  const running = choice ?? !reduced;
  const [distance, setDistance] = useState(150);
  const [readings, setReadings] = useState<Reading[]>([]);
  const [state, setState] = useState<DebounceState>({ occupied: false, since: null });
  const [log, setLog] = useState<string[]>([]);
  const sim = useRef({ raws: [] as number[], state: { occupied: false, since: null } as DebounceState, time: 0 });
  const target = useRef(distance);

  useEffect(() => {
    target.current = distance;
  }, [distance]);

  useEffect(() => {
    if (!running) return;
    const timer = setInterval(() => {
      const s = sim.current;
      s.time += SAMPLE_MS;
      // Gaussian-like noise plus an occasional spurious echo.
      const spike = Math.random() < 0.06;
      const raw = Math.round(spike ? 2 + Math.random() * 398 : Math.min(400, Math.max(2, target.current + (Math.random() + Math.random() - 1) * 6)));
      s.raws = [...s.raws, raw].slice(-5);
      const filtered = median(s.raws);
      const next = debounce(s.state, filtered < THRESHOLD, s.time, HOLD_MS);
      if (next.occupied !== s.state.occupied) {
        setLog((l) => [`t+${(s.time / 1000).toFixed(1)}s  smartgym/machine/demo/etat  ${next.occupied ? "occupe" : "libre"}`, ...l].slice(0, 4));
      }
      s.state = next;
      setState(next);
      setReadings((r) => [...r, { raw, filtered }].slice(-POINTS));
    }, SAMPLE_MS);
    return () => clearInterval(timer);
  }, [running]);

  const last = readings.at(-1);
  const y = (cm: number) => 150 - (Math.min(cm, 250) / 250) * 140;
  const path = (key: keyof Reading) => readings.map((r, i) => `${(i / (POINTS - 1)) * 600},${y(r[key])}`).join(" ");

  return (
    <div className="panel">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="label">{s.label}</p>
          <p className="mt-1 inline-block border border-signal px-2 py-0.5 font-mono text-[11px] text-signal">{s.simulated}</p>
        </div>
        <button type="button" className="btn btn-ghost" onClick={() => setChoice(!running)}>
          {running ? <Pause aria-hidden="true" className="size-4" /> : <Play aria-hidden="true" className="size-4" />}
          {running ? s.pause : s.run}
        </button>
      </div>
      <svg viewBox="0 0 600 160" className="grid-bg mt-4 w-full border border-line bg-pcb" role="img" aria-label={s.chart} direction="ltr">
        <line x1="0" x2="600" y1={y(THRESHOLD)} y2={y(THRESHOLD)} stroke="#ff7438" strokeDasharray="6 6" />
        <text x="6" y={y(THRESHOLD) - 5} fill="#ff7438" fontSize="11" fontFamily="monospace">{format(s.threshold, { n: THRESHOLD })}</text>
        <polyline points={path("raw")} fill="none" stroke="#708397" strokeWidth="1" />
        <polyline points={path("filtered")} fill="none" stroke="#39d5ff" strokeWidth="2" />
      </svg>
      <dl className="mt-4 grid grid-cols-3 gap-3 font-mono text-xs">
        {[
          [s.raw, last ? `${last.raw} cm` : "—"],
          [s.median, last ? `${last.filtered} cm` : "—"],
          [s.state, state.occupied ? s.occupied : s.free],
        ].map(([k, v]) => (
          <div key={k} className="border border-line p-2">
            <dt className="text-mist">{k}</dt>
            <dd dir="auto" className={`mt-1 text-base ${v === s.occupied ? "text-signal" : "text-ice"}`}>{v}</dd>
          </div>
        ))}
      </dl>
      <label className="mt-4 block font-mono text-xs">
        {s.distance}: <bdi dir="ltr" className="text-cyan">{distance} cm</bdi>
        <input type="range" min={5} max={250} value={distance} onChange={(e) => setDistance(Number(e.target.value))} className="mt-2 block w-full accent-cyan" />
      </label>
      <ul className="mt-3 min-h-16 font-mono text-[11px] break-all text-mist" aria-label={s.log}>
        {log.length === 0 ? <li>{format(s.hint, { n: THRESHOLD })}</li> : log.map((l) => <li key={l} dir="ltr">{l}</li>)}
      </ul>
    </div>
  );
}
