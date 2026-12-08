import React from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Cpu,
  Database,
  Layers,
  Repeat,
  TrendingUp,
  UserCog,
} from 'lucide-react';
import { interpolate } from 'remotion';
import { COLORS, FONTS } from '../config/presentation';
import { useMotion } from '../context/MotionContext';
import { EyebrowBadge, KineticText } from '../components/AnimatedText';
import { GlassCard } from '../components/GlassCard';
import { Reveal } from '../components/MotionPrimitives';
import { SlideShell } from '../components/SlideShell';

interface SlideProps {
  slideIndex: number;
  totalSlides: number;
}

const PROBLEMS = [
  {
    num: '01',
    title: 'Repetitive Editing',
    desc: 'Banyak video memiliki struktur serupa, tetapi tetap harus diedit berulang kali secara manual.',
    icon: Repeat,
  },
  {
    num: '02',
    title: 'Dynamic Content',
    desc: 'Perubahan data, teks, harga, atau gambar menuntut penyesuaian ulang pada setiap file proyek.',
    icon: Database,
  },
  {
    num: '03',
    title: 'Personalization',
    desc: 'Menghasilkan video unik untuk tiap pengguna tidak praktis jika dikerjakan satu per satu.',
    icon: UserCog,
  },
  {
    num: '04',
    title: 'Scalability',
    desc: 'Memproduksi puluhan hingga ribuan video dengan konsistensi visual tinggi menjadi tantangan besar.',
    icon: TrendingUp,
  },
  {
    num: '05',
    title: 'Automation',
    desc: 'Menghubungkan produksi video dengan API, database, dan aplikasi membutuhkan pendekatan terprogram.',
    icon: Cpu,
  },
];

export const Slide02Problem: React.FC<SlideProps> = ({
  slideIndex,
  totalSlides,
}) => {
  const { frame, mode } = useMotion();
  const isRemotion = mode === 'remotion';

  const barGrowth = interpolate(frame, [28, 75], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <SlideShell slideIndex={slideIndex} totalSlides={totalSlides} variant="problem">
      <div style={{ display: 'flex', flexDirection: 'column', gap: isRemotion ? 22 : 16, flex: 1 }}>
        {/* Header */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          <EyebrowBadge
            text="PRODUKSI VIDEO MENGHADAPI TANTANGAN BARU"
            accent="amber"
            delay={2}
            icon={<AlertTriangle size={14} />}
          />

          <KineticText
            text="Semakin Banyak Video, Semakin Kompleks Prosesnya."
            delay={8}
            stagger={3}
            highlightWords={['Kompleks']}
            highlightColor={COLORS.accents.amber.text}
            style={{
              fontSize: isRemotion ? 54 : 'clamp(26px, 2.9vw, 46px)',
              fontWeight: 800,
              letterSpacing: '-0.03em',
              lineHeight: 1.08,
            }}
          />
        </div>

        {/* Main Content: 5 Problem Cards + Split Comparison */}
        <div className="grid-2-wide" style={{ flex: 1, alignItems: 'stretch', gap: isRemotion ? 28 : 20 }}>
          {/* Left: 5 Problems */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: isRemotion ? 11 : 10, justifyContent: 'center' }}>
            {PROBLEMS.map((item, idx) => {
              const Icon = item.icon;
              return (
                <Reveal
                  key={item.num}
                  delay={14 + idx * 5}
                  distance={18}
                  direction="left"
                  springPreset="snappy"
                >
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'flex-start',
                      gap: 14,
                      padding: isRemotion ? '14px 18px' : '12px 14px',
                      borderRadius: 14,
                      backgroundColor: 'rgba(17, 24, 39, 0.78)',
                      border: `1px solid ${COLORS.border}`,
                    }}
                  >
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        width: 36,
                        height: 36,
                        borderRadius: 10,
                        backgroundColor: COLORS.accents.amber.soft,
                        border: `1px solid ${COLORS.accents.amber.glow}`,
                        color: COLORS.accents.amber.text,
                        flexShrink: 0,
                      }}
                    >
                      <Icon size={17} />
                    </div>
                    <div style={{ flex: 1 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 3 }}>
                        <span
                          style={{
                            fontFamily: FONTS.mono,
                            fontSize: isRemotion ? 13 : 11,
                            color: COLORS.accents.amber.text,
                            fontWeight: 600,
                          }}
                        >
                          {item.num}.
                        </span>
                        <span
                          style={{
                            fontSize: isRemotion ? 19 : 'clamp(14px, 1.1vw, 17px)',
                            fontWeight: 700,
                            color: COLORS.textPrimary,
                          }}
                        >
                          {item.title}
                        </span>
                      </div>
                      <p
                        style={{
                          margin: 0,
                          fontSize: isRemotion ? 15 : 'clamp(12px, 0.9vw, 14px)',
                          lineHeight: 1.45,
                          color: COLORS.textSecondary,
                        }}
                      >
                        {item.desc}
                      </p>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>

          {/* Right: Split Screen Traditional vs New Requirements + Complexity Scale */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: isRemotion ? 16 : 14, justifyContent: 'center' }}>
            <div className="grid-2" style={{ gap: 14 }}>
              <Reveal delay={20} distance={20}>
                <GlassCard accent="amber" padding={isRemotion ? 22 : 16} style={{ height: '100%' }}>
                  <div
                    style={{
                      fontFamily: FONTS.mono,
                      fontSize: isRemotion ? 13 : 11,
                      color: COLORS.accents.amber.text,
                      letterSpacing: '0.06em',
                      marginBottom: 12,
                    }}
                  >
                    TRADITIONAL WORKFLOW
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                    {[
                      'Manual Editing',
                      'Repetitive Process',
                      'Manual Revisions',
                      'Limited Automation',
                    ].map((point) => (
                      <div key={point} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                        <span
                          style={{
                            width: 6,
                            height: 6,
                            borderRadius: '50%',
                            backgroundColor: COLORS.accents.amber.solid,
                            flexShrink: 0,
                          }}
                        />
                        <span
                          style={{
                            fontSize: isRemotion ? 16 : 'clamp(12px, 0.95vw, 15px)',
                            color: COLORS.textSecondary,
                          }}
                        >
                          {point}
                        </span>
                      </div>
                    ))}
                  </div>
                </GlassCard>
              </Reveal>

              <Reveal delay={26} distance={20}>
                <GlassCard accent="cyan" padding={isRemotion ? 22 : 16} style={{ height: '100%' }}>
                  <div
                    style={{
                      fontFamily: FONTS.mono,
                      fontSize: isRemotion ? 13 : 11,
                      color: COLORS.secondaryAccent,
                      letterSpacing: '0.06em',
                      marginBottom: 12,
                    }}
                  >
                    NEW REQUIREMENTS
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                    {[
                      'Reusable Components',
                      'Dynamic Data',
                      'Automated Workflow',
                      'Scalable Production',
                    ].map((point) => (
                      <div key={point} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                        <CheckCircle2 size={15} color={COLORS.highlight} style={{ flexShrink: 0 }} />
                        <span
                          style={{
                            fontSize: isRemotion ? 16 : 'clamp(12px, 0.95vw, 15px)',
                            color: COLORS.textPrimary,
                            fontWeight: 500,
                          }}
                        >
                          {point}
                        </span>
                      </div>
                    ))}
                  </div>
                </GlassCard>
              </Reveal>
            </div>

            {/* Complexity Scale Visual */}
            <Reveal delay={32} distance={18}>
              <GlassCard accent="violet" padding={isRemotion ? 20 : 16}>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    marginBottom: 12,
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <Layers size={16} color={COLORS.accents.violet.text} />
                    <span
                      style={{
                        fontFamily: FONTS.mono,
                        fontSize: isRemotion ? 13 : 11,
                        color: COLORS.textPrimary,
                      }}
                    >
                      KOMPLEKSITAS PRODUKSI SAAT SKALA MENINGKAT
                    </span>
                  </div>
                  <span
                    style={{
                      fontFamily: FONTS.mono,
                      fontSize: 11,
                      color: COLORS.accents.amber.text,
                    }}
                  >
                    10 → 1,000+ VIDEO
                  </span>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, marginBottom: 4 }}>
                      <span style={{ color: COLORS.textSecondary }}>Effort Manual (Traditional)</span>
                      <span style={{ color: COLORS.accents.amber.text, fontFamily: FONTS.mono }}>
                        {Math.round(94 * barGrowth)}% Bottleneck
                      </span>
                    </div>
                    <div style={{ height: 8, borderRadius: 999, backgroundColor: 'rgba(255,255,255,0.06)' }}>
                      <div
                        style={{
                          height: '100%',
                          width: `${94 * barGrowth}%`,
                          borderRadius: 999,
                          background: 'linear-gradient(90deg, #F59E0B, #EF4444)',
                        }}
                      />
                    </div>
                  </div>

                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, marginBottom: 4 }}>
                      <span style={{ color: COLORS.textSecondary }}>Pendekatan Terprogram</span>
                      <span style={{ color: COLORS.highlight, fontFamily: FONTS.mono }}>
                        Konsisten &amp; Otomatis
                      </span>
                    </div>
                    <div style={{ height: 8, borderRadius: 999, backgroundColor: 'rgba(255,255,255,0.06)' }}>
                      <div
                        style={{
                          height: '100%',
                          width: `${28 * barGrowth}%`,
                          borderRadius: 999,
                          background: `linear-gradient(90deg, ${COLORS.secondaryAccent}, ${COLORS.highlight})`,
                        }}
                      />
                    </div>
                  </div>
                </div>
              </GlassCard>
            </Reveal>

            {/* Closing Question */}
            <Reveal delay={40} distance={14}>
              <div
                style={{
                  padding: isRemotion ? '14px 18px' : '12px 14px',
                  borderRadius: 14,
                  background: 'linear-gradient(90deg, rgba(0,212,255,0.12), rgba(124,92,252,0.12))',
                  border: `1px solid ${COLORS.accents.cyan.glow}`,
                  fontSize: isRemotion ? 17 : 'clamp(13px, 1vw, 15px)',
                  fontWeight: 600,
                  color: COLORS.textPrimary,
                  textAlign: 'center',
                }}
              >
                &ldquo;Bagaimana jika semua proses tersebut dapat dikendalikan melalui kode?&rdquo;
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </SlideShell>
  );
};
