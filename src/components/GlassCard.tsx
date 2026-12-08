import React from 'react';
import { COLORS, type AccentKey } from '../config/presentation';
import { useMotion } from '../context/MotionContext';

interface GlassCardProps {
  children: React.ReactNode;
  accent?: AccentKey;
  style?: React.CSSProperties;
  padding?: number | string;
  interactive?: boolean;
}

export const GlassCard: React.FC<GlassCardProps> = ({
  children,
  accent = 'violet',
  style,
  padding,
  interactive = true,
}) => {
  const { mode } = useMotion();
  const palette = COLORS.accents[accent];
  const cardPadding =
    padding !== undefined
      ? padding
      : mode === 'remotion'
        ? 28
        : 'clamp(16px, 1.8vw, 26px)';

  return (
    <div
      className={mode === 'interactive' && interactive ? 'interactive-card' : undefined}
      style={{
        position: 'relative',
        background: `linear-gradient(155deg, rgba(17, 24, 39, 0.86) 0%, rgba(8, 11, 20, 0.92) 100%)`,
        border: `1px solid ${COLORS.border}`,
        borderRadius: mode === 'remotion' ? 22 : 18,
        padding: cardPadding,
        boxShadow:
          '0 18px 42px rgba(0, 0, 0, 0.42), inset 0 1px 0 rgba(255, 255, 255, 0.08)',
        overflow: 'hidden',
        ...style,
      }}
    >
      {/* Top specular accent line */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: '14%',
          right: '14%',
          height: 1,
          background: `linear-gradient(90deg, transparent 0%, ${palette.glow} 50%, transparent 100%)`,
          pointerEvents: 'none',
        }}
      />

      {/* Corner radial glow */}
      <div
        style={{
          position: 'absolute',
          top: -64,
          right: -64,
          width: 190,
          height: 190,
          borderRadius: '50%',
          background: `radial-gradient(circle, ${palette.soft} 0%, transparent 72%)`,
          pointerEvents: 'none',
        }}
      />

      <div style={{ position: 'relative', zIndex: 1, height: '100%' }}>
        {children}
      </div>
    </div>
  );
};
