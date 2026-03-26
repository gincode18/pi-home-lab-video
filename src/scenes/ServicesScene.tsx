import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
  Sequence,
} from "remotion";
import { Background } from "../components/Background";
import { SectionTitle } from "../components/SectionTitle";
import { ServiceCard } from "../components/ServiceCard";

// ─── Jellyfin ──────────────────────────────────────────────────────────────

export const JellyfinScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <Background>
      <AbsoluteFill
        style={{ display: "flex", flexDirection: "row", alignItems: "center", padding: "60px 120px", gap: 80 }}
      >
        <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 36 }}>
          <SectionTitle
            label="Service Demo 01"
            title="Jellyfin"
            subtitle="Your personal Netflix — self-hosted, no ads, no regions."
            accentColor="#f59e0b"
          />
          <ServiceCard
            icon="🎬"
            name="Jellyfin"
            tagline="Self-hosted Media Server"
            accentColor="#f59e0b"
            features={[
              "Scans your HDD and fetches posters & metadata automatically",
              "Streams to browser, phone, TV — any device",
              "Access via Tailscale from anywhere in the world",
              "No buffering, no ads, no region locks",
              "Docker container — isolated and easy to update",
            ]}
            delay={20}
          />
        </div>
        <JellyfinVisual />
      </AbsoluteFill>
    </Background>
  );
};

const JellyfinVisual: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const progress = spring({ frame: frame - 10, fps, config: { damping: 200 } });

  const movies = ["🎬 Dune: Part Two", "🎭 Oppenheimer", "🚀 Interstellar", "🎪 Past Lives", "🦁 Mufasa"];

  return (
    <div
      style={{
        width: 380,
        flexShrink: 0,
        opacity: progress,
        transform: `scale(${interpolate(progress, [0, 1], [0.9, 1])})`,
      }}
    >
      <div
        style={{
          background: "rgba(15,10,5,0.95)",
          border: "1px solid rgba(245,158,11,0.3)",
          borderRadius: 16,
          overflow: "hidden",
          boxShadow: "0 0 40px rgba(245,158,11,0.15)",
        }}
      >
        {/* Header */}
        <div
          style={{
            background: "rgba(245,158,11,0.1)",
            padding: "14px 20px",
            borderBottom: "1px solid rgba(245,158,11,0.2)",
            display: "flex",
            alignItems: "center",
            gap: 10,
          }}
        >
          <span style={{ fontSize: 18 }}>🎬</span>
          <span style={{ color: "#f59e0b", fontWeight: 700, fontSize: 16 }}>Jellyfin</span>
          <span
            style={{
              marginLeft: "auto",
              fontSize: 11,
              color: "#4ade80",
              background: "rgba(74,222,128,0.1)",
              padding: "2px 8px",
              borderRadius: 4,
              fontFamily: "'Courier New', monospace",
            }}
          >
            ● RUNNING
          </span>
        </div>
        {/* Library items */}
        <div style={{ padding: "12px 0" }}>
          {movies.map((movie, i) => {
            const mp = spring({ frame: frame - 25 - i * 10, fps, config: { damping: 200 } });
            return (
              <div
                key={i}
                style={{
                  opacity: mp,
                  transform: `translateX(${interpolate(mp, [0, 1], [-20, 0])}px)`,
                  padding: "10px 20px",
                  display: "flex",
                  alignItems: "center",
                  gap: 12,
                  borderBottom: i < movies.length - 1 ? "1px solid rgba(255,255,255,0.04)" : "none",
                }}
              >
                <div
                  style={{
                    width: 40,
                    height: 56,
                    background: "rgba(245,158,11,0.15)",
                    borderRadius: 4,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: 18,
                  }}
                >
                  🎞️
                </div>
                <div>
                  <div style={{ fontSize: 14, color: "#f1f5f9", fontWeight: 500 }}>{movie}</div>
                  <div style={{ fontSize: 12, color: "#64748b" }}>1080p · H.264</div>
                </div>
              </div>
            );
          })}
        </div>
        {/* Port info */}
        <div
          style={{
            padding: "10px 20px",
            background: "rgba(245,158,11,0.05)",
            borderTop: "1px solid rgba(245,158,11,0.1)",
            fontFamily: "'Courier New', monospace",
            fontSize: 12,
            color: "#64748b",
          }}
        >
          http://pi.local:8096
        </div>
      </div>
    </div>
  );
};

// ─── Immich ────────────────────────────────────────────────────────────────

export const ImmichScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <Background>
      <AbsoluteFill
        style={{ display: "flex", flexDirection: "row", alignItems: "center", padding: "60px 120px", gap: 80 }}
      >
        <ImmichVisual />
        <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 36 }}>
          <SectionTitle
            label="Service Demo 02"
            title="Immich"
            subtitle="Google Photos — but on your Pi, under your control."
            accentColor="#4ade80"
          />
          <ServiceCard
            icon="📷"
            name="Immich"
            tagline="Self-hosted Photo Backup"
            accentColor="#4ade80"
            features={[
              "Phone auto-backup over home WiFi",
              "Facial recognition & smart albums",
              "Map view — see where photos were taken",
              "Search by description: 'sunset at beach' just works",
              "Zero photos leave your home network",
            ]}
            delay={20}
          />
        </div>
      </AbsoluteFill>
    </Background>
  );
};

const ImmichVisual: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const progress = spring({ frame: frame - 10, fps, config: { damping: 200 } });

  const stats = [
    { label: "Photos backed up", value: "12,847", color: "#4ade80" },
    { label: "Storage used", value: "284 GB", color: "#22d3ee" },
    { label: "Faces recognized", value: "6", color: "#a855f7" },
  ];

  return (
    <div
      style={{
        width: 380,
        flexShrink: 0,
        opacity: progress,
        display: "flex",
        flexDirection: "column",
        gap: 16,
      }}
    >
      {stats.map((stat, i) => {
        const sp = spring({ frame: frame - 20 - i * 15, fps, config: { damping: 14, stiffness: 150 } });
        return (
          <div
            key={i}
            style={{
              opacity: sp,
              transform: `scale(${interpolate(sp, [0, 1], [0.85, 1])})`,
              background: "rgba(255,255,255,0.04)",
              border: `1px solid ${stat.color}30`,
              borderRadius: 12,
              padding: "24px 28px",
              textAlign: "center",
            }}
          >
            <div style={{ fontSize: 42, fontWeight: 800, color: stat.color, letterSpacing: "-0.02em" }}>
              {stat.value}
            </div>
            <div style={{ fontSize: 14, color: "#64748b", marginTop: 6 }}>{stat.label}</div>
          </div>
        );
      })}
      {/* AI search demo */}
      <div
        style={{
          opacity: spring({ frame: frame - 55, fps, config: { damping: 200 } }),
          background: "rgba(74,222,128,0.06)",
          border: "1px solid rgba(74,222,128,0.2)",
          borderRadius: 10,
          padding: "16px 20px",
          fontFamily: "'Courier New', monospace",
          fontSize: 13,
        }}
      >
        <div style={{ color: "#4ade80", marginBottom: 6 }}>🔍 Smart Search</div>
        <div style={{ color: "#94a3b8" }}>"sunset at beach"</div>
        <div style={{ color: "#4ade80", marginTop: 6 }}>→ 23 results found (no tags)</div>
      </div>
    </div>
  );
};

// ─── qBittorrent ───────────────────────────────────────────────────────────

export const QBittorrentScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <Background>
      <AbsoluteFill
        style={{ display: "flex", flexDirection: "row", alignItems: "center", padding: "60px 120px", gap: 80 }}
      >
        <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 36 }}>
          <SectionTitle
            label="Service Demo 03"
            title="qBittorrent"
            subtitle="24/7 downloads. Your laptop can stay off."
            accentColor="#fb923c"
          />
          <ServiceCard
            icon="⬇️"
            name="qBittorrent"
            tagline="24/7 Download Manager"
            accentColor="#fb923c"
            features={[
              "Web UI — add torrents from phone or browser",
              "Pi downloads overnight, you wake up to finished files",
              "Jellyfin auto-picks up completed downloads",
              "Your laptop never needs to be on",
            ]}
            delay={20}
          />
        </div>
        <QBitVisual />
      </AbsoluteFill>
    </Background>
  );
};

const QBitVisual: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const progress = spring({ frame: frame - 10, fps, config: { damping: 200 } });

  const downloads = [
    { name: "Ubuntu 24.04 LTS.iso", progress: 100, speed: "Done", color: "#4ade80" },
    { name: "Dune.Part.Two.2024.1080p.mkv", progress: 73, speed: "2.4 MB/s", color: "#fb923c" },
    { name: "Oppenheimer.2023.4K.mkv", progress: 12, speed: "1.8 MB/s", color: "#22d3ee" },
  ];

  return (
    <div
      style={{
        width: 420,
        flexShrink: 0,
        opacity: progress,
        background: "rgba(5,5,12,0.95)",
        border: "1px solid rgba(251,146,60,0.25)",
        borderRadius: 14,
        overflow: "hidden",
        boxShadow: "0 0 40px rgba(251,146,60,0.1)",
      }}
    >
      <div
        style={{
          padding: "14px 20px",
          background: "rgba(251,146,60,0.08)",
          borderBottom: "1px solid rgba(251,146,60,0.15)",
          display: "flex",
          gap: 10,
          alignItems: "center",
        }}
      >
        <span style={{ fontSize: 16 }}>⬇️</span>
        <span style={{ color: "#fb923c", fontWeight: 700, fontSize: 15 }}>qBittorrent Web UI</span>
      </div>
      <div style={{ padding: "16px" }}>
        {downloads.map((dl, i) => {
          const dp = spring({ frame: frame - 20 - i * 15, fps, config: { damping: 200 } });
          return (
            <div
              key={i}
              style={{
                opacity: dp,
                transform: `translateY(${interpolate(dp, [0, 1], [15, 0])}px)`,
                marginBottom: 12,
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
                <span style={{ fontSize: 13, color: "#e2e8f0", flex: 1, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", marginRight: 10 }}>
                  {dl.name}
                </span>
                <span style={{ fontSize: 12, color: dl.color, flexShrink: 0 }}>{dl.speed}</span>
              </div>
              <div style={{ height: 6, background: "rgba(255,255,255,0.08)", borderRadius: 3, overflow: "hidden" }}>
                <div
                  style={{
                    height: "100%",
                    width: `${dl.progress}%`,
                    background: dl.color,
                    borderRadius: 3,
                    boxShadow: `0 0 8px ${dl.color}60`,
                  }}
                />
              </div>
              <div style={{ fontSize: 11, color: "#64748b", marginTop: 3 }}>{dl.progress}%</div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

// ─── OpenClaw AI ───────────────────────────────────────────────────────────

export const OpenClawScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <Background>
      <AbsoluteFill
        style={{ display: "flex", flexDirection: "row", alignItems: "center", padding: "60px 120px", gap: 80 }}
      >
        <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 36 }}>
          <SectionTitle
            label="Service Demo 04"
            title="OpenClaw AI"
            subtitle="A 24/7 AI agent running on your Pi — persistent, personal, yours."
            accentColor="#38bdf8"
          />
          <ServiceCard
            icon="🤖"
            name="OpenClaw AI Agent"
            tagline="Powered by Claude API"
            accentColor="#38bdf8"
            features={[
              "Persistent memory — remembers context across sessions",
              "File management, calendar, web search",
              "Automates tasks on the Pi itself",
              "Web interface runs self-hosted on the Pi",
              "Inference via Anthropic API — agent logic is fully local",
            ]}
            delay={20}
          />
        </div>
        <AIAgentVisual />
      </AbsoluteFill>
    </Background>
  );
};

const AIAgentVisual: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const messages = [
    { role: "user", text: "Check my calendar for tomorrow", delay: 20 },
    { role: "agent", text: "You have 2 meetings: 10am standup, 3pm code review. Want me to prepare notes?", delay: 45 },
    { role: "user", text: "Yes, and remind me at 9:30", delay: 75 },
    { role: "agent", text: "✓ Reminder set. Notes drafted in /notes/2024-01-15.md", delay: 95 },
  ];

  return (
    <div
      style={{
        width: 400,
        flexShrink: 0,
        display: "flex",
        flexDirection: "column",
        gap: 10,
      }}
    >
      {/* Header */}
      <div
        style={{
          background: "rgba(5,5,12,0.9)",
          border: "1px solid rgba(56,189,248,0.25)",
          borderRadius: "12px 12px 0 0",
          padding: "14px 20px",
          display: "flex",
          alignItems: "center",
          gap: 10,
        }}
      >
        <span style={{ fontSize: 18 }}>🤖</span>
        <span style={{ color: "#38bdf8", fontWeight: 700 }}>OpenClaw</span>
        <div
          style={{
            marginLeft: "auto",
            width: 8,
            height: 8,
            borderRadius: "50%",
            background: "#4ade80",
            boxShadow: "0 0 6px #4ade80",
          }}
        />
      </div>
      {/* Chat */}
      <div
        style={{
          background: "rgba(5,5,12,0.9)",
          border: "1px solid rgba(56,189,248,0.2)",
          borderTop: "none",
          borderRadius: "0 0 12px 12px",
          padding: "16px",
          display: "flex",
          flexDirection: "column",
          gap: 12,
          minHeight: 320,
        }}
      >
        {messages.map((msg, i) => {
          const mp = spring({ frame: frame - msg.delay, fps, config: { damping: 200 } });
          const isUser = msg.role === "user";
          return (
            <div
              key={i}
              style={{
                opacity: mp,
                transform: `translateY(${interpolate(mp, [0, 1], [10, 0])}px)`,
                display: "flex",
                justifyContent: isUser ? "flex-end" : "flex-start",
              }}
            >
              <div
                style={{
                  maxWidth: "80%",
                  padding: "10px 14px",
                  borderRadius: isUser ? "12px 12px 2px 12px" : "12px 12px 12px 2px",
                  background: isUser ? "rgba(56,189,248,0.15)" : "rgba(255,255,255,0.04)",
                  border: `1px solid ${isUser ? "rgba(56,189,248,0.3)" : "rgba(255,255,255,0.08)"}`,
                  fontSize: 13,
                  color: isUser ? "#38bdf8" : "#cbd5e1",
                  lineHeight: 1.5,
                }}
              >
                {msg.text}
              </div>
            </div>
          );
        })}
      </div>
      {/* Claude API badge */}
      <div
        style={{
          opacity: spring({ frame: frame - 110, fps, config: { damping: 200 } }),
          display: "flex",
          alignItems: "center",
          gap: 8,
          padding: "10px 14px",
          background: "rgba(168,85,247,0.08)",
          border: "1px solid rgba(168,85,247,0.2)",
          borderRadius: 8,
          fontSize: 12,
          color: "#94a3b8",
          fontFamily: "'Courier New', monospace",
        }}
      >
        <span>🔗</span>
        <span>Inference: Anthropic API</span>
        <span style={{ marginLeft: "auto", color: "#a855f7" }}>Agent: Local</span>
      </div>
    </div>
  );
};

// ─── Pi-hole + Tailscale ───────────────────────────────────────────────────

export const PiholeTailscaleScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <Background>
      <AbsoluteFill style={{ padding: "60px 120px", display: "flex", flexDirection: "column", gap: 40 }}>
        <SectionTitle
          label="Service Demo 05"
          title="Pi-hole + Tailscale"
          subtitle="Block ads network-wide. Access everything from anywhere."
          accentColor="#f472b6"
        />

        <div style={{ display: "flex", gap: 32, flex: 1 }}>
          {/* Pi-hole panel */}
          <PiholePanel />
          {/* Tailscale panel */}
          <TailscalePanel />
        </div>
      </AbsoluteFill>
    </Background>
  );
};

const PiholePanel: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const progress = spring({ frame: frame - 20, fps, config: { damping: 200 } });

  // Animated counter
  const counterFrame = Math.min(frame - 30, 60);
  const blockedPct = interpolate(counterFrame, [0, 60], [0, 23], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        flex: 1,
        opacity: progress,
        background: "rgba(5,5,12,0.9)",
        border: "1px solid rgba(244,114,182,0.25)",
        borderRadius: 14,
        overflow: "hidden",
        boxShadow: "0 0 30px rgba(244,114,182,0.1)",
      }}
    >
      <div
        style={{
          padding: "14px 20px",
          background: "rgba(244,114,182,0.08)",
          borderBottom: "1px solid rgba(244,114,182,0.15)",
          display: "flex",
          alignItems: "center",
          gap: 10,
        }}
      >
        <span>🛡️</span>
        <span style={{ color: "#f472b6", fontWeight: 700, fontSize: 15 }}>Pi-hole Dashboard</span>
      </div>
      <div
        style={{
          padding: "32px",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 24,
        }}
      >
        {/* Big stat */}
        <div style={{ textAlign: "center" }}>
          <div
            style={{
              fontSize: 80,
              fontWeight: 900,
              color: "#f472b6",
              lineHeight: 1,
              textShadow: "0 0 40px rgba(244,114,182,0.5)",
            }}
          >
            {Math.round(blockedPct)}%
          </div>
          <div style={{ fontSize: 16, color: "#94a3b8", marginTop: 8 }}>of DNS queries blocked</div>
        </div>

        {/* Small stats */}
        <div style={{ display: "flex", gap: 16, width: "100%" }}>
          {[
            { val: "89,234", label: "Queries today" },
            { val: "20,483", label: "Ads blocked" },
          ].map((s, i) => (
            <div
              key={i}
              style={{
                flex: 1,
                textAlign: "center",
                padding: "12px",
                background: "rgba(255,255,255,0.03)",
                borderRadius: 8,
              }}
            >
              <div style={{ fontSize: 22, fontWeight: 700, color: "#f1f5f9" }}>{s.val}</div>
              <div style={{ fontSize: 12, color: "#64748b" }}>{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const TailscalePanel: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const progress = spring({ frame: frame - 30, fps, config: { damping: 200 } });

  const devices = [
    { name: "pi-homelab", icon: "🖥️", status: "online", ip: "100.64.0.1" },
    { name: "macbook-pro", icon: "💻", status: "online", ip: "100.64.0.2" },
    { name: "iphone-15", icon: "📱", status: "online", ip: "100.64.0.3" },
  ];

  return (
    <div
      style={{
        flex: 1,
        opacity: progress,
        background: "rgba(5,5,12,0.9)",
        border: "1px solid rgba(168,85,247,0.25)",
        borderRadius: 14,
        overflow: "hidden",
        boxShadow: "0 0 30px rgba(168,85,247,0.1)",
      }}
    >
      <div
        style={{
          padding: "14px 20px",
          background: "rgba(168,85,247,0.08)",
          borderBottom: "1px solid rgba(168,85,247,0.15)",
          display: "flex",
          alignItems: "center",
          gap: 10,
        }}
      >
        <span>🔒</span>
        <span style={{ color: "#a855f7", fontWeight: 700, fontSize: 15 }}>Tailscale Network</span>
      </div>
      <div style={{ padding: "24px", display: "flex", flexDirection: "column", gap: 12 }}>
        {devices.map((device, i) => {
          const dp = spring({ frame: frame - 40 - i * 15, fps, config: { damping: 200 } });
          return (
            <div
              key={i}
              style={{
                opacity: dp,
                transform: `translateX(${interpolate(dp, [0, 1], [20, 0])}px)`,
                display: "flex",
                alignItems: "center",
                gap: 14,
                padding: "12px 16px",
                background: "rgba(168,85,247,0.06)",
                border: "1px solid rgba(168,85,247,0.15)",
                borderRadius: 8,
              }}
            >
              <span style={{ fontSize: 24 }}>{device.icon}</span>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 14, color: "#f1f5f9", fontWeight: 600 }}>{device.name}</div>
                <div style={{ fontSize: 12, color: "#64748b", fontFamily: "'Courier New', monospace" }}>
                  {device.ip}
                </div>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                <div
                  style={{
                    width: 7,
                    height: 7,
                    borderRadius: "50%",
                    background: "#4ade80",
                    boxShadow: "0 0 5px #4ade80",
                  }}
                />
                <span style={{ fontSize: 12, color: "#4ade80" }}>{device.status}</span>
              </div>
            </div>
          );
        })}

        <div
          style={{
            opacity: spring({ frame: frame - 75, fps, config: { damping: 200 } }),
            marginTop: 8,
            padding: "12px 16px",
            background: "rgba(168,85,247,0.08)",
            borderRadius: 8,
            fontSize: 13,
            color: "#94a3b8",
            lineHeight: 1.6,
          }}
        >
          <span style={{ color: "#a855f7" }}>✓ No port forwarding</span>
          <br />
          <span style={{ color: "#a855f7" }}>✓ End-to-end encrypted</span>
          <br />
          <span style={{ color: "#a855f7" }}>✓ Works on mobile data</span>
        </div>
      </div>
    </div>
  );
};
