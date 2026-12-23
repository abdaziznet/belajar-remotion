import React from 'react';
import { useCurrentFrame, useVideoConfig } from 'remotion';
import type { Caption } from '@remotion/captions';
import { FONTS } from '../config/presentation';

type KaraokeCaptionsProps = {
  captions: Caption[];
};

/** Word-timed captions in a compact, high-contrast karaoke treatment. */
export const KaraokeCaptions: React.FC<KaraokeCaptionsProps> = ({ captions }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const timeMs = (frame / fps) * 1000;
  let low = 0;
  let high = captions.length;
  while (low < high) {
    const middle = Math.floor((low + high) / 2);
    if (captions[middle].startMs <= timeMs) low = middle + 1;
    else high = middle;
  }
  let activeIndex = low - 1;

  if (
    activeIndex < 0 ||
    timeMs >= captions[captions.length - 1].endMs
  ) {
    return null;
  }

  // When a spoken phrase ends, return the highlight to its first visible word
  // during the pause instead of leaving it parked on the final word.
  const mostRecentCaption = captions[activeIndex];
  if (
    timeMs >= mostRecentCaption.endMs &&
    /[.!?,;:]$/.test(mostRecentCaption.text.trim())
  ) {
    while (
      activeIndex > 0 &&
      !/[.!?,;:]$/.test(captions[activeIndex - 1].text.trim())
    ) {
      activeIndex -= 1;
    }
  }

  // Keep the displayed phrase short; punctuation naturally closes a phrase.
  let first = activeIndex;
  let last = activeIndex;
  while (first > 0 && last - first < 5 && !/[.!?,;:]$/.test(captions[first - 1].text.trim())) {
    first -= 1;
  }
  while (last < captions.length - 1 && last - first < 5 && !/[.!?,;:]$/.test(captions[last].text.trim())) {
    last += 1;
  }

  return (
    <div
      style={{
        position: 'absolute',
        zIndex: 100,
        left: 150,
        right: 150,
        bottom: 58,
        display: 'flex',
        justifyContent: 'center',
        pointerEvents: 'none',
      }}
    >
      <div
        style={{
          maxWidth: 1500,
          padding: '15px 30px 17px',
          borderRadius: 18,
          background: 'rgba(5, 8, 16, 0.78)',
          border: '1px solid rgba(255,255,255,0.12)',
          boxShadow: '0 8px 32px rgba(0,0,0,0.24)',
          color: '#FFFFFF',
          fontFamily: FONTS.sans,
          fontSize: 37,
          fontWeight: 700,
          lineHeight: 1.25,
          textAlign: 'center',
          textShadow: '0 2px 5px rgba(0,0,0,0.8)',
        }}
      >
        {captions.slice(first, last + 1).map((caption, offset) => {
          const index = first + offset;
          const isActive = index === activeIndex;
          return (
            <span
              key={`${caption.startMs}-${index}`}
              style={{
                color: isActive ? '#A3FFCB' : '#FFFFFF',
                textShadow: isActive
                  ? '0 0 14px rgba(163,255,203,0.5), 0 2px 5px rgba(0,0,0,0.8)'
                  : '0 2px 5px rgba(0,0,0,0.8)',
              }}
            >
              {caption.text}
            </span>
          );
        })}
      </div>
    </div>
  );
};
