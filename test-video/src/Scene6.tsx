import { AbsoluteFill, useCurrentFrame, useVideoConfig, interpolate } from "remotion";
import { AuroraAura, Word, GRADIENT_TEXT } from "./helpers";

const PHRASES = [
  { text: "Hi, how can I help?", flag: "\u{1F1EC}\u{1F1E7}" },
  { text: "\u0928\u092E\u0938\u094D\u0924\u0947, \u092E\u0948\u0902 \u0915\u0948\u0938\u0947 \u092E\u0926\u0926 \u0915\u0930\u0942\u0902?", flag: "\u{1F1EE}\u{1F1F3}" },
  { text: "Hola, \u00BFc\u00F3mo puedo ayudar?", flag: "\u{1F1EA}\u{1F1F8}" },
  { text: "Bonjour, comment puis-je aider?", flag: "\u{1F1EB}\u{1F1F7}" },
];

export default function Scene6() {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const segment = 32;
  const idx = Math.min(PHRASES.length - 1, Math.floor(frame / segment));
  const localFrame = frame - idx * segment;
  const opacity = interpolate(localFrame, [0, 8, segment - 8, segment], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  const flagsShown = interpolate(frame, [100, 130], [0, 4], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  const allFlags = ["\u{1F1EC}\u{1F1E7}", "\u{1F1EE}\u{1F1F3}", "\u{1F1EA}\u{1F1F8}", "\u{1F1EB}\u{1F1F7}", "\u{1F1E9}\u{1F1EA}", "\u{1F1EF}\u{1F1F5}"];

  return (
    <AbsoluteFill>
      <AuroraAura variant="light" frame={frame} fps={fps} />
      <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", flexDirection: "column", gap: 44 }}>
        <div style={{ width: 420, borderRadius: 24, background: "#fff", boxShadow: "0 20px 60px rgba(0,0,0,0.1)", padding: 26, display: "flex", alignItems: "center", gap: 14, minHeight: 60 }}>
          <div style={{ fontSize: 30 }}>{PHRASES[idx].flag}</div>
          <div style={{ opacity, fontFamily: "Inter, sans-serif", fontSize: 17, color: "#222", fontWeight: 500 }}>{PHRASES[idx].text}</div>
        </div>
        <div style={{ display: "flex", gap: 14, flexWrap: "wrap", justifyContent: "center", maxWidth: 700 }}>
          <Word text="Speaks" frame={frame} delay={5} style={{ ...GRADIENT_TEXT, fontSize: 42 }} />
          <Word text="40+" frame={frame} delay={12} style={{ ...GRADIENT_TEXT, fontSize: 42 }} />
          <Word text="languages" frame={frame} delay={19} style={{ ...GRADIENT_TEXT, fontSize: 42 }} />
          <Word text="fluently." frame={frame} delay={26} style={{ ...GRADIENT_TEXT, fontSize: 42 }} />
        </div>
        <div style={{ display: "flex", gap: 12, fontSize: 30 }}>
          {allFlags.map((f, i) => (
            <div
              key={f + i}
              style={{
                opacity: interpolate(flagsShown, [i, i + 1], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
                transform: `translateY(${interpolate(flagsShown, [i, i + 1], [10, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })}px)`,
              }}
            >
              {f}
            </div>
          ))}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
}
