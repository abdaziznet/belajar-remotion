import React from 'react';
import {
  BarChart3,
  Bot,
  Clapperboard,
  GraduationCap,
  LayoutDashboard,
  Megaphone,
  MonitorPlay,
  UserCheck,
} from 'lucide-react';
import { interpolate } from 'remotion';
import { COLORS, FONTS, type AccentKey } from '../config/presentation';
import { useMotion } from '../context/MotionContext';
import { EyebrowBadge, KineticText } from '../components/AnimatedText';
import { GlassCard } from '../components/GlassCard';
import { Reveal } from '../components/MotionPrimitives';
import { SlideShell } from '../components/SlideShell';

interface SlideProps {
  slideIndex: number;
  totalSlides: number;
}

interface UseCaseItem {
  num: string;
  title: string;
  desc: string;
  accent: AccentKey;
  icon: React.FC<{ size?: number }>;
  previewType: 'bars' | 'wave' | 'badge' | 'user' | 'spark' | 'cursor' | 'steps' | 'ai';
}

const USE_CASES: UseCaseItem[] = [
  {
    num: '01',
    title: 'Social Media Content',
    desc: 'Membuat konten video otomatis untuk Reels, TikTok, dan YouTube.',
    accent: 'violet',
    icon: Clapperboard,
    previewType: 'wave',
  },
  {
    num: '02',
    title: 'Marketing Videos',
    desc: 'Produksi video promosi produk dengan variasi teks dan visual.',
    accent: 'cyan',
    icon: Megaphone,
    previewType: 'badge',
  },
  {
    num: '03',
    title: 'Personalized Videos',
    desc: 'Menghasilkan video unik berdasarkan data masing-masing pengguna.',
    accent: 'mint',
    icon: UserCheck,
    previewType: 'user',
  },
  {
    num: '04',
    title: 'Data Visualization',
    desc: 'Mengubah angka dan metrik kompleks menjadi grafik animatif.',
    accent: 'cyan',
    icon: BarChart3,
    previewType: 'bars',
  },
  {
    num: '05',
    title: 'Dashboard Reports',
    desc: 'Laporan performa mingguan atau bulanan dalam format video.',
    accent: 'violet',
    icon: LayoutDashboard,
    previewType: 'spark',
  },
  {
    num: '06',
    title: 'Product Demo',
    desc: 'Demonstrasi antarmuka aplikasi yang konsisten di tiap rilis.',
    accent: 'mint',
    icon: MonitorPlay,
    previewType: 'cursor',
  },
  {
    num: '07',
    title: 'Educational Content',
    desc: 'Menghasilkan materi pembelajaran dan visualisasi kode interaktif.',
    accent: 'amber',
    icon: GraduationCap,
    previewType: 'steps',
  },
  {
    num: '08',
    title: 'AI-powered Video Generation',
    desc: 'Menggabungkan AI API eksternal dengan pipeline video generation.',
    accent: 'cyan',
    icon: Bot,
    previewType: 'ai',
  },
];

const MiniPreview: React.FC<{ type: UseCaseItem['previewType']; frame: number }> = ({
  type,
  frame,
}) => {
  const pulse = (Math.sin(frame * 0.12) + 1) * 0.5;

  if (type === 'bars') {
    const heights = [45, 75, 58, 92];
    return (
      <div style={{ display: 'flex', alignItems: 'flex-end', gap: 5, height: 30 }}>
        {heights.map((h, i) => {
          const anim = interpolate(Math.sin(frame * 0.1 + i), [-1, 1], [0.65, 1]);
          return (
            <div
              key={i}
              style={{
                width: 8,
                height: `${h * anim}%`,
                borderRadius: 3,
                background: i === 3 ? COLORS.highlight : COLORS.secondaryAccent,
              }}
            />
          );
        })}
      </div>
    );
  }

  if (type === 'wave') {
    return (
      <div style={{ display: 'flex', alignItems: 'center', gap: 4, height: 30 }}>
        {[0, 1, 2, 3, 4].map((i) => {
          const h = interpolate(Math.sin(frame * 0.18 + i * 0.9), [-1, 1], [8, 26]);
          return (
            <div
              key={i}
              style={{
                width: 4,
                height: h,
                borderRadius: 999,
                backgroundColor: COLORS.accents.violet.text,
              }}
            />
          );
        })}
      </div>
    );
  }

  return (
    <div
      style={{
        height: 28,
        padding: '0 10px',
        borderRadius: 8,
        backgroundColor: 'rgba(255,255,255,0.04)',
        border: '1px solid rgba(255,255,255,0.08)',
        display: 'flex',
        alignItems: 'center',
        gap: 6,
        fontFamily: FONTS.mono,
        fontSize: 10,
        color: COLORS.textSecondary,
      }}
    >
      <span
        style={{
          width: 6,
          height: 6,
          borderRadius: '50%',
          backgroundColor: pulse > 0.5 ? COLORS.highlight : COLORS.secondaryAccent,
        }}
      />
      <span>
        {type === 'user'
          ? 'Hi, {name}!'
          : type === 'ai'
            ? 'Prompt → MP4'
            : type === 'spark'
              ? '+42% KPI'
              : type === 'cursor'
                ? 'UI Flow'
                : type === 'steps'
                  ? '01 → 02 → 03'
                  : 'PROMO.MP4'}
      </span>
    </div>
  );
};

export const Slide08UseCases: React.FC<SlideProps> = ({
  slideIndex,
  totalSlides,
}) => {
  const { frame, mode } = useMotion();
  const isRemotion = mode === 'remotion';

  return (
    <SlideShell slideIndex={slideIndex} totalSlides={totalSlides} variant="showcase">
      <div style={{ display: 'flex', flexDirection: 'column', gap: isRemotion ? 26 : 18, flex: 1, justifyContent: 'center' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          <EyebrowBadge
            text="APA YANG BISA DIBANGUN DENGAN REMOTION?"
            accent="cyan"
            delay={2}
            icon={<Clapperboard size={14} />}
          />

          <KineticText
            text="From Simple Animations to Automated Video Production."
            delay={8}
            stagger={3}
            highlightWords={['Automated', 'Video', 'Production.']}
            highlightColor={COLORS.secondaryAccent}
            style={{
              fontSize: isRemotion ? 52 : 'clamp(25px, 2.8vw, 44px)',
              fontWeight: 800,
              letterSpacing: '-0.03em',
              lineHeight: 1.08,
            }}
          />
        </div>

        <div className="grid-4" style={{ gap: isRemotion ? 18 : 14 }}>
          {USE_CASES.map((item, idx) => {
            const Icon = item.icon;
            const palette = COLORS.accents[item.accent];

            return (
              <Reveal
                key={item.num}
                delay={14 + idx * 4}
                distance={22}
                scaleFrom={0.95}
                springPreset="smooth"
                style={{ display: 'flex' }}
              >
                <GlassCard
                  accent={item.accent}
                  padding={isRemotion ? 22 : 16}
                  style={{
                    flex: 1,
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    minHeight: isRemotion ? 250 : 175,
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
                    <div
                      style={{
                        width: 38,
                        height: 38,
                        borderRadius: 11,
                        backgroundColor: palette.soft,
                        border: `1px solid ${palette.glow}`,
                        color: palette.text,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      <Icon size={18} />
                    </div>
                    <MiniPreview type={item.previewType} frame={frame + idx * 11} />
                  </div>

                  <div style={{ marginTop: 18 }}>
                    <div
                      style={{
                        fontFamily: FONTS.mono,
                        fontSize: 11,
                        color: palette.text,
                        marginBottom: 4,
                      }}
                    >
                      USE CASE {item.num}
                    </div>
                    <h3
                      style={{
                        margin: '0 0 8px 0',
                        fontSize: isRemotion ? 20 : 'clamp(15px, 1.1vw, 17px)',
                        fontWeight: 700,
                        lineHeight: 1.25,
                        color: COLORS.textPrimary,
                      }}
                    >
                      {item.title}
                    </h3>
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
      </div>
    </SlideShell>
  );
};
