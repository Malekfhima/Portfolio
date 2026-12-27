"use client";
import { useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef, type RefObject } from "react";
import * as THREE from "three";

/** Camera keyframes, visited as the visitor scrolls through the home tour. */
const shots = [
  { position: [0, 8.4, 10.2], target: [0, 0, 0] },
  { position: [0, 5.2, 4.2], target: [0, 0, 0] },
  { position: [-5.2, 4.4, 5], target: [-2.6, 0, 0.4] },
  { position: [5.4, 4.8, 3.6], target: [2.6, 0, -0.8] },
].map((s) => ({ position: new THREE.Vector3(...(s.position as [number, number, number])), target: new THREE.Vector3(...(s.target as [number, number, number])) }));

export function CameraRig({ progress, compact, animate, rtl }: { progress: RefObject<number>; compact: boolean; animate: boolean; rtl: boolean }) {
  const pointer = useRef({ x: 0, y: 0 });
  const look = useRef(new THREE.Vector3());
  const tmp = useMemo(() => ({ position: new THREE.Vector3(), target: new THREE.Vector3(), offset: new THREE.Vector3() }), []);
  const size = useThree((s) => s.size);
  const camera = useThree((s) => s.camera);

  useEffect(() => {
    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      pointer.current = { x: e.clientX / window.innerWidth - 0.5, y: e.clientY / window.innerHeight - 0.5 };
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, []);

  // Shift the picture so the board sits beside the text (desktop) or above it (mobile).
  useEffect(() => {
    const cam = camera as THREE.PerspectiveCamera;
    const x = compact ? 0 : size.width * (rtl ? 0.17 : -0.17);
    const y = compact ? size.height * 0.25 : 0;
    cam.setViewOffset(size.width, size.height, x, y, size.width, size.height);
    return () => cam.clearViewOffset();
  }, [camera, size, compact, rtl]);

  useFrame(({ camera: cam, clock }, delta) => {
    const p = (animate ? progress.current : 0) * (shots.length - 1);
    const i = Math.min(Math.floor(p), shots.length - 2);
    const k = THREE.MathUtils.smoothstep(p - i, 0, 1);
    tmp.position.lerpVectors(shots[i].position, shots[i + 1].position, k);
    tmp.target.lerpVectors(shots[i].target, shots[i + 1].target, k);
    // Pull back on narrow screens so the whole board stays in frame.
    const distance = compact ? 1.5 : Math.max(1, 1.55 / (size.width / size.height));
    tmp.position.sub(tmp.target).multiplyScalar(distance).add(tmp.target);
    if (animate) {
      tmp.offset.set(pointer.current.x * 1.4 + Math.sin(clock.elapsedTime * 0.15) * 0.5, -pointer.current.y * 0.9, 0);
      tmp.position.add(tmp.offset);
      cam.position.lerp(tmp.position, 1 - Math.exp(-3 * delta));
      look.current.lerp(tmp.target, 1 - Math.exp(-3 * delta));
    } else {
      cam.position.copy(tmp.position);
      look.current.copy(tmp.target);
    }
    cam.lookAt(look.current);
  });
  return null;
}
