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

const TRANSITION_FRAMES = 20;

const fade20 = () =>
  ({ presentation: fade(), timing: linearTiming({ durationInFrames: TRANSITION_FRAMES }) } as const);

const slideLeft = () =>
  ({
    presentation: slide({ direction: "from-right" }),
    timing: springTiming({ config: { damping: 200 }, durationInFrames: TRANSITION_FRAMES }),
  } as const);

const wipeRight = () =>
  ({
    presentation: wipe({ direction: "from-left" }),
    timing: linearTiming({ durationInFrames: TRANSITION_FRAMES }),
  } as const);

export const PiHomeLab: React.FC = () => {
  return (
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
      <TransitionSeries.Transition {...wipeRight()} />

      {/* 05 Jellyfin — 9s = 270 frames */}
      <TransitionSeries.Sequence durationInFrames={270}>
        <JellyfinScene />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition {...slideLeft()} />

      {/* 06 Immich — 9s = 270 frames */}
      <TransitionSeries.Sequence durationInFrames={270}>
        <ImmichScene />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition {...slideLeft()} />

      {/* 07 qBittorrent — 7s = 210 frames */}
      <TransitionSeries.Sequence durationInFrames={210}>
        <QBittorrentScene />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition {...slideLeft()} />

      {/* 08 OpenClaw AI — 9s = 270 frames */}
      <TransitionSeries.Sequence durationInFrames={270}>
        <OpenClawScene />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition {...wipeRight()} />

      {/* 09 Pi-hole + Tailscale — 9s = 270 frames */}
      <TransitionSeries.Sequence durationInFrames={270}>
        <PiholeTailscaleScene />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition {...fade20()} />

      {/* 10 Setup — 13s = 390 frames */}
      <TransitionSeries.Sequence durationInFrames={390}>
        <SetupScene />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition {...slideLeft()} />

      {/* 11 Learnings — 13s = 390 frames */}
      <TransitionSeries.Sequence durationInFrames={390}>
        <LearningsScene />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition {...fade20()} />

      {/* 12 Outro — 10s = 300 frames */}
      <TransitionSeries.Sequence durationInFrames={300}>
        <OutroScene />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  );
};

// Total duration without transitions:
// 240+300+360+450+270+270+210+270+270+390+390+300 = 3720 frames
// Minus 11 transitions × 20 frames = 220
// Net: 3500 frames ≈ 116.7s ≈ 1 min 57s
export const COMPOSITION_DURATION = 3720 - 11 * TRANSITION_FRAMES; // 3500
