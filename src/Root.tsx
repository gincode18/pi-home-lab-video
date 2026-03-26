import { Composition, CalculateMetadataFunction, staticFile } from "remotion";
import { getVideoMetadata } from "@remotion/media-utils";
import { PiHomeLab, PiHomeLabProps, ANIMATED_BASE } from "./Composition";

// Fallback used in Studio before the video file is detected,
// and when screen-recording.mp4 hasn't been added yet.
const FALLBACK_SCREEN_FRAMES = 200;

const calculateMetadata: CalculateMetadataFunction<PiHomeLabProps> = async () => {
  try {
    const meta = await getVideoMetadata(staticFile("screen-recording.mp4"));
    const screenRecordingFrames = Math.ceil(meta.durationInSeconds * 30);
    return {
      durationInFrames: ANIMATED_BASE + screenRecordingFrames,
      props: { screenRecordingFrames },
    };
  } catch {
    // File not found or unreadable — use fallback so Studio doesn't crash
    return {
      durationInFrames: ANIMATED_BASE + FALLBACK_SCREEN_FRAMES,
      props: { screenRecordingFrames: FALLBACK_SCREEN_FRAMES },
    };
  }
};

export const Root: React.FC = () => {
  return (
    <>
      <Composition
        id="PiHomeLab"
        component={PiHomeLab}
        // These are overridden by calculateMetadata at runtime
        durationInFrames={ANIMATED_BASE + FALLBACK_SCREEN_FRAMES}
        fps={30}
        width={1920}
        height={1080}
        defaultProps={{ screenRecordingFrames: FALLBACK_SCREEN_FRAMES }}
        calculateMetadata={calculateMetadata}
      />
    </>
  );
};
