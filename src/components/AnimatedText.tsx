import React from 'react';
import { interpolate, spring } from 'remotion';
import { COLORS, FONTS, type AccentKey } from '../config/presentation';
import { SPRINGS } from '../animations/presets';
import { useMotion } from '../context/MotionContext';

interface EyebrowBadgeProps {
  text: string;
  accent?: AccentKey;
  delay?: number;
  icon?: React.ReactNode;
}

export const EyebrowBadge: React.FC<EyebrowBadgeProps> = ({
  text,
  accent = 'violet',
  delay = 4,
  icon,
}) => {
  const { frame, fps, mode } = useMotion();
  const palette = COLORS.accents[accent];

  const progress = spring({
    frame: Math.max(0, frame - delay),
    fps,
    config: SPRINGS.snappy,
  });

  const opacity = interpolate(progress, [0, 0.7, 1], [0, 1, 1], {
    extrapolateRight: 'clamp',
  });
  const translateY = interpolate(progress, [0, 1], [14, 0]);

  return (
    <div
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 8,
        padding: mode === 'remotion' ? '8px 18px' : '6px 14px',
        borderRadius: 999,
        backgroundColor: palette.soft,
        border: `1px solid ${palette.glow}`,
        color: palette.text,
        fontFamily: FONTS.mono,
        fontSize: mode === 'remotion' ? 15 : 'clamp(11px, 0.9vw, 14px)',
        fontWeight: 600,
        letterSpacing: '0.08em',
        textTransform: 'uppercase',
        opacity,
        transform: `translateY(${translateY}px)`,
        width: 'fit-content',
        maxWidth: '100%',
      }}
    >
      {icon}
      <span>{text}</span>
    </div>
  );
};

interface KineticTextProps {
  text: string;
  delay?: number;
  stagger?: number;
  style?: React.CSSProperties;
  highlightWords?: string[];
  highlightColor?: string;
  align?: 'left' | 'center';
}

export const KineticText: React.FC<KineticTextProps> = ({
  text,
  delay = 8,
  stagger = 3,
  style,
  highlightWords = [],
  highlightColor = COLORS.secondaryAccent,
  align = 'left',
}) => {
  const { frame, fps } = useMotion();
  const words = text.split(' ');

  return (
    <div
      style={{
        display: 'flex',
        flexWrap: 'wrap',
        justifyContent: align === 'center' ? 'center' : 'flex-start',
        columnGap: '0.26em',
        rowGap: '0.06em',
        fontFamily: FONTS.display,
        ...style,
      }}
    >
      {words.map((word, index) => {
        const wordDelay = delay + index * stagger;
        const progress = spring({
          frame: Math.max(0, frame - wordDelay),
          fps,
          config: SPRINGS.snappy,
        });

        const y = interpolate(progress, [0, 1], [28, 0]);
        const opacity = interpolate(progress, [0, 0.55, 1], [0, 0.92, 1], {
          extrapolateRight: 'clamp',
        });
        const blur = interpolate(progress, [0, 1], [5, 0]);
        const cleanWord = word.replace(/[^a-zA-Z0-9-]/g, '');
        const isHighlighted =
          highlightWords.includes(word) || highlightWords.includes(cleanWord);

        return (
          <span
            key={`${word}-${index}`}
            style={{
              display: 'inline-block',
              opacity,
              transform: `translateY(${y}px)`,
              filter: blur > 0.15 ? `blur(${blur}px)` : undefined,
              color: isHighlighted ? highlightColor : undefined,
            }}
          >
            {word}
          </span>
        );
      })}
    </div>
  );
};
