import { AbsoluteFill, useCurrentFrame, useVideoConfig, interpolate } from "remotion";
import { AuroraAura, Word, GRADIENT_TEXT } from "./helpers";

function Dot({ frame, delay }: { frame: number; delay: number }) {
  const local = (frame - delay) % 30;
  const y = -Math.abs(Math.sin((local / 30) * Math.PI)) * 6;
  return <div style={{ width: 8, height: 8, borderRadius: "50%", background: "#999", transform: `translateY(${y}px)` }} />;
}

export default function Scene3() {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const slideX = interpolate(frame, [0, 20], [200, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const slideOpacity = interpolate(frame, [0, 20], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  const typingStart = 25;
  const replyStart = 60;
  const FULL_REPLY = "Hi! How can I help you today? \u{1F44B}";
  const typedChars = Math.max(0, Math.min(FULL_REPLY.length, Math.floor((frame - replyStart) / 1.6)));
  const typedText = FULL_REPLY.slice(0, typedChars);
  const showTyping = frame >= typingStart && frame < replyStart;

  return (
    <AbsoluteFill>
      <AuroraAura variant="light" frame={frame} fps={fps} />
      <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", flexDirection: "column", gap: 40 }}>
        <div
          style={{
            width: 420,
            borderRadius: 28,
            background: "#fff",
            boxShadow: "0 20px 60px rgba(0,0,0,0.1)",
            padding: 28,
            transform: `translateX(${slideX}px)`,
            opacity: slideOpacity,
            display: "flex",
            flexDirection: "column",
            gap: 14,
            minHeight: 140,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 4 }}>
            <div style={{ width: 28, height: 28, borderRadius: 10, background: "linear-gradient(135deg, #3B82F6, #8B5CF6)" }} />
            <div style={{ fontFamily: "Inter, sans-serif", fontWeight: 700, fontSize: 14, color: "#333" }}>chhte assistant</div>
          </div>
          {showTyping && (
            <div style={{ display: "flex", gap: 5, background: "#F1F1F4", borderRadius: 18, padding: "10px 16px", width: "fit-content" }}>
              <Dot frame={frame} delay={0} />
              <Dot frame={frame} delay={5} />
              <Dot frame={frame} delay={10} />
            </div>
          )}
          {frame >= replyStart && (
            <div style={{ background: "#F1F1F4", borderRadius: 18, padding: "12px 16px", width: "fit-content", maxWidth: "90%" }}>
              <span style={{ fontFamily: "Inter, sans-serif", fontSize: 15, color: "#222" }}>{typedText}</span>
            </div>
          )}
        </div>
        <Word text="Meet your new AI teammate." frame={frame} delay={10} style={{ ...GRADIENT_TEXT, fontSize: 34 }} />
      </AbsoluteFill>
    </AbsoluteFill>
  );
}
