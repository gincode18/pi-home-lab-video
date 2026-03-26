import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { TransitionSeries, linearTiming, springTiming } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { slide } from "@remotion/transitions/slide";
import { wipe } from "@remotion/transitions/wipe";
import { HookScene } from "./scenes/HookScene";
import { HomelabScene } from "./scenes/HomelabScene";
import { HardwareScene } from "./scenes/HardwareScene";
import { ArchitectureScene } from "./scenes/ArchitectureScene";
import {
  JellyfinScene,
  ImmichScene,
  QBittorrentScene,
  OpenClawScene,
  PiholeTailscaleScene,
} from "./scenes/ServicesScene";
import { SetupScene } from "./scenes/SetupScene";
import { LearningsScene } from "./scenes/LearningsScene";
import { OutroScene } from "./scenes/OutroScene";
import { ScreenRecordingScene } from "./scenes/ScreenRecordingScene";

// ─────────────────────────────────────────────────────────────────────────────
// Audio flags — set to true once you have the file in public/
// ─────────────────────────────────────────────────────────────────────────────
const HAS_INTRO_VOICEOVER = true;  // public/voiceover-intro.mp3
const HAS_OUTRO_VOICEOVER = false; // public/voiceover-outro.mp3 (record this later)

// ─────────────────────────────────────────────────────────────────────────────
// Props — screenRecordingFrames is auto-detected via calculateMetadata in Root.tsx
// ─────────────────────────────────────────────────────────────────────────────
export type PiHomeLabProps = {
  screenRecordingFrames: number;
};

// ─────────────────────────────────────────────────────────────────────────────
// Transition helpers
// ─────────────────────────────────────────────────────────────────────────────
const T = 20;

const fade20 = () =>
  ({ presentation: fade(), timing: linearTiming({ durationInFrames: T }) } as const);

const slideLeft = () =>
  ({
    presentation: slide({ direction: "from-right" }),
    timing: springTiming({ config: { damping: 200 }, durationInFrames: T }),
  } as const);

const wipeRight = () =>
  ({
    presentation: wipe({ direction: "from-left" }),
    timing: linearTiming({ durationInFrames: T }),
  } as const);

// ─────────────────────────────────────────────────────────────────────────────
// Animated duration before the screen recording scene (Hook → Architecture)
// Each scene contributes (duration − T) to the timeline; last scene (Architecture)
// contributes its full 450 frames because the transition overlaps INTO the
// screen recording, not into another animated scene.
// ─────────────────────────────────────────────────────────────────────────────
export const ANIMATED_BASE = 3480; // all animated scenes (3720) minus 12 transitions (240)

// Start of screen recording in composition time
// = (240-T) + (300-T) + (360-T) + (450-T) = 220+280+340+430 = 1270
const SCREEN_RECORDING_START = (240 - T) + (300 - T) + (360 - T) + (450 - T);

// ─────────────────────────────────────────────────────────────────────────────
// Composition
// ─────────────────────────────────────────────────────────────────────────────
export const PiHomeLab: React.FC<PiHomeLabProps> = ({ screenRecordingFrames }) => {
  // Voiceover outro starts when Jellyfin begins — right after the screen recording fades out
  const outroStart = SCREEN_RECORDING_START + screenRecordingFrames - T;

  return (
    <AbsoluteFill>
      {/* ── Intro voiceover — plays during Hook → Architecture ── */}
      {HAS_INTRO_VOICEOVER && (
        <Sequence from={0} durationInFrames={SCREEN_RECORDING_START} layout="none">
          <Audio src={staticFile("voiceover-intro.mp3")} volume={1} />
        </Sequence>
      )}

      {/* ── Outro voiceover — plays during service cards → Outro ──
          Set HAS_OUTRO_VOICEOVER = true once public/voiceover-outro.mp3 is recorded */}
      {HAS_OUTRO_VOICEOVER && (
        <Sequence from={outroStart} layout="none">
          <Audio src={staticFile("voiceover-outro.mp3")} volume={1} />
        </Sequence>
      )}

      <TransitionSeries>
        {/* 01 Hook — 8s = 240 frames */}
        <TransitionSeries.Sequence durationInFrames={240}>
          <HookScene />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition {...fade20()} />

        {/* 02 What is a Homelab — 10s = 300 frames */}
        <TransitionSeries.Sequence durationInFrames={300}>
          <HomelabScene />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition {...slideLeft()} />

        {/* 03 Hardware Tour — 12s = 360 frames */}
        <TransitionSeries.Sequence durationInFrames={360}>
          <HardwareScene />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition {...fade20()} />

        {/* 04 Architecture — 15s = 450 frames */}
        <TransitionSeries.Sequence durationInFrames={450}>
          <ArchitectureScene />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition {...fade20()} />

        {/* 05 Screen Recording — plays at exact video duration, audio from the file */}
        <TransitionSeries.Sequence durationInFrames={screenRecordingFrames}>
          <ScreenRecordingScene />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition {...fade20()} />

        {/* 06 Jellyfin — 9s = 270 frames */}
        <TransitionSeries.Sequence durationInFrames={270}>
          <JellyfinScene />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition {...slideLeft()} />

        {/* 07 Immich — 9s = 270 frames */}
        <TransitionSeries.Sequence durationInFrames={270}>
          <ImmichScene />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition {...slideLeft()} />

        {/* 08 qBittorrent — 7s = 210 frames */}
        <TransitionSeries.Sequence durationInFrames={210}>
          <QBittorrentScene />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition {...slideLeft()} />

        {/* 09 OpenClaw AI — 9s = 270 frames */}
        <TransitionSeries.Sequence durationInFrames={270}>
          <OpenClawScene />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition {...wipeRight()} />

        {/* 10 Pi-hole + Tailscale — 9s = 270 frames */}
        <TransitionSeries.Sequence durationInFrames={270}>
          <PiholeTailscaleScene />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition {...fade20()} />

        {/* 11 Setup — 13s = 390 frames */}
        <TransitionSeries.Sequence durationInFrames={390}>
          <SetupScene />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition {...slideLeft()} />

        {/* 12 Learnings — 13s = 390 frames */}
        <TransitionSeries.Sequence durationInFrames={390}>
          <LearningsScene />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition {...fade20()} />

        {/* 13 Outro — 10s = 300 frames */}
        <TransitionSeries.Sequence durationInFrames={300}>
          <OutroScene />
        </TransitionSeries.Sequence>
      </TransitionSeries>
    </AbsoluteFill>
  );
};
