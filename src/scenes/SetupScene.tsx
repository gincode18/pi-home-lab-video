import { AbsoluteFill, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { Background } from "../components/Background";
import { SectionTitle } from "../components/SectionTitle";
import { TerminalWindow } from "../components/TerminalWindow";

export const SetupScene: React.FC = () => {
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
          gap: 64,
        }}
      >
        {/* Left */}
        <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 32 }}>
          <SectionTitle
            label="Chapter 04"
            title="How I Set It Up"
            subtitle="Install Docker, write a Compose file, run one command."
            accentColor="#4ade80"
          />

          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            {[
              { step: "01", text: "Install Docker on the Pi", color: "#22d3ee" },
              { step: "02", text: "Write docker-compose.yml per service", color: "#a855f7" },
              { step: "03", text: "Run docker compose up -d", color: "#4ade80" },
              { step: "04", text: "Pi-hole + Tailscale → systemd (not Docker)", color: "#fbbf24" },
            ].map((item, i) => {
              const sp = spring({ frame: frame - 20 - i * 15, fps, config: { damping: 200 } });
              return (
                <div
                  key={i}
                  style={{
                    opacity: sp,
                    display: "flex",
                    alignItems: "center",
                    gap: 16,
                  }}
                >
                  <div
                    style={{
                      width: 36,
                      height: 36,
                      borderRadius: "50%",
                      border: `2px solid ${item.color}`,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexShrink: 0,
                      fontFamily: "'Courier New', monospace",
                      fontSize: 13,
                      fontWeight: 700,
                      color: item.color,
                    }}
                  >
                    {item.step}
                  </div>
                  <span style={{ fontSize: 17, color: "#cbd5e1" }}>{item.text}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right: terminal */}
        <div style={{ flex: 1.2 }}>
          <TerminalWindow
            title="pi@raspberrypi:~"
            lines={[
              { text: "# Install Docker", type: "comment", delay: 15 },
              { text: "curl -fsSL https://get.docker.com | sh", type: "command", delay: 25 },
              { text: "✓ Docker installed successfully", type: "success", delay: 70 },
              { text: "", type: "output", delay: 75 },
              { text: "# Create Jellyfin compose file", type: "comment", delay: 80 },
              { text: "mkdir -p ~/services/jellyfin && cd $_", type: "command", delay: 90 },
              { text: "nano docker-compose.yml", type: "command", delay: 120 },
              { text: "", type: "output", delay: 130 },
              { text: "# Bring up the service", type: "comment", delay: 135 },
              { text: "docker compose up -d", type: "command", delay: 145 },
              { text: "[+] Running 1/1", type: "output", delay: 175 },
              { text: " ✔ Container jellyfin  Started", type: "success", delay: 185 },
              { text: "", type: "output", delay: 195 },
              { text: "# Check all running containers", type: "comment", delay: 200 },
              { text: "docker ps --format 'table {{.Names}}\\t{{.Status}}'", type: "command", delay: 210 },
              { text: "jellyfin     Up 3 days", type: "success", delay: 255 },
              { text: "immich       Up 3 days", type: "success", delay: 265 },
              { text: "qbittorrent  Up 3 days", type: "success", delay: 275 },
              { text: "openclaw     Up 3 days", type: "success", delay: 285 },
            ]}
          />
        </div>
      </AbsoluteFill>
    </Background>
  );
};
