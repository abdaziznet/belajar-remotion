import React from 'react';
import { BookOpen, ExternalLink, Sparkles } from 'lucide-react';
import { COLORS, FONTS } from '../config/presentation';
import { useMotion } from '../context/MotionContext';
import { EyebrowBadge, KineticText } from '../components/AnimatedText';
import { Floating, Reveal } from '../components/MotionPrimitives';
import { RemotionMark } from '../components/TechLogos';
import { SlideShell } from '../components/SlideShell';

interface SlideProps {
  slideIndex: number;
  totalSlides: number;
}

const CODE_PARTICLES = [
  { label: '<Composition />', top: '12%', left: '7%', speed: 0.04, amp: 8 },
  { label: 'useCurrentFrame()', top: '20%', right: '8%', speed: 0.05, amp: 10 },
  { label: 'spring({ fps })', bottom: '22%', left: '9%', speed: 0.045, amp: 9 },
  { label: 'interpolate()', bottom: '18%', right: '10%', speed: 0.038, amp: 7 },
];

export const Slide10Closing: React.FC<SlideProps> = ({
  slideIndex,
  totalSlides,
}) => {
  const { mode } = useMotion();
  const isRemotion = mode === 'remotion';

  return (
    <SlideShell slideIndex={slideIndex} totalSlides={totalSlides} variant="closing">
      <div
        style={{
          position: 'relative',
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          textAlign: 'center',
          gap: isRemotion ? 26 : 20,
        }}
      >
        {/* Floating Code Particles (hidden on very narrow mobile so content stays crisp) */}
        <div className="hide-mobile" style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
          {CODE_PARTICLES.map((p, idx) => (
            <div
              key={p.label}
              style={{
                position: 'absolute',
                top: p.top,
                bottom: p.bottom,
                left: p.left,
                right: p.right,
              }}
            >
              <Floating amplitude={p.amp} speed={p.speed} offset={idx * 1.5}>
                <div
                  style={{
                    fontFamily: FONTS.mono,
                    fontSize: isRemotion ? 14 : 12,
                    padding: '7px 14px',
                    borderRadius: 999,
                    backgroundColor: 'rgba(17, 24, 39, 0.72)',
                    border: `1px solid ${COLORS.border}`,
                    color: idx % 2 === 0 ? COLORS.secondaryAccent : COLORS.accents.violet.text,
                    opacity: 0.78,
                  }}
                >
                  {p.label}
                </div>
              </Floating>
            </div>
          ))}
        </div>

        {/* Remotion Emblem */}
        <Reveal delay={4} distance={18} springPreset="snappy">
          <Floating amplitude={4} speed={0.045}>
            <div
              style={{
                padding: 12,
                borderRadius: 22,
                backgroundColor: 'rgba(17, 24, 39, 0.85)',
                border: `1px solid ${COLORS.border}`,
                boxShadow: `0 0 36px rgba(124, 92, 252, 0.25)`,
              }}
            >
              <RemotionMark size={isRemotion ? 58 : 46} />
            </div>
          </Floating>
        </Reveal>

        <EyebrowBadge
          text="THINK IN CODE. CREATE IN MOTION."
          accent="mint"
          delay={8}
          icon={<Sparkles size={14} />}
        />

        <KineticText
          text="Saatnya Mengubah Kode Menjadi Kreativitas."
          delay={12}
          stagger={4}
          align="center"
          highlightWords={['Kode', 'Kreativitas.']}
          highlightColor={COLORS.highlight}
          style={{
            fontSize: isRemotion ? 68 : 'clamp(28px, 3.8vw, 56px)',
            fontWeight: 800,
            letterSpacing: '-0.035em',
            lineHeight: 1.07,
            maxWidth: 1020,
          }}
        />

        <Reveal delay={24} distance={16} springPreset="gentle">
          <p
            style={{
              margin: 0,
              fontSize: isRemotion ? 24 : 'clamp(15px, 1.4vw, 21px)',
              fontWeight: 600,
              color: COLORS.secondaryAccent,
            }}
          >
            Bangun sesuatu yang luar biasa dengan Remotion.
          </p>
        </Reveal>

        <Reveal delay={30} distance={16} springPreset="gentle">
          <p
            style={{
              margin: 0,
              fontSize: isRemotion ? 19 : 'clamp(13px, 1.05vw, 17px)',
              lineHeight: 1.55,
              color: COLORS.textSecondary,
              maxWidth: 820,
            }}
          >
            Remotion membuka pendekatan baru dalam produksi video dengan menggabungkan kekuatan React, programming, dan Motion Graphics. Dari konten sederhana hingga automated video production, semuanya dapat dibangun melalui kode.
          </p>
        </Reveal>

        {/* CTA & Official Links */}
        <Reveal delay={38} distance={16} springPreset="snappy">
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 14,
              marginTop: 6,
            }}
          >
            <div
              style={{
                fontFamily: FONTS.mono,
                fontSize: isRemotion ? 15 : 13,
                color: COLORS.highlight,
                letterSpacing: '0.06em',
                textTransform: 'uppercase',
              }}
            >
              Mulai Eksplorasi Remotion.
            </div>

            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexWrap: 'wrap',
                gap: 14,
              }}
            >
              <a
                href="https://www.remotion.dev/"
                target="_blank"
                rel="noreferrer"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 10,
                  padding: isRemotion ? '14px 24px' : '11px 18px',
                  borderRadius: 14,
                  background: `linear-gradient(135deg, ${COLORS.primaryAccent}, #5B3DF5)`,
                  color: '#FFFFFF',
                  textDecoration: 'none',
                  fontFamily: FONTS.mono,
                  fontSize: isRemotion ? 16 : 13,
                  fontWeight: 600,
                  boxShadow: '0 10px 28px rgba(124, 92, 252, 0.35)',
                }}
              >
                <span>https://www.remotion.dev/</span>
                <ExternalLink size={16} />
              </a>

              <a
                href="https://www.remotion.dev/docs"
                target="_blank"
                rel="noreferrer"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 10,
                  padding: isRemotion ? '14px 24px' : '11px 18px',
                  borderRadius: 14,
                  backgroundColor: 'rgba(17, 24, 39, 0.85)',
                  border: `1px solid ${COLORS.border}`,
                  color: COLORS.textPrimary,
                  textDecoration: 'none',
                  fontFamily: FONTS.mono,
                  fontSize: isRemotion ? 16 : 13,
                  fontWeight: 600,
                }}
              >
                <BookOpen size={16} color={COLORS.secondaryAccent} />
                <span>https://www.remotion.dev/docs</span>
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </SlideShell>
  );
};
