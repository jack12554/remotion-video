import { interpolate, spring } from "remotion";

export const BLUE = "#3B82F6";
export const PURPLE = "#8B5CF6";
export const PINK = "#EC4899";
export const CREAM = "#FAF9F7";
export const NAVY = "#0B0E1A";

export const GRADIENT_TEXT: React.CSSProperties = {
  fontFamily: "'Inter', 'Helvetica Neue', Arial, sans-serif",
  fontWeight: 800,
  background: `linear-gradient(90deg, ${BLUE}, ${PURPLE}, ${PINK})`,
  WebkitBackgroundClip: "text",
  backgroundClip: "text",
  color: "transparent",
};

export function fadeIn(frame: number, delay: number, dur = 15) {
  return interpolate(frame - delay, [0, dur], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
}

export function slideUp(frame: number, delay: number, dur = 15, dist = 30) {
  const p = interpolate(frame - delay, [0, dur], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  return dist * (1 - p);
}

export function popIn(frame: number, delay: number, fps: number, dur = 15) {
  const s = spring({ fps, frame: frame - delay, config: { damping: 14, stiffness: 130, mass: 0.6 }, durationInFrames: dur });
  return Math.max(0, Math.min(1, s));
}

export function Word({
  text,
  frame,
  delay,
  style,
}: {
  text: string;
  frame: number;
  delay: number;
  style: React.CSSProperties;
}) {
  const opacity = fadeIn(frame, delay, 10);
  const ty = slideUp(frame, delay, 12, 16);
  if (frame < delay) return null;
  return (
    <span style={{ display: "inline-block", opacity, transform: `translateY(${ty}px)`, ...style }}>
      {text}
    </span>
  );
}

export function AuroraAura({
  variant = "light",
  frame,
  fps,
}: {
  variant?: "light" | "dark";
  frame: number;
  fps: number;
}) {
  const t = frame / fps;
  const x1 = 80 + Math.sin(t * 0.5) * 8;
  const y1 = 10 + Math.cos(t * 0.4) * 6;
  const x2 = 5 + Math.cos(t * 0.35) * 6;
  const y2 = 85 + Math.sin(t * 0.45) * 6;
  const bg = variant === "dark" ? NAVY : CREAM;

  return (
    <div style={{ position: "absolute", inset: 0, backgroundColor: bg, overflow: "hidden" }}>
      <div style={{ position: "absolute", inset: 0, filter: "blur(70px)", opacity: variant === "dark" ? 0.55 : 0.5 }}>
        <div
          style={{
            position: "absolute",
            left: `${x1}%`,
            top: `${y1}%`,
            width: "55%",
            height: "55%",
            borderRadius: "50%",
            background: `radial-gradient(circle, ${BLUE}AA 0%, ${BLUE}00 70%)`,
          }}
        />
        <div
          style={{
            position: "absolute",
            left: `${x2}%`,
            top: `${y2}%`,
            width: "50%",
            height: "50%",
            borderRadius: "50%",
            background: `radial-gradient(circle, ${PINK}AA 0%, ${PINK}00 70%)`,
          }}
        />
        <div
          style={{
            position: "absolute",
            left: "40%",
            top: "35%",
            width: "40%",
            height: "40%",
            borderRadius: "50%",
            background: `radial-gradient(circle, ${PURPLE}99 0%, ${PURPLE}00 70%)`,
          }}
        />
      </div>
    </div>
  );
}

export function ChatbotMark({ size = 120, frame = 0, fps = 30 }: { size?: number; frame?: number; fps?: number }) {
  const pulse = 1 + Math.sin((frame / fps) * 2.4) * 0.03;
  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: size * 0.32,
        background: `linear-gradient(135deg, ${BLUE}, ${PURPLE}, ${PINK})`,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        boxShadow: `0 10px 40px ${PURPLE}55`,
        transform: `scale(${pulse})`,
        position: "relative",
      }}
    >
      <div
        style={{
          position: "absolute",
          bottom: -size * 0.08,
          left: "50%",
          transform: "translateX(-50%)",
          width: 0,
          height: 0,
          borderLeft: `${size * 0.09}px solid transparent`,
          borderRight: `${size * 0.09}px solid transparent`,
          borderTop: `${size * 0.12}px solid ${PURPLE}`,
        }}
      />
      <div style={{ display: "flex", gap: size * 0.1 }}>
        <div style={{ width: size * 0.13, height: size * 0.13, borderRadius: "50%", background: "#fff" }} />
        <div style={{ width: size * 0.13, height: size * 0.13, borderRadius: "50%", background: "#fff" }} />
      </div>
    </div>
  );
}

export function PillBadge({ children, frame, delay, fps }: { children: React.ReactNode; frame: number; delay: number; fps: number }) {
  const s = popIn(frame, delay, fps, 14);
  if (frame < delay) return null;
  return (
    <div
      style={{
        transform: `scale(${s})`,
        opacity: s,
        padding: "8px 20px",
        borderRadius: 999,
        background: "#fff",
        boxShadow: "0 4px 16px rgba(0,0,0,0.08)",
        fontFamily: "'Inter', sans-serif",
        fontWeight: 700,
        fontSize: 15,
        color: "#333",
        display: "inline-block",
      }}
    >
      {children}
    </div>
  );
}

export function GlowRing({ frame, fps, size, delay }: { frame: number; fps: number; size: number; delay: number }) {
  const s = popIn(frame, delay, fps, 20);
  const pulse = 1 + Math.sin((frame / fps) * 3) * 0.015;
  return (
    <div
      style={{
        position: "absolute",
        width: size * s * pulse,
        height: size * 0.55 * s * pulse,
        borderRadius: 999,
        border: `2px solid ${PURPLE}55`,
        opacity: s * 0.6,
        boxShadow: `0 0 24px ${PURPLE}33`,
      }}
    />
  );
}
