import React, { useMemo, useRef } from 'react';
import { SLIDES_META } from './config/presentation';
import { InteractiveMotionProvider } from './context/MotionContext';
import { usePresentationNavigation } from './hooks/usePresentationNavigation';
import { SLIDE_COMPONENTS } from './slides';
import { Navigation } from './components/Navigation';
import { PresenterWindowView } from './components/PresenterWindowView';
import { ProgressBar } from './components/ProgressBar';
import { SlideOverview } from './components/SlideOverview';
import { SlideTransition } from './components/SlideTransition';
import { SpeakerNotesPanel } from './components/SpeakerNotesPanel';

export const App: React.FC = () => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const totalSlides = SLIDE_COMPONENTS.length;

  const isPresenterWindow = useMemo(() => {
    if (typeof window === 'undefined') return false;
    return new URLSearchParams(window.location.search).get('presenter') === '1';
  }, []);

  const {
    currentSlide,
    direction,
    isTransitioning,
    isOverviewOpen,
    isNotesOpen,
    isFullscreen,
    isFullscreenSupported,
    replayToken,
    goToSlide,
    nextSlide,
    prevSlide,
    toggleOverview,
    closeOverview,
    toggleNotes,
    closeNotes,
    openPresenterWindow,
    toggleFullscreen,
    replaySlide,
    handleTouchStart,
    handleTouchEnd,
  } = usePresentationNavigation({
    totalSlides,
    containerRef,
  });

  if (isPresenterWindow) {
    return (
      <PresenterWindowView
        currentSlide={currentSlide}
        totalSlides={totalSlides}
        onPrev={prevSlide}
        onNext={nextSlide}
      />
    );
  }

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

      <SpeakerNotesPanel
        isOpen={isNotesOpen}
        currentSlide={currentSlide}
        totalSlides={totalSlides}
        onClose={closeNotes}
        onOpenPresenterWindow={openPresenterWindow}
      />

      <Navigation
        currentSlide={currentSlide}
        totalSlides={totalSlides}
        isFirst={currentSlide === 0}
        isLast={currentSlide === totalSlides - 1}
        isFullscreen={isFullscreen}
        isFullscreenSupported={isFullscreenSupported}
        isNotesOpen={isNotesOpen}
        isTransitioning={isTransitioning}
        onPrev={prevSlide}
        onNext={nextSlide}
        onToggleOverview={toggleOverview}
        onToggleNotes={toggleNotes}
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
