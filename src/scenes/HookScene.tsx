import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { Background } from "../components/Background";

const services = [
  { icon: "🎬", label: "Netflix replacement" },
  { icon: "📷", label: "Google Photos replacement" },
  { icon: "🤖", label: "AI Assistant" },
  { icon: "🔒", label: "Private VPN" },
  { icon: "🛡️", label: "Network Ad Blocker" },
];

const StatBadge: React.FC<{ value: string; label: string; delay: number; color: string }> = ({
  value,
  label,
  delay,
  color,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const progress = spring({ frame: frame - delay, fps, config: { damping: 200 } });
  return (
    <div
      style={{
        opacity: progress,
        transform: `scale(${interpolate(progress, [0, 1], [0.7, 1])})`,
        background: "rgba(255,255,255,0.04)",
        border: `1px solid ${color}40`,
        borderRadius: 10,
        padding: "12px 20px",
        textAlign: "center",
        minWidth: 140,
      }}
    >
      <div style={{ fontSize: 28, fontWeight: 800, color }}>{value}</div>
      <div style={{ fontSize: 13, color: "#94a3b8", marginTop: 4 }}>{label}</div>
    </div>
  );
};

export const HookScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Title words animate in
  const titleProgress = spring({ frame, fps, config: { damping: 200 } });
  const subtitleProgress = spring({ frame: frame - 12, fps, config: { damping: 200 } });
  const taglineProgress = spring({ frame: frame - 22, fps, config: { damping: 200 } });

  const titleY = interpolate(titleProgress, [0, 1], [50, 0]);
  const subtitleY = interpolate(subtitleProgress, [0, 1], [30, 0]);

  // Glowing "$80" counter
  const priceProgress = spring({ frame: frame - 30, fps, config: { damping: 14, stiffness: 120 } });
  const priceScale = interpolate(priceProgress, [0, 1], [0.5, 1]);

  return (
    <Background>
      <AbsoluteFill
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "flex-start",
          padding: "0 120px",
          gap: 0,
        }}
      >
        {/* Label */}
        <div
          style={{
            opacity: titleProgress,
            display: "flex",
            alignItems: "center",
            gap: 12,
            marginBottom: 24,
          }}
        >
          <div style={{ width: 32, height: 2, background: "#22d3ee", borderRadius: 2 }} />
          <span
            style={{
              fontSize: 14,
              fontWeight: 700,
              letterSpacing: "0.18em",
              textTransform: "uppercase",
              color: "#22d3ee",
              fontFamily: "'Courier New', monospace",
            }}
          >
            Pi Home Lab
          </span>
        </div>

        {/* Main title */}
        <div
          style={{
            opacity: titleProgress,
            transform: `translateY(${titleY}px)`,
            marginBottom: 12,
          }}
        >
          <h1
            style={{
              margin: 0,
              fontSize: 96,
              fontWeight: 900,
              color: "#f1f5f9",
              lineHeight: 1.0,
              letterSpacing: "-0.03em",
            }}
          >
            I Built My Own
          </h1>
        </div>

        <div
          style={{
            opacity: subtitleProgress,
            transform: `translateY(${subtitleY}px)`,
            marginBottom: 32,
          }}
        >
          <h1
            style={{
              margin: 0,
              fontSize: 96,
              fontWeight: 900,
              lineHeight: 1.0,
              letterSpacing: "-0.03em",
              background: "linear-gradient(135deg, #22d3ee, #a855f7)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            AI Powered Homelab
          </h1>
        </div>

        {/* Tagline */}
        <div
          style={{
            opacity: taglineProgress,
            marginBottom: 48,
          }}
        >
          <p
            style={{
              margin: 0,
              fontSize: 28,
              color: "#94a3b8",
              fontWeight: 400,
            }}
          >
            on a single-board computer — no subscriptions, no data leaks
          </p>
        </div>

        {/* Services row */}
        <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
          {services.map((service, i) => {
            const sp = spring({ frame: frame - 40 - i * 10, fps, config: { damping: 200 } });
            return (
              <div
                key={i}
                style={{
                  opacity: sp,
                  transform: `translateY(${interpolate(sp, [0, 1], [20, 0])}px)`,
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                  background: "rgba(255,255,255,0.05)",
                  border: "1px solid rgba(255,255,255,0.1)",
                  borderRadius: 8,
                  padding: "10px 16px",
                }}
              >
                <span style={{ fontSize: 18 }}>{service.icon}</span>
                <span style={{ fontSize: 14, color: "#cbd5e1" }}>{service.label}</span>
              </div>
            );
          })}
        </div>

        {/* $80 badge — top right */}
        <div
          style={{
            position: "absolute",
            right: 120,
            top: "50%",
            transform: `translateY(-50%) scale(${priceScale})`,
            opacity: priceProgress,
            textAlign: "center",
          }}
        >
          <div
            style={{
              fontSize: 120,
              fontWeight: 900,
              color: "#22d3ee",
              lineHeight: 1,
              textShadow: "0 0 60px rgba(34,211,238,0.5)",
              letterSpacing: "-0.04em",
            }}
          >
            $80
          </div>
          <div style={{ fontSize: 20, color: "#94a3b8", marginTop: 8 }}>total hardware cost</div>
        </div>
      </AbsoluteFill>
    </Background>
  );
};
