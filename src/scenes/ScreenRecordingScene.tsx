import {
  AbsoluteFill,
  Audio,
  interpolate,
  OffthreadVideo,
  useCurrentFrame,
  useVideoConfig,
  staticFile,
} from "remotion";
import { useState } from "react";

export const ScreenRecordingScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames, fps } = useVideoConfig();
  const [missing] = useState(false);

  // Fade in over first 0.5s, fade out over last 0.5s
  const fadeIn = interpolate(frame, [0, fps * 0.5], [0, 1], {
    extrapolateRight: "clamp",
  });
  const fadeOut = interpolate(
    frame,
    [durationInFrames - fps * 0.5, durationInFrames],
    [1, 0],
    { extrapolateLeft: "clamp" }
  );
  const opacity = Math.min(fadeIn, fadeOut);

  const progress = frame / durationInFrames;

  const labelOpacity = interpolate(frame, [0, fps], [0, 1], {
    extrapolateRight: "clamp",
  });

  if (missing) {
    return (
      <AbsoluteFill
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 20,
          background: "#050508",
          border: "2px dashed rgba(34,211,238,0.3)",
        }}
      >
        <span style={{ fontSize: 64 }}>🎥</span>
        <p
          style={{
            margin: 0,
            fontSize: 28,
            fontWeight: 700,
            color: "#22d3ee",
            fontFamily: "'Courier New', monospace",
          }}
        >
          screen-recording.mp4
        </p>
        <p style={{ margin: 0, fontSize: 18, color: "#64748b" }}>
          Drop your screen recording into{" "}
          <span style={{ color: "#94a3b8" }}>public/screen-recording.mp4</span>
        </p>
      </AbsoluteFill>
    );
  }

  return (
    <AbsoluteFill style={{ background: "#000" }}>
      {/* OffthreadVideo is frame-accurate and doesn't get stuck like <Video> */}
      <OffthreadVideo
        src={staticFile("screen-recording.mp4")}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "contain",
          opacity,
        }}
      />
      {/* OffthreadVideo has no audio in browser preview — add it separately */}
      <Audio src={staticFile("screen-recording.mp4")} volume={1} />

      {/* Top-left recording badge */}
      <div
        style={{
          position: "absolute",
          top: 28,
          left: 36,
          opacity: labelOpacity,
          display: "flex",
          alignItems: "center",
          gap: 10,
          background: "rgba(0,0,0,0.65)",
          padding: "8px 18px",
          borderRadius: 8,
          border: "1px solid rgba(34,211,238,0.3)",
        }}
      >
        <div
          style={{
            width: 8,
            height: 8,
            borderRadius: "50%",
            background: "#f87171",
            boxShadow: `0 0 ${6 + Math.sin(frame / 8) * 4}px #f87171`,
          }}
        />
        <span
          style={{
            fontSize: 13,
            color: "#f1f5f9",
            fontFamily: "'Courier New', monospace",
            letterSpacing: "0.06em",
          }}
        >
          LIVE DEMO — Full Setup Walkthrough
        </span>
      </div>

      {/* Bottom progress bar */}
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          height: 3,
          background: "rgba(255,255,255,0.08)",
        }}
      >
        <div
          style={{
            height: "100%",
            width: `${progress * 100}%`,
            background: "linear-gradient(90deg, #22d3ee, #a855f7)",
            boxShadow: "0 0 8px rgba(34,211,238,0.5)",
          }}
        />
      </div>
    </AbsoluteFill>
  );
};
