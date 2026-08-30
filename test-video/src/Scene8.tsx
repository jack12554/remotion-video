import { AbsoluteFill, useCurrentFrame, useVideoConfig, interpolate } from "remotion";
import { AuroraAura, Word, GRADIENT_TEXT } from "./helpers";

function Bar({ height, delay, frame, color }: { height: number; delay: number; frame: number; color: string }) {
  const p = interpolate(frame - delay, [0, 20], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return <div style={{ width: 22, height: height * p, background: color, borderRadius: "6px 6px 0 0" }} />;
}

function Ring({ frame }: { frame: number }) {
  const progress = interpolate(frame, [10, 60], [0, 0.98], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const r = 42;
  const circumference = 2 * Math.PI * r;
  const offset = circumference * (1 - progress);
  return (
    <svg width="110" height="110" style={{ transform: "rotate(-90deg)" }}>
      <circle cx="55" cy="55" r={r} stroke="#EEE" strokeWidth="10" fill="none" />
      <circle cx="55" cy="55" r={r} stroke="#8B5CF6" strokeWidth="10" fill="none" strokeDasharray={circumference} strokeDashoffset={offset} strokeLinecap="round" />
      <text x="55" y="55" transform="rotate(90 55 55)" textAnchor="middle" dy="6" fontSize="20" fontWeight="800" fill="#333" fontFamily="Inter, sans-serif">
        {Math.round(progress * 100)}%
      </text>
    </svg>
  );
}

export default function Scene8() {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const linePath = interpolate(frame, [15, 65], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <AbsoluteFill>
      <AuroraAura variant="light" frame={frame} fps={fps} />
      <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", flexDirection: "column", gap: 30 }}>
        <div style={{ display: "flex", gap: 40, alignItems: "center" }}>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}>
            <div style={{ display: "flex", alignItems: "flex-end", gap: 8, height: 90 }}>
              <Bar height={40} delay={0} frame={frame} color="#3B82F6" />
              <Bar height={65} delay={6} frame={frame} color="#8B5CF6" />
              <Bar height={50} delay={12} frame={frame} color="#EC4899" />
              <Bar height={85} delay={18} frame={frame} color="#8B5CF6" />
            </div>
            <div style={{ fontFamily: "Inter, sans-serif", fontSize: 12, color: "#888", fontWeight: 600 }}>Response Rate</div>
          </div>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}>
            <Ring frame={frame} />
            <div style={{ fontFamily: "Inter, sans-serif", fontSize: 12, color: "#888", fontWeight: 600 }}>CSAT Score</div>
          </div>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}>
            <svg width="140" height="90">
              <polyline points="0,70 30,55 60,40 90,45 140,10" fill="none" stroke="#3B82F6" strokeWidth="3" strokeDasharray="300" strokeDashoffset={300 * (1 - linePath)} />
            </svg>
            <div style={{ fontFamily: "Inter, sans-serif", fontSize: 12, color: "#888", fontWeight: 600 }}>Resolved Tickets</div>
          </div>
        </div>
        <div style={{ display: "flex", gap: 14, flexWrap: "wrap", justifyContent: "center", maxWidth: 700 }}>
          <Word text="Track" frame={frame} delay={70} style={{ ...GRADIENT_TEXT, fontSize: 36 }} />
          <Word text="every" frame={frame} delay={76} style={{ ...GRADIENT_TEXT, fontSize: 36 }} />
          <Word text="conversation." frame={frame} delay={82} style={{ ...GRADIENT_TEXT, fontSize: 36 }} />
          <Word text="Real" frame={frame} delay={90} style={{ ...GRADIENT_TEXT, fontSize: 36 }} />
          <Word text="insights." frame={frame} delay={96} style={{ ...GRADIENT_TEXT, fontSize: 36 }} />
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
}
