import React from 'react';
import { Composition } from 'remotion';
import { Presentation } from './Presentation';
import {
  PRESENTATION_CONFIG,
  TOTAL_REMOTION_FRAMES,
} from './config/presentation';

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="Presentation"
        component={Presentation}
        durationInFrames={TOTAL_REMOTION_FRAMES}
        fps={PRESENTATION_CONFIG.fps}
        width={PRESENTATION_CONFIG.width}
        height={PRESENTATION_CONFIG.height}
      />
    </>
  );
};
