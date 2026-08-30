import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import { AuroraAura, Word, popIn } from "./helpers";

export default function Scene1() {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const iconScale = popIn(frame, 60, fps, 20);

  return (
    <AbsoluteFill>
      <AuroraAura variant="dark" frame={frame} fps={fps} />
      <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", flexDirection: "column", gap: 50 }}>
        <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", maxWidth: 900, gap: 14 }}>
          <Word text="Support" frame={frame} delay={5} style={{ color: "#fff", fontFamily: "Inter, sans-serif", fontWeight: 800, fontSize: 54 }} />
          <Word text="is" frame={frame} delay={13} style={{ color: "#fff", fontFamily: "Inter, sans-serif", fontWeight: 800, fontSize: 54 }} />
          <Word text="about" frame={frame} delay={20} style={{ color: "#fff", fontFamily: "Inter, sans-serif", fontWeight: 800, fontSize: 54 }} />
          <Word text="to" frame={frame} delay={27} style={{ color: "#fff", fontFamily: "Inter, sans-serif", fontWeight: 800, fontSize: 54 }} />
          <Word text="change" frame={frame} delay={34} style={{ color: "#fff", fontFamily: "Inter, sans-serif", fontWeight: 800, fontSize: 54 }} />
          <Word text="forever." frame={frame} delay={42} style={{ color: "#fff", fontFamily: "Inter, sans-serif", fontWeight: 800, fontSize: 54 }} />
        </div>
        {frame >= 58 && (
          <div
            style={{
              width: 64,
              height: 64,
              borderRadius: 20,
              background: "linear-gradient(135deg, #3B82F6, #8B5CF6, #EC4899)",
              transform: `scale(${iconScale})`,
              opacity: iconScale,
              boxShadow: "0 0 40px #8B5CF6AA",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <div style={{ display: "flex", gap: 6 }}>
              <div style={{ width: 8, height: 8, borderRadius: "50%", background: "#fff" }} />
              <div style={{ width: 8, height: 8, borderRadius: "50%", background: "#fff" }} />
            </div>
          </div>
        )}
      </AbsoluteFill>
    </AbsoluteFill>
  );
}
