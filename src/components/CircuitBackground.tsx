// Decorative circuit-board lines with glowing "signals" moving along them.
// Pure SVG + CSS animation (see .circuit-pulse in globals.css), no JavaScript.
const traces = [
  "M0 60 H120 L150 90 H260",
  "M0 180 H80 L110 150 H220 L250 120 H330",
  "M600 40 H480 L450 70 H360",
  "M600 200 H500 L470 170 H400 L370 140 H300",
  "M300 0 V40 L330 70 V110",
  "M180 240 V200 L210 170",
];

const nodes = [
  [260, 90],
  [330, 120],
  [360, 70],
  [300, 140],
  [330, 110],
  [210, 170],
];

export default function CircuitBackground({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 600 240"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
    >
      <g fill="none" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round">
        {traces.map((d) => (
          <path key={d} d={d} className="stroke-white/10" />
        ))}
        {traces.map((d) => (
          <path key={`pulse-${d}`} d={d} className="circuit-pulse stroke-emerald-300" />
        ))}
      </g>
      {nodes.map(([x, y]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r={3.5} className="circuit-node fill-emerald-300/70" />
      ))}
    </svg>
  );
}
