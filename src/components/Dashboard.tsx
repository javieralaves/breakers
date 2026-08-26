"use client";

import { useEffect, useMemo, useState } from "react";
import { CIRCUITS, DEMO_WEEK_LABEL, loadLevel } from "@/lib/bots";
import { readCaps, setBotCap } from "@/lib/caps";
import type { BotId, CapMap } from "@/lib/types";
import { BotRow } from "./BotRow";
import { CapInspector } from "./CapInspector";

export function Dashboard() {
  const [caps, setCaps] = useState<CapMap>({});
  const [hydrated, setHydrated] = useState(false);
  const [selectedId, setSelectedId] = useState<BotId | null>(null);

  useEffect(() => {
    setCaps(readCaps());
    setHydrated(true);
  }, []);

  const selected = CIRCUITS.find((c) => c.id === selectedId) ?? null;

  const summary = useMemo(() => {
    let over = 0;
    let hot = 0;
    let capped = 0;
    for (const bot of CIRCUITS) {
      const cap = caps[bot.id];
      if (cap !== undefined) capped += 1;
      const level = loadLevel(bot.weekTurns, cap);
      if (level === "over") over += 1;
      else if (level === "hot") hot += 1;
    }
    return { over, hot, capped, total: CIRCUITS.length };
  }, [caps]);

  function handleSaveCap(botId: BotId, turns: number) {
    setCaps((prev) => setBotCap(prev, botId, turns));
  }

  return (
    <div className="app-shell">
      <div className="app-atmosphere" aria-hidden />

      <header className="app-header">
        <div className="brand-block">
          <p className="brand-mark">Breakers</p>
          <p className="brand-tag">Grok Bot weekly load</p>
        </div>

        <div className="header-meta">
          <p className="demo-badge" role="status">
            {DEMO_WEEK_LABEL}
          </p>
          <p className="job-line">
            Scan the week · pick one hot circuit · set its weekly cap
          </p>
        </div>
      </header>

      <section className="summary-strip" aria-label="Week summary">
        <div className="summary-item">
          <span className="summary-label">Bots</span>
          <span className="summary-value">{summary.total}</span>
        </div>
        <div className="summary-item">
          <span className="summary-label">Hot</span>
          <span className="summary-value tone-hot">{summary.hot}</span>
        </div>
        <div className="summary-item">
          <span className="summary-label">Over cap</span>
          <span className="summary-value tone-over">{summary.over}</span>
        </div>
        <div className="summary-item">
          <span className="summary-label">Capped</span>
          <span className="summary-value">{summary.capped}</span>
        </div>
      </section>

      <div className="workspace">
        <main className="bot-panel">
          <div className="panel-toolbar">
            <h1 className="panel-title">This week</h1>
            <p className="panel-subtitle">Sample usage · turns per bot</p>
          </div>

          <div className="table-head" aria-hidden>
            <span>Bot</span>
            <span>Load</span>
            <span>Status</span>
            <span>Cap</span>
          </div>

          <div className="bot-list" role="list">
            {CIRCUITS.map((circuit, index) => (
              <BotRow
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
        </main>

        <CapInspector
          selected={selected}
          currentCap={selected ? caps[selected.id] : undefined}
          onSave={handleSaveCap}
          hydrated={hydrated}
        />
      </div>

      <footer className="app-footer">
        <span>Buyer · Javier Alaves</span>
        <span>Caps persist in this browser</span>
      </footer>
    </div>
  );
}
