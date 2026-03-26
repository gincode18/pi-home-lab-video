import { AbsoluteFill, Audio, staticFile } from "remotion";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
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

// ─────────────────────────────────────────────────────────────────────────────
// Audio flags
// ─────────────────────────────────────────────────────────────────────────────
const HAS_INTRO_VOICEOVER = true;
const HAS_OUTRO_VOICEOVER = true;

// ─────────────────────────────────────────────────────────────────────────────
// Transition helpers
// ─────────────────────────────────────────────────────────────────────────────
const T = 20;

const fade20 = () =>
  ({ presentation: fade(), timing: linearTiming({ durationInFrames: T }) } as const);

const slideLeft = () =>
  ({
    presentation: slide({ direction: "from-right" }),
    timing: linearTiming({ durationInFrames: T }),
  } as const);

const wipeRight = () =>
  ({
    presentation: wipe({ direction: "from-left" }),
    timing: linearTiming({ durationInFrames: T }),
  } as const);

// ─────────────────────────────────────────────────────────────────────────────
// Duration constants (used in Root.tsx)
// 4 intro scenes: 240+300+360+450 = 1350, minus 3 transitions (3×20=60) = 1290
// 8 outro scenes: 270+270+210+270+270+390+390+300 = 2370, minus 7 transitions (7×20=140) = 2230
// ─────────────────────────────────────────────────────────────────────────────
export const INTRO_DURATION = 1290;
export const OUTRO_DURATION = 2230;

// ─────────────────────────────────────────────────────────────────────────────
// Intro: Hook → Homelab → Hardware → Architecture
// Render this first, then FFmpeg concat with screen-recording.mp4
// ─────────────────────────────────────────────────────────────────────────────
export const PiHomeLabIntro: React.FC = () => {
  return (
    <AbsoluteFill>
      {HAS_INTRO_VOICEOVER && (
        <Audio src={staticFile("voiceover-intro.mp3")} volume={1} />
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
      </TransitionSeries>
    </AbsoluteFill>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// Outro: Jellyfin → Immich → qBittorrent → OpenClaw → Pi-hole → Setup → Learnings → Outro
// Render this separately, then FFmpeg concat after screen-recording.mp4
// ─────────────────────────────────────────────────────────────────────────────
export const PiHomeLabOutro: React.FC = () => {
  return (
    <AbsoluteFill>
      {HAS_OUTRO_VOICEOVER && (
        <Audio src={staticFile("voiceover-outro.mp3")} volume={1} />
      )}

      <TransitionSeries>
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
