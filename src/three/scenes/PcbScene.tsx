"use client";
import { Environment, Lightformer } from "@react-three/drei";
import { Canvas, useFrame } from "@react-three/fiber";
import { useMemo, useRef, type ReactNode, type RefObject } from "react";
import type * as THREE from "three";
import type { ComponentId } from "@/data/hardware";
import { Chip } from "../components/Chip";
import { createTraces } from "../components/layout";
import { DevBoard, PowerStage, RadioModule, SensorModule } from "../components/Modules";
import { Motherboard } from "../components/Motherboard";
import { Traces } from "../components/Traces";
import { Particles } from "../effects/Particles";
import { Signals } from "../effects/Signals";
import { CameraRig } from "../interactions/CameraRig";
import { Hotspot } from "../interactions/Hotspot";

export interface PcbSceneProps {
  progress: RefObject<number>;
  selected: ComponentId | null;
  onSelect: (id: ComponentId) => void;
  compact: boolean;
  animate: boolean;
  /** False when off screen: rendering stops. */
  visible: boolean;
  onLost: () => void;
  names: Record<ComponentId, string>;
  /** Right-to-left pages put the text on the right, so the board moves left. */
  rtl: boolean;
}

function Floating({ animate, children }: { animate: boolean; children: ReactNode }) {
  const ref = useRef<THREE.Group>(null);
  useFrame(({ clock }) => {
    if (!ref.current || !animate) return;
    ref.current.position.y = Math.sin(clock.elapsedTime * 0.6) * 0.08;
    ref.current.rotation.z = Math.sin(clock.elapsedTime * 0.35) * 0.008;
  });
  return <group ref={ref}>{children}</group>;
}

export default function PcbScene({ progress, selected, onSelect, compact, animate, visible, onLost, names, rtl }: PcbSceneProps) {
  const traces = useMemo(() => createTraces(), []);
  const spot = { selected, onSelect };
  return (
    <Canvas
      frameloop={!visible ? "never" : animate ? "always" : "demand"}
      dpr={[1, compact ? 1.25 : 1.75]}
      camera={{ position: [0, 8.4, 10.2], fov: 40 }}
      gl={{ antialias: !compact, powerPreference: "high-performance", alpha: true }}
      style={{ touchAction: "pan-y" }}
      onCreated={({ gl }) => gl.domElement.addEventListener("webglcontextlost", onLost, { once: true })}
      aria-hidden="true"
    >
      <fog attach="fog" args={["#080d14", 14, 30]} />
      <ambientLight intensity={0.5} />
      <directionalLight position={[4, 8, 3]} intensity={1.6} color="#eaf4fc" />
      <directionalLight position={[-6, 3, -4]} intensity={0.8} color="#39d5ff" />
      {/* Reflections for the metal parts, generated locally. Skipped on small screens: costly to start. */}
      {compact ? (
        <hemisphereLight args={["#eaf4fc", "#101b29", 2.2]} />
      ) : (
        <Environment resolution={64} frames={1}>
          <Lightformer position={[0, 5, 0]} rotation={[Math.PI / 2, 0, 0]} scale={[8, 8, 1]} intensity={1.2} />
          <Lightformer position={[-5, 2, 1]} rotation={[0, Math.PI / 2, 0]} scale={[6, 2, 1]} color="#39d5ff" intensity={2} />
          <Lightformer position={[5, 2, -1]} rotation={[0, -Math.PI / 2, 0]} scale={[6, 1, 1]} color="#ff7438" intensity={1} />
        </Environment>
      )}
      <Floating animate={animate}>
        <Motherboard density={compact ? 45 : 90} />
        <Traces traces={traces} />
        <Signals traces={traces} count={compact ? 12 : 30} animate={animate} />
        <Hotspot name={names.mcu} id="mcu" position={[0, 0.1, 0]} {...spot}>
          <Chip animate={animate} />
        </Hotspot>
        <Hotspot name={names.devboard} id="devboard" position={[-3.6, 0.1, 0.5]} {...spot}>
          <DevBoard />
        </Hotspot>
        <Hotspot name={names.sensor} id="sensor" position={[3.4, 0.1, -2]} labelHeight={1.1} {...spot}>
          <SensorModule />
        </Hotspot>
        <Hotspot name={names.radio} id="radio" position={[3.6, 0.1, 1.8]} labelHeight={1.5} {...spot}>
          <RadioModule />
        </Hotspot>
        <Hotspot name={names.power} id="power" position={[-2.9, 0.1, -2.5]} {...spot}>
          <PowerStage />
        </Hotspot>
      </Floating>
      <Particles count={compact ? 80 : 260} animate={animate} />
      <CameraRig progress={progress} compact={compact} animate={animate} rtl={rtl} />
    </Canvas>
  );
}
