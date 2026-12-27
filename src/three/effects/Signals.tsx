"use client";
import { useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";
import { materials } from "../materials";
import { BOARD, random, type Point } from "../components/layout";

/** Pulses travelling along the traces. */
export function Signals({ traces, count, animate }: { traces: Point[][]; count: number; animate: boolean }) {
  const ref = useRef<THREE.InstancedMesh>(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);
  const pulses = useMemo(() => {
    const rand = random(21);
    return Array.from({ length: count }, () => {
      const path = traces[Math.floor(rand() * traces.length)];
      const lengths = path.slice(1).map((p, i) => Math.hypot(p[0] - path[i][0], p[1] - path[i][1]));
      return { path, lengths, total: lengths.reduce((a, b) => a + b, 0), offset: rand() * 10, speed: 0.7 + rand() * 0.9 };
    });
  }, [traces, count]);

  useFrame(({ clock }) => {
    const mesh = ref.current;
    if (!mesh) return;
    const time = animate ? clock.elapsedTime : 0;
    pulses.forEach((pulse, i) => {
      let d = (pulse.offset + time * pulse.speed) % pulse.total;
      let s = 0;
      while (s < pulse.lengths.length - 1 && d > pulse.lengths[s]) d -= pulse.lengths[s++];
      const k = d / pulse.lengths[s];
      const [ax, az] = pulse.path[s];
      const [bx, bz] = pulse.path[s + 1];
      dummy.position.set(ax + (bx - ax) * k, BOARD.top + 0.025, az + (bz - az) * k);
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
    });
    mesh.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh key={count} ref={ref} args={[undefined, undefined, count]} material={materials.cyan} frustumCulled={false} raycast={() => null}>
      <sphereGeometry args={[0.045, 8, 8]} />
    </instancedMesh>
  );
}
