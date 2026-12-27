"use client";
import { useEffect, useMemo } from "react";
import * as THREE from "three";
import { materials } from "../materials";
import { Instances, type Placement } from "./Instances";
import { BOARD, type Point } from "./layout";

/** All tracks merged into one geometry of flat quads. */
function ribbon(traces: Point[][], width: number) {
  const vertices: number[] = [];
  for (const path of traces) {
    for (let i = 1; i < path.length; i++) {
      const [ax, az] = path[i - 1];
      const [bx, bz] = path[i];
      const length = Math.hypot(bx - ax, bz - az) || 1;
      const nx = (-(bz - az) / length) * (width / 2);
      const nz = ((bx - ax) / length) * (width / 2);
      const y = BOARD.top + 0.004;
      vertices.push(ax + nx, y, az + nz, bx + nx, y, bz + nz, bx - nx, y, bz - nz);
      vertices.push(ax + nx, y, az + nz, bx - nx, y, bz - nz, ax - nx, y, az - nz);
    }
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.Float32BufferAttribute(vertices, 3));
  return geometry;
}

export function Traces({ traces }: { traces: Point[][] }) {
  const geometry = useMemo(() => ribbon(traces, 0.045), [traces]);
  useEffect(() => () => geometry.dispose(), [geometry]);
  const pads = useMemo<Placement[]>(
    () => traces.map((t) => ({ position: [t[t.length - 1][0], BOARD.top + 0.012, t[t.length - 1][1]] })),
    [traces],
  );
  return (
    <>
      <mesh geometry={geometry} raycast={() => null}>
        <meshBasicMaterial color="#1d6f8c" side={THREE.DoubleSide} />
      </mesh>
      <Instances items={pads} material={materials.gold}>
        <cylinderGeometry args={[0.065, 0.065, 0.02, 12]} />
      </Instances>
    </>
  );
}
