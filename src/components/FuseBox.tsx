"use client";

import { useEffect, useState } from "react";
import { CIRCUITS, DEMO_WEEK_LABEL } from "@/lib/bots";
import { readCaps, setBotCap } from "@/lib/caps";
import type { BotId, CapMap } from "@/lib/types";
import { BreakerRow } from "./BreakerRow";
import { CapRatingBay } from "./CapRatingBay";

export function FuseBox() {
  const [caps, setCaps] = useState<CapMap>({});
  const [hydrated, setHydrated] = useState(false);
  const [selectedId, setSelectedId] = useState<BotId | null>(null);
  const [doorOpen, setDoorOpen] = useState(true);

  useEffect(() => {
    setCaps(readCaps());
    setHydrated(true);
  }, []);

  const selected = CIRCUITS.find((c) => c.id === selectedId) ?? null;

  function handleSaveCap(botId: BotId, turns: number) {
    setCaps((prev) => setBotCap(prev, botId, turns));
  }

  return (
    <div className="panel-stage">
      <div className="basement-glow" aria-hidden />
      <div className="concrete-haze" aria-hidden />

      <header className="stage-header">
        <p className="demo-ribbon" role="status">
          {DEMO_WEEK_LABEL}
        </p>
        <p className="job-line">
          Scan the week. Pick one hot breaker. Rate its weekly cap.
        </p>
      </header>

      <div className={`enclosure ${doorOpen ? "is-open" : "is-closed"}`}>
        <div className="enclosure-frame">
          <div className="rivet rivet-tl" aria-hidden />
          <div className="rivet rivet-tr" aria-hidden />
          <div className="rivet rivet-bl" aria-hidden />
          <div className="rivet rivet-br" aria-hidden />

          <div className="nameplate">
            <span className="nameplate-brand">BREAKERS</span>
            <span className="nameplate-sub">Household panel · Grok Bot load</span>
          </div>

          <button
            type="button"
            className="door-latch"
            onClick={() => setDoorOpen((v) => !v)}
            aria-expanded={doorOpen}
            aria-controls="panel-interior"
          >
            <span className="latch-knob" />
            <span className="latch-label">{doorOpen ? "Close door" : "Open door"}</span>
          </button>

          <div
            className={`metal-door ${doorOpen ? "door-open" : "door-shut"}`}
            aria-hidden={!doorOpen ? undefined : true}
          >
            <div className="door-face">
              <div className="door-warning">
                <span>CAUTION</span>
                <span>AUTHORIZED ACCESS ONLY</span>
              </div>
              <div className="door-window" />
              <p className="door-hint">Pull latch to open panel</p>
            </div>
          </div>

          <div id="panel-interior" className="panel-interior" hidden={!doorOpen}>
            <div className="din-rail" aria-hidden />
            <div className="rail-label-strip">
              <span>DIN · CIRCUIT RAIL</span>
              <span>WEEKLY LOAD · TURNS</span>
            </div>

            <div className="breaker-bank" role="list">
              {CIRCUITS.map((circuit, index) => (
                <BreakerRow
                  key={circuit.id}
                  circuit={circuit}
                  cap={caps[circuit.id]}
                  selected={selectedId === circuit.id}
                  hydrated={hydrated}
                  stagger={index}
                  onSelect={() => setSelectedId(circuit.id)}
                />
              ))}
            </div>

            <CapRatingBay
              selected={selected}
              currentCap={selected ? caps[selected.id] : undefined}
              onSave={handleSaveCap}
              hydrated={hydrated}
            />
          </div>
        </div>
      </div>

      <footer className="stage-footer">
        <span>Buyer: Javier Alaves</span>
        <span>Caps persist in this browser</span>
      </footer>
    </div>
  );
}
