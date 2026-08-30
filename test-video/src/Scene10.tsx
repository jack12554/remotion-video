import { AbsoluteFill, useCurrentFrame, useVideoConfig, interpolate } from "remotion";
import { AuroraAura, ChatbotMark, GRADIENT_TEXT, popIn } from "./helpers";

export default function Scene10() {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const logoScale = popIn(frame, 0, fps, 20);
  const textOpacity = interpolate(frame, [15, 30], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const btnScale = popIn(frame, 30, fps, 15);
  const fadeOut = interpolate(frame, [45, 60], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <AbsoluteFill style={{ opacity: fadeOut }}>
      <AuroraAura variant="light" frame={frame} fps={fps} />
      <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", flexDirection: "column", gap: 30 }}>
        <div style={{ transform: `scale(${logoScale})` }}>
          <ChatbotMark size={110} frame={frame} fps={fps} />
        </div>
        <div style={{ opacity: textOpacity, ...GRADIENT_TEXT, fontSize: 40, textAlign: "center" }}>
          The future of support is here.
        </div>
        <div style={{ transform: `scale(${btnScale})`, opacity: btnScale, padding: "14px 34px", borderRadius: 999, background: "linear-gradient(90deg, #3B82F6, #8B5CF6, #EC4899)", color: "#fff", fontFamily: "Inter, sans-serif", fontWeight: 700, fontSize: 18, boxShadow: "0 10px 30px rgba(139,92,246,0.4)" }}>
          Try chhte free {"\u2192"}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
}
