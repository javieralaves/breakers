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

export function CapRatingBay({
  selected,
  currentCap,
  onSave,
  hydrated,
}: Props) {
  const defaultDraft =
    currentCap ??
    (selected
      ? Math.max(CAP_MIN, Math.min(CAP_MAX, Math.round(selected.weekTurns * 0.75 / 10) * 10))
      : 120);

  const [draft, setDraft] = useState(defaultDraft);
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
      <aside className="rating-bay is-idle" aria-live="polite">
        <div className="bay-header">
          <span className="bay-title">Circuit rating bay</span>
          <span className="bay-hint">Select a breaker to set its weekly cap</span>
        </div>
        <div className="bay-idle-plate">
          <p>Amps metaphor · weekly turns</p>
          <p>One action: rate a circuit, save, watch the meter.</p>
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
      className={`rating-bay is-active ${overCap ? "will-trip" : ""} ${savedFlash ? "just-saved" : ""}`}
      aria-live="polite"
    >
      <div className="bay-header">
        <span className="bay-title">Rate circuit · {circuit.name}</span>
        <span className="bay-hint">
          {circuit.circuitNo} · sample week load {circuit.weekTurns} turns
        </span>
      </div>

      <div className="bay-body">
        <label className="amp-dial" htmlFor="cap-slider">
          <span className="dial-face">
            <span className="dial-value">{draft}</span>
            <span className="dial-unit">turns / week</span>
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
              className={`preset-chip ${draft === preset ? "is-active" : ""}`}
              onClick={() => setDraft(preset)}
            >
              {preset}
            </button>
          ))}
        </div>

        <div className="bay-forecast">
          {overCap ? (
            <p className="forecast-hot">
              Cap below sample load — breaker will run hot / trip lamp.
            </p>
          ) : (
            <p className="forecast-ok">
              Cap above sample load — circuit stays within rating.
            </p>
          )}
          {currentCap !== undefined && (
            <p className="forecast-current">Current rating on panel: {currentCap}</p>
          )}
        </div>

        <button
          type="button"
          className="save-rating"
          onClick={handleSave}
          disabled={!hydrated || alreadySaved}
        >
          {savedFlash
            ? "Rated · saved"
            : alreadySaved
              ? "Already rated"
              : `Set weekly cap on ${circuit.name}`}
        </button>
      </div>
    </aside>
  );
}
