"use client";
import { useLayoutEffect, useRef, type ReactNode } from "react";
import * as THREE from "three";

export interface Placement {
  position: [number, number, number];
  rotation?: number;
  scale?: [number, number, number];
}

/** One draw call for many copies of the same part. */
export function Instances({ items, material, children }: { items: Placement[]; material: THREE.Material; children: ReactNode }) {
  const ref = useRef<THREE.InstancedMesh>(null);
  useLayoutEffect(() => {
    const mesh = ref.current;
    if (!mesh) return;
    const dummy = new THREE.Object3D();
    items.forEach((item, i) => {
      dummy.position.set(...item.position);
      dummy.rotation.set(0, item.rotation ?? 0, 0);
      dummy.scale.set(...(item.scale ?? [1, 1, 1]));
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
    });
    mesh.instanceMatrix.needsUpdate = true;
    mesh.computeBoundingSphere();
  }, [items]);
  return (
    <instancedMesh ref={ref} args={[undefined, undefined, items.length]} material={material} raycast={() => null}>
      {children}
    </instancedMesh>
  );
}
