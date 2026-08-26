"use client";

import { METER_CEILING } from "@/lib/bots";

type Level = "quiet" | "warm" | "hot" | "over";

type Props = {
  weekTurns: number;
  cap: number | undefined;
  level: Level;
  hydrated: boolean;
};

export function LoadMeter({ weekTurns, cap, level, hydrated }: Props) {
  const fillPct = Math.min(100, (weekTurns / METER_CEILING) * 100);
  const capPct =
    cap !== undefined ? Math.min(100, (cap / METER_CEILING) * 100) : null;

  return (
    <div className={`load-meter level-${level}`}>
      <div className="meter-glass">
        <div className="meter-ticks" aria-hidden>
          <span />
          <span />
          <span />
          <span />
          <span />
        </div>
        <div
          className="meter-fill"
          style={{
            width: hydrated ? `${fillPct}%` : "0%",
          }}
        />
        {capPct !== null && (
          <div
            className="meter-cap-mark"
            style={{ left: `${capPct}%` }}
            title={`Weekly cap ${cap} turns`}
          />
        )}
        <div className="meter-glare" aria-hidden />
      </div>
      <div className="meter-readout">
        <span className="meter-value">{weekTurns}</span>
        <span className="meter-unit">turns / wk</span>
      </div>
    </div>
  );
}
