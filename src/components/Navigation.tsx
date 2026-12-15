import React from 'react';
import {
  ChevronLeft,
  ChevronRight,
  FileText,
  LayoutGrid,
  Maximize2,
  Minimize2,
  RotateCcw,
} from 'lucide-react';
import { COLORS, FONTS } from '../config/presentation';

interface NavigationProps {
  currentSlide: number;
  totalSlides: number;
  isFirst: boolean;
  isLast: boolean;
  isFullscreen: boolean;
  isFullscreenSupported: boolean;
  isNotesOpen: boolean;
  isTransitioning: boolean;
  onPrev: () => void;
  onNext: () => void;
  onToggleOverview: () => void;
  onToggleNotes: () => void;
  onToggleFullscreen: () => void;
  onReplay: () => void;
}

export const Navigation: React.FC<NavigationProps> = ({
  currentSlide,
  totalSlides,
  isFirst,
  isLast,
  isFullscreen,
  isFullscreenSupported,
  isNotesOpen,
  isTransitioning,
  onPrev,
  onNext,
  onToggleOverview,
  onToggleNotes,
  onToggleFullscreen,
  onReplay,
}) => {
  const currentLabel = String(currentSlide + 1).padStart(2, '0');
  const totalLabel = String(totalSlides).padStart(2, '0');

  return (
    <nav
      aria-label="Navigasi Presentasi"
      style={{
        position: 'fixed',
        bottom: 16,
        left: '50%',
        transform: 'translateX(-50%)',
        width: 'min(96vw, 1020px)',
        zIndex: 50,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 6,
      }}
    >
      <div
        style={{
          width: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 10,
          padding: '8px 12px',
          borderRadius: 18,
          backgroundColor: 'rgba(11, 16, 30, 0.82)',
          backdropFilter: 'blur(18px)',
          WebkitBackdropFilter: 'blur(18px)',
          border: `1px solid ${COLORS.border}`,
          boxShadow: '0 18px 46px rgba(0, 0, 0, 0.55)',
        }}
      >
        {/* Left: Overview, Notes & Replay */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <button
            type="button"
            className="nav-btn"
            onClick={onToggleOverview}
            title="Ringkasan Slide (O)"
            aria-label="Ringkasan Slide"
          >
            <LayoutGrid size={15} />
            <span className="hide-mobile">Ringkasan Slide</span>
          </button>

          <button
            type="button"
            className="nav-btn"
            onClick={onToggleNotes}
            title="Catatan Pembicara (N)"
            aria-label="Catatan Pembicara"
            aria-pressed={isNotesOpen}
            style={
              isNotesOpen
                ? {
                    backgroundColor: COLORS.accents.violet.soft,
                    borderColor: COLORS.primaryAccent,
                    color: COLORS.accents.violet.text,
                  }
                : undefined
            }
          >
            <FileText size={15} />
            <span className="hide-mobile">Catatan</span>
          </button>

          <button
            type="button"
            className="nav-btn hide-mobile"
            onClick={onReplay}
            title="Putar Ulang Animasi Slide"
            aria-label="Putar Ulang Animasi"
            style={{ padding: '9px 11px' }}
          >
            <RotateCcw size={14} />
          </button>
        </div>

        {/* Center: Previous / Indicator / Next */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <button
            type="button"
            className="nav-btn"
            onClick={onPrev}
            disabled={isFirst || isTransitioning}
            aria-label="Sebelumnya"
          >
            <ChevronLeft size={16} />
            <span>Sebelumnya</span>
          </button>

          <div
            style={{
              fontFamily: FONTS.mono,
              fontSize: 13,
              fontWeight: 600,
              color: COLORS.textPrimary,
              padding: '6px 12px',
              borderRadius: 10,
              backgroundColor: 'rgba(255, 255, 255, 0.05)',
              border: `1px solid rgba(255, 255, 255, 0.08)`,
              fontVariantNumeric: 'tabular-nums',
              whiteSpace: 'nowrap',
            }}
          >
            {currentLabel} / {totalLabel}
          </div>

          <button
            type="button"
            className="nav-btn nav-btn-primary"
            onClick={onNext}
            disabled={isLast || isTransitioning}
            aria-label="Berikutnya"
          >
            <span>Berikutnya</span>
            <ChevronRight size={16} />
          </button>
        </div>

        {/* Right: Fullscreen */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          {isFullscreenSupported && (
            <button
              type="button"
              className="nav-btn"
              onClick={onToggleFullscreen}
              title={isFullscreen ? 'Keluar dari Layar Penuh (F)' : 'Layar Penuh (F)'}
              aria-label={isFullscreen ? 'Keluar dari Layar Penuh' : 'Layar Penuh'}
            >
              {isFullscreen ? <Minimize2 size={15} /> : <Maximize2 size={15} />}
              <span className="hide-mobile">
                {isFullscreen ? 'Keluar dari Layar Penuh' : 'Layar Penuh'}
              </span>
            </button>
          )}
        </div>
      </div>

      {/* Subtle keyboard shortcut hint */}
      <div
        className="hide-mobile"
        style={{
          fontFamily: FONTS.mono,
          fontSize: 11,
          color: COLORS.textMuted,
          letterSpacing: '0.03em',
        }}
      >
        ← Sebelumnya | Berikutnya → | N Catatan | F Layar Penuh
      </div>
    </nav>
  );
};
