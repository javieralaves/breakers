"use client";

import { METER_CEILING } from "@/lib/bots";

type Level = "quiet" | "warm" | "hot" | "over";

type Props = {
  weekTurns: number;
  cap: number | undefined;
  level: Level;
  hydrated: boolean;
};

export function UsageBar({ weekTurns, cap, level, hydrated }: Props) {
  const fillPct = Math.min(100, (weekTurns / METER_CEILING) * 100);
  const capPct =
    cap !== undefined ? Math.min(100, (cap / METER_CEILING) * 100) : null;

  return (
    <div className={`usage-bar level-${level}`}>
      <div className="usage-track">
        <div
          className="usage-fill"
          style={{ width: hydrated ? `${fillPct}%` : "0%" }}
        />
        {capPct !== null && (
          <div
            className="usage-cap-mark"
            style={{ left: `${capPct}%` }}
            title={`Weekly cap ${cap} turns`}
          />
        )}
      </div>
      <div className="usage-readout">
        <span className="usage-value">{weekTurns}</span>
        <span className="usage-unit">turns</span>
      </div>
    </div>
  );
}
