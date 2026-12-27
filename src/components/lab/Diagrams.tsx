"use client";
import { useI18n } from "@/i18n/provider";

const box = (x: number, y: number, title: string, sub: string) => (
  <g>
    <rect x={x} y={y} width="150" height="56" fill="#101b29" stroke="#39d5ff" />
    <text x={x + 75} y={y + 25} textAnchor="middle" fill="#eaf4fc" fontSize="14">{title}</text>
    <text x={x + 75} y={y + 43} textAnchor="middle" fill="#95a8bc" fontSize="10" fontFamily="monospace">{sub}</text>
  </g>
);

export function MqttDiagram() {
  const { t } = useI18n();
  const m = t.lab.mqtt;
  return (
    <figure className="panel">
      <p className="label">{m.label}</p>
      <div className="mt-4 overflow-x-auto" tabIndex={0} role="group" aria-label={m.region} dir="ltr">
        <svg viewBox="0 0 640 220" className="w-full min-w-[27rem]" role="img" aria-label={m.alt}>
          <g stroke="#39d5ff" fill="none" strokeWidth="1.5" className="dash-flow">
            <path d="M160 110H245" />
            <path d="M395 110H480" />
          </g>
          {box(10, 82, m.node, m.publisher)}
          {box(245, 82, "Mosquitto", m.broker)}
          {box(480, 82, m.server, m.subscriber)}
          <g fill="#95a8bc" fontSize="11" fontFamily="monospace" textAnchor="middle">
            <text x="320" y="24">smartgym/machine/&lt;id&gt;/etat</text>
            <text x="320" y="46">smartgym/machine/&lt;id&gt;/statut</text>
            <text x="320" y="68">smartgym/machine/&lt;id&gt;/mesure</text>
            <text x="320" y="180" fill="#ff7438">Last Will: hors_ligne</text>
          </g>
        </svg>
      </div>
      <figcaption className="mt-2 text-sm text-mist">{m.caption}</figcaption>
    </figure>
  );
}

export function Architecture() {
  const { t } = useI18n();
  const layers = t.lab.architecture.layers;
  return (
    <div className="panel">
      <p className="label">{t.lab.architecture.label}</p>
      <ol className="mt-4 space-y-2">
        {layers.map(({ layer, what, role }, i) => (
          <li key={layer}>
            <div className="grid gap-1 border border-line bg-pcb p-3 sm:grid-cols-[8rem_1fr_1fr] sm:items-center sm:gap-4">
              <span className="font-mono text-xs text-signal">L{i + 1} · {layer}</span>
              <span className="text-sm">{what}</span>
              <span className="text-sm text-mist">{role}</span>
            </div>
            {i < layers.length - 1 && <p aria-hidden="true" className="text-center text-cyan">↓</p>}
          </li>
        ))}
      </ol>
    </div>
  );
}
