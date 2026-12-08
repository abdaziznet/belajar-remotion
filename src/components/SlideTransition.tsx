import React from 'react';
import type { NavigationDirection } from '../hooks/usePresentationNavigation';

interface SlideTransitionProps {
  slideKey: number;
  direction: NavigationDirection;
  children: React.ReactNode;
}

export const SlideTransition: React.FC<SlideTransitionProps> = ({
  slideKey,
  direction,
  children,
}) => {
  const animClass =
    direction === 'next'
      ? 'slide-enter-next'
      : direction === 'prev'
        ? 'slide-enter-prev'
        : 'slide-enter-jump';

  return (
    <div key={slideKey} className={`deck-slide-frame ${animClass}`}>
      {children}
    </div>
  );
};
