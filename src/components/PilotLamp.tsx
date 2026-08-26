"use client";

type Level = "quiet" | "warm" | "hot" | "over";

type Props = {
  level: Level;
};

export function PilotLamp({ level }: Props) {
  const label =
    level === "over"
      ? "TRIP"
      : level === "hot"
        ? "HOT"
        : level === "warm"
          ? "LOAD"
          : "IDLE";

  return (
    <div className={`pilot-lamp level-${level}`} title={label}>
      <div className="lamp-bezel">
        <div className="lamp-bulb" />
      </div>
      <span className="lamp-tag">{label}</span>
    </div>
  );
}
