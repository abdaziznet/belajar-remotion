import React, { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, Clock, Eye, Mic, RotateCcw } from 'lucide-react';
import { COLORS, FONTS, SLIDES_META } from '../config/presentation';
import { SPEAKER_NOTES } from '../data/speakerNotes';

interface PresenterWindowViewProps {
  currentSlide: number;
  totalSlides: number;
  onPrev: () => void;
  onNext: () => void;
}

export const PresenterWindowView: React.FC<PresenterWindowViewProps> = ({
  currentSlide,
  totalSlides,
  onPrev,
  onNext,
}) => {
  const [elapsedSeconds, setElapsedSeconds] = useState(0);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setElapsedSeconds((s) => s + 1);
    }, 1000);
    return () => window.clearInterval(interval);
  }, []);

  const minutes = String(Math.floor(elapsedSeconds / 60)).padStart(2, '0');
  const seconds = String(elapsedSeconds % 60).padStart(2, '0');

  const note = SPEAKER_NOTES[currentSlide];
  const currentMeta = SLIDES_META[currentSlide];
  const nextMeta = SLIDES_META[currentSlide + 1];

  return (
    <div
      style={{
        minHeight: '100dvh',
        backgroundColor: COLORS.bgBase,
        color: COLORS.textPrimary,
        fontFamily: FONTS.sans,
        padding: 'clamp(16px, 2.5vw, 32px)',
        display: 'flex',
        flexDirection: 'column',
        gap: 20,
      }}
    >
      {/* Top Bar */}
      <header
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: 12,
          padding: '14px 20px',
          borderRadius: 16,
          backgroundColor: COLORS.bgSecondary,
          border: `1px solid ${COLORS.border}`,
        }}
      >
        <div>
          <div style={{ fontFamily: FONTS.mono, fontSize: 12, color: COLORS.secondaryAccent }}>
            PRESENTER VIEW • SINKRON OTOMATIS
          </div>
          <div style={{ fontSize: 18, fontWeight: 700, marginTop: 2 }}>
            Slide {note.slideNumber} / {String(totalSlides).padStart(2, '0')} — {currentMeta.shortTitle}
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 8,
              padding: '8px 14px',
              borderRadius: 10,
              backgroundColor: 'rgba(255,255,255,0.05)',
              fontFamily: FONTS.mono,
              fontSize: 15,
              fontWeight: 700,
              color: COLORS.highlight,
            }}
          >
            <Clock size={15} />
            <span>
              {minutes}:{seconds}
            </span>
          </div>

          <button
            type="button"
            className="nav-btn"
            onClick={() => setElapsedSeconds(0)}
            title="Reset Timer"
          >
            <RotateCcw size={14} />
            <span>Reset</span>
          </button>

          <button
            type="button"
            className="nav-btn"
            onClick={onPrev}
            disabled={currentSlide === 0}
          >
            <ArrowLeft size={15} />
            <span>Sebelumnya</span>
          </button>

          <button
            type="button"
            className="nav-btn nav-btn-primary"
            onClick={onNext}
            disabled={currentSlide === totalSlides - 1}
          >
            <span>Berikutnya</span>
            <ArrowRight size={15} />
          </button>
        </div>
      </header>

      {/* Main Presenter Grid */}
      <div className="grid-2-wide" style={{ flex: 1, gap: 20, alignItems: 'stretch' }}>
        {/* Left: Large Readable Script */}
        <section
          style={{
            padding: 24,
            borderRadius: 18,
            backgroundColor: 'rgba(17, 24, 39, 0.85)',
            border: `1px solid ${COLORS.border}`,
            display: 'flex',
            flexDirection: 'column',
            gap: 18,
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8 }}>
            <span style={{ fontFamily: FONTS.mono, fontSize: 12, color: COLORS.accents.violet.text }}>
              NASKAH PEMBICARA — SLIDE {note.slideNumber}
            </span>
            <div style={{ display: 'flex', gap: 10, fontFamily: FONTS.mono, fontSize: 12 }}>
              <span style={{ color: COLORS.secondaryAccent }}>Live: {note.liveDuration}</span>
              <span style={{ color: COLORS.highlight }}>
                <Mic size={12} style={{ verticalAlign: 'middle', marginRight: 4 }} />
                VO: {note.voiceOverDuration}
              </span>
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 14, flex: 1 }}>
            {note.script.map((paragraph, i) => (
              <p
                key={i}
                style={{
                  margin: 0,
                  fontSize: 'clamp(17px, 1.45vw, 22px)',
                  lineHeight: 1.65,
                  color: COLORS.textPrimary,
                }}
              >
                {paragraph}
              </p>
            ))}
          </div>

          <div
            style={{
              padding: 16,
              borderRadius: 14,
              background: 'rgba(0, 212, 255, 0.08)',
              border: `1px solid ${COLORS.accents.cyan.glow}`,
            }}
          >
            <div style={{ fontFamily: FONTS.mono, fontSize: 11, color: COLORS.highlight, marginBottom: 6 }}>
              KALIMAT JEMBATAN KE SLIDE BERIKUTNYA
            </div>
            <div style={{ fontSize: 16, lineHeight: 1.5, fontStyle: 'italic' }}>
              &ldquo;{note.transitionCue}&rdquo;
            </div>
          </div>
        </section>

        {/* Right: Current Slide Info, Visual Cue, Key Terms & Next Slide */}
        <aside style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div
            style={{
              padding: 20,
              borderRadius: 18,
              backgroundColor: 'rgba(17, 24, 39, 0.85)',
              border: `1px solid ${COLORS.border}`,
            }}
          >
            <div style={{ fontFamily: FONTS.mono, fontSize: 11, color: COLORS.secondaryAccent, marginBottom: 6 }}>
              SLIDE AKTIF ({currentMeta.number})
            </div>
            <div style={{ fontSize: 20, fontWeight: 700, lineHeight: 1.3 }}>{currentMeta.title}</div>
          </div>

          <div
            style={{
              padding: 20,
              borderRadius: 18,
              backgroundColor: 'rgba(17, 24, 39, 0.85)',
              border: `1px solid ${COLORS.border}`,
            }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 6,
                fontFamily: FONTS.mono,
                fontSize: 11,
                color: COLORS.textMuted,
                marginBottom: 8,
              }}
            >
              <Eye size={14} color={COLORS.secondaryAccent} />
              <span>CUE VISUAL DI LAYAR</span>
            </div>
            <div style={{ fontSize: 15, lineHeight: 1.5, color: COLORS.textSecondary }}>
              {note.visualCue}
            </div>
          </div>

          <div
            style={{
              padding: 20,
              borderRadius: 18,
              backgroundColor: 'rgba(17, 24, 39, 0.85)',
              border: `1px solid ${COLORS.border}`,
            }}
          >
            <div style={{ fontFamily: FONTS.mono, fontSize: 11, color: COLORS.textMuted, marginBottom: 10 }}>
              PENEKANAN ISTILAH PENTING
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              {note.keyTerms.map((term) => (
                <span
                  key={term}
                  style={{
                    fontFamily: FONTS.mono,
                    fontSize: 13,
                    padding: '6px 12px',
                    borderRadius: 9,
                    backgroundColor: COLORS.accents.violet.soft,
                    border: `1px solid ${COLORS.accents.violet.glow}`,
                    color: COLORS.accents.violet.text,
                  }}
                >
                  {term}
                </span>
              ))}
            </div>
          </div>

          <div
            style={{
              padding: 20,
              borderRadius: 18,
              backgroundColor: 'rgba(17, 24, 39, 0.65)',
              border: `1px dashed ${COLORS.border}`,
            }}
          >
            <div style={{ fontFamily: FONTS.mono, fontSize: 11, color: COLORS.textMuted, marginBottom: 6 }}>
              SLIDE BERIKUTNYA
            </div>
            {nextMeta ? (
              <div style={{ fontSize: 16, fontWeight: 600, color: COLORS.textSecondary }}>
                {nextMeta.number} — {nextMeta.shortTitle}: {nextMeta.title}
              </div>
            ) : (
              <div style={{ fontSize: 15, color: COLORS.highlight }}>Akhir Presentasi</div>
            )}
          </div>
        </aside>
      </div>
    </div>
  );
};
