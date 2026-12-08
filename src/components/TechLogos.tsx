import React from 'react';
import { COLORS } from '../config/presentation';

interface LogoProps {
  size?: number;
}

/**
 * Clean geometric Remotion emblem (triangle play mark inside rounded container).
 */
export const RemotionMark: React.FC<LogoProps> = ({ size = 40 }) => (
  <svg width={size} height={size} viewBox="0 0 48 48" fill="none">
    <defs>
      <linearGradient id="remotionGrad" x1="0" y1="0" x2="48" y2="48" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#00D4FF" />
        <stop offset="55%" stopColor="#7C5CFC" />
        <stop offset="100%" stopColor="#A3FFCB" />
      </linearGradient>
    </defs>
    <rect width="48" height="48" rx="13" fill="rgba(124, 92, 252, 0.16)" stroke="url(#remotionGrad)" strokeWidth="2" />
    <path
      d="M17 14.5C17 13.3 18.3 12.6 19.3 13.2L34.5 22.7C35.5 23.3 35.5 24.7 34.5 25.3L19.3 34.8C18.3 35.4 17 34.7 17 33.5V14.5Z"
      fill="url(#remotionGrad)"
    />
  </svg>
);

/**
 * Authentic React atom icon mark.
 */
export const ReactMark: React.FC<LogoProps> = ({ size = 28 }) => (
  <svg width={size} height={size} viewBox="0 0 32 32" fill="none">
    <circle cx="16" cy="16" r="2.6" fill="#00D4FF" />
    <ellipse cx="16" cy="16" rx="12" ry="4.6" stroke="#00D4FF" strokeWidth="1.5" />
    <ellipse
      cx="16"
      cy="16"
      rx="12"
      ry="4.6"
      stroke="#00D4FF"
      strokeWidth="1.5"
      transform="rotate(60 16 16)"
    />
    <ellipse
      cx="16"
      cy="16"
      rx="12"
      ry="4.6"
      stroke="#00D4FF"
      strokeWidth="1.5"
      transform="rotate(120 16 16)"
    />
  </svg>
);

/**
 * Clean TypeScript TS square badge.
 */
export const TypeScriptMark: React.FC<LogoProps> = ({ size = 26 }) => (
  <svg width={size} height={size} viewBox="0 0 32 32" fill="none">
    <rect x="2" y="2" width="28" height="28" rx="6" fill="#3178C6" />
    <text
      x="16"
      y="22"
      textAnchor="middle"
      fill={COLORS.textPrimary}
      fontSize="13"
      fontWeight="800"
      fontFamily="Inter, sans-serif"
    >
      TS
    </text>
  </svg>
);
