import React from 'react';
import {
  Activity,
  Box,
  Cpu,
  Film,
  Layers,
  Play,
  Sliders,
} from 'lucide-react';
import { Easing, interpolate, spring } from 'remotion';
import { COLORS, FONTS } from '../config/presentation';
import { useMotion } from '../context/MotionContext';
import { EyebrowBadge, KineticText } from '../components/AnimatedText';
import { CodePreview, SYNTAX, type CodeLine } from '../components/CodePreview';
import { GlassCard } from '../components/GlassCard';
import { Reveal } from '../components/MotionPrimitives';
import { SlideShell } from '../components/SlideShell';

interface SlideProps {
  slideIndex: number;
  totalSlides: number;
}

const CONCEPTS = [
  { num: '01', title: 'Frame', desc: 'Unit gambar individual yang membentuk video.', icon: Film },
  { num: '02', title: 'Composition', desc: 'Definisi struktur, ukuran, FPS, dan durasi video.', icon: Box },
  { num: '03', title: 'Sequence', desc: 'Mengatur kapan sebuah elemen muncul dalam timeline.', icon: Layers },
  { num: '04', title: 'Interpolation', desc: 'Mengatur perubahan nilai berdasarkan posisi Frame.', icon: Sliders },
  { num: '05', title: 'Spring Animation', desc: 'Membuat gerakan fisika pegas yang terasa natural.', icon: Activity },
  { num: '06', title: 'Rendering', desc: 'Mengubah komposisi React menjadi file video MP4.', icon: Cpu },
];

const CODE_LINES: CodeLine[] = [
  {
    tokens: [
      { text: 'const ', color: SYNTAX.keyword },
      { text: 'frame', color: SYNTAX.plain },
      { text: ' = ', color: SYNTAX.plain },
      { text: 'useCurrentFrame', color: SYNTAX.fn },
      { text: '();', color: SYNTAX.plain },
    ],
  },
  { tokens: [] },
  {
    tokens: [
      { text: 'const ', color: SYNTAX.keyword },
      { text: 'opacity', color: SYNTAX.plain },
      { text: ' = ', color: SYNTAX.plain },
      { text: 'interpolate', color: SYNTAX.fn },
      { text: '(', color: SYNTAX.plain },
    ],
    highlight: true,
  },
  {
    tokens: [
      { text: '  frame', color: SYNTAX.plain },
      { text: ',', color: SYNTAX.plain },
    ],
  },
  {
    tokens: [
      { text: '  [', color: SYNTAX.plain },
      { text: '0', color: SYNTAX.number },
      { text: ', ', color: SYNTAX.plain },
      { text: '30', color: SYNTAX.number },
      { text: '],', color: SYNTAX.plain },
    ],
  },
  {
    tokens: [
      { text: '  [', color: SYNTAX.plain },
      { text: '0', color: SYNTAX.number },
      { text: ', ', color: SYNTAX.plain },
      { text: '1', color: SYNTAX.number },
      { text: ']', color: SYNTAX.plain },
    ],
  },
  {
    tokens: [{ text: ');', color: SYNTAX.plain }],
  },
];

export const Slide04HowItWorks: React.FC<SlideProps> = ({
  slideIndex,
  totalSlides,
}) => {
  const { frame, fps, mode } = useMotion();
  const isRemotion = mode === 'remotion';

  // Deterministic 90-frame (3s at 30fps) demonstration loop
  const demoFrame = Math.floor(frame % 90);
  const demoOpacity = interpolate(demoFrame, [0, 30], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });
  const demoSpring = spring({
    frame: demoFrame,
    fps,
    config: { damping: 14, stiffness: 120, mass: 0.8 },
  });
  const springTranslatePct = interpolate(demoSpring, [0, 1], [0, 76]);
  const timelinePct = interpolate(demoFrame, [0, 89], [0, 100]);

  return (
    <SlideShell slideIndex={slideIndex} totalSlides={totalSlides} variant="code">
      <div style={{ display: 'flex', flexDirection: 'column', gap: isRemotion ? 22 : 16, flex: 1, justifyContent: 'center' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          <EyebrowBadge
            text="BAGAIMANA REMOTION BEKERJA?"
            accent="cyan"
            delay={2}
            icon={<Play size={13} />}
          />

          <KineticText
            text="Setiap Frame Dapat Dikendalikan Melalui Kode."
            delay={8}
            stagger={3}
            highlightWords={['Frame', 'Kode.']}
            highlightColor={COLORS.secondaryAccent}
            style={{
              fontSize: isRemotion ? 54 : 'clamp(26px, 2.9vw, 46px)',
              fontWeight: 800,
              letterSpacing: '-0.03em',
              lineHeight: 1.08,
            }}
          />
        </div>

        <div className="grid-2-wide" style={{ alignItems: 'stretch', gap: isRemotion ? 28 : 20 }}>
          {/* Left: 6 Fundamental Concepts */}
          <div className="grid-2" style={{ gap: isRemotion ? 14 : 12 }}>
            {CONCEPTS.map((item, idx) => {
              const Icon = item.icon;
              return (
                <Reveal key={item.num} delay={14 + idx * 4} distance={18} springPreset="snappy">
                  <GlassCard accent={idx % 2 === 0 ? 'violet' : 'cyan'} padding={isRemotion ? 18 : 14} style={{ height: '100%' }}>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                        <span
                          style={{
                            fontFamily: FONTS.mono,
                            fontSize: isRemotion ? 13 : 11,
                            color: COLORS.secondaryAccent,
                            fontWeight: 600,
                          }}
                        >
                          {item.num}
                        </span>
                        <Icon size={17} color={COLORS.accents.violet.text} />
                      </div>
                      <div
                        style={{
                          fontSize: isRemotion ? 19 : 'clamp(14px, 1.1vw, 17px)',
                          fontWeight: 700,
                          color: COLORS.textPrimary,
                        }}
                      >
                        {item.title}
                      </div>
                      <p
                        style={{
                          margin: 0,
                          fontSize: isRemotion ? 14.5 : 'clamp(12px, 0.9vw, 14px)',
                          lineHeight: 1.45,
                          color: COLORS.textSecondary,
                        }}
                      >
                        {item.desc}
                      </p>
                    </div>
                  </GlassCard>
                </Reveal>
              );
            })}
          </div>

          {/* Right: Live Code-to-Animation Demonstration */}
          <Reveal delay={20} distance={24}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: isRemotion ? 16 : 12, height: '100%' }}>
              <CodePreview
                filename="FadeAndSpring.tsx"
                lines={CODE_LINES}
                activeLineIndex={demoFrame <= 30 ? 4 : 0}
              />

              <GlassCard accent="mint" padding={isRemotion ? 20 : 16} style={{ flex: 1 }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <span
                      style={{
                        fontFamily: FONTS.mono,
                        fontSize: isRemotion ? 13 : 11,
                        color: COLORS.highlight,
                        letterSpacing: '0.06em',
                      }}
                    >
                      CODE-TO-ANIMATION DEMO
                    </span>
                    <span
                      style={{
                        fontFamily: FONTS.mono,
                        fontSize: isRemotion ? 14 : 12,
                        padding: '4px 10px',
                        borderRadius: 8,
                        backgroundColor: 'rgba(0, 212, 255, 0.14)',
                        border: `1px solid ${COLORS.accents.cyan.glow}`,
                        color: COLORS.secondaryAccent,
                        fontVariantNumeric: 'tabular-nums',
                      }}
                    >
                      frame: {String(demoFrame).padStart(2, '0')} / 90 | opacity: {demoOpacity.toFixed(2)}
                    </span>
                  </div>

                  {/* Opacity + Spring stage */}
                  <div
                    style={{
                      display: 'grid',
                      gridTemplateColumns: '1fr 1.2fr',
                      gap: 12,
                      alignItems: 'center',
                    }}
                  >
                    <div
                      style={{
                        padding: 2,
                        borderRadius: 14,
                        border: '1px dashed rgba(124, 92, 252, 0.35)',
                        backgroundColor: 'rgba(124, 92, 252, 0.04)',
                      }}
                    >
                      <div
                        style={{
                          padding: isRemotion ? 14 : 10,
                          borderRadius: 12,
                          backgroundColor: 'rgba(124, 92, 252, 0.2)',
                          border: `1px solid ${COLORS.primaryAccent}`,
                          opacity: demoOpacity,
                          textAlign: 'center',
                        }}
                      >
                        <div style={{ fontFamily: FONTS.mono, fontSize: 11, color: COLORS.accents.violet.text }}>
                          Opacity [0→30]
                        </div>
                        <div style={{ fontSize: isRemotion ? 17 : 14, fontWeight: 700, marginTop: 4 }}>
                          Fade In
                        </div>
                      </div>
                    </div>

                    <div
                      style={{
                        padding: isRemotion ? 16 : 12,
                        borderRadius: 12,
                        backgroundColor: '#090E1B',
                        border: `1px solid ${COLORS.border}`,
                        position: 'relative',
                        overflow: 'hidden',
                      }}
                    >
                      <div style={{ fontFamily: FONTS.mono, fontSize: 11, color: COLORS.textSecondary, marginBottom: 8 }}>
                        Spring Motion
                      </div>
                      <div style={{ height: 18, position: 'relative', display: 'flex', alignItems: 'center' }}>
                        <div
                          style={{
                            position: 'absolute',
                            left: 0,
                            right: 0,
                            height: 3,
                            borderRadius: 999,
                            backgroundColor: 'rgba(255,255,255,0.1)',
                          }}
                        />
                        <div
                          style={{
                            position: 'relative',
                            left: `${springTranslatePct}%`,
                            width: 18,
                            height: 18,
                            borderRadius: '50%',
                            background: `linear-gradient(135deg, ${COLORS.secondaryAccent}, ${COLORS.highlight})`,
                            boxShadow: `0 0 14px ${COLORS.secondaryAccent}`,
                          }}
                        />
                      </div>
                    </div>
                  </div>

                  {/* Mini Timeline Scrubber */}
                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: FONTS.mono, fontSize: 11, color: COLORS.textMuted, marginBottom: 6 }}>
                      <span>0f</span>
                      <span>30f (1s)</span>
                      <span>60f (2s)</span>
                      <span>90f (3s)</span>
                    </div>
                    <div
                      style={{
                        height: 8,
                        borderRadius: 999,
                        backgroundColor: 'rgba(255,255,255,0.08)',
                        position: 'relative',
                        overflow: 'hidden',
                      }}
                    >
                      <div
                        style={{
                          width: `${timelinePct}%`,
                          height: '100%',
                          background: `linear-gradient(90deg, ${COLORS.primaryAccent}, ${COLORS.secondaryAccent}, ${COLORS.highlight})`,
                          borderRadius: 999,
                        }}
                      />
                    </div>
                  </div>
                </div>
              </GlassCard>
            </div>
          </Reveal>
        </div>
      </div>
    </SlideShell>
  );
};
