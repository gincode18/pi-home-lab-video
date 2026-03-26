import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

interface SectionTitleProps {
  label: string;
  title: string;
  subtitle?: string;
  accentColor?: string;
}

export const SectionTitle: React.FC<SectionTitleProps> = ({
  label,
  title,
  subtitle,
  accentColor = "#22d3ee",
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const labelProgress = spring({ frame, fps, config: { damping: 200 } });
  const titleProgress = spring({
    frame: frame - 8,
    fps,
    config: { damping: 200 },
  });
  const subtitleProgress = spring({
    frame: frame - 18,
    fps,
    config: { damping: 200 },
  });

  const labelY = interpolate(labelProgress, [0, 1], [20, 0]);
  const titleY = interpolate(titleProgress, [0, 1], [30, 0]);
  const subtitleY = interpolate(subtitleProgress, [0, 1], [20, 0]);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
      <div
        style={{
          opacity: labelProgress,
          transform: `translateY(${labelY}px)`,
          display: "flex",
          alignItems: "center",
          gap: 12,
        }}
      >
        <div
          style={{
            width: 32,
            height: 2,
            background: accentColor,
            borderRadius: 2,
          }}
        />
        <span
          style={{
            fontSize: 14,
            fontWeight: 700,
            letterSpacing: "0.15em",
            textTransform: "uppercase",
            color: accentColor,
            fontFamily: "'Courier New', monospace",
          }}
        >
          {label}
        </span>
      </div>
      <h2
        style={{
          margin: 0,
          fontSize: 64,
          fontWeight: 800,
          color: "#f1f5f9",
          lineHeight: 1.1,
          opacity: titleProgress,
          transform: `translateY(${titleY}px)`,
          letterSpacing: "-0.02em",
        }}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          style={{
            margin: 0,
            fontSize: 22,
            color: "#94a3b8",
            opacity: subtitleProgress,
            transform: `translateY(${subtitleY}px)`,
            lineHeight: 1.5,
          }}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
};
