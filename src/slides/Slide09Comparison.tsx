import React from 'react';
import { AlertCircle, CheckCircle2, Scale } from 'lucide-react';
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

const COMPARISON_ROWS = [
  { aspect: 'Workflow', trad: 'Berbasis editing manual', remotion: 'Berbasis kode' },
  { aspect: 'Reusability', trad: 'Bergantung pada template & workflow', remotion: 'React Components' },
  { aspect: 'Automation', trad: 'Bergantung pada tools', remotion: 'Integrasi ke workflow automation' },
  { aspect: 'Personalization', trad: 'Memerlukan penyesuaian manual', remotion: 'Data-driven' },
  { aspect: 'Scalability', trad: 'Bergantung pada proses produksi', remotion: 'Mendukung automated rendering' },
  { aspect: 'Customization', trad: 'Visual editing', remotion: 'Programmatic control' },
];

const STRENGTHS = [
  'Developer dapat langsung memanfaatkan skill React & TypeScript',
  'Komponen visual dapat digunakan kembali (reusable)',
  'Konten video dapat dihasilkan langsung dari data & API',
  'Mendukung automation hingga kebutuhan produksi skala besar',
];

const LIMITATIONS = [
  'Membutuhkan kemampuan programming (React & JavaScript)',
  'Proses rendering video memerlukan resource komputasi memadai',
  'Beberapa integrasi (seperti AI) butuh tools atau layanan tambahan',
  'Tidak selalu menjadi pengganti terbaik untuk software video editing konvensional',
];

export const Slide09Comparison: React.FC<SlideProps> = ({
  slideIndex,
  totalSlides,
}) => {
  const { mode } = useMotion();
  const isRemotion = mode === 'remotion';

  return (
    <SlideShell slideIndex={slideIndex} totalSlides={totalSlides} variant="compare">
      <div style={{ display: 'flex', flexDirection: 'column', gap: isRemotion ? 22 : 16, flex: 1, justifyContent: 'center' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          <EyebrowBadge
            text="MENGAPA MEMILIH REMOTION?"
            accent="mint"
            delay={2}
            icon={<Scale size={14} />}
          />

          <KineticText
            text="Lebih dari Sekadar Video Editing."
            delay={8}
            stagger={4}
            highlightWords={['Video', 'Editing.']}
            highlightColor={COLORS.highlight}
            style={{
              fontSize: isRemotion ? 54 : 'clamp(26px, 2.9vw, 46px)',
              fontWeight: 800,
              letterSpacing: '-0.03em',
              lineHeight: 1.08,
            }}
          />
        </div>

        <div className="grid-2-wide" style={{ gap: isRemotion ? 24 : 18, alignItems: 'stretch' }}>
          {/* Left: Comparison Table */}
          <Reveal delay={14} distance={20}>
            <GlassCard accent="cyan" padding={isRemotion ? 24 : 16} style={{ height: '100%' }}>
              <div style={{ overflowX: 'auto' }}>
                <table
                  style={{
                    width: '100%',
                    borderCollapse: 'collapse',
                    fontSize: isRemotion ? 16 : 'clamp(12px, 0.95vw, 15px)',
                  }}
                >
                  <thead>
                    <tr style={{ borderBottom: `1px solid ${COLORS.border}` }}>
                      <th
                        style={{
                          textAlign: 'left',
                          padding: isRemotion ? '12px 10px' : '10px 8px',
                          fontFamily: FONTS.mono,
                          fontSize: isRemotion ? 13 : 11,
                          color: COLORS.textMuted,
                          textTransform: 'uppercase',
                        }}
                      >
                        Aspek
                      </th>
                      <th
                        style={{
                          textAlign: 'left',
                          padding: isRemotion ? '12px 10px' : '10px 8px',
                          fontFamily: FONTS.mono,
                          fontSize: isRemotion ? 13 : 11,
                          color: COLORS.textSecondary,
                          textTransform: 'uppercase',
                        }}
                      >
                        Traditional Editing
                      </th>
                      <th
                        style={{
                          textAlign: 'left',
                          padding: isRemotion ? '12px 10px' : '10px 8px',
                          fontFamily: FONTS.mono,
                          fontSize: isRemotion ? 13 : 11,
                          color: COLORS.highlight,
                          textTransform: 'uppercase',
                        }}
                      >
                        Remotion
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {COMPARISON_ROWS.map((row, idx) => (
                      <tr
                        key={row.aspect}
                        style={{
                          borderBottom:
                            idx < COMPARISON_ROWS.length - 1
                              ? '1px solid rgba(38, 50, 71, 0.55)'
                              : 'none',
                        }}
                      >
                        <td
                          style={{
                            padding: isRemotion ? '15px 10px' : '11px 8px',
                            fontWeight: 700,
                            color: COLORS.textPrimary,
                          }}
                        >
                          {row.aspect}
                        </td>
                        <td
                          style={{
                            padding: isRemotion ? '15px 10px' : '11px 8px',
                            color: COLORS.textSecondary,
                          }}
                        >
                          {row.trad}
                        </td>
                        <td
                          style={{
                            padding: isRemotion ? '15px 10px' : '11px 8px',
                            color: COLORS.secondaryAccent,
                            fontWeight: 600,
                          }}
                        >
                          {row.remotion}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </GlassCard>
          </Reveal>

          {/* Right: Keunggulan & Keterbatasan */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: isRemotion ? 16 : 14 }}>
            <Reveal delay={20} distance={20}>
              <GlassCard accent="mint" padding={isRemotion ? 22 : 16}>
                <div
                  style={{
                    fontFamily: FONTS.mono,
                    fontSize: isRemotion ? 13 : 11,
                    color: COLORS.highlight,
                    letterSpacing: '0.07em',
                    marginBottom: 12,
                  }}
                >
                  KEUNGGULAN UTAMA
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                  {STRENGTHS.map((item, idx) => (
                    <Reveal key={item} delay={24 + idx * 4} distance={10}>
                      <div style={{ display: 'flex', alignItems: 'flex-start', gap: 10 }}>
                        <CheckCircle2 size={17} color={COLORS.highlight} style={{ flexShrink: 0, marginTop: 2 }} />
                        <span
                          style={{
                            fontSize: isRemotion ? 15.5 : 'clamp(12px, 0.92vw, 14.5px)',
                            lineHeight: 1.42,
                            color: COLORS.textPrimary,
                          }}
                        >
                          {item}
                        </span>
                      </div>
                    </Reveal>
                  ))}
                </div>
              </GlassCard>
            </Reveal>

            <Reveal delay={28} distance={20}>
              <GlassCard accent="amber" padding={isRemotion ? 22 : 16}>
                <div
                  style={{
                    fontFamily: FONTS.mono,
                    fontSize: isRemotion ? 13 : 11,
                    color: COLORS.accents.amber.text,
                    letterSpacing: '0.07em',
                    marginBottom: 12,
                  }}
                >
                  KETERBATASAN &amp; PERTIMBANGAN
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                  {LIMITATIONS.map((item, idx) => (
                    <Reveal key={item} delay={32 + idx * 4} distance={10}>
                      <div style={{ display: 'flex', alignItems: 'flex-start', gap: 10 }}>
                        <AlertCircle size={17} color={COLORS.accents.amber.text} style={{ flexShrink: 0, marginTop: 2 }} />
                        <span
                          style={{
                            fontSize: isRemotion ? 15.5 : 'clamp(12px, 0.92vw, 14.5px)',
                            lineHeight: 1.42,
                            color: COLORS.textSecondary,
                          }}
                        >
                          {item}
                        </span>
                      </div>
                    </Reveal>
                  ))}
                </div>
              </GlassCard>
            </Reveal>
          </div>
        </div>
      </div>
    </SlideShell>
  );
};
