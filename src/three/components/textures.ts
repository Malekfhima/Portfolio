"use client";
import { useEffect, useMemo } from "react";
import * as THREE from "three";

function canvasTexture(width: number, height: number, draw: (ctx: CanvasRenderingContext2D) => void) {
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");
  if (ctx) draw(ctx);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  return texture;
}

/** Printed marking on a component, drawn locally so no font file is fetched. */
export function useLabel(lines: string[], color = "#eaf4fc") {
  const key = lines.join("|");
  const texture = useMemo(
    () =>
      canvasTexture(512, 256, (ctx) => {
        ctx.fillStyle = color;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        const rows = key.split("|");
        rows.forEach((row, i) => {
          ctx.font = `${i === 0 ? 700 : 400} ${i === 0 ? 68 : 38}px monospace`;
          ctx.fillText(row, 256, 128 + (i - (rows.length - 1) / 2) * 68);
        });
      }),
    [key, color],
  );
  useEffect(() => () => texture.dispose(), [texture]);
  return texture;
}

export function useGlow(color: string) {
  const texture = useMemo(
    () =>
      canvasTexture(128, 128, (ctx) => {
        const g = ctx.createRadialGradient(64, 64, 4, 64, 64, 64);
        g.addColorStop(0, color);
        g.addColorStop(1, "rgba(0,0,0,0)");
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, 128, 128);
      }),
    [color],
  );
  useEffect(() => () => texture.dispose(), [texture]);
  return texture;
}
