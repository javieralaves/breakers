"use client";

import type { BotCircuit } from "@/lib/types";
import { loadLevel } from "@/lib/bots";
import { UsageBar } from "./UsageBar";
import { StatusPill } from "./StatusPill";

type Props = {
  circuit: BotCircuit;
  cap: number | undefined;
  selected: boolean;
  hydrated: boolean;
  stagger: number;
  onSelect: () => void;
};

export function BotRow({
  circuit,
  cap,
  selected,
  hydrated,
  stagger,
  onSelect,
}: Props) {
  const level = loadLevel(circuit.weekTurns, cap);

  return (
    <button
      type="button"
      role="listitem"
      className={`bot-row level-${level} ${selected ? "is-selected" : ""}`}
      style={{ animationDelay: `${stagger * 28}ms` }}
      onClick={onSelect}
      aria-pressed={selected}
      aria-label={`${circuit.name}, ${circuit.weekTurns} turns this sample week${cap !== undefined ? `, capped at ${cap}` : ""}`}
    >
      <div className="bot-identity">
        <span className="bot-name">{circuit.name}</span>
        <span className="bot-meta">
          {circuit.zone} · {circuit.circuitNo}
        </span>
      </div>

      <UsageBar
        weekTurns={circuit.weekTurns}
        cap={cap}
        level={level}
        hydrated={hydrated}
      />

      <StatusPill level={level} />

      <div className="cap-cell" data-empty={cap === undefined ? "true" : "false"}>
        {cap !== undefined ? (
          <span className="cap-value">{cap}</span>
        ) : (
          <span className="cap-empty">—</span>
        )}
      </div>
    </button>
  );
}
