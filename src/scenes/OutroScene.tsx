import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { Background } from "../components/Background";

const comingNext = [
  { icon: "☁️", name: "Nextcloud", desc: "Self-hosted Dropbox" },
  { icon: "🔄", name: "n8n", desc: "Automation workflows" },
  { icon: "🔀", name: "Reverse Proxy", desc: "Nginx / Traefik" },
];

export const OutroScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleProgress = spring({ frame, fps, config: { damping: 200 } });
  const subProgress = spring({ frame: frame - 15, fps, config: { damping: 200 } });

  return (
    <Background>
      <AbsoluteFill
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          padding: "0 120px",
          gap: 0,
          textAlign: "center",
        }}
      >
        {/* Thanks heading */}
        <div
          style={{
            opacity: titleProgress,
            transform: `translateY(${interpolate(titleProgress, [0, 1], [40, 0])}px)`,
            marginBottom: 12,
          }}
        >
          <h1
            style={{
              margin: 0,
              fontSize: 72,
              fontWeight: 900,
              background: "linear-gradient(135deg, #22d3ee, #a855f7)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              letterSpacing: "-0.03em",
            }}
          >
            That's the Pi Homelab
          </h1>
        </div>

        <div
          style={{
            opacity: subProgress,
            transform: `translateY(${interpolate(subProgress, [0, 1], [20, 0])}px)`,
            marginBottom: 48,
          }}
        >
          <p style={{ margin: 0, fontSize: 22, color: "#94a3b8" }}>
            $80 hardware. Zero subscriptions. Full control.
          </p>
        </div>

        {/* GitHub CTA */}
        <GitHubCard />

        {/* Coming next */}
        <ComingNext />

        {/* Subscribe */}
        <SubscribeBadge />
      </AbsoluteFill>
    </Background>
  );
};

const GitHubCard: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const progress = spring({ frame: frame - 25, fps, config: { damping: 200 } });

  return (
    <div
      style={{
        opacity: progress,
        transform: `scale(${interpolate(progress, [0, 1], [0.9, 1])})`,
        display: "flex",
        alignItems: "center",
        gap: 16,
        padding: "20px 32px",
        background: "rgba(255,255,255,0.05)",
        border: "1px solid rgba(255,255,255,0.15)",
        borderRadius: 14,
        marginBottom: 40,
      }}
    >
      <span style={{ fontSize: 32 }}>📁</span>
      <div style={{ textAlign: "left" }}>
        <div style={{ fontSize: 16, color: "#f1f5f9", fontWeight: 700 }}>
          All setup guides + Docker Compose files
        </div>
        <div
          style={{
            fontSize: 14,
            color: "#22d3ee",
            fontFamily: "'Courier New', monospace",
            marginTop: 4,
          }}
        >
          github.com/gincode18/pi-home-lab
        </div>
      </div>
      <div
        style={{
          marginLeft: "auto",
          padding: "8px 18px",
          background: "rgba(34,211,238,0.15)",
          border: "1px solid rgba(34,211,238,0.4)",
          borderRadius: 8,
          fontSize: 14,
          color: "#22d3ee",
          fontWeight: 600,
        }}
      >
        Link in desc ↓
      </div>
    </div>
  );
};

const ComingNext: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const labelProgress = spring({ frame: frame - 40, fps, config: { damping: 200 } });

  return (
    <div style={{ marginBottom: 36, width: "100%" }}>
      <div
        style={{
          opacity: labelProgress,
          fontSize: 13,
          color: "#64748b",
          letterSpacing: "0.15em",
          textTransform: "uppercase",
          fontFamily: "'Courier New', monospace",
          marginBottom: 16,
        }}
      >
        Coming Next
      </div>
      <div style={{ display: "flex", gap: 16, justifyContent: "center" }}>
        {comingNext.map((item, i) => {
          const progress = spring({ frame: frame - 50 - i * 12, fps, config: { damping: 200 } });
          return (
            <div
              key={i}
              style={{
                opacity: progress,
                transform: `translateY(${interpolate(progress, [0, 1], [20, 0])}px)`,
                padding: "16px 24px",
                background: "rgba(255,255,255,0.04)",
                border: "1px solid rgba(255,255,255,0.1)",
                borderRadius: 10,
                textAlign: "center",
                minWidth: 160,
              }}
            >
              <div style={{ fontSize: 28, marginBottom: 8 }}>{item.icon}</div>
              <div style={{ fontSize: 15, fontWeight: 700, color: "#f1f5f9" }}>{item.name}</div>
              <div style={{ fontSize: 12, color: "#64748b", marginTop: 4 }}>{item.desc}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

const SubscribeBadge: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const progress = spring({ frame: frame - 80, fps, config: { damping: 14, stiffness: 120 } });

  return (
    <div
      style={{
        opacity: progress,
        transform: `scale(${interpolate(progress, [0, 1], [0.8, 1])})`,
        display: "flex",
        alignItems: "center",
        gap: 12,
        padding: "16px 28px",
        background: "linear-gradient(135deg, rgba(34,211,238,0.15), rgba(168,85,247,0.15))",
        border: "1px solid rgba(34,211,238,0.3)",
        borderRadius: 50,
        boxShadow: "0 0 30px rgba(34,211,238,0.15)",
      }}
    >
      <span style={{ fontSize: 22 }}>🔔</span>
      <span style={{ fontSize: 17, fontWeight: 700, color: "#f1f5f9" }}>
        Subscribe for more homelab content
      </span>
    </div>
  );
};
