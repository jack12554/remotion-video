import { Composition } from 'remotion';
import Video from './Video';

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="MyVideo"
      component={Video}
      durationInFrames={1500}
      fps={30}
      width={1080}
      height={1920}
    />
  );
};
