import React from 'react';
import { X } from 'lucide-react';
import { COLORS, FONTS, SLIDES_META } from '../config/presentation';

interface SlideOverviewProps {
  isOpen: boolean;
  currentSlide: number;
  onSelectSlide: (index: number) => void;
  onClose: () => void;
}

export const SlideOverview: React.FC<SlideOverviewProps> = ({
  isOpen,
  currentSlide,
  onSelectSlide,
  onClose,
}) => {
  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Ringkasan Slide"
      onClick={onClose}
      style={{
        position: 'fixed',
        inset: 0,
        backgroundColor: 'rgba(5, 8, 16, 0.86)',
        backdropFilter: 'blur(18px)',
        WebkitBackdropFilter: 'blur(18px)',
        zIndex: 60,
        display: 'flex',
        flexDirection: 'column',
        padding: 'clamp(16px, 3vw, 40px)',
        overflowY: 'auto',
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          maxWidth: 1280,
          width: '100%',
          margin: '0 auto',
          display: 'flex',
          flexDirection: 'column',
          gap: 24,
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            borderBottom: `1px solid ${COLORS.border}`,
            paddingBottom: 16,
          }}
        >
          <div>
            <div
              style={{
                fontFamily: FONTS.mono,
                fontSize: 12,
                color: COLORS.secondaryAccent,
                letterSpacing: '0.08em',
              }}
            >
              NAVIGASI CEPAT
            </div>
            <h2
              style={{
                margin: '4px 0 0',
                fontFamily: FONTS.display,
                fontSize: 'clamp(20px, 2.2vw, 28px)',
                fontWeight: 800,
                color: COLORS.textPrimary,
              }}
            >
              Ringkasan Slide
            </h2>
          </div>

          <button
            type="button"
            className="nav-btn"
            onClick={onClose}
            aria-label="Tutup Ringkasan Slide"
          >
            <X size={16} />
            <span>Tutup</span>
          </button>
        </div>

        <div className="grid-3" style={{ gap: 16 }}>
          {SLIDES_META.map((slide, idx) => {
            const isActive = idx === currentSlide;
            return (
              <button
                key={slide.id}
                type="button"
                onClick={() => onSelectSlide(idx)}
                style={{
                  textAlign: 'left',
                  padding: 18,
                  borderRadius: 16,
                  cursor: 'pointer',
                  background: isActive
                    ? 'linear-gradient(145deg, rgba(124, 92, 252, 0.22), rgba(0, 212, 255, 0.12))'
                    : 'rgba(17, 24, 39, 0.82)',
                  border: `1px solid ${
                    isActive ? COLORS.primaryAccent : COLORS.border
                  }`,
                  boxShadow: isActive
                    ? '0 0 24px rgba(124, 92, 252, 0.25)'
                    : 'none',
                  color: COLORS.textPrimary,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 8,
                  transition: 'transform 160ms ease, border-color 160ms ease',
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    width: '100%',
                  }}
                >
                  <span
                    style={{
                      fontFamily: FONTS.mono,
                      fontSize: 12,
                      fontWeight: 700,
                      color: isActive ? COLORS.highlight : COLORS.secondaryAccent,
                    }}
                  >
                    SLIDE {slide.number}
                  </span>
                  <span
                    style={{
                      fontFamily: FONTS.mono,
                      fontSize: 11,
                      color: COLORS.textMuted,
                    }}
                  >
                    {slide.shortTitle}
                  </span>
                </div>

                <div
                  style={{
                    fontFamily: FONTS.mono,
                    fontSize: 10.5,
                    color: COLORS.textSecondary,
                    letterSpacing: '0.05em',
                  }}
                >
                  {slide.eyebrow}
                </div>

                <div
                  style={{
                    fontSize: 15,
                    fontWeight: 700,
                    lineHeight: 1.35,
                    color: COLORS.textPrimary,
                  }}
                >
                  {slide.title}
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
