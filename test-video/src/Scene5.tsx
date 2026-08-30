import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import { AuroraAura, Word, GRADIENT_TEXT, PillBadge } from "./helpers";

function ClockIcon({ frame, fps }: { frame: number; fps: number }) {
  const rot = (frame / fps) * 40;
  const isDay = Math.floor(rot / 180) % 2 === 0;
  return (
    <div style={{ width: 100, height: 100, borderRadius: "50%", background: isDay ? "linear-gradient(135deg, #FBBF24, #F59E0B)" : "linear-gradient(135deg, #3B82F6, #1E3A8A)", display: "flex", alignItems: "center", justifyContent: "center", transform: `rotate(${rot}deg)`, boxShadow: "0 10px 30px rgba(0,0,0,0.12)" }}>
      <div style={{ fontSize: 40, transform: `rotate(${-rot}deg)` }}>{isDay ? "\u2600\uFE0F" : "\u{1F319}"}</div>
    </div>
  );
}

export default function Scene5() {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <AbsoluteFill>
      <AuroraAura variant="light" frame={frame} fps={fps} />
      <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", flexDirection: "column", gap: 40 }}>
        <ClockIcon frame={frame} fps={fps} />
        <div style={{ display: "flex", gap: 14, flexWrap: "wrap", justifyContent: "center", maxWidth: 700 }}>
          <Word text="Always" frame={frame} delay={10} style={{ ...GRADIENT_TEXT, fontSize: 44 }} />
          <Word text="on." frame={frame} delay={17} style={{ ...GRADIENT_TEXT, fontSize: 44 }} />
          <Word text="24/7," frame={frame} delay={24} style={{ ...GRADIENT_TEXT, fontSize: 44 }} />
          <Word text="every" frame={frame} delay={31} style={{ ...GRADIENT_TEXT, fontSize: 44 }} />
          <Word text="day." frame={frame} delay={38} style={{ ...GRADIENT_TEXT, fontSize: 44 }} />
        </div>
        <div style={{ display: "flex", gap: 16 }}>
          <PillBadge frame={frame} delay={48} fps={fps}>Mon\u2013Sun</PillBadge>
          <PillBadge frame={frame} delay={54} fps={fps}>No breaks</PillBadge>
          <PillBadge frame={frame} delay={60} fps={fps}>Instant coverage</PillBadge>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
}
