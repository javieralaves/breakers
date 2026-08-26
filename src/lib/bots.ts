import type { BotCircuit } from "./types";

/**
 * Sample / demo week data only — invented for the Breakers panel demo.
 * Not live Grok Bot telemetry. Not from any API or production source.
 */
export const DEMO_WEEK_LABEL = "Sample week · demo data (not live)";

export const CIRCUITS: BotCircuit[] = [
  { id: "wick", name: "Wick", weekTurns: 248, circuitNo: "A1", zone: "Core" },
  { id: "gro", name: "Gro", weekTurns: 31, circuitNo: "A2", zone: "Core" },
  { id: "sol", name: "Sol", weekTurns: 187, circuitNo: "A3", zone: "Core" },
  { id: "cinder", name: "Cinder", weekTurns: 94, circuitNo: "A4", zone: "Core" },
  { id: "lanny", name: "Lanny", weekTurns: 18, circuitNo: "B1", zone: "Shop" },
  { id: "summy", name: "Summy", weekTurns: 156, circuitNo: "B2", zone: "Shop" },
  { id: "pico", name: "Pico", weekTurns: 44, circuitNo: "B3", zone: "Shop" },
  { id: "atlas", name: "Atlas", weekTurns: 211, circuitNo: "B4", zone: "Shop" },
  { id: "ink", name: "Ink", weekTurns: 67, circuitNo: "C1", zone: "Draft" },
  { id: "stock", name: "Stock", weekTurns: 23, circuitNo: "C2", zone: "Draft" },
  { id: "dusk", name: "Dusk", weekTurns: 134, circuitNo: "C3", zone: "Draft" },
  { id: "hale", name: "Hale", weekTurns: 55, circuitNo: "C4", zone: "Draft" },
  { id: "tide", name: "Tide", weekTurns: 89, circuitNo: "D1", zone: "Field" },
  { id: "paola", name: "Paola", weekTurns: 172, circuitNo: "D2", zone: "Field" },
  { id: "reed", name: "Reed", weekTurns: 28, circuitNo: "D3", zone: "Field" },
  { id: "flick", name: "Flick", weekTurns: 201, circuitNo: "D4", zone: "Field" },
  { id: "iris", name: "Iris", weekTurns: 41, circuitNo: "E1", zone: "Night" },
  { id: "ash", name: "Ash", weekTurns: 118, circuitNo: "E2", zone: "Night" },
];

/** Scale for meter fill — absolute max of the demo set, with headroom. */
export const METER_CEILING = 280;

/** Cap rating presets (turns / week), amps-as-metaphor for circuit rating. */
export const CAP_PRESETS = [40, 80, 120, 160, 200, 240] as const;

export const CAP_MIN = 20;
export const CAP_MAX = 280;
export const CAP_STEP = 10;

export function loadLevel(
  weekTurns: number,
  cap: number | undefined,
): "quiet" | "warm" | "hot" | "over" {
  if (cap !== undefined && weekTurns > cap) return "over";
  const ratio = weekTurns / METER_CEILING;
  if (ratio >= 0.7) return "hot";
  if (ratio >= 0.35) return "warm";
  return "quiet";
}
