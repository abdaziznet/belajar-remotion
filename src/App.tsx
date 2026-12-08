import React, { useRef } from 'react';
import { SLIDES_META } from './config/presentation';
import { InteractiveMotionProvider } from './context/MotionContext';
import { usePresentationNavigation } from './hooks/usePresentationNavigation';
import { SLIDE_COMPONENTS } from './slides';
import { Navigation } from './components/Navigation';
import { ProgressBar } from './components/ProgressBar';
import { SlideOverview } from './components/SlideOverview';
import { SlideTransition } from './components/SlideTransition';

export const App: React.FC = () => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const totalSlides = SLIDE_COMPONENTS.length;

  const {
    currentSlide,
    direction,
    isTransitioning,
    isOverviewOpen,
    isFullscreen,
    isFullscreenSupported,
    replayToken,
    goToSlide,
    nextSlide,
    prevSlide,
    toggleOverview,
    closeOverview,
    toggleFullscreen,
    replaySlide,
    handleTouchStart,
    handleTouchEnd,
  } = usePresentationNavigation({
    totalSlides,
    containerRef,
  });

  const ActiveSlideComponent = SLIDE_COMPONENTS[currentSlide];
  const activeMeta = SLIDES_META[currentSlide];

  return (
    <div
      ref={containerRef}
      className="deck-viewport"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      <ProgressBar currentSlide={currentSlide} totalSlides={totalSlides} />

      <main className="deck-stage-wrapper">
        <SlideTransition slideKey={currentSlide} direction={direction}>
          <InteractiveMotionProvider
            slideKey={currentSlide}
            durationInFrames={activeMeta.durationInFrames}
            replayToken={replayToken}
          >
            <ActiveSlideComponent
              slideIndex={currentSlide}
              totalSlides={totalSlides}
            />
          </InteractiveMotionProvider>
        </SlideTransition>
      </main>

      <Navigation
        currentSlide={currentSlide}
        totalSlides={totalSlides}
        isFirst={currentSlide === 0}
        isLast={currentSlide === totalSlides - 1}
        isFullscreen={isFullscreen}
        isFullscreenSupported={isFullscreenSupported}
        isTransitioning={isTransitioning}
        onPrev={prevSlide}
        onNext={nextSlide}
        onToggleOverview={toggleOverview}
        onToggleFullscreen={toggleFullscreen}
        onReplay={replaySlide}
      />

      <SlideOverview
        isOpen={isOverviewOpen}
        currentSlide={currentSlide}
        onSelectSlide={(idx) => goToSlide(idx, 'jump')}
        onClose={closeOverview}
      />
    </div>
  );
};
