import React, { createContext, useContext, useEffect, useRef, useState } from 'react';
import { useCurrentFrame, useVideoConfig } from 'remotion';
import { PRESENTATION_CONFIG } from '../config/presentation';

export type RenderMode = 'remotion' | 'interactive';

export interface MotionState {
  frame: number;
  fps: number;
  durationInFrames: number;
  mode: RenderMode;
}

const MotionContext = createContext<MotionState>({
  frame: 0,
  fps: PRESENTATION_CONFIG.fps,
  durationInFrames: 210,
  mode: 'interactive',
});

/**
 * Provides deterministic frame & video config inside Remotion Compositions.
 */
export const RemotionMotionProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  return (
    <MotionContext.Provider
      value={{
        frame,
        fps,
        durationInFrames,
        mode: 'remotion',
      }}
    >
      {children}
    </MotionContext.Provider>
  );
};

interface InteractiveMotionProviderProps {
  children: React.ReactNode;
  slideKey: string | number;
  durationInFrames: number;
  replayToken?: number;
}

/**
 * Provides a smooth requestAnimationFrame clock normalized to 30fps virtual frames
 * for Interactive Presentation Mode, resetting cleanly on each slide change.
 */
export const InteractiveMotionProvider: React.FC<InteractiveMotionProviderProps> = ({
  children,
  slideKey,
  durationInFrames,
  replayToken = 0,
}) => {
  const [frame, setFrame] = useState(0);
  const startTimeRef = useRef<number | null>(null);
  const fps = PRESENTATION_CONFIG.fps;

  useEffect(() => {
    setFrame(0);
    startTimeRef.current = null;
    let rafId = 0;

    const tick = (timestamp: number) => {
      if (startTimeRef.current === null) {
        startTimeRef.current = timestamp;
      }
      const elapsedSeconds = (timestamp - startTimeRef.current) / 1000;
      // Keep advancing subtly past slide duration so floating/looping elements stay alive
      const nextFrame = elapsedSeconds * fps;
      setFrame(nextFrame);
      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => {
      window.cancelAnimationFrame(rafId);
    };
  }, [slideKey, fps, replayToken]);

  return (
    <MotionContext.Provider
      value={{
        frame,
        fps,
        durationInFrames,
        mode: 'interactive',
      }}
    >
      {children}
    </MotionContext.Provider>
  );
};

export const useMotion = (): MotionState => useContext(MotionContext);
