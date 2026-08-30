import { AbsoluteFill, Sequence } from "remotion";
import Scene1 from "./Scene1";
import Scene2 from "./Scene2";
import Scene3 from "./Scene3";
import Scene4 from "./Scene4";
import Scene5 from "./Scene5";
import Scene6 from "./Scene6";
import Scene7 from "./Scene7";
import Scene8 from "./Scene8";
import Scene9 from "./Scene9";
import Scene10 from "./Scene10";

// fps = 30
// Scene1: 0-5s   (0-150)    Hook/Intro
// Scene2: 5-10s  (150-300)  Product Reveal
// Scene3: 10-16s (300-480)  UI Mockup Introduction
// Scene4: 16-22s (480-660)  Feature 1: Instant Replies
// Scene5: 22-28s (660-840)  Feature 2: 24/7 Availability
// Scene6: 28-34s (840-1020) Feature 3: Multi-language Support
// Scene7: 34-40s (1020-1200) Feature 4: Smart Automation & Integrations
// Scene8: 40-45s (1200-1350) Feature 5: Analytics Dashboard
// Scene9: 45-48s (1350-1440) Social Proof / Stats
// Scene10: 48-50s (1440-1500) CTA / Logo Outro

export default function Video() {
  return (
    <AbsoluteFill style={{ backgroundColor: "#FAF9F7" }}>
      <Sequence from={0} durationInFrames={150}><Scene1 /></Sequence>
      <Sequence from={150} durationInFrames={150}><Scene2 /></Sequence>
      <Sequence from={300} durationInFrames={180}><Scene3 /></Sequence>
      <Sequence from={480} durationInFrames={180}><Scene4 /></Sequence>
      <Sequence from={660} durationInFrames={180}><Scene5 /></Sequence>
      <Sequence from={840} durationInFrames={180}><Scene6 /></Sequence>
      <Sequence from={1020} durationInFrames={180}><Scene7 /></Sequence>
      <Sequence from={1200} durationInFrames={150}><Scene8 /></Sequence>
      <Sequence from={1350} durationInFrames={90}><Scene9 /></Sequence>
      <Sequence from={1440} durationInFrames={60}><Scene10 /></Sequence>
    </AbsoluteFill>
  );
}
