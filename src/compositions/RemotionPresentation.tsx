import React from 'react';
import { TransitionSeries } from '@remotion/transitions';
import '../styles/grid.css';
import {
  getSlideTransitionTiming,
  getTransitionPresentation,
  type TransitionKind,
} from '../animations/transitions';
import { SLIDES_META } from '../config/presentation';
import { RemotionMotionProvider } from '../context/MotionContext';
import { SLIDE_COMPONENTS } from '../slides';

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

export const RemotionPresentation: React.FC = () => {
  const transitionTiming = getSlideTransitionTiming();
  const totalSlides = SLIDE_COMPONENTS.length;

  return (
    <TransitionSeries>
      {SLIDES_META.map((meta, index) => {
        const SlideComponent = SLIDE_COMPONENTS[index];
        const transitionKind = TRANSITION_KINDS[index];

        return (
          <React.Fragment key={meta.id}>
            <TransitionSeries.Sequence
              name={`${meta.number} - ${meta.shortTitle}`}
              durationInFrames={meta.durationInFrames}
            >
              <RemotionMotionProvider>
                <SlideComponent slideIndex={index} totalSlides={totalSlides} />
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
