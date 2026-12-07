export function Sparkline({ points = "0,22 25,16 50,18 75,11 100,7" }: { points?: string }) {
  return (
    <svg className="sparkline" viewBox="0 0 100 30" preserveAspectRatio="none" aria-hidden="true">
      <polyline
        points={points}
        fill="none"
        stroke="#1F56BD"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}

export function SampleAreaChart({
  labels = ["w1", "", "w3", "", "w5", "", "w7", ""],
  withGoal = false,
  gradientId = "area-fill",
}: {
  labels?: string[];
  withGoal?: boolean;
  gradientId?: string;
}) {
  return (
    <svg className="chart-svg" viewBox="0 0 640 230" role="img" aria-label="area chart, sample shape, connect data to fill">
      <defs>
        <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#1F56BD" stopOpacity=".45" />
          <stop offset="1" stopColor="#8FD0FF" stopOpacity="0" />
        </linearGradient>
      </defs>
      <line x1="16" x2="624" y1="20" y2="20" stroke="rgba(255,255,255,.75)" strokeWidth="1" />
      <line x1="16" x2="624" y1="110" y2="110" stroke="rgba(255,255,255,.75)" strokeWidth="1" />
      <line x1="16" x2="624" y1="200" y2="200" stroke="rgba(255,255,255,.75)" strokeWidth="1" />
      <path
        d="M16 150 C88 150 96 122 140 122 C196 122 204 134 260 134 C318 134 324 92 380 92 C436 92 444 106 500 106 C556 106 568 40 624 40 L624 200 L16 200 Z"
        fill={`url(#${gradientId})`}
      />
      <path
        d="M16 150 C88 150 96 122 140 122 C196 122 204 134 260 134 C318 134 324 92 380 92 C436 92 444 106 500 106 C556 106 568 40 624 40"
        fill="none"
        stroke="#1F56BD"
        strokeWidth="3.5"
        strokeLinecap="round"
      />
      {withGoal && (
        <>
          <line x1="16" x2="624" y1="68" y2="68" stroke="#0C1B3A" strokeWidth="2" strokeDasharray="6 6" />
          <text x="22" y="60" fontSize="11" fontWeight="800" fill="#0C1B3A">goal</text>
        </>
      )}
      <circle cx="624" cy="40" r="7" fill="#FFD66B" stroke="#0C1B3A" strokeWidth="2.5" />
      {labels.map((lbl, i) => {
        if (!lbl) return null;
        const x = 16 + (i * 608) / Math.max(labels.length - 1, 1);
        return (
          <text key={`${lbl}-${i}`} x={x} y="222" fontSize="11" fontWeight="600" fill="#33425f" textAnchor="middle">
            {lbl}
          </text>
        );
      })}
    </svg>
  );
}

export function SampleBars({ labels = ["w1", "w2", "w3", "w4", "w5", "w6"] }: { labels?: string[] }) {
  const heights = [150, 118, 136, 98, 128, 88];
  return (
    <svg className="chart-svg" viewBox="0 0 360 220" role="img" aria-label="bar chart, sample shape, connect data to fill">
      {heights.map((h, i) => {
        const x = 18 + i * 56;
        const isLast = i === heights.length - 1;
        return (
          <g key={i}>
            <rect
              x={x}
              y={192 - h}
              width="34"
              height={h}
              rx="10"
              fill={isLast ? "#1F56BD" : "#8FD0FF"}
            />
            <text x={x + 17} y="212" fontSize="11" fontWeight="600" fill="#33425f" textAnchor="middle">
              {labels[i] ?? ""}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

export function PairedBars() {
  const pairs = [
    [80, 30, "wk 1"],
    [120, 50, "wk 2"],
    [100, 60, "wk 3"],
    [150, 70, "wk 4"],
    [140, 90, "wk 5"],
    [180, 110, "wk 6"],
  ] as const;

  return (
    <svg className="chart-svg" viewBox="0 0 640 245" role="img" aria-label="paired bar chart, sample data">
      {pairs.map(([sent, replied, label], i) => {
        const x = 36 + i * 100;
        return (
          <g key={label}>
            <rect x={x} y={208 - sent} width="34" height={sent} rx="10" fill="#8FD0FF" />
            <rect x={x + 38} y={208 - replied} width="34" height={replied} rx="10" fill="#1F56BD" />
            <text x={x + 36} y="232" fontSize="12" fontWeight="600" fill="#1d2c4a" textAnchor="middle">
              {label}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

export function DonutChart({
  centerValue,
  centerLabel,
  segments,
}: {
  centerValue: string;
  centerLabel?: string;
  segments: Array<{ color: string; dash: string; offset: string }>;
}) {
  return (
    <svg viewBox="0 0 120 120" width="136" height="136" style={{ flex: "none" }} role="img" aria-label="donut chart, sample data">
      <circle cx="60" cy="60" r="44" fill="none" stroke="rgba(255,255,255,.6)" strokeWidth="16" />
      {segments.map((seg, idx) => (
        <circle
          key={idx}
          cx="60"
          cy="60"
          r="44"
          fill="none"
          stroke={seg.color}
          strokeWidth="16"
          strokeLinecap="round"
          strokeDasharray={seg.dash}
          strokeDashoffset={seg.offset}
          transform="rotate(-90 60 60)"
        />
      ))}
      <text x="60" y={centerLabel ? "58" : "66"} fontSize="18" fontWeight="800" textAnchor="middle" fill="#0C1B3A">
        {centerValue}
      </text>
      {centerLabel && (
        <text x="60" y="74" fontSize="10" fontWeight="600" textAnchor="middle" fill="#33425f">
          {centerLabel}
        </text>
      )}
    </svg>
  );
}
