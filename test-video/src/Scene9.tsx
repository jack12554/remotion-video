import { AbsoluteFill, useCurrentFrame, useVideoConfig, interpolate } from "remotion";
import { AuroraAura, GRADIENT_TEXT, GlowRing, popIn } from "./helpers";

function StatBadge({ frame, fps, delay, value, label, suffix = "" }: { frame: number; fps: number; delay: number; value: number; label: string; suffix?: string }) {
  const s = popIn(frame, delay, fps, 16);
  const count = interpolate(frame - delay, [0, 25], [0, value], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  if (frame < delay) return null;
  return (
    <div style={{ position: "relative", display: "flex", justifyContent: "center", alignItems: "center", transform: `scale(${s})`, opacity: s }}>
      <GlowRing frame={frame} fps={fps} size={280} delay={delay} />
      <GlowRing frame={frame} fps={fps} size={220} delay={delay + 3} />
      <div style={{ position: "relative", padding: "18px 30px", borderRadius: 999, background: "#fff", boxShadow: "0 10px 30px rgba(0,0,0,0.1)", display: "flex", flexDirection: "column", alignItems: "center", minWidth: 200 }}>
        <div style={{ ...GRADIENT_TEXT, fontSize: 30, fontWeight: 800 }}>{Math.round(count)}{suffix}</div>
        <div style={{ fontFamily: "Inter, sans-serif", fontSize: 13, color: "#555", fontWeight: 600, marginTop: 2 }}>{label}</div>
      </div>
    </div>
  );
}

export default function Scene9() {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <AbsoluteFill>
      <AuroraAura variant="dark" frame={frame} fps={fps} />
      <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", flexDirection: "row", gap: 40 }}>
        <StatBadge frame={frame} fps={fps} delay={0} value={10} suffix="x" label="faster resolutions" />
        <StatBadge frame={frame} fps={fps} delay={12} value={99} suffix="%" label="customer satisfaction" />
        <StatBadge frame={frame} fps={fps} delay={24} value={50000} suffix="+" label="businesses trust us" />
      </AbsoluteFill>
    </AbsoluteFill>
  );
}
