import { springTiming, type TransitionPresentation } from '@remotion/transitions';
import { fade } from '@remotion/transitions/fade';
import { slide } from '@remotion/transitions/slide';
import { wipe } from '@remotion/transitions/wipe';
import { PRESENTATION_CONFIG } from '../config/presentation';

export function getSlideTransitionTiming() {
  return springTiming({
    config: { damping: 200 },
    durationInFrames: PRESENTATION_CONFIG.transitionDurationInFrames,
  });
}

export type TransitionKind = 'fade' | 'slide-right' | 'slide-bottom' | 'wipe-right';

export function getTransitionPresentation(
  kind: TransitionKind
): TransitionPresentation<Record<string, unknown>> {
  switch (kind) {
    case 'slide-right':
      return slide({ direction: 'from-right' }) as TransitionPresentation<Record<string, unknown>>;
    case 'slide-bottom':
      return slide({ direction: 'from-bottom' }) as TransitionPresentation<Record<string, unknown>>;
    case 'wipe-right':
      return wipe({ direction: 'from-left' }) as TransitionPresentation<Record<string, unknown>>;
    case 'fade':
    default:
      return fade() as TransitionPresentation<Record<string, unknown>>;
  }
}
