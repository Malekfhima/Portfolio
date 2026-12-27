"use client";
import { useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";
import { colors, materials } from "../materials";
import { Instances, type Placement } from "./Instances";
import { useGlow, useLabel } from "./textures";

/** The central microcontroller package with a pulsing die window. */
export function Chip({ animate }: { animate: boolean }) {
  const label = useLabel(["CIRCUIT.OS", "MCU · REV A"]);
  const glow = useGlow(colors.cyan);
  const ring = useRef<THREE.MeshBasicMaterial>(null);
  const halo = useRef<THREE.MeshBasicMaterial>(null);
  const light = useRef<THREE.PointLight>(null);
  const pins = useMemo<Placement[]>(() => {
    const list: Placement[] = [];
    for (let i = 0; i < 11; i++) {
      const o = -0.85 + i * 0.17;
      list.push({ position: [1.12, 0.05, o] }, { position: [-1.12, 0.05, o] });
      list.push({ position: [o, 0.05, 1.12], rotation: Math.PI / 2 }, { position: [o, 0.05, -1.12], rotation: Math.PI / 2 });
    }
    return list;
  }, []);

  useFrame(({ clock }) => {
    const pulse = animate ? 0.5 + 0.5 * Math.sin(clock.elapsedTime * 2) : 0.6;
    if (ring.current) ring.current.opacity = 0.45 + pulse * 0.55;
    if (halo.current) halo.current.opacity = 0.18 + pulse * 0.22;
    if (light.current) light.current.intensity = 2 + pulse * 4;
  });

  return (
    <group>
      <mesh position={[0, 0.2, 0]} material={materials.black}>
        <boxGeometry args={[2, 0.36, 2]} />
      </mesh>
      <Instances items={pins} material={materials.metal}>
        <boxGeometry args={[0.3, 0.06, 0.08]} />
      </Instances>
      <mesh position={[0, 0.383, 0]} rotation={[-Math.PI / 2, 0, Math.PI / 4]} raycast={() => null}>
        <ringGeometry args={[1.08, 1.12, 4]} />
        <meshBasicMaterial ref={ring} color={colors.cyan} transparent toneMapped={false} />
      </mesh>
      <mesh position={[0, 0.39, 0]} rotation={[-Math.PI / 2, 0, 0]} raycast={() => null}>
        <planeGeometry args={[1.6, 0.8]} />
        <meshBasicMaterial map={label} transparent depthWrite={false} />
      </mesh>
      <mesh position={[-0.75, 0.39, -0.75]} rotation={[-Math.PI / 2, 0, 0]} material={materials.signal} raycast={() => null}>
        <circleGeometry args={[0.06, 16]} />
      </mesh>
      <mesh position={[0, 0.02, 0]} rotation={[-Math.PI / 2, 0, 0]} raycast={() => null}>
        <planeGeometry args={[4.4, 4.4]} />
        <meshBasicMaterial ref={halo} map={glow} transparent depthWrite={false} blending={THREE.AdditiveBlending} />
      </mesh>
      <pointLight ref={light} position={[0, 1.8, 0]} color={colors.cyan} distance={6} />
    </group>
  );
}
