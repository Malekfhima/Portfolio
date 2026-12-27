"use client";
import { Html } from "@react-three/drei";
import { useFrame, type ThreeEvent } from "@react-three/fiber";
import { useEffect, useRef, useState, type ReactNode } from "react";
import * as THREE from "three";
import { hardwareComponents, type ComponentId } from "@/data/hardware";

interface Props {
  id: ComponentId;
  position: [number, number, number];
  selected: ComponentId | null;
  onSelect: (id: ComponentId) => void;
  labelHeight?: number;
  /** Translated part name: React context does not cross into the canvas. */
  name: string;
  children: ReactNode;
}

/** A selectable part of the board: lifts on hover and shows its reference. */
export function Hotspot({ id, position, selected, onSelect, labelHeight = 0.9, name, children }: Props) {
  const ref = useRef<THREE.Group>(null);
  const [hovered, setHovered] = useState(false);
  const info = hardwareComponents.find((c) => c.id === id);
  const active = hovered || selected === id;

  useEffect(() => {
    if (!hovered) return;
    document.body.style.cursor = "pointer";
    return () => {
      document.body.style.cursor = "";
    };
  }, [hovered]);

  useFrame((_, delta) => {
    if (ref.current) ref.current.position.y = THREE.MathUtils.damp(ref.current.position.y, position[1] + (active ? 0.18 : 0), 8, delta);
  });

  return (
    <group
      ref={ref}
      position={position}
      onPointerOver={(e: ThreeEvent<PointerEvent>) => {
        e.stopPropagation();
        setHovered(true);
      }}
      onPointerOut={() => setHovered(false)}
      onClick={(e: ThreeEvent<MouseEvent>) => {
        e.stopPropagation();
        onSelect(id);
      }}
    >
      {children}
      {hovered && info && (
        <Html position={[0, labelHeight, 0]} center zIndexRange={[10, 0]} style={{ pointerEvents: "none" }}>
          <div dir="auto" className="whitespace-nowrap border border-cyan bg-pcb/95 px-2.5 py-1 font-mono text-[11px] text-ice">
            <span className="text-signal">{info.ref}</span> {name}
          </div>
        </Html>
      )}
    </group>
  );
}
