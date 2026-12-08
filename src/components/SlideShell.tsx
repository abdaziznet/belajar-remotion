import React from 'react';
import { AbsoluteFill, interpolate } from 'remotion';
import { COLORS, FONTS, type SlideMeta } from '../config/presentation';
import { useMotion } from '../context/MotionContext';
import { MotionBackground } from './MotionBackground';

interface SlideShellProps {
  children: React.ReactNode;
  slideIndex: number;
  totalSlides: number;
  variant?: SlideMeta['variant'];
}

/**
 * Dual-mode slide wrapper:
 * - In 'remotion' mode: 1920x1080 deterministic <AbsoluteFill> stage with progress chrome.
 * - In 'interactive' mode: responsive desktop/tablet/mobile container with zero forced 16:9 clamping.
 */
export const SlideShell: React.FC<SlideShellProps> = ({
  children,
  slideIndex,
  totalSlides,
  variant = 'story',
}) => {
  const { frame, durationInFrames, mode } = useMotion();

  if (mode === 'remotion') {
    const slideProgress = interpolate(frame, [0, durationInFrames], [0, 1], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });

    return (
      <AbsoluteFill
        style={{
          fontFamily: FONTS.sans,
          color: COLORS.textPrimary,
          backgroundColor: COLORS.bgBase,
        }}
      >
        <MotionBackground variant={variant} />

        <AbsoluteFill
          style={{
            padding: '58px 88px 46px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            zIndex: 1,
          }}
        >
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', minHeight: 0 }}>
            {children}
          </div>

          {/* Remotion Video Bottom Slide Progress Chrome */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              paddingTop: 22,
              borderTop: `1px solid rgba(38, 50, 71, 0.55)`,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              {Array.from({ length: totalSlides }).map((_, idx) => {
                const isActive = idx === slideIndex;
                const isPast = idx < slideIndex;
                return (
                  <div
                    key={idx}
                    style={{
                      width: isActive ? 40 : 12,
                      height: 5,
                      borderRadius: 999,
                      backgroundColor: isPast
                        ? COLORS.primaryAccent
                        : isActive
                          ? 'rgba(124, 92, 252, 0.35)'
                          : 'rgba(255, 255, 255, 0.14)',
                      position: 'relative',
                      overflow: 'hidden',
                    }}
                  >
                    {isActive && (
                      <div
                        style={{
                          position: 'absolute',
                          inset: 0,
                          width: `${slideProgress * 100}%`,
                          background: `linear-gradient(90deg, ${COLORS.primaryAccent}, ${COLORS.secondaryAccent})`,
                          borderRadius: 999,
                        }}
                      />
                    )}
                  </div>
                );
              })}
            </div>

            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 14,
                fontFamily: FONTS.mono,
                fontSize: 15,
                letterSpacing: '0.08em',
                color: COLORS.textSecondary,
              }}
            >
              <span style={{ color: COLORS.textMuted }}>MENGENAL REMOTION</span>
              <span style={{ color: COLORS.border }}>|</span>
              <span style={{ color: COLORS.textPrimary, fontWeight: 600 }}>
                {String(slideIndex + 1).padStart(2, '0')} / {String(totalSlides).padStart(2, '0')}
              </span>
            </div>
          </div>
        </AbsoluteFill>
      </AbsoluteFill>
    );
  }

  // Interactive responsive mode
  return (
    <div
      style={{
        position: 'relative',
        flex: 1,
        width: '100%',
        display: 'flex',
        flexDirection: 'column',
        fontFamily: FONTS.sans,
        color: COLORS.textPrimary,
        overflow: 'hidden',
      }}
    >
      <MotionBackground variant={variant} />
      <div className="interactive-stage" style={{ position: 'relative', zIndex: 1 }}>
        {children}
      </div>
    </div>
  );
};
