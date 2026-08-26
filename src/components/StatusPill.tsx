"use client";

type Level = "quiet" | "warm" | "hot" | "over";

type Props = {
  level: Level;
};

const LABELS: Record<Level, string> = {
  quiet: "Quiet",
  warm: "Elevated",
  hot: "Hot",
  over: "Over cap",
};

export function StatusPill({ level }: Props) {
  return <span className={`status-pill level-${level}`}>{LABELS[level]}</span>;
}
