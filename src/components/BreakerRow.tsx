"use client";

import type { BotCircuit } from "@/lib/types";
import { loadLevel } from "@/lib/bots";
import { LoadMeter } from "./LoadMeter";
import { PilotLamp } from "./PilotLamp";

type Props = {
  circuit: BotCircuit;
  cap: number | undefined;
  selected: boolean;
  hydrated: boolean;
  stagger: number;
  onSelect: () => void;
};

export function BreakerRow({
  circuit,
  cap,
  selected,
  hydrated,
  stagger,
  onSelect,
}: Props) {
  const level = loadLevel(circuit.weekTurns, cap);
  const tripped = level === "over";
  const engaged = selected;

  return (
    <button
      type="button"
      role="listitem"
      className={`breaker-row level-${level} ${engaged ? "is-selected" : ""} ${tripped ? "is-tripped" : ""}`}
      style={{ animationDelay: `${stagger * 35}ms` }}
      onClick={onSelect}
      aria-pressed={engaged}
      aria-label={`${circuit.name}, circuit ${circuit.circuitNo}, ${circuit.weekTurns} turns this sample week${cap !== undefined ? `, capped at ${cap}` : ""}`}
    >
      <div className="paper-label">
        <span className="circuit-no">{circuit.circuitNo}</span>
        <span className="circuit-name">{circuit.name}</span>
        <span className="circuit-zone">{circuit.zone}</span>
      </div>

      <div className="breaker-toggle" aria-hidden>
        <div className={`toggle-body ${engaged ? "on" : "ready"}`}>
          <div className="toggle-lever" />
        </div>
        <span className="toggle-caption">{engaged ? "SEL" : "OK"}</span>
      </div>

      <LoadMeter
        weekTurns={circuit.weekTurns}
        cap={cap}
        level={level}
        hydrated={hydrated}
      />

      <PilotLamp level={level} />

      <div className="cap-badge" data-empty={cap === undefined ? "true" : "false"}>
        {cap !== undefined ? (
          <>
            <span className="cap-badge-label">RATED</span>
            <span className="cap-badge-value">{cap}</span>
          </>
        ) : (
          <span className="cap-badge-empty">—</span>
        )}
      </div>
    </button>
  );
}
