import { AbsoluteFill, useCurrentFrame, useVideoConfig, interpolate } from "remotion";
import { AuroraAura, Word, GRADIENT_TEXT, PillBadge } from "./helpers";

export default function Scene4() {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const userOpacity = interpolate(frame, [0, 10], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const botOpacity = interpolate(frame, [12, 22], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const boltScale = interpolate(frame, [12, 22], [0.3, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  const countProgress = interpolate(frame, [30, 55], [2.4, 0.2], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <AbsoluteFill>
      <AuroraAura variant="light" frame={frame} fps={fps} />
      <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", flexDirection: "row", gap: 70, padding: "0 60px" }}>
        <div style={{ display: "flex", flexDirection: "column", gap: 24, maxWidth: 480 }}>
          <div style={{ display: "flex" }}>
            <Word text="Instant" frame={frame} delay={0} style={{ ...GRADIENT_TEXT, fontSize: 46 }} />
          </div>
          <div style={{ display: "flex", gap: 14 }}>
            <Word text="replies." frame={frame} delay={8} style={{ ...GRADIENT_TEXT, fontSize: 46 }} />
          </div>
          <div style={{ display: "flex", gap: 14 }}>
            <Word text="Zero" frame={frame} delay={16} style={{ ...GRADIENT_TEXT, fontSize: 46 }} />
            <Word text="wait" frame={frame} delay={22} style={{ ...GRADIENT_TEXT, fontSize: 46 }} />
            <Word text="time." frame={frame} delay={28} style={{ ...GRADIENT_TEXT, fontSize: 46 }} />
          </div>
          <div style={{ marginTop: 10 }}>
            <PillBadge frame={frame} delay={30} fps={fps}>
              {"\u23F1 " + countProgress.toFixed(1) + "s response"}
            </PillBadge>
          </div>
        </div>
        <div style={{ width: 320, borderRadius: 24, background: "#fff", boxShadow: "0 20px 60px rgba(0,0,0,0.1)", padding: 22, display: "flex", flexDirection: "column", gap: 12 }}>
          <div style={{ alignSelf: "flex-end", opacity: userOpacity, background: "linear-gradient(135deg, #3B82F6, #8B5CF6)", color: "#fff", borderRadius: 16, padding: "10px 14px", fontFamily: "Inter, sans-serif", fontSize: 14, maxWidth: "80%" }}>
            How do I reset my password?
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 8, opacity: botOpacity }}>
            <div style={{ transform: `scale(${boltScale})`, fontSize: 20 }}>{"\u26A1"}</div>
            <div style={{ background: "#F1F1F4", borderRadius: 16, padding: "10px 14px", fontFamily: "Inter, sans-serif", fontSize: 14, maxWidth: "80%" }}>
              Click 'Forgot password' on the login page!
            </div>
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
}
