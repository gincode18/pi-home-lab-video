import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { Background } from "../components/Background";
import { SectionTitle } from "../components/SectionTitle";

type NodeData = {
  id: string;
  icon: string;
  label: string;
  sublabel: string;
  x: number;
  y: number;
  color: string;
  delay: number;
};

type EdgeData = {
  from: [number, number];
  to: [number, number];
  color: string;
  delay: number;
  label?: string;
};

const CX = 640;
const CY = 320;

const nodes: NodeData[] = [
  { id: "pi", icon: "🖥️", label: "Raspberry Pi 5", sublabel: "ARM · 8GB · Debian", x: CX, y: CY, color: "#22d3ee", delay: 10 },
  { id: "pihole", icon: "🛡️", label: "Pi-hole", sublabel: "DNS · Ad Block", x: CX - 380, y: CY - 200, color: "#f472b6", delay: 20 },
  { id: "tailscale", icon: "🔒", label: "Tailscale", sublabel: "Zero-trust VPN", x: CX + 380, y: CY - 200, color: "#a855f7", delay: 30 },
  { id: "jellyfin", icon: "🎬", label: "Jellyfin", sublabel: "Docker · Port 8096", x: CX - 440, y: CY + 60, color: "#f59e0b", delay: 40 },
  { id: "immich", icon: "📷", label: "Immich", sublabel: "Docker · Port 2283", x: CX - 250, y: CY + 240, color: "#4ade80", delay: 50 },
  { id: "qbit", icon: "⬇️", label: "qBittorrent", sublabel: "Docker · Port 8080", x: CX + 250, y: CY + 240, color: "#fb923c", delay: 60 },
  { id: "openclaw", icon: "🤖", label: "OpenClaw AI", sublabel: "Docker · Claude API", x: CX + 440, y: CY + 60, color: "#38bdf8", delay: 70 },
];

const edges: EdgeData[] = [
  { from: [CX - 310, CY - 180], to: [CX - 60, CY - 40], color: "#f472b6", delay: 25 },
  { from: [CX + 310, CY - 180], to: [CX + 60, CY - 40], color: "#a855f7", delay: 35 },
  { from: [CX - 350, CY + 80], to: [CX - 60, CY + 20], color: "#f59e0b", delay: 45 },
  { from: [CX - 195, CY + 220], to: [CX - 40, CY + 30], color: "#4ade80", delay: 55 },
  { from: [CX + 195, CY + 220], to: [CX + 40, CY + 30], color: "#fb923c", delay: 65 },
  { from: [CX + 350, CY + 80], to: [CX + 60, CY + 20], color: "#38bdf8", delay: 75 },
];

const NetworkNode: React.FC<NodeData> = ({ icon, label, sublabel, x, y, color, delay }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const progress = spring({ frame: frame - delay, fps, config: { damping: 14, stiffness: 180 } });
  const s = interpolate(progress, [0, 1], [0, 1]);
  const isPi = label === "Raspberry Pi 5";

  return (
    <g transform={`translate(${x}, ${y})`}>
      {/* Glow */}
      <circle cx={0} cy={0} r={isPi ? 70 : 54} fill={`${color}10`} />
      {/* Main circle */}
      <circle
        cx={0}
        cy={0}
        r={isPi ? 58 : 44}
        fill="rgba(5,5,12,0.9)"
        stroke={color}
        strokeWidth={isPi ? 2.5 : 1.5}
        style={{ transform: `scale(${s})`, transformOrigin: "center" }}
      />
      <text
        x={0}
        y={isPi ? -4 : -3}
        textAnchor="middle"
        fontSize={isPi ? 28 : 22}
        style={{ transform: `scale(${s})`, transformOrigin: "center" }}
      >
        {icon}
      </text>
      {/* Label */}
      <text
        x={0}
        y={isPi ? 78 : 62}
        textAnchor="middle"
        fontSize={isPi ? 15 : 13}
        fontWeight="700"
        fill={color}
        fontFamily="'Courier New', monospace"
        opacity={progress}
      >
        {label}
      </text>
      <text
        x={0}
        y={isPi ? 96 : 78}
        textAnchor="middle"
        fontSize={11}
        fill="#64748b"
        opacity={progress}
      >
        {sublabel}
      </text>
    </g>
  );
};

const NetworkEdge: React.FC<EdgeData> = ({ from, to, color, delay }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const progress = spring({ frame: frame - delay, fps, config: { damping: 200 } });

  const x2 = interpolate(progress, [0, 1], [from[0], to[0]]);
  const y2 = interpolate(progress, [0, 1], [from[1], to[1]]);

  return (
    <line
      x1={from[0]}
      y1={from[1]}
      x2={x2}
      y2={y2}
      stroke={color}
      strokeWidth={1.5}
      strokeOpacity={0.5}
      strokeDasharray="6 4"
    />
  );
};

export const ArchitectureScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleProgress = spring({ frame, fps, config: { damping: 200 } });

  return (
    <Background>
      <AbsoluteFill>
        {/* Title at top */}
        <div
          style={{
            position: "absolute",
            top: 60,
            left: 120,
            opacity: titleProgress,
          }}
        >
          <SectionTitle
            label="Chapter 03"
            title="Architecture"
            subtitle="Everything running on a single board"
          />
        </div>

        {/* Full-width diagram */}
        <svg
          width="100%"
          height="100%"
          viewBox="0 0 1280 720"
          style={{ position: "absolute", top: 0, left: 0 }}
        >
          {edges.map((edge, i) => (
            <NetworkEdge key={i} {...edge} />
          ))}
          {nodes.map((node) => (
            <NetworkNode key={node.id} {...node} />
          ))}
        </svg>

        {/* Legend bottom-right */}
        <div
          style={{
            position: "absolute",
            bottom: 40,
            right: 40,
            display: "flex",
            gap: 16,
            flexWrap: "wrap",
            justifyContent: "flex-end",
          }}
        >
          {[
            { color: "#f472b6", label: "systemd" },
            { color: "#a855f7", label: "systemd" },
            { color: "#22d3ee", label: "Docker" },
          ].map((item, i) => {
            const lp = spring({ frame: frame - 80 - i * 10, fps, config: { damping: 200 } });
            return (
              <div
                key={i}
                style={{ display: "flex", alignItems: "center", gap: 6, opacity: lp }}
              >
                <div style={{ width: 20, height: 2, background: item.color, borderRadius: 2 }} />
                <span style={{ fontSize: 12, color: "#64748b", fontFamily: "'Courier New', monospace" }}>
                  {item.label}
                </span>
              </div>
            );
          })}
        </div>
      </AbsoluteFill>
    </Background>
  );
};
