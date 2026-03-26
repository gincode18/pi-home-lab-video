import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

interface ServiceCardProps {
  icon: string;
  name: string;
  tagline: string;
  features: string[];
  accentColor: string;
  delay?: number;
  index?: number;
}

export const ServiceCard: React.FC<ServiceCardProps> = ({
  icon,
  name,
  tagline,
  features,
  accentColor,
  delay = 0,
  index = 0,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const progress = spring({
    frame: frame - delay,
    fps,
    config: { damping: 200 },
  });

  const y = interpolate(progress, [0, 1], [40, 0]);
  const opacity = interpolate(progress, [0, 1], [0, 1]);

  return (
    <div
      style={{
        opacity,
        transform: `translateY(${y}px)`,
        background: "rgba(255,255,255,0.04)",
        border: `1px solid ${accentColor}30`,
        borderLeft: `3px solid ${accentColor}`,
        borderRadius: 12,
        padding: "24px 28px",
        display: "flex",
        flexDirection: "column",
        gap: 12,
        boxShadow: `0 0 30px ${accentColor}10`,
        flex: 1,
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
        <span style={{ fontSize: 36 }}>{icon}</span>
        <div>
          <div
            style={{
              fontSize: 22,
              fontWeight: 700,
              color: "#f1f5f9",
            }}
          >
            {name}
          </div>
          <div
            style={{
              fontSize: 13,
              color: accentColor,
              fontWeight: 600,
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              fontFamily: "'Courier New', monospace",
            }}
          >
            {tagline}
          </div>
        </div>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        {features.map((feature, i) => {
          const featureProgress = spring({
            frame: frame - delay - 10 - i * 8,
            fps,
            config: { damping: 200 },
          });
          return (
            <div
              key={i}
              style={{
                display: "flex",
                alignItems: "flex-start",
                gap: 10,
                opacity: featureProgress,
                transform: `translateX(${interpolate(featureProgress, [0, 1], [-10, 0])}px)`,
              }}
            >
              <span style={{ color: accentColor, fontSize: 14, marginTop: 2, flexShrink: 0 }}>▸</span>
              <span style={{ fontSize: 15, color: "#cbd5e1", lineHeight: 1.5 }}>{feature}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
};
