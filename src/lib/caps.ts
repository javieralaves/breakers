import type { BotId, CapMap } from "./types";

const STORAGE_KEY = "breakers.weeklyCaps.v1";

export function readCaps(): CapMap {
  if (typeof window === "undefined") return {};
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as CapMap;
    if (!parsed || typeof parsed !== "object") return {};
    return sanitizeCaps(parsed);
  } catch {
    return {};
  }
}

export function writeCaps(caps: CapMap): void {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(sanitizeCaps(caps)));
}

export function setBotCap(caps: CapMap, botId: BotId, turns: number): CapMap {
  const next = { ...caps, [botId]: clampCap(turns) };
  writeCaps(next);
  return next;
}

export function clearBotCap(caps: CapMap, botId: BotId): CapMap {
  const next = { ...caps };
  delete next[botId];
  writeCaps(next);
  return next;
}

function clampCap(n: number): number {
  return Math.max(20, Math.min(280, Math.round(n / 10) * 10));
}

function sanitizeCaps(input: CapMap): CapMap {
  const out: CapMap = {};
  for (const [key, value] of Object.entries(input)) {
    if (typeof value === "number" && Number.isFinite(value)) {
      out[key as BotId] = clampCap(value);
    }
  }
  return out;
}
