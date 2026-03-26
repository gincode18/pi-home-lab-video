import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";

interface TerminalLine {
  text: string;
  type?: "command" | "output" | "comment" | "success" | "error";
  delay?: number; // in frames
}

interface TerminalWindowProps {
  title?: string;
  lines: TerminalLine[];
  width?: number | string;
}

const typewriterSlice = (text: string, frame: number, fps: number, delay: number, speed = 2): string => {
  const localFrame = frame - delay;
  if (localFrame <= 0) return "";
  const chars = Math.floor(localFrame * speed);
  return text.slice(0, chars);
};

const lineColors: Record<NonNullable<TerminalLine["type"]>, string> = {
  command: "#22d3ee",
  output: "#94a3b8",
  comment: "#4b5563",
  success: "#4ade80",
  error: "#f87171",
};

export const TerminalWindow: React.FC<TerminalWindowProps> = ({
  title = "terminal",
  lines,
  width = "100%",
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const windowOpacity = interpolate(frame, [0, 15], [0, 1], {
    extrapolateRight: "clamp",
  });
  const windowY = interpolate(frame, [0, 15], [30, 0], {
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        width,
        background: "rgba(5, 5, 12, 0.9)",
        border: "1px solid rgba(34, 211, 238, 0.2)",
        borderRadius: 12,
        overflow: "hidden",
        opacity: windowOpacity,
        transform: `translateY(${windowY}px)`,
        boxShadow: "0 0 40px rgba(34, 211, 238, 0.1), 0 24px 48px rgba(0,0,0,0.5)",
      }}
    >
      {/* Title bar */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 8,
          padding: "12px 16px",
          background: "rgba(255,255,255,0.03)",
          borderBottom: "1px solid rgba(255,255,255,0.08)",
        }}
      >
        <div style={{ width: 12, height: 12, borderRadius: "50%", background: "#f87171" }} />
        <div style={{ width: 12, height: 12, borderRadius: "50%", background: "#fbbf24" }} />
        <div style={{ width: 12, height: 12, borderRadius: "50%", background: "#4ade80" }} />
        <span
          style={{
            marginLeft: 8,
            fontSize: 13,
            color: "#64748b",
            fontFamily: "'Courier New', monospace",
          }}
        >
          {title}
        </span>
      </div>
      {/* Content */}
      <div style={{ padding: "20px 24px", display: "flex", flexDirection: "column", gap: 6 }}>
        {lines.map((line, i) => {
          const delay = line.delay ?? i * 30;
          const isVisible = frame > delay;
          if (!isVisible) return null;

          const text = typewriterSlice(line.text, frame, fps, delay);
          const type = line.type ?? "output";
          const color = lineColors[type];
          const prefix = type === "command" ? "$ " : type === "comment" ? "# " : "  ";

          return (
            <div
              key={i}
              style={{
                fontFamily: "'Courier New', monospace",
                fontSize: 15,
                lineHeight: 1.6,
                color,
                opacity: isVisible ? 1 : 0,
                whiteSpace: "pre",
              }}
            >
              {type === "command" || type === "comment" ? (
                <span>
                  <span style={{ color: "#4ade80", opacity: 0.6 }}>{prefix}</span>
                  {text}
                </span>
              ) : (
                <span>{text}</span>
              )}
            </div>
          );
        })}
        {/* Blinking cursor */}
        <span
          style={{
            fontFamily: "'Courier New', monospace",
            fontSize: 15,
            color: "#22d3ee",
            opacity: Math.floor(frame / 15) % 2 === 0 ? 1 : 0,
          }}
        >
          $ _
        </span>
      </div>
    </div>
  );
};
