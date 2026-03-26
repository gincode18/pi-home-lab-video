import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { Background } from "../components/Background";
import { SectionTitle } from "../components/SectionTitle";

const learnings = [
  {
    icon: "🐳",
    title: "Docker Compose & Multi-container Orchestration",
    detail: "Real isolation, real networking, real volume management",
    color: "#22d3ee",
  },
  {
    icon: "🌐",
    title: "How DNS Actually Works",
    detail: "Debugging Pi-hole taught me more than any lecture",
    color: "#a855f7",
  },
  {
    icon: "💾",
    title: "Volume Management & Data Separation",
    detail: "OS on SD, data on HDD — why this matters in production too",
    color: "#4ade80",
  },
  {
    icon: "🔒",
    title: "Zero-Trust Networking",
    detail: "Tailscale's model: never trust the network, always verify identity",
    color: "#f472b6",
  },
  {
    icon: "🛡️",
    title: "Security When Running Real Services",
    detail: "You think differently when it's your own data on the line",
    color: "#fbbf24",
  },
];

export const LearningsScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <Background>
      <AbsoluteFill
        style={{
          display: "flex",
          flexDirection: "row",
          alignItems: "center",
          padding: "60px 120px",
          gap: 80,
        }}
      >
        {/* Left */}
        <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 32 }}>
          <SectionTitle
            label="Chapter 05"
            title="What I Learned"
            subtitle="More practical DevOps than anything I learned in college."
            accentColor="#a855f7"
          />

          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            {learnings.map((item, i) => {
              const progress = spring({
                frame: frame - 20 - i * 15,
                fps,
                config: { damping: 200 },
              });
              const x = interpolate(progress, [0, 1], [-40, 0]);

              return (
                <div
                  key={i}
                  style={{
                    opacity: progress,
                    transform: `translateX(${x}px)`,
                    display: "flex",
                    gap: 16,
                    alignItems: "center",
                    padding: "16px 20px",
                    background: "rgba(255,255,255,0.03)",
                    border: `1px solid ${item.color}20`,
                    borderLeft: `3px solid ${item.color}`,
                    borderRadius: 8,
                  }}
                >
                  <span style={{ fontSize: 28, flexShrink: 0 }}>{item.icon}</span>
                  <div>
                    <div
                      style={{
                        fontSize: 16,
                        fontWeight: 600,
                        color: "#f1f5f9",
                        marginBottom: 4,
                      }}
                    >
                      {item.title}
                    </div>
                    <div style={{ fontSize: 13, color: "#64748b" }}>{item.detail}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right: quote */}
        <div
          style={{
            width: 380,
            flexShrink: 0,
            display: "flex",
            flexDirection: "column",
            gap: 24,
          }}
        >
          <QuoteCard
            text="When you've debugged why your container can't reach the host network at 2am, you understand infrastructure in a way you can't get from tutorials."
            delay={60}
          />
          <DevOpsRecommendation />
        </div>
      </AbsoluteFill>
    </Background>
  );
};

const QuoteCard: React.FC<{ text: string; delay: number }> = ({ text, delay }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const progress = spring({ frame: frame - delay, fps, config: { damping: 200 } });

  return (
    <div
      style={{
        opacity: progress,
        transform: `translateY(${interpolate(progress, [0, 1], [30, 0])}px)`,
        padding: "32px",
        background: "rgba(168,85,247,0.06)",
        border: "1px solid rgba(168,85,247,0.2)",
        borderRadius: 14,
        position: "relative",
      }}
    >
      <div
        style={{
          fontSize: 64,
          color: "#a855f7",
          opacity: 0.3,
          lineHeight: 0.8,
          position: "absolute",
          top: 16,
          left: 20,
          fontFamily: "Georgia, serif",
        }}
      >
        "
      </div>
      <p
        style={{
          margin: 0,
          fontSize: 16,
          color: "#cbd5e1",
          lineHeight: 1.7,
          paddingTop: 20,
          fontStyle: "italic",
        }}
      >
        {text}
      </p>
    </div>
  );
};

const DevOpsRecommendation: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const progress = spring({ frame: frame - 90, fps, config: { damping: 200 } });

  return (
    <div
      style={{
        opacity: progress,
        transform: `translateY(${interpolate(progress, [0, 1], [20, 0])}px)`,
        padding: "20px 24px",
        background: "rgba(34,211,238,0.06)",
        border: "1px solid rgba(34,211,238,0.2)",
        borderRadius: 12,
        textAlign: "center",
      }}
    >
      <div style={{ fontSize: 24, marginBottom: 8 }}>💡</div>
      <div style={{ fontSize: 15, fontWeight: 700, color: "#22d3ee", marginBottom: 8 }}>
        Want to break into DevOps?
      </div>
      <div style={{ fontSize: 14, color: "#94a3b8", lineHeight: 1.6 }}>
        Build a homelab. Not for the resume — for the real understanding.
      </div>
    </div>
  );
};
