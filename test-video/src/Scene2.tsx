import { AbsoluteFill, useCurrentFrame, useVideoConfig, interpolate } from "remotion";
import { AuroraAura, ChatbotMark, Word, GRADIENT_TEXT, popIn } from "./helpers";

export default function Scene2() {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const logoScale = popIn(frame, 0, fps, 25);
  const bgFade = interpolate(frame, [0, 30], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ backgroundColor: "#FAF9F7", opacity: bgFade }} />
      <AbsoluteFill style={{ opacity: 1 - bgFade }}>
        <AuroraAura variant="dark" frame={frame} fps={fps} />
      </AbsoluteFill>
      <AbsoluteFill style={{ opacity: bgFade * 0.6 }}>
        <div style={{ position: "absolute", top: -100, right: -100, width: 500, height: 500, borderRadius: "50%", background: "radial-gradient(circle, #8B5CF666 0%, transparent 70%)", filter: "blur(60px)" }} />
      </AbsoluteFill>
      <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", flexDirection: "column", gap: 36 }}>
        <div style={{ transform: `scale(${logoScale})` }}>
          <ChatbotMark size={140} frame={frame} fps={fps} />
        </div>
        <div style={{ display: "flex", gap: 16 }}>
          <Word text="chhte" frame={frame} delay={35} style={{ ...GRADIENT_TEXT, fontSize: 56 }} />
          <Word text="is" frame={frame} delay={43} style={{ ...GRADIENT_TEXT, fontSize: 56 }} />
          <Word text="live." frame={frame} delay={51} style={{ ...GRADIENT_TEXT, fontSize: 56 }} />
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
}
