import React from 'react';
import {
  BarChart3,
  BookOpen,
  Briefcase,
  Code2,
  Film,
  Megaphone,
  Sparkles,
  UserCheck,
  Workflow,
} from 'lucide-react';
import { interpolate, spring } from 'remotion';
import { COLORS, FONTS } from '../config/presentation';
import { SPRINGS } from '../animations/presets';
import { useMotion } from '../context/MotionContext';
import { EyebrowBadge, KineticText } from '../components/AnimatedText';
import { GlassCard } from '../components/GlassCard';
import { Floating, Reveal } from '../components/MotionPrimitives';
import { SlideShell } from '../components/SlideShell';

interface SlideProps {
  slideIndex: number;
  totalSlides: number;
}

const DEMAND_PILLS = [
  { label: 'Komunikasi Bisnis', icon: Briefcase, accent: 'violet' as const },
  { label: 'Digital Marketing', icon: Megaphone, accent: 'cyan' as const },
  { label: 'Edukasi Digital', icon: BookOpen, accent: 'mint' as const },
  { label: 'Visualisasi Data', icon: BarChart3, accent: 'cyan' as const },
  { label: 'Personalisasi Konten', icon: UserCheck, accent: 'violet' as const },
  { label: 'Otomatisasi Proses', icon: Workflow, accent: 'mint' as const },
];

export const Slide01Background: React.FC<SlideProps> = ({
  slideIndex,
  totalSlides,
}) => {
  const { frame, fps, mode } = useMotion();
  const isRemotion = mode === 'remotion';

  // Visual storytelling sequence: Timeline -> Big Question -> Code Editor transition
  const morphProgress = interpolate(frame, [72, 118], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const playheadPct = interpolate((frame % 90) / 90, [0, 1], [10, 88]);
  const questionScale = spring({
    frame: Math.max(0, frame - 36),
    fps,
    config: SPRINGS.snappy,
  });

  return (
    <SlideShell slideIndex={slideIndex} totalSlides={totalSlides} variant="story">
      <div
        className="grid-2-wide"
        style={{
          flex: 1,
          alignItems: 'center',
          gap: isRemotion ? 52 : 28,
        }}
      >
        {/* Left Narrative Column */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: isRemotion ? 24 : 18 }}>
          <EyebrowBadge
            text="SEMUA BERAWAL DARI SEBUAH KEBUTUHAN"
            accent="violet"
            delay={2}
            icon={<Sparkles size={14} />}
          />

          <KineticText
            text="Bagaimana Jika Video Bisa Dibuat Seperti Kita Menulis Kode?"
            delay={8}
            stagger={3}
            highlightWords={['Video', 'Menulis', 'Kode?']}
            highlightColor={COLORS.secondaryAccent}
            style={{
              fontSize: isRemotion ? 62 : 'clamp(28px, 3.3vw, 52px)',
              fontWeight: 800,
              lineHeight: 1.08,
              letterSpacing: '-0.03em',
              color: COLORS.textPrimary,
            }}
          />

          <Reveal delay={20} distance={18} springPreset="gentle">
            <p
              style={{
                margin: 0,
                fontSize: isRemotion ? 22 : 'clamp(14px, 1.2vw, 19px)',
                lineHeight: 1.55,
                color: COLORS.textSecondary,
                maxWidth: 740,
              }}
            >
              Ketika kebutuhan produksi video semakin kompleks, pendekatan konvensional mulai menghadapi tantangan baru. Video kini menjadi bagian penting di berbagai lini industri:
            </p>
          </Reveal>

          {/* Floating demand cards */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(185px, 1fr))',
              gap: isRemotion ? 12 : 10,
              marginTop: 4,
            }}
          >
            {DEMAND_PILLS.map((item, idx) => {
              const Icon = item.icon;
              const palette = COLORS.accents[item.accent];
              return (
                <Reveal
                  key={item.label}
                  delay={26 + idx * 4}
                  distance={16}
                  springPreset="snappy"
                >
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 10,
                      padding: isRemotion ? '12px 14px' : '10px 12px',
                      borderRadius: 12,
                      backgroundColor: 'rgba(17, 24, 39, 0.72)',
                      border: `1px solid ${COLORS.border}`,
                      boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.05)',
                    }}
                  >
                    <div
                      style={{
                        width: 30,
                        height: 30,
                        borderRadius: 8,
                        backgroundColor: palette.soft,
                        color: palette.text,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0,
                      }}
                    >
                      <Icon size={16} />
                    </div>
                    <span
                      style={{
                        fontSize: isRemotion ? 16 : 'clamp(12px, 0.95vw, 14px)',
                        fontWeight: 600,
                        color: COLORS.textPrimary,
                      }}
                    >
                      {item.label}
                    </span>
                  </div>
                </Reveal>
              );
            })}
          </div>

          <Reveal delay={48} distance={14}>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 12,
                padding: isRemotion ? '14px 18px' : '12px 14px',
                borderRadius: 14,
                background: 'rgba(124, 92, 252, 0.08)',
                border: `1px solid rgba(124, 92, 252, 0.28)`,
              }}
            >
              <span
                style={{
                  width: 8,
                  height: 8,
                  borderRadius: '50%',
                  backgroundColor: COLORS.highlight,
                  flexShrink: 0,
                }}
              />
              <span
                style={{
                  fontSize: isRemotion ? 18 : 'clamp(13px, 1.05vw, 16px)',
                  color: COLORS.textPrimary,
                  fontWeight: 500,
                  lineHeight: 1.45,
                }}
              >
                &ldquo;Mengapa kita tidak memanfaatkan kemampuan programming untuk membangun video yang dinamis dan terintegrasi dengan data?&rdquo;
              </span>
            </div>
          </Reveal>
        </div>

        {/* Right Cinematic Visual: Timeline -> Question -> Code */}
        <Reveal delay={22} distance={32} scaleFrom={0.95} springPreset="smooth">
          <Floating amplitude={6} speed={0.04}>
            <GlassCard accent="cyan" padding={isRemotion ? 28 : 20}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: isRemotion ? 18 : 14 }}>
                {/* Top Timeline Mockup */}
                <div
                  style={{
                    backgroundColor: '#090E1B',
                    borderRadius: 14,
                    border: `1px solid ${COLORS.border}`,
                    padding: isRemotion ? 16 : 12,
                    position: 'relative',
                    overflow: 'hidden',
                  }}
                >
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      marginBottom: 10,
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <Film size={15} color={COLORS.secondaryAccent} />
                      <span
                        style={{
                          fontFamily: FONTS.mono,
                          fontSize: isRemotion ? 13 : 11,
                          color: COLORS.textSecondary,
                        }}
                      >
                        VIDEO PRODUCTION TIMELINE
                      </span>
                    </div>
                    <span
                      style={{
                        fontFamily: FONTS.mono,
                        fontSize: isRemotion ? 12 : 11,
                        color: COLORS.highlight,
                      }}
                    >
                      00:0{Math.floor((frame % 90) / 30)}:{String(Math.floor(frame % 30)).padStart(2, '0')}
                    </span>
                  </div>

                  {/* Tracks */}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 7, position: 'relative' }}>
                    {[
                      { label: 'Marketing Clip', color: COLORS.primaryAccent, left: '6%', width: '56%' },
                      { label: 'Dashboard Data', color: COLORS.secondaryAccent, left: '22%', width: '64%' },
                      { label: 'Dynamic Titles', color: COLORS.highlight, left: '14%', width: '48%' },
                    ].map((track) => (
                      <div
                        key={track.label}
                        style={{
                          height: isRemotion ? 24 : 20,
                          borderRadius: 6,
                          backgroundColor: 'rgba(255,255,255,0.03)',
                          position: 'relative',
                          overflow: 'hidden',
                        }}
                      >
                        <div
                          style={{
                            position: 'absolute',
                            top: 2,
                            bottom: 2,
                            left: track.left,
                            width: track.width,
                            borderRadius: 5,
                            backgroundColor: `${track.color}28`,
                            border: `1px solid ${track.color}80`,
                            display: 'flex',
                            alignItems: 'center',
                            paddingLeft: 8,
                            fontFamily: FONTS.mono,
                            fontSize: 10,
                            color: COLORS.textPrimary,
                          }}
                        >
                          {track.label}
                        </div>
                      </div>
                    ))}

                    {/* Playhead */}
                    <div
                      style={{
                        position: 'absolute',
                        top: -4,
                        bottom: -4,
                        left: `${playheadPct}%`,
                        width: 2,
                        backgroundColor: COLORS.secondaryAccent,
                        boxShadow: `0 0 12px ${COLORS.secondaryAccent}`,
                      }}
                    />
                  </div>
                </div>

                {/* Central Question Callout */}
                <div
                  style={{
                    textAlign: 'center',
                    padding: isRemotion ? '20px 18px' : '14px 12px',
                    borderRadius: 14,
                    background:
                      'linear-gradient(135deg, rgba(124, 92, 252, 0.16) 0%, rgba(0, 212, 255, 0.12) 100%)',
                    border: `1px solid rgba(0, 212, 255, 0.35)`,
                    transform: `scale(${interpolate(questionScale, [0, 1], [0.92, 1])})`,
                    opacity: interpolate(questionScale, [0, 1], [0, 1]),
                  }}
                >
                  <div
                    style={{
                      fontFamily: FONTS.mono,
                      fontSize: isRemotion ? 12 : 10,
                      color: COLORS.highlight,
                      letterSpacing: '0.12em',
                      marginBottom: 6,
                    }}
                  >
                    PARADIGM SHIFT
                  </div>
                  <div
                    style={{
                      fontFamily: FONTS.display,
                      fontSize: isRemotion ? 28 : 'clamp(16px, 1.7vw, 24px)',
                      fontWeight: 800,
                      letterSpacing: '-0.02em',
                      color: COLORS.textPrimary,
                    }}
                  >
                    CAN WE CREATE VIDEOS WITH CODE?
                  </div>
                </div>

                {/* Morphing Code Editor Snippet */}
                <div
                  style={{
                    backgroundColor: '#090E1B',
                    borderRadius: 14,
                    border: `1px solid ${COLORS.border}`,
                    padding: isRemotion ? 16 : 12,
                    opacity: interpolate(morphProgress, [0, 1], [0.55, 1]),
                    transform: `translateY(${interpolate(morphProgress, [0, 1], [10, 0])}px)`,
                  }}
                >
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      marginBottom: 8,
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <Code2 size={15} color={COLORS.highlight} />
                      <span
                        style={{
                          fontFamily: FONTS.mono,
                          fontSize: isRemotion ? 13 : 11,
                          color: COLORS.textSecondary,
                        }}
                      >
                        ProgrammaticVideo.tsx
                      </span>
                    </div>
                    <span
                      style={{
                        fontFamily: FONTS.mono,
                        fontSize: 11,
                        color: COLORS.secondaryAccent,
                      }}
                    >
                      DATA-DRIVEN
                    </span>
                  </div>

                  <pre
                    style={{
                      margin: 0,
                      fontFamily: FONTS.mono,
                      fontSize: isRemotion ? 14 : 'clamp(11px, 0.85vw, 13px)',
                      lineHeight: 1.55,
                      color: '#E5E7EB',
                      overflowX: 'auto',
                    }}
                  >
                    <span style={{ color: '#C084FC' }}>const</span>{' '}
                    <span style={{ color: '#00D4FF' }}>VideoScene</span> = ({' '}
                    <span style={{ color: '#FCD34D' }}>data</span> ) =&gt; ({'\n'}
                    {'  '}&lt;<span style={{ color: '#7C5CFC' }}>Timeline</span> fps={'{'}30{'}'}&gt;{'\n'}
                    {'    '}&lt;<span style={{ color: '#7C5CFC' }}>MotionCard</span> metrics={'{'}data{'}'} /&gt;{'\n'}
                    {'  '}&lt;/<span style={{ color: '#7C5CFC' }}>Timeline</span>&gt;{'\n'}
                    );
                  </pre>
                </div>
              </div>
            </GlassCard>
          </Floating>
        </Reveal>
      </div>
    </SlideShell>
  );
};
