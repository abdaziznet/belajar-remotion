import React from 'react';
import { COLORS, FONTS } from '../config/presentation';
import { useMotion } from '../context/MotionContext';

export interface CodeLine {
  tokens: Array<{ text: string; color?: string }>;
  highlight?: boolean;
}

interface CodePreviewProps {
  filename: string;
  lines: CodeLine[];
  activeLineIndex?: number;
  badge?: string;
  style?: React.CSSProperties;
}

export const CodePreview: React.FC<CodePreviewProps> = ({
  filename,
  lines,
  activeLineIndex,
  badge = 'TSX',
  style,
}) => {
  const { mode } = useMotion();
  const fontSize = mode === 'remotion' ? 17 : 'clamp(11.5px, 0.95vw, 14px)';

  return (
    <div
      style={{
        backgroundColor: '#0B1020',
        border: `1px solid ${COLORS.border}`,
        borderRadius: mode === 'remotion' ? 20 : 16,
        overflow: 'hidden',
        boxShadow: '0 20px 50px rgba(0, 0, 0, 0.5)',
        ...style,
      }}
    >
      {/* Window Header */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: mode === 'remotion' ? '13px 18px' : '10px 14px',
          backgroundColor: '#111827',
          borderBottom: `1px solid ${COLORS.border}`,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <span
            style={{
              width: 10,
              height: 10,
              borderRadius: '50%',
              backgroundColor: '#EF4444',
              opacity: 0.85,
            }}
          />
          <span
            style={{
              width: 10,
              height: 10,
              borderRadius: '50%',
              backgroundColor: '#F59E0B',
              opacity: 0.85,
            }}
          />
          <span
            style={{
              width: 10,
              height: 10,
              borderRadius: '50%',
              backgroundColor: '#10B981',
              opacity: 0.85,
            }}
          />
          <span
            style={{
              marginLeft: 8,
              fontFamily: FONTS.mono,
              fontSize: mode === 'remotion' ? 14 : 12,
              color: COLORS.textSecondary,
            }}
          >
            {filename}
          </span>
        </div>

        <span
          style={{
            fontFamily: FONTS.mono,
            fontSize: mode === 'remotion' ? 12 : 11,
            padding: '2px 8px',
            borderRadius: 6,
            backgroundColor: COLORS.accents.violet.soft,
            color: COLORS.accents.violet.text,
            border: `1px solid ${COLORS.accents.violet.glow}`,
          }}
        >
          {badge}
        </span>
      </div>

      {/* Code Lines */}
      <div
        style={{
          padding: mode === 'remotion' ? '18px 0' : '12px 0',
          fontFamily: FONTS.mono,
          fontSize,
          lineHeight: 1.65,
          overflowX: 'auto',
        }}
      >
        {lines.map((line, idx) => {
          const isActive = activeLineIndex === idx || line.highlight;
          return (
            <div
              key={idx}
              style={{
                display: 'flex',
                alignItems: 'center',
                padding: mode === 'remotion' ? '1px 20px' : '1px 14px',
                backgroundColor: isActive
                  ? 'rgba(124, 92, 252, 0.16)'
                  : 'transparent',
                borderLeft: isActive
                  ? `3px solid ${COLORS.secondaryAccent}`
                  : '3px solid transparent',
                whiteSpace: 'pre',
              }}
            >
              <span
                style={{
                  width: 28,
                  flexShrink: 0,
                  color: isActive ? COLORS.secondaryAccent : COLORS.textMuted,
                  fontSize: mode === 'remotion' ? 13 : 11,
                  userSelect: 'none',
                }}
              >
                {idx + 1}
              </span>
              <span>
                {line.tokens.length === 0 ? ' ' : null}
                {line.tokens.map((tok, tIdx) => (
                  <span key={tIdx} style={{ color: tok.color || '#E5E7EB' }}>
                    {tok.text}
                  </span>
                ))}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export const SYNTAX = {
  keyword: '#C084FC',
  fn: '#00D4FF',
  string: '#A3FFCB',
  number: '#FCD34D',
  tag: '#7C5CFC',
  prop: '#93C5FD',
  plain: '#E5E7EB',
  comment: '#6B7280',
};
