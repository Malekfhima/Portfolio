"use client";
import { RoundedBox } from "@react-three/drei";
import { useMemo } from "react";
import { materials } from "../materials";
import { Instances, type Placement } from "./Instances";
import { BOARD, random } from "./layout";

/** Areas already occupied by the chip and modules. [x, z, halfWidth, halfDepth] */
const keepOut: [number, number, number, number][] = [
  [0, 0, 1.6, 1.6],
  [-3.6, 0.5, 1.1, 1.5],
  [3.4, -2, 1.4, 1],
  [3.6, 1.8, 1.1, 1],
  [-2.9, -2.5, 1.3, 0.8],
];

/** Substrate, silk screen, mounting holes and the small passive components. */
export function Motherboard({ density }: { density: number }) {
  const parts = useMemo(() => {
    const rand = random(42);
    const bodies: Placement[] = [];
    const ends: Placement[] = [];
    const outlines: Placement[] = [];
    let guard = 0;
    while (bodies.length < density && guard++ < 2000) {
      const x = (rand() - 0.5) * (BOARD.width - 1);
      const z = (rand() - 0.5) * (BOARD.depth - 0.8);
      if (keepOut.some(([cx, cz, w, d]) => Math.abs(x - cx) < w && Math.abs(z - cz) < d)) continue;
      const rotation = rand() > 0.5 ? Math.PI / 2 : 0;
      const dx = rotation ? 0 : 0.13;
      const dz = rotation ? 0.13 : 0;
      bodies.push({ position: [x, BOARD.top + 0.06, z], rotation });
      ends.push({ position: [x - dx, BOARD.top + 0.05, z - dz], rotation }, { position: [x + dx, BOARD.top + 0.05, z + dz], rotation });
      outlines.push({ position: [x, BOARD.top + 0.002, z], rotation });
    }
    return { bodies, ends, outlines };
  }, [density]);

  const corners: [number, number][] = [-1, 1].flatMap((sx) => [-1, 1].map((sz) => [sx * (BOARD.width / 2 - 0.3), sz * (BOARD.depth / 2 - 0.3)] as [number, number]));

  return (
    <group>
      <RoundedBox args={[BOARD.width, 0.2, BOARD.depth]} radius={0.08} material={materials.board} />
      {corners.map(([x, z]) => (
        <group key={`${x}${z}`} position={[x, BOARD.top + 0.005, z]} rotation={[-Math.PI / 2, 0, 0]}>
          <mesh material={materials.gold}>
            <ringGeometry args={[0.1, 0.19, 24]} />
          </mesh>
          <mesh material={materials.black}>
            <circleGeometry args={[0.1, 24]} />
          </mesh>
        </group>
      ))}
      <Instances key={`b${density}`} items={parts.bodies} material={materials.ceramic}>
        <boxGeometry args={[0.2, 0.1, 0.12]} />
      </Instances>
      <Instances key={`e${density}`} items={parts.ends} material={materials.metal}>
        <boxGeometry args={[0.07, 0.09, 0.13]} />
      </Instances>
      <Instances key={`o${density}`} items={parts.outlines} material={materials.silk}>
        <boxGeometry args={[0.42, 0.002, 0.012]} />
      </Instances>
    </group>
  );
}
