/** Same processing idea as the Smart Gym firmware: median, then debounce. */
export function median(values: number[]): number {
  if (!values.length) return 0;
  const s = [...values].sort((a, b) => a - b);
  const m = Math.floor(s.length / 2);
  return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2;
}

export interface DebounceState {
  occupied: boolean;
  /** When the input first disagreed with the current state, in ms. */
  since: number | null;
}

export function debounce(state: DebounceState, present: boolean, now: number, holdMs: number): DebounceState {
  if (present === state.occupied) return { occupied: state.occupied, since: null };
  const since = state.since ?? now;
  return now - since >= holdMs ? { occupied: present, since: null } : { occupied: state.occupied, since };
}

export const dividerOutput = (vin: number, r1: number, r2: number) => (vin * r2) / (r1 + r2);
