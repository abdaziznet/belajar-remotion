import { Easing, interpolate, spring, type SpringConfig } from 'remotion';

export const SPRINGS: Record<
  'smooth' | 'snappy' | 'gentle' | 'cinematic',
  Partial<SpringConfig>
> = {
  smooth: {
    damping: 20,
    stiffness: 115,
    mass: 0.9,
  },
  snappy: {
    damping: 16,
    stiffness: 180,
    mass: 0.72,
  },
  gentle: {
    damping: 26,
    stiffness: 85,
    mass: 1.05,
  },
  cinematic: {
    damping: 24,
    stiffness: 95,
    mass: 1.15,
  },
};

export function getSpringProgress(
  frame: number,
  fps: number,
  delay = 0,
  preset: keyof typeof SPRINGS = 'smooth'
): number {
  return spring({
    frame: Math.max(0, frame - delay),
    fps,
    config: SPRINGS[preset],
  });
}

export function getFadeProgress(
  frame: number,
  startFrame: number,
  durationFrames = 18
): number {
  return interpolate(frame, [startFrame, startFrame + durationFrames], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });
}

export function getFloatY(
  frame: number,
  amplitude = 6,
  speed = 0.045,
  offset = 0
): number {
  return Math.sin(frame * speed + offset) * amplitude;
}
