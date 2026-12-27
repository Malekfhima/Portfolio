"use client";
import { useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";
import { colors } from "../materials";
import { random } from "../components/layout";

export function Particles({ count, animate }: { count: number; animate: boolean }) {
  const ref = useRef<THREE.Points>(null);
  const positions = useMemo(() => {
    const rand = random(99);
    const data = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) data.set([(rand() - 0.5) * 18, rand() * 4.5, (rand() - 0.5) * 12], i * 3);
    return data;
  }, [count]);

  useFrame((_, delta) => {
    if (animate && ref.current) ref.current.rotation.y += delta * 0.02;
  });

  return (
    <points ref={ref} key={count} raycast={() => null}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial color={colors.cyan} size={0.035} transparent opacity={0.6} depthWrite={false} sizeAttenuation />
    </points>
  );
}
