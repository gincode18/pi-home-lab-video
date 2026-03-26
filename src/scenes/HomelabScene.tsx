import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { Background } from "../components/Background";
import { SectionTitle } from "../components/SectionTitle";

const points = [
  {
    icon: "🖥️",
    title: "Personal server you run at home",
    desc: "Complete control over your hardware and software",
  },
  {
    icon: "⚡",
    title: "Small, silent, power-efficient",
    desc: "Raspberry Pi 5 — leaves old rack servers and PCs in the dust",
  },
  {
    icon: "💾",
    title: "Raspberry Pi 5 — 8GB RAM",
    desc: "ARM processor, Debian Linux, paired with a 1.8TB external HDD",
  },
];

export const HomelabScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <Background>
      <AbsoluteFill
        style={{
          display: "flex",
          flexDirection: "row",
          alignItems: "center",
          padding: "0 120px",
          gap: 80,
        }}
      >
        {/* Left: text */}
        <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 40 }}>
          <SectionTitle
            label="Chapter 01"
            title="What is a Homelab?"
            subtitle="A personal infrastructure you run, own, and control."
          />

          <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
            {points.map((point, i) => {
              const progress = spring({
                frame: frame - 20 - i * 15,
                fps,
                config: { damping: 200 },
              });
              const x = interpolate(progress, [0, 1], [-30, 0]);
              return (
                <div
                  key={i}
                  style={{
                    opacity: progress,
                    transform: `translateX(${x}px)`,
                    display: "flex",
                    gap: 16,
                    alignItems: "flex-start",
                    padding: "16px 20px",
                    background: "rgba(255,255,255,0.03)",
                    border: "1px solid rgba(34,211,238,0.1)",
                    borderRadius: 10,
                  }}
                >
                  <span style={{ fontSize: 28, flexShrink: 0 }}>{point.icon}</span>
                  <div>
                    <div style={{ fontSize: 18, fontWeight: 600, color: "#f1f5f9", marginBottom: 4 }}>
                      {point.title}
                    </div>
                    <div style={{ fontSize: 14, color: "#64748b" }}>{point.desc}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right: animated homelab diagram */}
        <div style={{ width: 420, position: "relative", height: 420, flexShrink: 0 }}>
          <HomelabDiagram />
        </div>
      </AbsoluteFill>
    </Background>
  );
};

const HomelabDiagram: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const diagramProgress = spring({ frame: frame - 10, fps, config: { damping: 200 } });
  const nodeScale = interpolate(diagramProgress, [0, 1], [0.6, 1]);

  const nodeItems = [
    { label: "Internet", icon: "🌐", x: 180, y: 10, color: "#94a3b8" },
    { label: "Router", icon: "📡", x: 180, y: 120, color: "#fbbf24" },
    { label: "Raspberry Pi 5", icon: "🖥️", x: 150, y: 240, color: "#22d3ee" },
    { label: "1.8TB HDD", icon: "💾", x: 10, y: 340, color: "#a855f7" },
    { label: "SD Card (OS)", icon: "🗃️", x: 300, y: 340, color: "#4ade80" },
  ];

  return (
    <svg width="420" height="420" style={{ opacity: diagramProgress }}>
      {/* Connector lines */}
      {[
        { x1: 210, y1: 50, x2: 210, y2: 120 },
        { x1: 210, y1: 160, x2: 210, y2: 240 },
        { x1: 190, y1: 280, x2: 80, y2: 340 },
        { x1: 230, y1: 280, x2: 330, y2: 340 },
      ].map((line, i) => {
        const lineProgress = spring({
          frame: frame - 15 - i * 8,
          fps,
          config: { damping: 200 },
        });
        const y2 = interpolate(lineProgress, [0, 1], [line.y1, line.y2]);
        return (
          <line
            key={i}
            x1={line.x1}
            y1={line.y1}
            x2={line.x2}
            y2={y2}
            stroke="rgba(34,211,238,0.3)"
            strokeWidth="2"
            strokeDasharray="4 4"
          />
        );
      })}

      {/* Nodes */}
      {nodeItems.map((node, i) => {
        const np = spring({ frame: frame - i * 8, fps, config: { damping: 14, stiffness: 180 } });
        const s = interpolate(np, [0, 1], [0, 1]);
        return (
          <g key={i} transform={`translate(${node.x}, ${node.y}) scale(${s})`} style={{ transformOrigin: "center" }}>
            <rect
              x={-20}
              y={-20}
              width={node.label === "Raspberry Pi 5" ? 140 : 110}
              height={52}
              rx={8}
              fill="rgba(255,255,255,0.04)"
              stroke={node.color + "50"}
              strokeWidth={1.5}
            />
            <text x={12} y={24} fontSize={22}>{node.icon}</text>
            <text
              x={44}
              y={20}
              fontSize={12}
              fill={node.color}
              fontFamily="'Courier New', monospace"
            >
              {node.label}
            </text>
          </g>
        );
      })}
    </svg>
  );
};
