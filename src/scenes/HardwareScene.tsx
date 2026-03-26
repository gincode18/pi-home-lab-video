import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { Background } from "../components/Background";
import { SectionTitle } from "../components/SectionTitle";

const specs = [
  {
    icon: "🖥️",
    name: "Raspberry Pi 5",
    value: "Latest Model",
    detail: "ARM Cortex-A76 processor",
    color: "#22d3ee",
  },
  {
    icon: "🧠",
    name: "RAM",
    value: "8 GB",
    detail: "LPDDR4X — enough for Docker + services",
    color: "#a855f7",
  },
  {
    icon: "🗃️",
    name: "Boot Drive",
    value: "57 GB SD Card",
    detail: "OS + config only — protects SD from heavy writes",
    color: "#fbbf24",
  },
  {
    icon: "💾",
    name: "Data Storage",
    value: "1.8 TB HDD",
    detail: "External — all media, photos, Docker volumes",
    color: "#4ade80",
  },
  {
    icon: "🔌",
    name: "Networking",
    value: "Ethernet",
    detail: "Always wired — never WiFi for a server",
    color: "#f472b6",
  },
];

const HardwareCard: React.FC<(typeof specs)[0] & { delay: number }> = ({
  icon,
  name,
  value,
  detail,
  color,
  delay,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const progress = spring({ frame: frame - delay, fps, config: { damping: 200 } });
  const y = interpolate(progress, [0, 1], [40, 0]);

  return (
    <div
      style={{
        opacity: progress,
        transform: `translateY(${y}px)`,
        display: "flex",
        alignItems: "center",
        gap: 20,
        padding: "20px 24px",
        background: "rgba(255,255,255,0.04)",
        border: `1px solid ${color}25`,
        borderLeft: `4px solid ${color}`,
        borderRadius: 10,
        boxShadow: `0 0 20px ${color}08`,
      }}
    >
      <span style={{ fontSize: 36, flexShrink: 0 }}>{icon}</span>
      <div style={{ flex: 1 }}>
        <div style={{ fontSize: 13, color: "#64748b", textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 4 }}>
          {name}
        </div>
        <div style={{ fontSize: 22, fontWeight: 700, color: "#f1f5f9" }}>{value}</div>
        <div style={{ fontSize: 14, color: "#94a3b8", marginTop: 4 }}>{detail}</div>
      </div>
      <div
        style={{
          width: 10,
          height: 10,
          borderRadius: "50%",
          background: color,
          boxShadow: `0 0 8px ${color}`,
          flexShrink: 0,
        }}
      />
    </div>
  );
};

export const HardwareScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Total cost badge
  const costProgress = spring({ frame: frame - 60, fps, config: { damping: 14, stiffness: 120 } });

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
            label="Chapter 02"
            title="Hardware Tour"
            subtitle="Minimal footprint. Maximum uptime."
            accentColor="#22d3ee"
          />

          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            {specs.map((spec, i) => (
              <HardwareCard key={i} {...spec} delay={20 + i * 15} />
            ))}
          </div>
        </div>

        {/* Right: Total cost callout */}
        <div
          style={{
            width: 320,
            flexShrink: 0,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 16,
          }}
        >
          <div
            style={{
              opacity: costProgress,
              transform: `scale(${interpolate(costProgress, [0, 1], [0.7, 1])})`,
              textAlign: "center",
              padding: "40px 50px",
              background: "rgba(34,211,238,0.06)",
              border: "1px solid rgba(34,211,238,0.3)",
              borderRadius: 20,
              boxShadow: "0 0 60px rgba(34,211,238,0.15)",
            }}
          >
            <div style={{ fontSize: 14, color: "#22d3ee", letterSpacing: "0.15em", marginBottom: 8, fontFamily: "'Courier New', monospace" }}>
              TOTAL COST
            </div>
            <div
              style={{
                fontSize: 90,
                fontWeight: 900,
                color: "#22d3ee",
                lineHeight: 1,
                textShadow: "0 0 40px rgba(34,211,238,0.6)",
                letterSpacing: "-0.03em",
              }}
            >
              ~$80
            </div>
            <div style={{ fontSize: 16, color: "#94a3b8", marginTop: 12 }}>one-time purchase</div>
            <div
              style={{
                marginTop: 16,
                padding: "8px 16px",
                background: "rgba(74,222,128,0.1)",
                border: "1px solid rgba(74,222,128,0.2)",
                borderRadius: 6,
                fontSize: 13,
                color: "#4ade80",
              }}
            >
              vs. $100+/yr for cloud services
            </div>
          </div>

          {/* Power usage callout */}
          <div
            style={{
              opacity: costProgress,
              textAlign: "center",
              padding: "20px 30px",
              background: "rgba(168,85,247,0.06)",
              border: "1px solid rgba(168,85,247,0.2)",
              borderRadius: 12,
              width: "100%",
            }}
          >
            <div style={{ fontSize: 32, fontWeight: 800, color: "#a855f7" }}>~5W</div>
            <div style={{ fontSize: 14, color: "#94a3b8", marginTop: 4 }}>average power draw</div>
            <div style={{ fontSize: 12, color: "#64748b", marginTop: 4 }}>≈ $3/month electricity</div>
          </div>
        </div>
      </AbsoluteFill>
    </Background>
  );
};
