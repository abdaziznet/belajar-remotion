import React from 'react';
import { ArrowRight, Check, Clapperboard, Code2, Cpu, Layers, Sparkles } from 'lucide-react';
import { interpolate } from 'remotion';
import { COLORS, FONTS } from '../config/presentation';
import { useMotion } from '../context/MotionContext';
import { EyebrowBadge, KineticText } from '../components/AnimatedText';
import { GlassCard } from '../components/GlassCard';
import { Floating, Reveal } from '../components/MotionPrimitives';
import { ReactMark, RemotionMark, TypeScriptMark } from '../components/TechLogos';
import { SlideShell } from '../components/SlideShell';

interface SlideProps {
  slideIndex: number;
  totalSlides: number;
}

const CAPABILITIES = [
  'Membangun elemen visual menggunakan React Components',
  'Mengontrol animasi secara presisi berdasarkan Frame',
  'Menggabungkan teks, gambar, audio, dan video',
  'Membuat konten dinamis berdasarkan data (Data-driven)',
  'Menggunakan kembali komponen visual di berbagai video',
  'Menghasilkan video melalui proses Rendering otomatis',
];

const ARCH_STEPS = [
  { label: 'React + TypeScript', sub: 'UI & Logic', icon: Code2, accent: 'cyan' as const },
  { label: 'Remotion Components', sub: 'Composition & Sequence', icon: Layers, accent: 'violet' as const },
  { label: 'Animation & Timeline', sub: 'Frame-based Motion', icon: Sparkles, accent: 'mint' as const },
  { label: 'Rendering Engine', sub: 'Headless Browser + FFmpeg', icon: Cpu, accent: 'cyan' as const },
  { label: 'Final Video', sub: 'MP4 / WebM / Stills', icon: Clapperboard, accent: 'mint' as const },
];

export const Slide03Solution: React.FC<SlideProps> = ({
  slideIndex,
  totalSlides,
}) => {
  const { frame, mode } = useMotion();
  const isRemotion = mode === 'remotion';
  const activeStep = Math.floor((frame / 26) % ARCH_STEPS.length);

  return (
    <SlideShell slideIndex={slideIndex} totalSlides={totalSlides} variant="solution">
      <div style={{ display: 'flex', flexDirection: 'column', gap: isRemotion ? 24 : 18, flex: 1, justifyContent: 'center' }}>
        {/* Header with official Remotion introduction */}
        <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', flexWrap: 'wrap', gap: 16 }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10, maxWidth: 960 }}>
            <EyebrowBadge
              text="MEMPERKENALKAN REMOTION"
              accent="cyan"
              delay={2}
              icon={<RemotionMark size={16} />}
            />

            <KineticText
              text="Video Creation Meets React."
              delay={8}
              stagger={4}
              highlightWords={['React.']}
              highlightColor={COLORS.secondaryAccent}
              style={{
                fontSize: isRemotion ? 64 : 'clamp(28px, 3.5vw, 54px)',
                fontWeight: 800,
                letterSpacing: '-0.035em',
                lineHeight: 1.06,
              }}
            />

            <Reveal delay={18} distance={14}>
              <p
                style={{
                  margin: 0,
                  fontSize: isRemotion ? 22 : 'clamp(14px, 1.25vw, 19px)',
                  color: COLORS.textSecondary,
                  lineHeight: 1.5,
                }}
              >
                Bangun video menggunakan pendekatan yang sudah dikenal oleh developer.{' '}
                <span style={{ color: COLORS.textPrimary, fontWeight: 500 }}>
                  Remotion adalah sebuah Framework berbasis React yang memungkinkan developer membuat video menggunakan kode.
                </span>
              </p>
            </Reveal>
          </div>

          <Reveal delay={14} distance={18}>
            <Floating amplitude={4} speed={0.05}>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 12,
                  padding: '12px 18px',
                  borderRadius: 16,
                  backgroundColor: 'rgba(17, 24, 39, 0.85)',
                  border: `1px solid ${COLORS.border}`,
                }}
              >
                <RemotionMark size={38} />
                <ReactMark size={30} />
                <TypeScriptMark size={26} />
              </div>
            </Floating>
          </Reveal>
        </div>

        {/* Capabilities Grid */}
        <Reveal delay={22} distance={18}>
          <GlassCard accent="violet" padding={isRemotion ? 24 : 18}>
            <div className="grid-3" style={{ gap: isRemotion ? 14 : 12 }}>
              {CAPABILITIES.map((cap, idx) => (
                <Reveal key={cap} delay={24 + idx * 4} distance={12}>
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'flex-start',
                      gap: 10,
                      padding: isRemotion ? '10px 12px' : '8px 10px',
                      borderRadius: 10,
                      backgroundColor: 'rgba(255,255,255,0.03)',
                      border: '1px solid rgba(255,255,255,0.06)',
                    }}
                  >
                    <div
                      style={{
                        width: 22,
                        height: 22,
                        borderRadius: 6,
                        backgroundColor: COLORS.accents.mint.soft,
                        color: COLORS.highlight,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0,
                        marginTop: 1,
                      }}
                    >
                      <Check size={14} />
                    </div>
                    <span
                      style={{
                        fontSize: isRemotion ? 16 : 'clamp(12px, 0.95vw, 15px)',
                        lineHeight: 1.4,
                        color: COLORS.textPrimary,
                      }}
                    >
                      {cap}
                    </span>
                  </div>
                </Reveal>
              ))}
            </div>
          </GlassCard>
        </Reveal>

        {/* Animated Visual Architecture Pipeline */}
        <Reveal delay={34} distance={20}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <span
              style={{
                fontFamily: FONTS.mono,
                fontSize: isRemotion ? 13 : 11,
                color: COLORS.secondaryAccent,
                letterSpacing: '0.08em',
              }}
            >
              ARSITEKTUR KONSEPTUAL REMOTION
            </span>

            <div className="arch-flow">
              {ARCH_STEPS.map((step, idx) => {
                const Icon = step.icon;
                const palette = COLORS.accents[step.accent];
                const isPulse = idx === activeStep;
                const pulseScale = isPulse
                  ? interpolate(Math.sin(frame * 0.25), [-1, 1], [1, 1.03])
                  : 1;

                return (
                  <React.Fragment key={step.label}>
                    <div
                      style={{
                        flex: 1,
                        padding: isRemotion ? '16px 16px' : '12px 14px',
                        borderRadius: 16,
                        backgroundColor: isPulse
                          ? 'rgba(124, 92, 252, 0.14)'
                          : 'rgba(17, 24, 39, 0.8)',
                        border: `1px solid ${isPulse ? palette.solid : COLORS.border}`,
                        boxShadow: isPulse ? `0 0 24px ${palette.glow}` : 'none',
                        transform: `scale(${pulseScale})`,
                        display: 'flex',
                        flexDirection: 'column',
                        gap: 8,
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                        <div
                          style={{
                            width: 32,
                            height: 32,
                            borderRadius: 9,
                            backgroundColor: palette.soft,
                            color: palette.text,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                          }}
                        >
                          <Icon size={17} />
                        </div>
                        <span
                          style={{
                            fontFamily: FONTS.mono,
                            fontSize: 11,
                            color: COLORS.textMuted,
                          }}
                        >
                          0{idx + 1}
                        </span>
                      </div>
                      <div>
                        <div
                          style={{
                            fontSize: isRemotion ? 16 : 'clamp(13px, 0.95vw, 15px)',
                            fontWeight: 700,
                            color: COLORS.textPrimary,
                          }}
                        >
                          {step.label}
                        </div>
                        <div
                          style={{
                            fontSize: isRemotion ? 13 : 11,
                            color: COLORS.textSecondary,
                            marginTop: 2,
                          }}
                        >
                          {step.sub}
                        </div>
                      </div>
                    </div>

                    {idx < ARCH_STEPS.length - 1 && (
                      <div
                        className="arch-arrow-horizontal"
                        style={{
                          color: idx === activeStep ? COLORS.secondaryAccent : COLORS.textMuted,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          flexShrink: 0,
                        }}
                      >
                        <ArrowRight size={18} />
                      </div>
                    )}
                  </React.Fragment>
                );
              })}
            </div>
          </div>
        </Reveal>

        {/* Closing Transition Cue */}
        <Reveal delay={44} distance={12}>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: 12,
              padding: isRemotion ? '14px 20px' : '12px 16px',
              borderRadius: 14,
              backgroundColor: 'rgba(17, 24, 39, 0.72)',
              border: `1px solid ${COLORS.border}`,
            }}
          >
            <span
              style={{
                fontSize: isRemotion ? 16 : 'clamp(12px, 0.95vw, 15px)',
                color: COLORS.textSecondary,
              }}
            >
              Dari kebutuhan produksi video yang semakin kompleks, kini developer memiliki pendekatan baru untuk membangun video melalui kode.
            </span>
            <span
              style={{
                fontFamily: FONTS.mono,
                fontSize: isRemotion ? 15 : 13,
                color: COLORS.highlight,
                fontWeight: 600,
              }}
            >
              Bagaimana Remotion Bekerja? →
            </span>
          </div>
        </Reveal>
      </div>
    </SlideShell>
  );
};
