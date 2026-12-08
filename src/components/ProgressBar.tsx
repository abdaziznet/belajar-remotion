import React from 'react';
import { COLORS } from '../config/presentation';

interface ProgressBarProps {
  currentSlide: number;
  totalSlides: number;
}

export const ProgressBar: React.FC<ProgressBarProps> = ({
  currentSlide,
  totalSlides,
}) => {
  const percentage = ((currentSlide + 1) / Math.max(totalSlides, 1)) * 100;

  return (
    <div
      role="progressbar"
      aria-valuemin={1}
      aria-valuemax={totalSlides}
      aria-valuenow={currentSlide + 1}
      aria-label="Progres presentasi"
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        height: 3,
        backgroundColor: 'rgba(255, 255, 255, 0.06)',
        zIndex: 40,
      }}
    >
      <div
        style={{
          height: '100%',
          width: `${percentage}%`,
          background: `linear-gradient(90deg, ${COLORS.primaryAccent} 0%, ${COLORS.secondaryAccent} 60%, ${COLORS.highlight} 100%)`,
          boxShadow: `0 0 12px rgba(0, 212, 255, 0.5)`,
          transition: 'width 420ms cubic-bezier(0.16, 1, 0.3, 1)',
        }}
      />
    </div>
  );
};
