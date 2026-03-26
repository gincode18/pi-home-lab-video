import { AbsoluteFill, useCurrentFrame, interpolate } from "remotion";

export const Background: React.FC<{ children?: React.ReactNode }> = ({
  children,
}) => {
  const frame = useCurrentFrame();
  const gridOpacity = interpolate(frame, [0, 30], [0, 0.06], {
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        background:
          "radial-gradient(ellipse at 20% 50%, #0d1a2e 0%, #050508 60%)",
        fontFamily: "'Inter', 'Segoe UI', sans-serif",
      }}
    >
      {/* Grid overlay */}
      <AbsoluteFill
        style={{
          backgroundImage: `
            linear-gradient(rgba(34, 211, 238, ${gridOpacity}) 1px, transparent 1px),
            linear-gradient(90deg, rgba(34, 211, 238, ${gridOpacity}) 1px, transparent 1px)
          `,
          backgroundSize: "80px 80px",
        }}
      />
      {/* Glow spot top-left */}
      <div
        style={{
          position: "absolute",
          top: -200,
          left: -200,
          width: 600,
          height: 600,
          background:
            "radial-gradient(circle, rgba(34,211,238,0.08) 0%, transparent 70%)",
          borderRadius: "50%",
        }}
      />
      {/* Glow spot bottom-right */}
      <div
        style={{
          position: "absolute",
          bottom: -200,
          right: -200,
          width: 600,
          height: 600,
          background:
            "radial-gradient(circle, rgba(168,85,247,0.06) 0%, transparent 70%)",
          borderRadius: "50%",
        }}
      />
      {children}
    </AbsoluteFill>
  );
};
