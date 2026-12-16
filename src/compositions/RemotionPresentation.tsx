import React from 'react';
import { Audio } from '@remotion/media';
import { TransitionSeries } from '@remotion/transitions';
import { staticFile } from 'remotion';
import '../styles/grid.css';
import {
  getSlideTransitionTiming,
  getTransitionPresentation,
  type TransitionKind,
} from '../animations/transitions';
import { SLIDES_META } from '../config/presentation';
import { VOICEOVER_CONFIG } from '../config/voiceover';
import { SLIDE_CAPTIONS } from '../data/captionsData';
import { KaraokeCaptions } from '../components/KaraokeCaptions';
import { RemotionMotionProvider } from '../context/MotionContext';
import { SLIDE_COMPONENTS } from '../slides';

export type RemotionPresentationProps = {
  slideDurations?: Record<string, number>;
};

const TRANSITION_KINDS: TransitionKind[] = [
  'fade',
  'slide-right',
  'fade',
  'slide-right',
  'wipe-right',
  'fade',
  'slide-right',
  'slide-bottom',
  'fade',
  'slide-bottom',
  'fade',
];

export const RemotionPresentation: React.FC<RemotionPresentationProps> = ({
  slideDurations,
}) => {
  const transitionTiming = getSlideTransitionTiming();
  const totalSlides = SLIDE_COMPONENTS.length;

  return (
    <TransitionSeries>
      {SLIDES_META.map((meta, index) => {
        const SlideComponent = SLIDE_COMPONENTS[index];
        const transitionKind = TRANSITION_KINDS[index];
        const durationInFrames =
          slideDurations?.[meta.id] ?? meta.durationInFrames;
        const voiceOverPath = VOICEOVER_CONFIG.tracks[meta.id];

        return (
          <React.Fragment key={meta.id}>
            <TransitionSeries.Sequence
              name={`${meta.number} - ${meta.shortTitle}`}
              durationInFrames={durationInFrames}
            >
              <RemotionMotionProvider>
                <SlideComponent slideIndex={index} totalSlides={totalSlides} />
                {VOICEOVER_CONFIG.enabled && voiceOverPath ? (
                  <>
                    <Audio
                      src={staticFile(voiceOverPath)}
                      volume={VOICEOVER_CONFIG.volume}
                    />
                    <KaraokeCaptions captions={SLIDE_CAPTIONS[meta.id] ?? []} />
                  </>
                ) : null}
              </RemotionMotionProvider>
            </TransitionSeries.Sequence>

            {index < totalSlides - 1 && (
              <TransitionSeries.Transition
                presentation={getTransitionPresentation(transitionKind)}
                timing={transitionTiming}
              />
            )}
          </React.Fragment>
        );
      })}
    </TransitionSeries>
  );
};
