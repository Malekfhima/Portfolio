"use client";
import { RoundedBox } from "@react-three/drei";
import { useMemo } from "react";
import { materials } from "../materials";
import { Instances, type Placement } from "./Instances";
import { useLabel } from "./textures";

function Marking({ lines, size, position }: { lines: string[]; size: [number, number]; position: [number, number, number] }) {
  const map = useLabel(lines);
  return (
    <mesh position={position} rotation={[-Math.PI / 2, 0, 0]}>
      <planeGeometry args={size} />
      <meshBasicMaterial map={map} transparent depthWrite={false} />
    </mesh>
  );
}

const headers = (count: number, spacing: number, x: number): Placement[] =>
  Array.from({ length: count }, (_, i) => ({ position: [x, 0.2, (i - (count - 1) / 2) * spacing] }));

/** ESP32-style development board: shield can, meander antenna, headers, USB. */
export function DevBoard() {
  const pins = useMemo(() => [...headers(14, 0.13, -0.62), ...headers(14, 0.13, 0.62)], []);
  return (
    <group>
      <RoundedBox args={[1.45, 0.08, 2.3]} radius={0.03} position={[0, 0.1, 0]} material={materials.module} />
      <mesh position={[0, 0.22, -0.35]} material={materials.metal}>
        <boxGeometry args={[0.85, 0.16, 0.95]} />
      </mesh>
      <Marking lines={["ESP32", "WROOM STYLE"]} size={[0.8, 0.4]} position={[0, 0.305, -0.35]} />
      {Array.from({ length: 6 }, (_, i) => (
        <mesh key={i} position={[-0.32 + i * 0.128, 0.15, -1]} material={materials.gold}>
          <boxGeometry args={[0.05, 0.015, 0.22]} />
        </mesh>
      ))}
      <mesh position={[0, 0.22, 1.02]} material={materials.metal}>
        <boxGeometry args={[0.45, 0.17, 0.36]} />
      </mesh>
      {[-0.34, 0.34].map((x) => (
        <mesh key={x} position={[x, 0.17, 0.7]} material={materials.black}>
          <boxGeometry args={[0.2, 0.08, 0.2]} />
        </mesh>
      ))}
      <Instances items={pins} material={materials.gold}>
        <boxGeometry args={[0.06, 0.2, 0.06]} />
      </Instances>
    </group>
  );
}

/** Ultrasonic ranging module with its two transducers. */
export function SensorModule() {
  return (
    <group>
      <mesh position={[0, 0.1, 0]} material={materials.module}>
        <boxGeometry args={[2, 0.08, 0.95]} />
      </mesh>
      {[-0.55, 0.55].map((x) => (
        <group key={x} position={[x, 0.34, -0.03]}>
          <mesh material={materials.metal}>
            <cylinderGeometry args={[0.36, 0.36, 0.42, 28]} />
          </mesh>
          <mesh position={[0, 0.215, 0]} material={materials.black}>
            <cylinderGeometry args={[0.28, 0.28, 0.02, 28]} />
          </mesh>
          <mesh position={[0, 0.23, 0]} rotation={[-Math.PI / 2, 0, 0]} material={materials.metal}>
            <torusGeometry args={[0.18, 0.012, 8, 28]} />
          </mesh>
        </group>
      ))}
      <Marking lines={["HC-SR04"]} size={[0.7, 0.35]} position={[0, 0.145, 0.33]} />
      {[-0.18, -0.06, 0.06, 0.18].map((x) => (
        <mesh key={x} position={[x, 0.18, 0.52]} material={materials.gold}>
          <boxGeometry args={[0.04, 0.04, 0.24]} />
        </mesh>
      ))}
    </group>
  );
}

/** Radio module with a whip antenna and activity LED. */
export function RadioModule() {
  return (
    <group>
      <mesh position={[0, 0.1, 0]} material={materials.module}>
        <boxGeometry args={[1.35, 0.08, 1.1]} />
      </mesh>
      <mesh position={[-0.15, 0.2, 0.05]} material={materials.metal}>
        <boxGeometry args={[0.7, 0.12, 0.7]} />
      </mesh>
      <Marking lines={["RF · 2.4G"]} size={[0.66, 0.33]} position={[-0.15, 0.265, 0.05]} />
      <mesh position={[0.48, 0.2, -0.35]} material={materials.gold}>
        <cylinderGeometry args={[0.11, 0.11, 0.18, 12]} />
      </mesh>
      <mesh position={[0.48, 0.75, -0.35]} material={materials.black}>
        <cylinderGeometry args={[0.045, 0.065, 1, 12]} />
      </mesh>
      <mesh position={[0.48, 0.16, 0.35]} material={materials.signal}>
        <boxGeometry args={[0.1, 0.06, 0.1]} />
      </mesh>
    </group>
  );
}

/** Regulator with inductor and electrolytic capacitors. */
export function PowerStage() {
  return (
    <group>
      <mesh position={[-0.35, 0.22, 0]} material={materials.black}>
        <boxGeometry args={[0.6, 0.25, 0.5]} />
      </mesh>
      <mesh position={[-0.35, 0.22, -0.38]} material={materials.metal}>
        <boxGeometry args={[0.55, 0.05, 0.25]} />
      </mesh>
      {[0.3, 0.82].map((x) => (
        <group key={x} position={[x, 0.36, 0]}>
          <mesh material={materials.black}>
            <cylinderGeometry args={[0.22, 0.22, 0.52, 20]} />
          </mesh>
          <mesh position={[0, 0.265, 0]} material={materials.metal}>
            <cylinderGeometry args={[0.19, 0.19, 0.02, 20]} />
          </mesh>
        </group>
      ))}
    </group>
  );
}
