import React from "react";
import { Heart, Sparkles } from "lucide-react";
import { interpolate, spring } from "remotion";
import { COLORS, FONTS, type AccentKey } from "../config/presentation";
import { SPRINGS } from "../animations/presets";
import { useMotion } from "../context/MotionContext";
import { EyebrowBadge, KineticText } from "../components/AnimatedText";
import { GlassCard } from "../components/GlassCard";
import { Floating, Reveal } from "../components/MotionPrimitives";
import { RemotionMark } from "../components/TechLogos";
import { SlideShell } from "../components/SlideShell";

interface SlideProps {
  slideIndex: number;
  totalSlides: number;
}

interface GratitudeCardData {
  id: string;
  langBadge: string;
  code: string;
  phrase: string;
  words: string[];
  subtext: string;
  accent: AccentKey;
  fontFamily: string;
  isRtl?: boolean;
  langAttr: string;
}

const GRATITUDE_CARDS: GratitudeCardData[] = [
  {
    id: "id",
    langBadge: "BAHASA INDONESIA",
    code: "ID",
    phrase: "Terima Kasih",
    words: ["Terima", "Kasih"],
    subtext: "Sampai jumpa di karya berikutnya",
    accent: "violet",
    fontFamily: FONTS.display,
    langAttr: "id",
  },
  {
    id: "ja",
    langBadge: "日本語 • JEPANG",
    code: "JP",
    phrase: "ありがとうございます",
    words: ["ありがとう", "ございます"],
    subtext: "Arigatou Gozaimasu",
    accent: "cyan",
    fontFamily: FONTS.japanese,
    langAttr: "ja",
  },
  {
    id: "ar",
    langBadge: "العربية • ARAB",
    code: "AR",
    phrase: "شُكْرًا جَزِيلًا",
    words: ["شُكْرًا", "كَثِيْرًا"],
    subtext: "Syukran Katsiron",
    accent: "mint",
    fontFamily: FONTS.arabic,
    isRtl: true,
    langAttr: "ar",
  },
];

const ORBIT_BADGES = [
  { label: "ID • Terima Kasih", top: "12%", left: "6%", speed: 0.042, amp: 8 },
  { label: "JP • ありがとう", top: "14%", right: "6%", speed: 0.048, amp: 9 },
  { label: "AR • شُكْرًا", bottom: "16%", left: "8%", speed: 0.04, amp: 7 },
  { label: "React + Motion", bottom: "15%", right: "8%", speed: 0.045, amp: 8 },
];

export const Slide11ThankYou: React.FC<SlideProps> = ({
  slideIndex,
  totalSlides,
}) => {
  const { frame, fps, durationInFrames, mode } = useMotion();
  const isRemotion = mode === "remotion";

  // Active card spotlight cycles smoothly across ID -> JP -> AR
  const activeCardIdx = Math.floor((frame / 48) % GRATITUDE_CARDS.length);

  // Subtle orbital ring rotation
  const ringRotation = frame * 0.45;
  const ringScale = 1 + Math.sin(frame * 0.05) * 0.025;

  // Graceful closing fade at the very end of the MP4 render
  const endFade = isRemotion
    ? interpolate(frame, [durationInFrames - 20, durationInFrames], [1, 0.85], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      })
    : 1;

  return (
    <SlideShell
      slideIndex={slideIndex}
      totalSlides={totalSlides}
      variant="closing"
    >
      <div
        style={{
          position: "relative",
          flex: 1,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: isRemotion ? 30 : 22,
          opacity: endFade,
        }}
      >
        {/* Subtle orbital ring behind cards */}
        <div
          className="hide-mobile"
          style={{
            position: "absolute",
            width: isRemotion ? 580 : 420,
            height: isRemotion ? 580 : 420,
            borderRadius: "50%",
            border: "1px dashed rgba(124, 92, 252, 0.22)",
            transform: `rotate(${ringRotation}deg) scale(${ringScale})`,
            pointerEvents: "none",
          }}
        >
          <div
            style={{
              position: "absolute",
              top: -5,
              left: "50%",
              width: 10,
              height: 10,
              borderRadius: "50%",
              backgroundColor: COLORS.secondaryAccent,
              boxShadow: `0 0 16px ${COLORS.secondaryAccent}`,
              transform: "translateX(-50%)",
            }}
          />
        </div>

        {/* Floating multilingual accent badges */}
        <div
          className="hide-mobile"
          style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
        >
          {ORBIT_BADGES.map((badge, idx) => (
            <div
              key={badge.label}
              style={{
                position: "absolute",
                top: badge.top,
                bottom: badge.bottom,
                left: badge.left,
                right: badge.right,
              }}
            >
              <Floating
                amplitude={badge.amp}
                speed={badge.speed}
                offset={idx * 1.4}
              >
                <div
                  style={{
                    fontFamily: badge.label.includes("شُكْرًا")
                      ? FONTS.arabic
                      : FONTS.mono,
                    fontSize: isRemotion ? 13.5 : 11.5,
                    padding: "6px 13px",
                    borderRadius: 999,
                    backgroundColor: "rgba(17, 24, 39, 0.72)",
                    border: `1px solid ${COLORS.border}`,
                    color:
                      idx % 2 === 0 ? COLORS.highlight : COLORS.secondaryAccent,
                    opacity: 0.78,
                  }}
                >
                  {badge.label}
                </div>
              </Floating>
            </div>
          ))}
        </div>

        {/* Header */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            textAlign: "center",
            gap: isRemotion ? 14 : 10,
            position: "relative",
            zIndex: 1,
          }}
        >
          <EyebrowBadge
            text="APRESIASI & TERIMA KASIH"
            accent="mint"
            delay={3}
            icon={<Heart size={14} />}
          />

          <KineticText
            text="Terima Kasih."
            delay={8}
            stagger={4}
            align="center"
            highlightWords={["Kasih"]}
            highlightColor={COLORS.highlight}
            style={{
              fontSize: isRemotion ? 72 : "clamp(30px, 4vw, 58px)",
              fontWeight: 800,
              letterSpacing: "-0.035em",
              lineHeight: 1.05,
            }}
          />

          <Reveal delay={18} distance={14} springPreset="gentle">
            <p
              style={{
                margin: 0,
                fontSize: isRemotion ? 20 : "clamp(13px, 1.1vw, 17px)",
                lineHeight: 1.5,
                color: COLORS.textSecondary,
                maxWidth: 760,
              }}
            >
              Terima kasih telah menyimak perjalanan mengenal Remotion. Semoga
              menginspirasi Anda membangun karya visual berikutnya melalui kode.
            </p>
          </Reveal>
        </div>

        {/* 3 Multilingual Gratitude Cards: Indonesia, Japanese, Arabic */}
        <div
          className="grid-3"
          style={{
            width: "100%",
            maxWidth: isRemotion ? 1480 : 1220,
            gap: isRemotion ? 24 : 16,
            position: "relative",
            zIndex: 1,
          }}
        >
          {GRATITUDE_CARDS.map((card, idx) => {
            const palette = COLORS.accents[card.accent];
            const isSpotlight = idx === activeCardIdx;
            const cardSpring = spring({
              frame: Math.max(0, frame - (20 + idx * 8)),
              fps,
              config: SPRINGS.smooth,
            });
            const cardRotate = interpolate(
              cardSpring,
              [0, 1],
              [idx === 0 ? -2.5 : idx === 2 ? 2.5 : 0, 0],
            );
            const shimmerProgress = ((frame + idx * 30) % 90) / 90;
            const shimmerLeft = interpolate(
              shimmerProgress,
              [0, 1],
              [-40, 110],
            );

            return (
              <Reveal
                key={card.id}
                delay={20 + idx * 8}
                distance={28}
                scaleFrom={0.93}
                springPreset="smooth"
                style={{ display: "flex" }}
              >
                <Floating
                  amplitude={4}
                  speed={0.045}
                  offset={idx * 1.5}
                  style={{ flex: 1, display: "flex" }}
                >
                  <GlassCard
                    accent={card.accent}
                    padding={isRemotion ? 28 : 20}
                    style={{
                      flex: 1,
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "space-between",
                      minHeight: isRemotion ? 275 : 200,
                      transform: `rotate(${cardRotate}deg)`,
                      borderColor: isSpotlight ? palette.solid : COLORS.border,
                      boxShadow: isSpotlight
                        ? `0 20px 48px rgba(0, 0, 0, 0.48), 0 0 30px ${palette.glow}`
                        : undefined,
                    }}
                  >
                    {/* Animated top light sweep */}
                    <div
                      style={{
                        position: "absolute",
                        top: 0,
                        left: `${shimmerLeft}%`,
                        width: "35%",
                        height: 2,
                        background: `linear-gradient(90deg, transparent, ${palette.solid}, transparent)`,
                        opacity: isSpotlight ? 0.95 : 0.35,
                        pointerEvents: "none",
                      }}
                    />

                    {/* Card Header */}
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        gap: 8,
                      }}
                    >
                      <span
                        style={{
                          fontFamily: card.isRtl ? FONTS.arabic : FONTS.mono,
                          fontSize: isRemotion ? 13 : 11,
                          fontWeight: 600,
                          color: palette.text,
                          letterSpacing: card.isRtl ? undefined : "0.06em",
                        }}
                      >
                        {card.langBadge}
                      </span>

                      <span
                        style={{
                          fontFamily: FONTS.mono,
                          fontSize: 12,
                          fontWeight: 700,
                          padding: "4px 10px",
                          borderRadius: 999,
                          backgroundColor: palette.soft,
                          border: `1px solid ${palette.glow}`,
                          color: palette.text,
                        }}
                      >
                        {card.code}
                      </span>
                    </div>

                    {/* Word-by-word animated phrase (RTL-safe for Arabic) */}
                    <div
                      dir={card.isRtl ? "rtl" : "ltr"}
                      lang={card.langAttr}
                      style={{
                        display: "flex",
                        flexWrap: "wrap",
                        alignItems: "center",
                        justifyContent: "center",
                        gap: card.id === "ja" ? 2 : "0.28em",
                        margin: isRemotion ? "26px 0" : "18px 0",
                        fontFamily: card.fontFamily,
                        fontSize:
                          card.id === "ja"
                            ? isRemotion
                              ? 30
                              : "clamp(20px, 2vw, 28px)"
                            : card.isRtl
                              ? isRemotion
                                ? 46
                                : "clamp(28px, 2.7vw, 40px)"
                              : isRemotion
                                ? 42
                                : "clamp(24px, 2.3vw, 36px)",
                        fontWeight: 700,
                        lineHeight: card.isRtl ? 1.45 : 1.2,
                        letterSpacing: card.isRtl ? undefined : "-0.02em",
                        color: COLORS.textPrimary,
                        textAlign: "center",
                      }}
                    >
                      {card.words.map((word, wIdx) => {
                        const wProgress = spring({
                          frame: Math.max(0, frame - (28 + idx * 8 + wIdx * 6)),
                          fps,
                          config: SPRINGS.snappy,
                        });
                        const wordY = interpolate(wProgress, [0, 1], [18, 0]);
                        const wordOpacity = interpolate(
                          wProgress,
                          [0, 0.6, 1],
                          [0, 0.9, 1],
                          {
                            extrapolateRight: "clamp",
                          },
                        );

                        return (
                          <span
                            key={`${card.id}-${wIdx}`}
                            style={{
                              display: "inline-block",
                              opacity: wordOpacity,
                              transform: `translateY(${wordY}px)`,
                              color:
                                wIdx === 1 && isSpotlight
                                  ? palette.text
                                  : COLORS.textPrimary,
                            }}
                          >
                            {word}
                          </span>
                        );
                      })}
                    </div>

                    {/* Card Footer */}
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        gap: 8,
                        paddingTop: 12,
                        borderTop: "1px solid rgba(255, 255, 255, 0.07)",
                        fontSize: isRemotion ? 15 : "clamp(12px, 0.92vw, 14px)",
                        color: COLORS.textSecondary,
                      }}
                    >
                      <Sparkles size={14} color={palette.text} />
                      <span>{card.subtext}</span>
                    </div>
                  </GlassCard>
                </Floating>
              </Reveal>
            );
          })}
        </div>

        {/* Bottom signature pill */}
        <Reveal delay={42} distance={14}>
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 12,
              padding: isRemotion ? "10px 20px" : "8px 16px",
              borderRadius: 999,
              backgroundColor: "rgba(17, 24, 39, 0.8)",
              border: `1px solid ${COLORS.border}`,
              position: "relative",
              zIndex: 1,
            }}
          >
            <RemotionMark size={24} />
            <span
              style={{
                fontFamily: FONTS.mono,
                fontSize: isRemotion ? 14 : 12,
                color: COLORS.textSecondary,
              }}
            >
              MENGENAL REMOTION • THINK IN CODE. CREATE IN MOTION.
            </span>
          </div>
        </Reveal>
      </div>
    </SlideShell>
  );
};
