import React from "react";
import { ArrowRight, Box, Code2, Play, Sparkles } from "lucide-react";
import { interpolate } from "remotion";
import { COLORS, FONTS } from "../config/presentation";
import { useMotion } from "../context/MotionContext";
import { EyebrowBadge, KineticText } from "../components/AnimatedText";
import { GlassCard } from "../components/GlassCard";
import { Floating, Reveal } from "../components/MotionPrimitives";
import { VibeToContent3DIcon } from "../components/VibeToContent3DIcon";
import { SlideShell } from "../components/SlideShell";

interface SlideProps {
  slideIndex: number;
  totalSlides: number;
}

const PILLARS = [
  {
    label: "Vibe Coding",
    sub: "Ide & Kode Kreatif",
    icon: Code2,
    accent: "cyan" as const,
  },
  {
    label: "Framework",
    sub: "Struktur Terprogram",
    icon: Box,
    accent: "violet" as const,
  },
  {
    label: "Vibe Content",
    sub: "Video & Motion Otomatis",
    icon: Play,
    accent: "mint" as const,
  },
];

export const Slide00Title: React.FC<SlideProps> = ({
  slideIndex,
  totalSlides,
}) => {
  const { frame, mode } = useMotion();
  const isRemotion = mode === "remotion";
  const activePillar = Math.floor((frame / 38) % PILLARS.length);
  const lineGlowPct = interpolate((frame % 120) / 120, [0, 1], [15, 95]);

  return (
    <SlideShell
      slideIndex={slideIndex}
      totalSlides={totalSlides}
      variant="story"
    >
      <div
        className="grid-2-wide"
        style={{
          flex: 1,
          alignItems: "center",
          gap: isRemotion ? 48 : 28,
        }}
      >
        {/* Left Hero Editorial Column */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: isRemotion ? 26 : 18,
          }}
        >
          <EyebrowBadge
            text="OPENING"
            accent="violet"
            delay={2}
            icon={<Sparkles size={14} />}
          />

          <KineticText
            text="From Vibe Coding to Vibe Content"
            delay={8}
            stagger={4}
            highlightWords={["Coding", "Content"]}
            highlightColor={COLORS.secondaryAccent}
            style={{
              fontSize: isRemotion ? 76 : "clamp(32px, 4.2vw, 62px)",
              fontWeight: 800,
              lineHeight: 1.04,
              letterSpacing: "-0.038em",
              color: COLORS.textPrimary,
            }}
          />

          {/* Slogan Block */}
          <Reveal delay={24} distance={18} springPreset="smooth">
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 12,
                padding: isRemotion ? "14px 22px" : "10px 16px",
                borderRadius: 14,
                background:
                  "linear-gradient(135deg, rgba(124, 92, 252, 0.16) 0%, rgba(0, 212, 255, 0.12) 100%)",
                border: `1px solid ${COLORS.accents.cyan.glow}`,
                width: "fit-content",
                maxWidth: "100%",
              }}
            >
              <span
                style={{
                  width: 9,
                  height: 9,
                  borderRadius: "50%",
                  backgroundColor: COLORS.highlight,
                  boxShadow: `0 0 12px ${COLORS.highlight}`,
                  flexShrink: 0,
                }}
              />
              <span
                style={{
                  fontFamily: FONTS.mono,
                  fontSize: isRemotion ? 23 : "clamp(14px, 1.35vw, 20px)",
                  fontWeight: 600,
                  color: COLORS.highlight,
                  letterSpacing: "0.02em",
                }}
              >
                generating content with a framework
              </span>
            </div>
          </Reveal>

          {/* Animated Accent Divider */}
          <Reveal delay={30} distance={10}>
            <div
              style={{
                width: "100%",
                maxWidth: 560,
                height: 2,
                borderRadius: 999,
                backgroundColor: "rgba(255,255,255,0.08)",
                overflow: "hidden",
              }}
            >
              <div
                style={{
                  width: `${lineGlowPct}%`,
                  height: "100%",
                  background: `linear-gradient(90deg, ${COLORS.primaryAccent}, ${COLORS.secondaryAccent}, ${COLORS.highlight})`,
                }}
              />
            </div>
          </Reveal>

          {/* 3 Transformation Steps: Vibe Coding -> Framework -> Vibe Content */}
          <div
            className="grid-3"
            style={{ gap: isRemotion ? 14 : 10, maxWidth: 780 }}
          >
            {PILLARS.map((item, idx) => {
              const Icon = item.icon;
              const palette = COLORS.accents[item.accent];
              const isActive = idx === activePillar;

              return (
                <Reveal
                  key={item.label}
                  delay={34 + idx * 5}
                  distance={16}
                  springPreset="snappy"
                >
                  <div
                    style={{
                      padding: isRemotion ? "14px 16px" : "11px 12px",
                      borderRadius: 14,
                      backgroundColor: isActive
                        ? "rgba(124, 92, 252, 0.14)"
                        : "rgba(17, 24, 39, 0.74)",
                      border: `1px solid ${isActive ? palette.solid : COLORS.border}`,
                      boxShadow: isActive ? `0 0 20px ${palette.glow}` : "none",
                      display: "flex",
                      flexDirection: "column",
                      gap: 6,
                    }}
                  >
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                      }}
                    >
                      <div
                        style={{
                          width: 30,
                          height: 30,
                          borderRadius: 8,
                          backgroundColor: palette.soft,
                          color: palette.text,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                        }}
                      >
                        <Icon size={15} />
                      </div>
                      {idx < PILLARS.length - 1 && (
                        <ArrowRight size={14} color={COLORS.textMuted} />
                      )}
                    </div>
                    <div
                      style={{
                        fontSize: isRemotion ? 16 : "clamp(13px, 1vw, 15px)",
                        fontWeight: 700,
                        color: COLORS.textPrimary,
                      }}
                    >
                      {item.label}
                    </div>
                    <div
                      style={{
                        fontSize: isRemotion ? 13 : 11.5,
                        color: COLORS.textSecondary,
                      }}
                    >
                      {item.sub}
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>

        {/* Right Hero 3D Interactive / Deterministic Canvas */}
        <Reveal delay={16} distance={30} scaleFrom={0.94} springPreset="smooth">
          <Floating amplitude={5} speed={0.04}>
            <GlassCard accent="violet" padding={isRemotion ? 22 : 16}>
              <div
                style={{ display: "flex", flexDirection: "column", gap: 12 }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                  }}
                >
                  <span
                    style={{
                      fontFamily: FONTS.mono,
                      fontSize: isRemotion ? 12.5 : 11,
                      color: COLORS.secondaryAccent,
                      letterSpacing: "0.08em",
                    }}
                  >
                    3D CREATIVE CORE • THREE.JS
                  </span>
                  <span
                    style={{
                      fontFamily: FONTS.mono,
                      fontSize: 11,
                      padding: "3px 9px",
                      borderRadius: 999,
                      backgroundColor: COLORS.accents.mint.soft,
                      border: `1px solid ${COLORS.accents.mint.glow}`,
                      color: COLORS.highlight,
                    }}
                  >
                    CODE → MOTION
                  </span>
                </div>

                {/* 3D Viewport Container */}
                <div
                  style={{
                    width: "100%",
                    height: isRemotion ? 520 : "clamp(260px, 36vw, 430px)",
                    borderRadius: 16,
                    background:
                      "radial-gradient(circle at 50% 48%, rgba(124, 92, 252, 0.22) 0%, rgba(8, 11, 20, 0.92) 74%)",
                    border: `1px solid ${COLORS.border}`,
                    overflow: "hidden",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <VibeToContent3DIcon
                    remotionWidth={680}
                    remotionHeight={520}
                  />
                </div>

                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    fontFamily: FONTS.mono,
                    fontSize: isRemotion ? 12.5 : 11,
                    color: COLORS.textSecondary,
                  }}
                >
                  <span>&lt;Framework /&gt; + Three.js 3D</span>
                  <span style={{ color: COLORS.accents.violet.text }}>
                    Frame: {String(Math.floor(frame)).padStart(3, "0")}
                  </span>
                </div>
              </div>
            </GlassCard>
          </Floating>
        </Reveal>
      </div>
    </SlideShell>
  );
};
