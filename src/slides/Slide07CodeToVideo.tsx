import React from 'react';
import {
  CheckCircle2,
  Code2,
  Eye,
  Film,
  Layers,
  Play,
  Sliders,
  Terminal,
} from 'lucide-react';
import { Easing, interpolate } from 'remotion';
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

const STEPS = [
  {
    step: 'STEP 01',
    title: 'Write Components',
    desc: 'Membuat React Components untuk tiap elemen visual.',
    icon: Code2,
  },
  {
    step: 'STEP 02',
    title: 'Build Composition',
    desc: 'Mengatur struktur video, resolusi, FPS, dan durasi.',
    icon: Layers,
  },
  {
    step: 'STEP 03',
    title: 'Create Animation',
    desc: 'Mengatur gerakan & transisi dengan API Remotion.',
    icon: Sliders,
  },
  {
    step: 'STEP 04',
    title: 'Preview',
    desc: 'Melihat hasil secara langsung di Remotion Studio.',
    icon: Eye,
  },
  {
    step: 'STEP 05',
    title: 'Render',
    desc: 'Ekspor video via Remotion CLI atau Cloud Rendering.',
    icon: Terminal,
  },
];

const MY_VIDEO_CODE: CodeLine[] = [
  {
    tokens: [
      { text: 'export const ', color: SYNTAX.keyword },
      { text: 'MyVideo', color: SYNTAX.fn },
      { text: ' = () => {', color: SYNTAX.plain },
    ],
  },
  {
    tokens: [
      { text: '  const ', color: SYNTAX.keyword },
      { text: 'frame', color: SYNTAX.plain },
      { text: ' = ', color: SYNTAX.plain },
      { text: 'useCurrentFrame', color: SYNTAX.fn },
      { text: '();', color: SYNTAX.plain },
    ],
  },
  {
    tokens: [
      { text: '  const ', color: SYNTAX.keyword },
      { text: 'translateX', color: SYNTAX.plain },
      { text: ' = ', color: SYNTAX.plain },
      { text: 'interpolate', color: SYNTAX.fn },
      { text: '(frame, [', color: SYNTAX.plain },
      { text: '0', color: SYNTAX.number },
      { text: ', ', color: SYNTAX.plain },
      { text: '60', color: SYNTAX.number },
      { text: '], [', color: SYNTAX.plain },
      { text: '-200', color: SYNTAX.number },
      { text: ', ', color: SYNTAX.plain },
      { text: '0', color: SYNTAX.number },
      { text: ']);', color: SYNTAX.plain },
    ],
    highlight: true,
  },
  {
    tokens: [
      { text: '  return ', color: SYNTAX.keyword },
      { text: '(', color: SYNTAX.plain },
    ],
  },
  {
    tokens: [
      { text: '    <', color: SYNTAX.plain },
      { text: 'div ', color: SYNTAX.tag },
      { text: 'style', color: SYNTAX.prop },
      { text: '={{ ', color: SYNTAX.plain },
      { text: 'transform', color: SYNTAX.prop },
      { text: ': `translateX(${translateX}px)` }}>', color: SYNTAX.string },
    ],
  },
  {
    tokens: [{ text: '      Hello Remotion', color: SYNTAX.plain }],
  },
  {
    tokens: [
      { text: '    </', color: SYNTAX.plain },
      { text: 'div', color: SYNTAX.tag },
      { text: '>', color: SYNTAX.plain },
    ],
  },
  { tokens: [{ text: '  );', color: SYNTAX.plain }] },
  { tokens: [{ text: '};', color: SYNTAX.plain }] },
];

export const Slide07CodeToVideo: React.FC<SlideProps> = ({
  slideIndex,
  totalSlides,
}) => {
  const { frame, mode } = useMotion();
  const isRemotion = mode === 'remotion';

  // Deterministic 100-frame demo cycle
  const demoFrame = Math.floor(frame % 100);
  const translateX = interpolate(demoFrame, [0, 60], [-140, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });
  const previewOpacity = interpolate(demoFrame, [0, 20], [0.25, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const renderProgress = interpolate(frame, [24, 150], [18, 100], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const activeStep = Math.floor((frame / 36) % STEPS.length);

  return (
    <SlideShell slideIndex={slideIndex} totalSlides={totalSlides} variant="workflow">
      <div style={{ display: 'flex', flexDirection: 'column', gap: isRemotion ? 20 : 16, flex: 1, justifyContent: 'center' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          <EyebrowBadge
            text="DARI KODE MENJADI VIDEO"
            accent="mint"
            delay={2}
            icon={<Play size={13} />}
          />

          <KineticText
            text="One Workflow. From Code to Creation."
            delay={8}
            stagger={4}
            highlightWords={['Code', 'Creation.']}
            highlightColor={COLORS.highlight}
            style={{
              fontSize: isRemotion ? 54 : 'clamp(26px, 2.9vw, 46px)',
              fontWeight: 800,
              letterSpacing: '-0.03em',
              lineHeight: 1.08,
            }}
          />
        </div>

        {/* 5-step horizontal pipeline */}
        <div className="grid-5" style={{ gap: isRemotion ? 12 : 10 }}>
          {STEPS.map((item, idx) => {
            const Icon = item.icon;
            const isActive = idx === activeStep;
            return (
              <Reveal key={item.step} delay={12 + idx * 4} distance={16} springPreset="snappy">
                <div
                  style={{
                    padding: isRemotion ? '14px 16px' : '12px 12px',
                    borderRadius: 14,
                    backgroundColor: isActive
                      ? 'rgba(0, 212, 255, 0.12)'
                      : 'rgba(17, 24, 39, 0.78)',
                    border: `1px solid ${isActive ? COLORS.secondaryAccent : COLORS.border}`,
                    height: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 6,
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <span
                      style={{
                        fontFamily: FONTS.mono,
                        fontSize: 11,
                        color: isActive ? COLORS.highlight : COLORS.secondaryAccent,
                        fontWeight: 700,
                      }}
                    >
                      {item.step}
                    </span>
                    <Icon size={15} color={isActive ? COLORS.highlight : COLORS.textSecondary} />
                  </div>
                  <div
                    style={{
                      fontSize: isRemotion ? 17 : 'clamp(13px, 1vw, 15px)',
                      fontWeight: 700,
                      color: COLORS.textPrimary,
                    }}
                  >
                    {item.title}
                  </div>
                  <div
                    style={{
                      fontSize: isRemotion ? 13.5 : 12,
                      lineHeight: 1.4,
                      color: COLORS.textSecondary,
                    }}
                  >
                    {item.desc}
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>

        {/* Code Editor + Live Studio Preview + Render Progress */}
        <div className="grid-2" style={{ gap: isRemotion ? 22 : 16, alignItems: 'stretch' }}>
          <Reveal delay={24} distance={20}>
            <CodePreview
              filename="MyVideo.tsx"
              lines={MY_VIDEO_CODE}
              activeLineIndex={demoFrame <= 60 ? 2 : 5}
              badge="Remotion Component"
              style={{ height: '100%' }}
            />
          </Reveal>

          <Reveal delay={28} distance={20}>
            <GlassCard accent="cyan" padding={isRemotion ? 22 : 16} style={{ height: '100%' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 14, height: '100%', justifyContent: 'space-between' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <Film size={16} color={COLORS.secondaryAccent} />
                    <span style={{ fontFamily: FONTS.mono, fontSize: 12, color: COLORS.textPrimary }}>
                      REMOTION STUDIO PREVIEW
                    </span>
                  </div>
                  <span style={{ fontFamily: FONTS.mono, fontSize: 12, color: COLORS.highlight }}>
                    translateX: {Math.round(translateX)}px
                  </span>
                </div>

                {/* Live Animated Preview Canvas */}
                <div
                  style={{
                    height: isRemotion ? 150 : 120,
                    borderRadius: 14,
                    backgroundColor: '#070A14',
                    border: `1px solid ${COLORS.border}`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    overflow: 'hidden',
                    position: 'relative',
                  }}
                >
                  <div
                    style={{
                      padding: isRemotion ? '14px 28px' : '10px 20px',
                      borderRadius: 12,
                      background: `linear-gradient(135deg, ${COLORS.primaryAccent}, ${COLORS.secondaryAccent})`,
                      color: '#FFFFFF',
                      fontFamily: FONTS.display,
                      fontWeight: 800,
                      fontSize: isRemotion ? 28 : 'clamp(16px, 1.5vw, 22px)',
                      transform: `translateX(${translateX}px)`,
                      opacity: previewOpacity,
                      boxShadow: `0 10px 30px rgba(124, 92, 252, 0.35)`,
                    }}
                  >
                    Hello Remotion
                  </div>
                </div>

                {/* Timeline & Render Output Progress */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      fontFamily: FONTS.mono,
                      fontSize: 11,
                      color: COLORS.textSecondary,
                    }}
                  >
                    <span>CLI: npx remotion render MyVideo out/video.mp4</span>
                    <span style={{ color: COLORS.highlight, display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                      <CheckCircle2 size={13} /> {Math.round(renderProgress)}%
                    </span>
                  </div>
                  <div style={{ height: 8, borderRadius: 999, backgroundColor: 'rgba(255,255,255,0.08)', overflow: 'hidden' }}>
                    <div
                      style={{
                        width: `${renderProgress}%`,
                        height: '100%',
                        borderRadius: 999,
                        background: `linear-gradient(90deg, ${COLORS.primaryAccent}, ${COLORS.secondaryAccent}, ${COLORS.highlight})`,
                      }}
                    />
                  </div>
                </div>
              </div>
            </GlassCard>
          </Reveal>
        </div>
      </div>
    </SlideShell>
  );
};
