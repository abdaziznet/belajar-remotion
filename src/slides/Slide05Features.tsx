import React from 'react';
import {
  Blocks,
  Code2,
  Cpu,
  Database,
  Film,
  Gauge,
  Sparkles,
  Wand2,
} from 'lucide-react';
import { COLORS, FONTS } from '../config/presentation';
import { useMotion } from '../context/MotionContext';
import { EyebrowBadge, KineticText } from '../components/AnimatedText';
import { GlassCard } from '../components/GlassCard';
import { Floating, Reveal } from '../components/MotionPrimitives';
import { SlideShell } from '../components/SlideShell';

interface SlideProps {
  slideIndex: number;
  totalSlides: number;
}

const FEATURES = [
  {
    num: '01',
    title: 'React-based Video Creation',
    desc: 'Membuat video menggunakan React Components yang deklaratif dan terstruktur.',
    icon: Code2,
    accent: 'cyan' as const,
  },
  {
    num: '02',
    title: 'Dynamic Content',
    desc: 'Menghasilkan variasi konten video secara otomatis berdasarkan input data.',
    icon: Database,
    accent: 'violet' as const,
  },
  {
    num: '03',
    title: 'Reusable Components',
    desc: 'Menggunakan kembali komponen UI, layout, dan animasi antar proyek.',
    icon: Blocks,
    accent: 'mint' as const,
  },
  {
    num: '04',
    title: 'Frame-perfect Animation',
    desc: 'Mengontrol setiap properti visual dengan presisi di setiap posisi Frame.',
    icon: Gauge,
    accent: 'cyan' as const,
  },
  {
    num: '05',
    title: 'Audio & Video Composition',
    desc: 'Menggabungkan audio, klip video, teks, SVG, dan grafik dalam satu timeline.',
    icon: Film,
    accent: 'violet' as const,
  },
  {
    num: '06',
    title: 'Programmatic Rendering',
    desc: 'Menghasilkan video melalui CLI, API, atau pipeline rendering otomatis.',
    icon: Cpu,
    accent: 'mint' as const,
  },
  {
    num: '07',
    title: 'Custom Motion Graphics',
    desc: 'Membangun transisi, efek visual, dan animasi kustom sesuai kebutuhan brand.',
    icon: Wand2,
    accent: 'amber' as const,
  },
  {
    num: '08',
    title: 'Scalable Video Production',
    desc: 'Mendukung workflow produksi massal untuk ratusan hingga ribuan video.',
    icon: Sparkles,
    accent: 'cyan' as const,
  },
];

export const Slide05Features: React.FC<SlideProps> = ({
  slideIndex,
  totalSlides,
}) => {
  const { mode } = useMotion();
  const isRemotion = mode === 'remotion';

  return (
    <SlideShell slideIndex={slideIndex} totalSlides={totalSlides} variant="grid">
      <div style={{ display: 'flex', flexDirection: 'column', gap: isRemotion ? 28 : 20, flex: 1, justifyContent: 'center' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          <EyebrowBadge
            text="FITUR UTAMA REMOTION"
            accent="violet"
            delay={2}
            icon={<Sparkles size={14} />}
          />

          <KineticText
            text="Powerful Features. Unlimited Possibilities."
            delay={8}
            stagger={4}
            highlightWords={['Features.', 'Possibilities.']}
            highlightColor={COLORS.highlight}
            style={{
              fontSize: isRemotion ? 58 : 'clamp(26px, 3vw, 48px)',
              fontWeight: 800,
              letterSpacing: '-0.03em',
              lineHeight: 1.08,
            }}
          />
        </div>

        <div className="grid-4" style={{ gap: isRemotion ? 18 : 14 }}>
          {FEATURES.map((feat, idx) => {
            const Icon = feat.icon;
            const palette = COLORS.accents[feat.accent];
            return (
              <Reveal
                key={feat.num}
                delay={14 + idx * 4}
                distance={24}
                scaleFrom={0.95}
                springPreset="smooth"
                style={{ display: 'flex' }}
              >
                <Floating
                  amplitude={3}
                  speed={0.04}
                  offset={idx * 0.9}
                  style={{ flex: 1, display: 'flex' }}
                >
                  <GlassCard
                    accent={feat.accent}
                    padding={isRemotion ? 24 : 18}
                    style={{
                      flex: 1,
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'space-between',
                      minHeight: isRemotion ? 255 : 175,
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                      <div
                        style={{
                          width: 42,
                          height: 42,
                          borderRadius: 12,
                          backgroundColor: palette.soft,
                          border: `1px solid ${palette.glow}`,
                          color: palette.text,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                        }}
                      >
                        <Icon size={20} />
                      </div>
                      <span
                        style={{
                          fontFamily: FONTS.mono,
                          fontSize: 13,
                          color: COLORS.textMuted,
                        }}
                      >
                        {feat.num}
                      </span>
                    </div>

                    <div style={{ marginTop: 18 }}>
                      <h3
                        style={{
                          margin: '0 0 8px 0',
                          fontSize: isRemotion ? 21 : 'clamp(15px, 1.15vw, 18px)',
                          fontWeight: 700,
                          lineHeight: 1.25,
                          color: COLORS.textPrimary,
                        }}
                      >
                        {feat.title}
                      </h3>
                      <p
                        style={{
                          margin: 0,
                          fontSize: isRemotion ? 15.5 : 'clamp(12px, 0.92vw, 14px)',
                          lineHeight: 1.48,
                          color: COLORS.textSecondary,
                        }}
                      >
                        {feat.desc}
                      </p>
                    </div>
                  </GlassCard>
                </Floating>
              </Reveal>
            );
          })}
        </div>
      </div>
    </SlideShell>
  );
};
