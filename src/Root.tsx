import { Composition } from "remotion";
import { PiHomeLab, COMPOSITION_DURATION } from "./Composition";

export const Root: React.FC = () => {
  return (
    <>
      <Composition
        id="PiHomeLab"
        component={PiHomeLab}
        durationInFrames={COMPOSITION_DURATION}
        fps={30}
        width={1920}
        height={1080}
        defaultProps={{}}
      />
    </>
  );
};
