import { Composition } from "remotion";
import { PiHomeLabIntro, PiHomeLabOutro, INTRO_DURATION, OUTRO_DURATION } from "./Composition";

export const Root: React.FC = () => {
  return (
    <>
      <Composition
        id="PiHomeLabIntro"
        component={PiHomeLabIntro}
        durationInFrames={INTRO_DURATION}
        fps={30}
        width={1920}
        height={1080}
        defaultProps={{}}
      />
      <Composition
        id="PiHomeLabOutro"
        component={PiHomeLabOutro}
        durationInFrames={OUTRO_DURATION}
        fps={30}
        width={1920}
        height={1080}
        defaultProps={{}}
      />
    </>
  );
};
