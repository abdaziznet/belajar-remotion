import React from 'react';
import {
  ArrowRight,
  Clock,
  ExternalLink,
  Eye,
  FileText,
  Mic,
  Sparkles,
  X,
} from 'lucide-react';
import { COLORS, FONTS } from '../config/presentation';
import { SPEAKER_NOTES } from '../data/speakerNotes';

interface SpeakerNotesPanelProps {
  isOpen: boolean;
  currentSlide: number;
  totalSlides: number;
  onClose: () => void;
  onOpenPresenterWindow: () => void;
}

export const SpeakerNotesPanel: React.FC<SpeakerNotesPanelProps> = ({
  isOpen,
  currentSlide,
  totalSlides,
  onClose,
  onOpenPresenterWindow,
}) => {
  if (!isOpen) return null;

  const note = SPEAKER_NOTES[currentSlide];
  if (!note) return null;

  return (
    <aside
      aria-label="Catatan Pembicara"
      style={{
        position: 'fixed',
        top: 18,
        right: 18,
        bottom: 96,
        width: 'min(440px, calc(100vw - 36px))',
        zIndex: 55,
        borderRadius: 20,
        backgroundColor: 'rgba(10, 15, 28, 0.92)',
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
        border: `1px solid ${COLORS.border}`,
        boxShadow: '0 24px 64px rgba(0, 0, 0, 0.68)',
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden',
      }}
    >
      {/* Header */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 10,
          padding: '14px 18px',
          borderBottom: `1px solid ${COLORS.border}`,
          backgroundColor: 'rgba(17, 24, 39, 0.72)',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div
            style={{
              width: 30,
              height: 30,
              borderRadius: 9,
              backgroundColor: COLORS.accents.violet.soft,
              border: `1px solid ${COLORS.accents.violet.glow}`,
              color: COLORS.accents.violet.text,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <FileText size={15} />
          </div>
          <div>
            <div
              style={{
                fontFamily: FONTS.mono,
                fontSize: 11,
                color: COLORS.secondaryAccent,
                letterSpacing: '0.07em',
              }}
            >
              CATATAN PEMBICARA • {note.slideNumber} / {String(totalSlides).padStart(2, '0')}
            </div>
            <div
              style={{
                fontSize: 14,
                fontWeight: 700,
                color: COLORS.textPrimary,
              }}
            >
              {note.shortTitle}
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          <button
            type="button"
            className="nav-btn"
            onClick={onOpenPresenterWindow}
            title="Buka Presenter Mode di jendela terpisah"
            style={{ padding: '6px 10px', fontSize: 11.5 }}
          >
            <ExternalLink size={13} />
            <span>Presenter View</span>
          </button>

          <button
            type="button"
            className="nav-btn"
            onClick={onClose}
            aria-label="Tutup Catatan Pembicara"
            style={{ padding: '6px 8px' }}
          >
            <X size={15} />
          </button>
        </div>
      </div>

      {/* Scrollable Body */}
      <div
        style={{
          flex: 1,
          overflowY: 'auto',
          padding: 18,
          display: 'flex',
          flexDirection: 'column',
          gap: 16,
        }}
      >
        {/* Timing Badges */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 6,
              padding: '5px 10px',
              borderRadius: 999,
              backgroundColor: COLORS.accents.cyan.soft,
              border: `1px solid ${COLORS.accents.cyan.glow}`,
              fontFamily: FONTS.mono,
              fontSize: 11,
              color: COLORS.secondaryAccent,
            }}
          >
            <Clock size={12} />
            <span>Live: {note.liveDuration}</span>
          </div>

          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 6,
              padding: '5px 10px',
              borderRadius: 999,
              backgroundColor: COLORS.accents.mint.soft,
              border: `1px solid ${COLORS.accents.mint.glow}`,
              fontFamily: FONTS.mono,
              fontSize: 11,
              color: COLORS.highlight,
            }}
          >
            <Mic size={12} />
            <span>VO MP4: {note.voiceOverDuration}</span>
          </div>
        </div>

        {/* Visual Cue */}
        <div
          style={{
            padding: '10px 12px',
            borderRadius: 12,
            backgroundColor: 'rgba(255, 255, 255, 0.03)',
            border: `1px solid ${COLORS.border}`,
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 6,
              fontFamily: FONTS.mono,
              fontSize: 10.5,
              color: COLORS.textMuted,
              marginBottom: 4,
              letterSpacing: '0.06em',
            }}
          >
            <Eye size={12} color={COLORS.secondaryAccent} />
            <span>CUE VISUAL DI LAYAR</span>
          </div>
          <div
            style={{
              fontSize: 12.5,
              lineHeight: 1.45,
              color: COLORS.textSecondary,
            }}
          >
            {note.visualCue}
          </div>
        </div>

        {/* Ready-to-read Script */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          <div
            style={{
              fontFamily: FONTS.mono,
              fontSize: 11,
              color: COLORS.accents.violet.text,
              letterSpacing: '0.07em',
            }}
          >
            NASKAH SIAP BACA
          </div>
          {note.script.map((paragraph, idx) => (
            <p
              key={idx}
              style={{
                margin: 0,
                fontSize: 15,
                lineHeight: 1.62,
                color: COLORS.textPrimary,
              }}
            >
              {paragraph}
            </p>
          ))}
        </div>

        {/* Key Terms */}
        <div>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 6,
              fontFamily: FONTS.mono,
              fontSize: 10.5,
              color: COLORS.textMuted,
              marginBottom: 8,
              letterSpacing: '0.06em',
            }}
          >
            <Sparkles size={12} color={COLORS.highlight} />
            <span>PENEKANAN ISTILAH</span>
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
            {note.keyTerms.map((term) => (
              <span
                key={term}
                style={{
                  fontFamily: FONTS.mono,
                  fontSize: 11.5,
                  padding: '4px 10px',
                  borderRadius: 8,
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

        {/* Transition Cue */}
        <div
          style={{
            padding: '12px 14px',
            borderRadius: 12,
            background:
              'linear-gradient(135deg, rgba(124, 92, 252, 0.14), rgba(0, 212, 255, 0.09))',
            border: `1px solid ${COLORS.accents.cyan.glow}`,
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 6,
              fontFamily: FONTS.mono,
              fontSize: 10.5,
              color: COLORS.highlight,
              marginBottom: 5,
              letterSpacing: '0.06em',
            }}
          >
            <ArrowRight size={12} />
            <span>KALIMAT JEMBATAN KE SLIDE BERIKUTNYA</span>
          </div>
          <div
            style={{
              fontSize: 13.5,
              lineHeight: 1.5,
              color: COLORS.textPrimary,
              fontStyle: 'italic',
            }}
          >
            &ldquo;{note.transitionCue}&rdquo;
          </div>
        </div>
      </div>

      {/* Footer Hint */}
      <div
        style={{
          padding: '10px 18px',
          borderTop: `1px solid ${COLORS.border}`,
          fontFamily: FONTS.mono,
          fontSize: 11,
          color: COLORS.textMuted,
          display: 'flex',
          justifyContent: 'space-between',
        }}
      >
        <span>Tekan N untuk buka/tutup</span>
        <span>Esc untuk tutup</span>
      </div>
    </aside>
  );
};
