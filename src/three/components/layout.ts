/** Deterministic board layout, so the PCB looks the same on every visit. */
export type Point = [number, number];

export const BOARD = { width: 11, depth: 7.6, top: 0.1 };

export function random(seed: number) {
  let s = seed;
  return () => {
    s = (s * 1664525 + 1013904223) % 4294967296;
    return s / 4294967296;
  };
}

/** Bus of parallel traces leaving each side of the central chip, with a 45° bend. */
export function createTraces(): Point[][] {
  const rand = random(7);
  const traces: Point[][] = [];
  const sides: [Point, Point][] = [
    [[1, 0], [0, 1]],
    [[-1, 0], [0, 1]],
    [[0, 1], [1, 0]],
    [[0, -1], [1, 0]],
  ];
  for (const [out, across] of sides) {
    const reach = out[0] !== 0 ? BOARD.width / 2 - 0.4 : BOARD.depth / 2 - 0.35;
    const bend = rand() > 0.5 ? 1 : -1;
    for (let i = -4; i <= 4; i++) {
      const offset = i * 0.21;
      const at = (d: number, o: number): Point => [out[0] * d + across[0] * o, out[1] * d + across[1] * o];
      const first = 1.45 + (bend > 0 ? 4 - i : 4 + i) * 0.13;
      const shift = bend * (0.3 + Math.abs(out[0]) * 0.35);
      const end = Math.max(first + Math.abs(shift) + 0.2, reach - rand() * 1.1);
      traces.push([at(1.16, offset), at(first, offset), at(first + Math.abs(shift), offset + shift), at(end, offset + shift)]);
    }
  }
  return traces;
}
