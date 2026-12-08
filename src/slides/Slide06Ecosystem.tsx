import React from 'react';
import {
  Bot,
  Cloud,
  Code,
  Film,
  Network,
  Sparkles,
  Terminal,
} from 'lucide-react';
import { COLORS, FONTS, type AccentKey } from '../config/presentation';
import { useMotion } from '../context/MotionContext';
import { EyebrowBadge, KineticText } from '../components/AnimatedText';
import { GlassCard } from '../components/GlassCard';
import { Reveal } from '../components/MotionPrimitives';
import { RemotionMark } from '../components/TechLogos';
import { SlideShell } from '../components/SlideShell';

interface SlideProps {
  slideIndex: number;
  totalSlides: number;
}

interface EcosystemGroup {
  code: string;
  title: string;
  badge: string;
  accent: AccentKey;
  icon: React.FC<{ size?: number }>;
  tools: string[];
  desc: string;
}

const ECOSYSTEM_GROUPS: EcosystemGroup[] = [
  {
    code: 'A',
    title: 'Core Development',
    badge: 'Web & React Stack',
    accent: 'cyan',
    icon: Code,
    tools: ['React', 'TypeScript', 'JavaScript', 'HTML / CSS', 'SVG', 'Canvas'],
    desc: 'Teknologi fondasi untuk membangun struktur dan elemen visual video.',
  },
  {
    code: 'B',
    title: 'Animation & Graphics',
    badge: 'Native + 3rd-Party',
    accent: 'violet',
    icon: Sparkles,
    tools: ['Remotion Spring', 'Interpolate', 'SVG / Canvas', 'Three.js', 'React Three Fiber', 'Lottie (Integrasi)'],
    desc: 'Membuat animasi 2D, 3D, dan Motion Graphics secara terprogram.',
  },
  {
    code: 'C',
    title: 'Media Processing',
    badge: 'Remotion + FFmpeg',
    accent: 'mint',
    icon: Film,
    tools: ['FFmpeg', 'Audio', 'Video', 'Images', 'Subtitles', 'GIF'],
    desc: 'Pengolahan & komposisi media; encoding video ditenagai integrasi FFmpeg.',
  },
  {
    code: 'D',
    title: 'Development Environment',
    badge: 'Local Tooling',
    accent: 'cyan',
    icon: Terminal,
    tools: ['VS Code', 'WebStorm', 'Node.js', 'npm', 'pnpm', 'Bun (Kompatibel)'],
    desc: 'Lingkungan development untuk menulis, mengelola, dan menjalankan project.',
  },
  {
    code: 'E',
    title: 'AI & Automation',
    badge: 'External APIs',
    accent: 'amber',
    icon: Bot,
    tools: ['OpenAI API', 'Claude API', 'Gemini API', 'AI Image Gen', 'AI Voice Gen', 'Data-driven Gen'],
    desc: 'Integrasi layanan eksternal (bukan fitur native Remotion) untuk generate aset & data.',
  },
  {
    code: 'F',
    title: 'Rendering & Deployment',
    badge: 'CLI & Cloud',
    accent: 'mint',
    icon: Cloud,
    tools: ['Remotion CLI', 'Local Rendering', 'Remotion Lambda', 'Cloud Rendering', 'Server-side Auto', 'CI/CD'],
    desc: 'Mendukung proses rendering lokal hingga infrastruktur cloud berskala besar.',
  },
];

export const Slide06Ecosystem: React.FC<SlideProps> = ({
  slideIndex,
  totalSlides,
}) => {
  const { frame, mode } = useMotion();
  const isRemotion = mode === 'remotion';
  const activeHub = Math.floor((frame / 28) % ECOSYSTEM_GROUPS.length);

  return (
    <SlideShell slideIndex={slideIndex} totalSlides={totalSlides} variant="ecosystem">
      <div style={{ display: 'flex', flexDirection: 'column', gap: isRemotion ? 20 : 16, flex: 1, justifyContent: 'center' }}>
        {/* Header + Central Hub Map Indicator */}
        <div
          style={{
            display: 'flex',
            alignItems: 'flex-end',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: 16,
          }}
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10, maxWidth: 960 }}>
            <EyebrowBadge
              text="EKOSISTEM DAN TOOLS PENDUKUNG"
              accent="violet"
              delay={2}
              icon={<Network size={14} />}
            />

            <KineticText
              text="Terhubung dengan Ekosistem Teknologi Modern."
              delay={8}
              stagger={3}
              highlightWords={['Ekosistem', 'Modern.']}
              highlightColor={COLORS.secondaryAccent}
              style={{
                fontSize: isRemotion ? 52 : 'clamp(25px, 2.8vw, 44px)',
                fontWeight: 800,
                letterSpacing: '-0.03em',
                lineHeight: 1.08,
              }}
            />
          </div>

          {/* Mini Technology Map Hub Badge */}
          <Reveal delay={14} distance={14}>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 12,
                padding: '10px 16px',
                borderRadius: 14,
                backgroundColor: 'rgba(17, 24, 39, 0.85)',
                border: `1px solid ${COLORS.border}`,
              }}
            >
              <RemotionMark size={30} />
              <div style={{ display: 'flex', flexDirection: 'column' }}>
                <span style={{ fontFamily: FONTS.mono, fontSize: 11, color: COLORS.highlight }}>
                  TECHNOLOGY MAP
                </span>
                <span style={{ fontSize: 13, color: COLORS.textSecondary }}>
                  Native Core • Library Pihak Ketiga • API Eksternal
                </span>
              </div>
            </div>
          </Reveal>
        </div>

        {/* 6 Ecosystem Category Cards */}
        <div className="grid-6" style={{ gap: isRemotion ? 18 : 14 }}>
          {ECOSYSTEM_GROUPS.map((group, idx) => {
            const Icon = group.icon;
            const palette = COLORS.accents[group.accent];
            const isHighlighted = idx === activeHub;

            return (
              <Reveal
                key={group.code}
                delay={14 + idx * 5}
                distance={22}
                scaleFrom={0.96}
                springPreset="smooth"
                style={{ display: 'flex' }}
              >
                <GlassCard
                  accent={group.accent}
                  padding={isRemotion ? 22 : 16}
                  style={{
                    flex: 1,
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    borderColor: isHighlighted ? palette.solid : COLORS.border,
                    boxShadow: isHighlighted
                      ? `0 18px 40px rgba(0,0,0,0.45), 0 0 22px ${palette.glow}`
                      : undefined,
                  }}
                >
                  <div>
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: 8,
                        marginBottom: 12,
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                        <div
                          style={{
                            width: 34,
                            height: 34,
                            borderRadius: 10,
                            backgroundColor: palette.soft,
                            border: `1px solid ${palette.glow}`,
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
                            fontSize: 12,
                            color: palette.text,
                            fontWeight: 700,
                          }}
                        >
                          {group.code}.
                        </span>
                      </div>

                      <span
                        style={{
                          fontFamily: FONTS.mono,
                          fontSize: 11,
                          padding: '3px 8px',
                          borderRadius: 999,
                          backgroundColor: palette.soft,
                          color: palette.text,
                          border: `1px solid ${palette.glow}`,
                          whiteSpace: 'nowrap',
                        }}
                      >
                        {group.badge}
                      </span>
                    </div>

                    <h3
                      style={{
                        margin: '0 0 8px 0',
                        fontSize: isRemotion ? 20 : 'clamp(15px, 1.1vw, 18px)',
                        fontWeight: 700,
                        color: COLORS.textPrimary,
                      }}
                    >
                      {group.title}
                    </h3>

                    <p
                      style={{
                        margin: '0 0 12px 0',
                        fontSize: isRemotion ? 14 : 'clamp(11.5px, 0.85vw, 13.5px)',
                        lineHeight: 1.42,
                        color: COLORS.textSecondary,
                      }}
                    >
                      {group.desc}
                    </p>
                  </div>

                  {/* Tool Chips */}
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                    {group.tools.map((tool) => (
                      <span
                        key={tool}
                        style={{
                          fontFamily: FONTS.mono,
                          fontSize: isRemotion ? 12.5 : 11,
                          padding: '4px 9px',
                          borderRadius: 8,
                          backgroundColor: 'rgba(255, 255, 255, 0.04)',
                          border: '1px solid rgba(255, 255, 255, 0.09)',
                          color: COLORS.textPrimary,
                        }}
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                </GlassCard>
              </Reveal>
            );
          })}
        </div>
      </div>
    </SlideShell>
  );
};
