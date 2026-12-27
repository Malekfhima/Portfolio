"use client";
import dynamic from "next/dynamic";
import { Component, useEffect, useRef, useState, useSyncExternalStore, type ReactNode, type RefObject } from "react";
import type { ComponentId } from "@/data/hardware";
import { useMediaQuery, useReducedMotion } from "@/hooks/useMediaQuery";
import { useI18n } from "@/i18n/provider";
import { FallbackBoard } from "./FallbackBoard";

const PcbScene = dynamic(() => import("@/three/scenes/PcbScene"), { ssr: false });

let webglSupport: boolean | undefined;
function detectWebGL() {
  if (webglSupport === undefined) {
    const gl = document.createElement("canvas").getContext("webgl2");
    webglSupport = !!gl;
    gl?.getExtension("WEBGL_lose_context")?.loseContext();
  }
  return webglSupport;
}

class SceneBoundary extends Component<{ fallback: ReactNode; children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
}

interface Props {
  progress: RefObject<number>;
  selected: ComponentId | null;
  onSelect: (id: ComponentId) => void;
}

export function HardwareStage({ progress, selected, onSelect }: Props) {
  const { lang, t } = useI18n();
  const ref = useRef<HTMLDivElement>(null);
  const compact = useMediaQuery("(max-width: 900px)");
  const reduced = useReducedMotion();
  // `null` on the server, so the first client render matches.
  const supported = useSyncExternalStore<boolean | null>(() => () => {}, detectWebGL, () => null);
  const [lost, setLost] = useState(false);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const fallback = (
    <div className="flex h-full items-start justify-center px-4 pt-20 lg:items-center lg:justify-end lg:pe-16 lg:pt-0">
      <FallbackBoard label={t.panel.boardAlt} className="w-full max-w-xl opacity-70" />
    </div>
  );

  return (
    <div ref={ref} className="h-full w-full">
      {supported && !lost ? (
        <SceneBoundary fallback={fallback}>
          <PcbScene progress={progress} selected={selected} onSelect={onSelect} compact={compact} animate={!reduced} visible={visible} onLost={() => setLost(true)} rtl={lang === "ar"} names={{ mcu: t.hardware.mcu.name, devboard: t.hardware.devboard.name, sensor: t.hardware.sensor.name, radio: t.hardware.radio.name, power: t.hardware.power.name }} />
        </SceneBoundary>
      ) : (
        fallback
      )}
    </div>
  );
}
