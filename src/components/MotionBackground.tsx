import React from 'react';
import { interpolate } from 'remotion';
import { COLORS, type SlideMeta } from '../config/presentation';
import { useMotion } from '../context/MotionContext';

interface MotionBackgroundProps {
  variant?: SlideMeta['variant'];
}

export const MotionBackground: React.FC<MotionBackgroundProps> = ({
  variant = 'story',
}) => {
  const { frame, durationInFrames } = useMotion();

  const phase = (frame / Math.max(durationInFrames, 180)) * Math.PI * 2;
  const orb1X = Math.sin(phase) * 56;
  const orb1Y = Math.cos(phase * 0.85) * 44;
  const orb2X = Math.cos(phase * 0.9) * 68;
  const orb2Y = Math.sin(phase * 1.1) * 52;
  const gridOpacity = interpolate(Math.sin(phase * 1.4), [-1, 1], [0.035, 0.065]);

  const primaryGlow =
    variant === 'problem'
      ? 'rgba(245, 158, 11, 0.20)'
      : variant === 'code' || variant === 'showcase'
        ? COLORS.accents.cyan.glow
        : variant === 'closing' || variant === 'compare'
          ? COLORS.accents.mint.glow
          : COLORS.accents.violet.glow;

  const secondaryGlow =
    variant === 'ecosystem' || variant === 'workflow'
      ? COLORS.accents.violet.glow
      : variant === 'closing'
        ? COLORS.accents.violet.glow
        : COLORS.accents.cyan.glow;

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        backgroundColor: COLORS.bgBase,
        overflow: 'hidden',
        pointerEvents: 'none',
        zIndex: 0,
      }}
    >
      {/* Top-left drifting luminous orb */}
      <div
        style={{
          position: 'absolute',
          top: -220 + orb1Y,
          left: -180 + orb1X,
          width: 820,
          height: 820,
          borderRadius: '50%',
          background: `radial-gradient(circle, ${primaryGlow} 0%, transparent 66%)`,
          filter: 'blur(46px)',
        }}
      />

      {/* Bottom-right drifting luminous orb */}
      <div
        style={{
          position: 'absolute',
          bottom: -260 + orb2Y,
          right: -160 + orb2X,
          width: 880,
          height: 880,
          borderRadius: '50%',
          background: `radial-gradient(circle, ${secondaryGlow} 0%, transparent 66%)`,
          filter: 'blur(54px)',
        }}
      />

      {/* Center subtle radial depth */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'radial-gradient(ellipse 75% 65% at 50% 42%, rgba(124, 92, 252, 0.06) 0%, transparent 72%)',
        }}
      />

      {/* Architectural grid */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: `
            linear-gradient(to right, rgba(255,255,255,${gridOpacity}) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(255,255,255,${gridOpacity}) 1px, transparent 1px)
          `,
          backgroundSize: '72px 72px',
          maskImage:
            'radial-gradient(ellipse 85% 78% at 50% 48%, black 32%, transparent 100%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 85% 78% at 50% 48%, black 32%, transparent 100%)',
        }}
      />
    </div>
  );
};
