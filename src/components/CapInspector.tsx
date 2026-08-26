"use client";

import { useEffect, useState } from "react";
import {
  CAP_MAX,
  CAP_MIN,
  CAP_PRESETS,
  CAP_STEP,
} from "@/lib/bots";
import type { BotCircuit, BotId } from "@/lib/types";

type Props = {
  selected: BotCircuit | null;
  currentCap: number | undefined;
  onSave: (botId: BotId, turns: number) => void;
  hydrated: boolean;
};

export function CapInspector({
  selected,
  currentCap,
  onSave,
  hydrated,
}: Props) {
  const [draft, setDraft] = useState(120);
  const [savedFlash, setSavedFlash] = useState(false);

  useEffect(() => {
    if (!selected) return;
    setDraft(
      currentCap ??
        Math.max(
          CAP_MIN,
          Math.min(CAP_MAX, Math.round((selected.weekTurns * 0.75) / 10) * 10),
        ),
    );
    setSavedFlash(false);
  }, [selected, currentCap]);

  if (!selected) {
    return (
      <aside className="cap-inspector is-idle" aria-live="polite">
        <div className="inspector-header">
          <h2 className="inspector-title">Set a weekly cap</h2>
          <p className="inspector-hint">
            Select a bot from the list. One action: rate its circuit for the week.
          </p>
        </div>
        <div className="inspector-empty">
          <p>No bot selected</p>
          <p>Hot circuits make good candidates.</p>
        </div>
      </aside>
    );
  }

  const circuit = selected;
  const overCap = circuit.weekTurns > draft;
  const alreadySaved = currentCap === draft;

  function handleSave() {
    onSave(circuit.id, draft);
    setSavedFlash(true);
    window.setTimeout(() => setSavedFlash(false), 1600);
  }

  return (
    <aside
      className={`cap-inspector is-active ${overCap ? "will-over" : ""} ${savedFlash ? "just-saved" : ""}`}
      aria-live="polite"
    >
      <div className="inspector-header">
        <h2 className="inspector-title">{circuit.name}</h2>
        <p className="inspector-hint">
          {circuit.zone} · {circuit.circuitNo} · sample week {circuit.weekTurns}{" "}
          turns
        </p>
      </div>

      <div className="inspector-body">
        <label className="cap-control" htmlFor="cap-slider">
          <span className="cap-face">
            <span className="cap-draft">{draft}</span>
            <span className="cap-unit">turns / week</span>
          </span>
          <input
            id="cap-slider"
            type="range"
            min={CAP_MIN}
            max={CAP_MAX}
            step={CAP_STEP}
            value={draft}
            onChange={(e) => setDraft(Number(e.target.value))}
            disabled={!hydrated}
          />
        </label>

        <div className="preset-row" role="group" aria-label="Cap presets">
          {CAP_PRESETS.map((preset) => (
            <button
              key={preset}
              type="button"
              className={`preset-btn ${draft === preset ? "is-active" : ""}`}
              onClick={() => setDraft(preset)}
            >
              {preset}
            </button>
          ))}
        </div>

        <div className="cap-forecast">
          {overCap ? (
            <p className="forecast-over">
              Cap is below sample load — this circuit will show as over cap.
            </p>
          ) : (
            <p className="forecast-ok">
              Cap is above sample load — stays within rating.
            </p>
          )}
          {currentCap !== undefined && (
            <p className="forecast-current">Saved cap: {currentCap} turns</p>
          )}
        </div>

        <button
          type="button"
          className="save-cap"
          onClick={handleSave}
          disabled={!hydrated || alreadySaved}
        >
          {savedFlash
            ? "Saved"
            : alreadySaved
              ? "Cap already set"
              : `Set weekly cap on ${circuit.name}`}
        </button>
      </div>
    </aside>
  );
}
