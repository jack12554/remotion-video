import { AbsoluteFill, useCurrentFrame, useVideoConfig, interpolate } from "remotion";
import { AuroraAura, Word, GRADIENT_TEXT, ChatbotMark } from "./helpers";

const NODES = [
  { label: "Gmail", angle: -140, color: "#EA4335" },
  { label: "Slack", angle: -70, color: "#4A154B" },
  { label: "Shopify", angle: 0, color: "#95BF47" },
  { label: "CRM", angle: 70, color: "#3B82F6" },
  { label: "Sheets", angle: 140, color: "#0F9D58" },
];

export default function Scene7() {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const radius = 200;

  return (
    <AbsoluteFill>
      <AuroraAura variant="light" frame={frame} fps={fps} />
      <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", flexDirection: "column", gap: 30 }}>
        <div style={{ position: "relative", width: 500, height: 380 }}>
          <svg width="500" height="380" style={{ position: "absolute", top: 0, left: 0 }}>
            {NODES.map((n, i) => {
              const rad = (n.angle * Math.PI) / 180;
              const x = 250 + Math.cos(rad) * radius;
              const y = 190 + Math.sin(rad) * radius * 0.75;
              const lineProgress = interpolate(frame, [10 + i * 8, 25 + i * 8], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
              return (
                <line
                  key={n.label}
                  x1={250}
                  y1={190}
                  x2={250 + (x - 250) * lineProgress}
                  y2={190 + (y - 190) * lineProgress}
                  stroke="#8B5CF6"
                  strokeWidth={2}
                  strokeDasharray="6 4"
                  opacity={0.5}
                />
              );
            })}
          </svg>
          <div style={{ position: "absolute", left: 250 - 44, top: 190 - 44 }}>
            <ChatbotMark size={88} frame={frame} fps={fps} />
          </div>
          {NODES.map((n, i) => {
            const rad = (n.angle * Math.PI) / 180;
            const x = 250 + Math.cos(rad) * radius;
            const y = 190 + Math.sin(rad) * radius * 0.75;
            const pulseFrame = frame - (15 + i * 8);
            const scale = interpolate(pulseFrame, [0, 12], [0.3, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
            const opacity = interpolate(pulseFrame, [0, 12], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
            return (
              <div key={n.label} style={{ position: "absolute", left: x - 34, top: y - 34, transform: `scale(${scale})`, opacity, display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
                <div style={{ width: 68, height: 68, borderRadius: 18, background: "#fff", boxShadow: "0 8px 24px rgba(0,0,0,0.1)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <div style={{ width: 30, height: 30, borderRadius: 8, background: n.color }} />
                </div>
                <div style={{ fontFamily: "Inter, sans-serif", fontSize: 12, fontWeight: 600, color: "#555" }}>{n.label}</div>
              </div>
            );
          })}
        </div>
        <div style={{ display: "flex", gap: 14, flexWrap: "wrap", justifyContent: "center", maxWidth: 700 }}>
          <Word text="Connects" frame={frame} delay={65} style={{ ...GRADIENT_TEXT, fontSize: 38 }} />
          <Word text="with" frame={frame} delay={71} style={{ ...GRADIENT_TEXT, fontSize: 38 }} />
          <Word text="your" frame={frame} delay={77} style={{ ...GRADIENT_TEXT, fontSize: 38 }} />
          <Word text="entire" frame={frame} delay={83} style={{ ...GRADIENT_TEXT, fontSize: 38 }} />
          <Word text="stack." frame={frame} delay={89} style={{ ...GRADIENT_TEXT, fontSize: 38 }} />
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
}
