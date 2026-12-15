import { useCallback, useEffect, useRef, useState } from 'react';
import { PRESENTATION_CONFIG } from '../config/presentation';

export type NavigationDirection = 'next' | 'prev' | 'jump';

interface UsePresentationNavigationOptions {
  totalSlides: number;
  containerRef: React.RefObject<HTMLDivElement | null>;
}

const SYNC_CHANNEL_NAME = 'remotion-presentation-sync';

function getInitialSlideFromUrl(totalSlides: number): number {
  if (typeof window === 'undefined') return 0;
  const params = new URLSearchParams(window.location.search);
  const raw = Number(params.get('slide'));
  if (!Number.isNaN(raw) && raw >= 1 && raw <= totalSlides) {
    return raw - 1;
  }
  return 0;
}

export function usePresentationNavigation({
  totalSlides,
  containerRef,
}: UsePresentationNavigationOptions) {
  const [currentSlide, setCurrentSlide] = useState(() =>
    getInitialSlideFromUrl(totalSlides)
  );
  const [direction, setDirection] = useState<NavigationDirection>('next');
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [isOverviewOpen, setIsOverviewOpen] = useState(false);
  const [isNotesOpen, setIsNotesOpen] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [replayToken, setReplayToken] = useState(0);

  const transitionLockRef = useRef(false);
  const lockTimerRef = useRef<number | null>(null);
  const touchStartXRef = useRef<number | null>(null);
  const touchStartYRef = useRef<number | null>(null);
  const channelRef = useRef<BroadcastChannel | null>(null);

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

  const broadcastSlide = useCallback((slideIndex: number) => {
    try {
      channelRef.current?.postMessage({ type: 'SLIDE_CHANGE', slideIndex });
    } catch {
      // Ignore BroadcastChannel errors in restricted contexts
    }
  }, []);

  const goToSlide = useCallback(
    (
      targetIndex: number,
      forcedDirection?: NavigationDirection,
      skipBroadcast = false
    ) => {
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
      if (!skipBroadcast) {
        broadcastSlide(clamped);
      }
    },
    [broadcastSlide, currentSlide, lockTransition, totalSlides]
  );

  // Real-time sync between main presentation and popout Presenter View window
  useEffect(() => {
    if (typeof window === 'undefined' || typeof BroadcastChannel === 'undefined') {
      return;
    }

    const channel = new BroadcastChannel(SYNC_CHANNEL_NAME);
    channelRef.current = channel;

    channel.onmessage = (event: MessageEvent) => {
      const payload = event.data as { type?: string; slideIndex?: number } | null;
      if (
        payload?.type === 'SLIDE_CHANGE' &&
        typeof payload.slideIndex === 'number'
      ) {
        const clamped = Math.max(0, Math.min(totalSlides - 1, payload.slideIndex));
        if (clamped !== currentSlide) {
          setDirection(clamped > currentSlide ? 'next' : 'prev');
          setCurrentSlide(clamped);
        }
      }
    };

    return () => {
      channel.close();
      channelRef.current = null;
    };
  }, [currentSlide, totalSlides]);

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

  const toggleNotes = useCallback(() => {
    setIsNotesOpen((prev) => !prev);
  }, []);

  const closeNotes = useCallback(() => {
    setIsNotesOpen(false);
  }, []);

  const openPresenterWindow = useCallback(() => {
    const url = new URL(window.location.href);
    url.searchParams.set('presenter', '1');
    url.searchParams.set('slide', String(currentSlide + 1));
    window.open(
      url.toString(),
      'remotion-presenter-view',
      'width=1120,height=780,menubar=no,toolbar=no,location=no'
    );
  }, [currentSlide]);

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

      if (event.key === 'Escape') {
        if (isOverviewOpen) {
          event.preventDefault();
          closeOverview();
          return;
        }
        if (isNotesOpen) {
          event.preventDefault();
          closeNotes();
          return;
        }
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
      } else if (event.key === 'n' || event.key === 'N') {
        event.preventDefault();
        toggleNotes();
      } else if (
        event.key === 'o' ||
        event.key === 'O' ||
        event.key === 'g' ||
        event.key === 'G'
      ) {
        event.preventDefault();
        toggleOverview();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [
    closeNotes,
    closeOverview,
    firstSlide,
    isNotesOpen,
    isOverviewOpen,
    lastSlide,
    nextSlide,
    prevSlide,
    toggleFullscreen,
    toggleNotes,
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
    isNotesOpen,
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
    toggleNotes,
    closeNotes,
    openPresenterWindow,
    toggleFullscreen,
    replaySlide,
    handleTouchStart,
    handleTouchEnd,
  };
}
