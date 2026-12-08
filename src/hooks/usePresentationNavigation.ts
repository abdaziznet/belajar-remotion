import { useCallback, useEffect, useRef, useState } from 'react';
import { PRESENTATION_CONFIG } from '../config/presentation';

export type NavigationDirection = 'next' | 'prev' | 'jump';

interface UsePresentationNavigationOptions {
  totalSlides: number;
  containerRef: React.RefObject<HTMLDivElement | null>;
}

export function usePresentationNavigation({
  totalSlides,
  containerRef,
}: UsePresentationNavigationOptions) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [direction, setDirection] = useState<NavigationDirection>('next');
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [isOverviewOpen, setIsOverviewOpen] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [replayToken, setReplayToken] = useState(0);

  const transitionLockRef = useRef(false);
  const lockTimerRef = useRef<number | null>(null);
  const touchStartXRef = useRef<number | null>(null);
  const touchStartYRef = useRef<number | null>(null);

  const lockTransition = useCallback(() => {
    transitionLockRef.current = true;
    setIsTransitioning(true);
    if (lockTimerRef.current !== null) {
      window.clearTimeout(lockTimerRef.current);
    }
    lockTimerRef.current = window.setTimeout(() => {
      transitionLockRef.current = false;
      setIsTransitioning(false);
    }, PRESENTATION_CONFIG.interactiveTransitionMs);
  }, []);

  const goToSlide = useCallback(
    (targetIndex: number, forcedDirection?: NavigationDirection) => {
      if (transitionLockRef.current) return;
      const clamped = Math.max(0, Math.min(totalSlides - 1, targetIndex));
      if (clamped === currentSlide) {
        setIsOverviewOpen(false);
        return;
      }

      const nextDir: NavigationDirection =
        forcedDirection ?? (clamped > currentSlide ? 'next' : 'prev');

      lockTransition();
      setDirection(nextDir);
      setCurrentSlide(clamped);
      setIsOverviewOpen(false);
    },
    [currentSlide, lockTransition, totalSlides]
  );

  const nextSlide = useCallback(() => {
    if (currentSlide < totalSlides - 1) {
      goToSlide(currentSlide + 1, 'next');
    }
  }, [currentSlide, goToSlide, totalSlides]);

  const prevSlide = useCallback(() => {
    if (currentSlide > 0) {
      goToSlide(currentSlide - 1, 'prev');
    }
  }, [currentSlide, goToSlide]);

  const firstSlide = useCallback(() => {
    goToSlide(0, 'jump');
  }, [goToSlide]);

  const lastSlide = useCallback(() => {
    goToSlide(totalSlides - 1, 'jump');
  }, [goToSlide, totalSlides]);

  const toggleOverview = useCallback(() => {
    setIsOverviewOpen((prev) => !prev);
  }, []);

  const closeOverview = useCallback(() => {
    setIsOverviewOpen(false);
  }, []);

  const replaySlide = useCallback(() => {
    setReplayToken((t) => t + 1);
  }, []);

  const toggleFullscreen = useCallback(async () => {
    const doc = document as Document & {
      webkitExitFullscreen?: () => Promise<void>;
    };
    const el = (containerRef.current ?? document.documentElement) as HTMLElement & {
      webkitRequestFullscreen?: () => Promise<void>;
    };

    try {
      if (!document.fullscreenElement) {
        if (el.requestFullscreen) {
          await el.requestFullscreen();
        } else if (el.webkitRequestFullscreen) {
          await el.webkitRequestFullscreen();
        }
      } else {
        if (document.exitFullscreen) {
          await document.exitFullscreen();
        } else if (doc.webkitExitFullscreen) {
          await doc.webkitExitFullscreen();
        }
      }
    } catch {
      // Gracefully ignore when fullscreen is disallowed by browser context
    }
  }, [containerRef]);

  useEffect(() => {
    const onFullscreenChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', onFullscreenChange);
    return () => {
      document.removeEventListener('fullscreenchange', onFullscreenChange);
    };
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (
        event.target instanceof HTMLInputElement ||
        event.target instanceof HTMLTextAreaElement
      ) {
        return;
      }

      if (event.key === 'Escape' && isOverviewOpen) {
        event.preventDefault();
        closeOverview();
        return;
      }

      if (event.key === 'ArrowRight') {
        event.preventDefault();
        nextSlide();
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault();
        prevSlide();
      } else if (event.key === 'Home') {
        event.preventDefault();
        firstSlide();
      } else if (event.key === 'End') {
        event.preventDefault();
        lastSlide();
      } else if (event.key === 'f' || event.key === 'F') {
        event.preventDefault();
        void toggleFullscreen();
      } else if (event.key === 'o' || event.key === 'O' || event.key === 'g' || event.key === 'G') {
        event.preventDefault();
        toggleOverview();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [
    closeOverview,
    firstSlide,
    isOverviewOpen,
    lastSlide,
    nextSlide,
    prevSlide,
    toggleFullscreen,
    toggleOverview,
  ]);

  useEffect(() => {
    return () => {
      if (lockTimerRef.current !== null) {
        window.clearTimeout(lockTimerRef.current);
      }
    };
  }, []);

  const handleTouchStart = useCallback((e: React.TouchEvent) => {
    if (e.touches.length !== 1) return;
    touchStartXRef.current = e.touches[0].clientX;
    touchStartYRef.current = e.touches[0].clientY;
  }, []);

  const handleTouchEnd = useCallback(
    (e: React.TouchEvent) => {
      if (touchStartXRef.current === null || touchStartYRef.current === null) return;
      const dx = e.changedTouches[0].clientX - touchStartXRef.current;
      const dy = e.changedTouches[0].clientY - touchStartYRef.current;
      touchStartXRef.current = null;
      touchStartYRef.current = null;

      // Require clear horizontal swipe
      if (Math.abs(dx) > 54 && Math.abs(dx) > Math.abs(dy) * 1.3) {
        if (dx < 0) {
          nextSlide();
        } else {
          prevSlide();
        }
      }
    },
    [nextSlide, prevSlide]
  );

  const isFullscreenSupported =
    typeof document !== 'undefined' &&
    Boolean(
      document.fullscreenEnabled ||
        (document as Document & { webkitFullscreenEnabled?: boolean }).webkitFullscreenEnabled
    );

  return {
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
    firstSlide,
    lastSlide,
    toggleOverview,
    closeOverview,
    toggleFullscreen,
    replaySlide,
    handleTouchStart,
    handleTouchEnd,
  };
}
