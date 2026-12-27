"use client";
import { useState } from "react";
import { useI18n } from "@/i18n/provider";

const pins = ["VIN", "GND", "GPIO 5", "GPIO 18", "GPIO 26", "GPIO 27"];

export function PinoutViewer() {
  const { t } = useI18n();
  const [index, setIndex] = useState(3);
  return (
    <div className="panel">
      <p className="label">{t.lab.pinout.label}</p>
      <div className="mt-4 grid gap-5 sm:grid-cols-[11rem_1fr]">
        <div className="relative mx-auto w-44 border border-cyan/50 bg-[#12343f] px-2 py-3">
          <div aria-hidden="true" className="mx-auto mb-3 h-16 w-24 border border-steel bg-pcb text-center font-mono text-[10px] leading-[4rem]">ESP32</div>
          <ul className="space-y-1">
            {pins.map((pin, i) => (
              <li key={pin} dir="ltr">
                <button type="button" aria-pressed={i === index} onClick={() => setIndex(i)} className="flex min-h-9 w-full items-center gap-2 border border-line bg-pcb px-2 font-mono text-xs hover:border-cyan aria-pressed:border-cyan aria-pressed:text-cyan">
                  <span aria-hidden="true" className="size-2 rounded-full bg-[#d9a441]" />
                  {pin}
                </button>
              </li>
            ))}
          </ul>
        </div>
        <div aria-live="polite">
          <p className="font-mono text-xs text-signal"><bdi>{pins[index]}</bdi></p>
          <p className="mt-1 font-display text-xl font-semibold">{t.lab.pinout.parts[index]}</p>
          <p className="mt-2 text-sm text-mist">{t.lab.pinout.notes[index]}</p>
        </div>
      </div>
    </div>
  );
}
