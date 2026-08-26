export type BotId =
  | "wick"
  | "gro"
  | "sol"
  | "cinder"
  | "lanny"
  | "summy"
  | "pico"
  | "atlas"
  | "ink"
  | "stock"
  | "dusk"
  | "hale"
  | "tide"
  | "paola"
  | "reed"
  | "flick"
  | "iris"
  | "ash";

export type BotCircuit = {
  id: BotId;
  name: string;
  /** Sample / demo week usage in "turns" (not live telemetry). */
  weekTurns: number;
  circuitNo: string;
  zone: string;
};

export type CapMap = Partial<Record<BotId, number>>;
