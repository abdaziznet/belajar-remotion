import React from 'react';
import { Composition, staticFile, type CalculateMetadataFunction } from 'remotion';
import { Presentation } from './Presentation';
import type { RemotionPresentationProps } from './compositions/RemotionPresentation';
import {
  PRESENTATION_CONFIG,
  SLIDES_META,
  TOTAL_REMOTION_FRAMES,
} from './config/presentation';
import {
  getAudioDurationInSeconds,
  VOICEOVER_CONFIG,
} from './config/voiceover';

const calculatePresentationMetadata: CalculateMetadataFunction<
  RemotionPresentationProps
> = async ({ props }) => {
  if (!VOICEOVER_CONFIG.enabled) {
    return {
      durationInFrames: TOTAL_REMOTION_FRAMES,
      props,
    };
  }

  const durationsEntries = await Promise.all(
    SLIDES_META.map(async (meta) => {
      const trackPath = VOICEOVER_CONFIG.tracks[meta.id];
      if (!trackPath) {
        return [meta.id, meta.durationInFrames] as const;
      }

      const audioSeconds = await getAudioDurationInSeconds(
        staticFile(trackPath)
      );
      const audioFrames =
        Math.ceil(audioSeconds * PRESENTATION_CONFIG.fps) +
        VOICEOVER_CONFIG.paddingFramesAfterAudio;

      return [meta.id, Math.max(meta.durationInFrames, audioFrames)] as const;
    })
  );

  const slideDurations = Object.fromEntries(durationsEntries);
  const sumSlideFrames = Object.values(slideDurations).reduce(
    (sum, frames) => sum + frames,
    0
  );
  const totalDurationInFrames =
    sumSlideFrames -
    (SLIDES_META.length - 1) * PRESENTATION_CONFIG.transitionDurationInFrames;

  return {
    durationInFrames: totalDurationInFrames,
    props: {
      ...props,
      slideDurations,
    },
  };
};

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
        defaultProps={{}}
        calculateMetadata={calculatePresentationMetadata}
      />
    </>
  );
};
