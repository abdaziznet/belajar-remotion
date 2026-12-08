import React from 'react';
import { Easing, interpolate, spring } from 'remotion';
import { FONTS } from '../config/presentation';
import { SPRINGS } from '../animations/presets';
import { useMotion } from '../context/MotionContext';

interface RevealProps {
  children: React.ReactNode;
  delay?: number;
  distance?: number;
  direction?: 'up' | 'down' | 'left' | 'right';
  scaleFrom?: number;
  springPreset?: keyof typeof SPRINGS;
  style?: React.CSSProperties;
  className?: string;
}

export const Reveal: React.FC<RevealProps> = ({
  children,
  delay = 0,
  distance = 22,
  direction = 'up',
  scaleFrom = 0.97,
  springPreset = 'smooth',
  style,
  className,
}) => {
  const { frame, fps } = useMotion();

  const progress = spring({
    frame: Math.max(0, frame - delay),
    fps,
    config: SPRINGS[springPreset],
  });

  const opacity = interpolate(progress, [0, 0.65, 1], [0, 1, 1], {
    extrapolateRight: 'clamp',
  });
  const offset = interpolate(progress, [0, 1], [distance, 0]);
  const scale = interpolate(progress, [0, 1], [scaleFrom, 1]);

  let translate = `translateY(${offset}px)`;
  if (direction === 'down') translate = `translateY(${-offset}px)`;
  if (direction === 'left') translate = `translateX(${offset}px)`;
  if (direction === 'right') translate = `translateX(${-offset}px)`;

  return (
    <div
      className={className}
      style={{
        opacity,
        transform: `${translate} scale(${scale})`,
        willChange: 'transform, opacity',
        ...style,
      }}
    >
      {children}
    </div>
  );
};

interface FloatingProps {
  children: React.ReactNode;
  amplitude?: number;
  speed?: number;
  offset?: number;
  style?: React.CSSProperties;
}

export const Floating: React.FC<FloatingProps> = ({
  children,
  amplitude = 5,
  speed = 0.045,
  offset = 0,
  style,
}) => {
  const { frame } = useMotion();
  const y = Math.sin(frame * speed + offset) * amplitude;

  return (
    <div
      style={{
        transform: `translateY(${y}px)`,
        ...style,
      }}
    >
      {children}
    </div>
  );
};

interface AnimatedCounterProps {
  value: number;
  delay?: number;
  duration?: number;
  prefix?: string;
  suffix?: string;
  style?: React.CSSProperties;
}

export const AnimatedCounter: React.FC<AnimatedCounterProps> = ({
  value,
  delay = 8,
  duration = 36,
  prefix = '',
  suffix = '',
  style,
}) => {
  const { frame } = useMotion();

  const progress = interpolate(frame, [delay, delay + duration], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });

  const current = Math.round(value * progress);

  return (
    <span
      style={{
        fontFamily: FONTS.display,
        fontVariantNumeric: 'tabular-nums',
        ...style,
      }}
    >
      {prefix}
      {current}
      {suffix}
    </span>
  );
};

interface MaskRevealProps {
  children: React.ReactNode;
  delay?: number;
  duration?: number;
  style?: React.CSSProperties;
}

export const MaskReveal: React.FC<MaskRevealProps> = ({
  children,
  delay = 0,
  duration = 20,
  style,
}) => {
  const { frame } = useMotion();
  const progress = interpolate(frame, [delay, delay + duration], [0, 100], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });

  return (
    <div
      style={{
        clipPath: `inset(0 ${100 - progress}% 0 0)`,
        ...style,
      }}
    >
      {children}
    </div>
  );
};
