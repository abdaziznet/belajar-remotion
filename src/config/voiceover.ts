import { ALL_FORMATS, Input, UrlSource } from 'mediabunny';

export interface VoiceOverConfig {
  /**
   * Aktifkan `true` setelah menempatkan file audio voice-over di `public/audio/`.
   * Voice-over hanya dirender/diputar pada Remotion Composition (MP4),
   * tidak pada Interactive Presentation Mode di browser.
   */
  enabled: boolean;
  /** Volume audio voice-over (0.0 – 1.0) */
  volume: number;
  /** Jeda frame tambahan setelah voice-over selesai sebelum transisi slide */
  paddingFramesAfterAudio: number;
  /** Mapping slideId -> path relatif di dalam folder `public/` */
  tracks: Record<string, string>;
}

export const VOICEOVER_CONFIG: VoiceOverConfig = {
  enabled: false,
  volume: 1,
  paddingFramesAfterAudio: 18,
  tracks: {
    cover: 'audio/slide-01.mp3',
    background: 'audio/slide-02.mp3',
    problem: 'audio/slide-03.mp3',
    solution: 'audio/slide-04.mp3',
    'how-it-works': 'audio/slide-05.mp3',
    features: 'audio/slide-06.mp3',
    ecosystem: 'audio/slide-07.mp3',
    workflow: 'audio/slide-08.mp3',
    'use-cases': 'audio/slide-09.mp3',
    comparison: 'audio/slide-10.mp3',
    closing: 'audio/slide-11.mp3',
    'thank-you': 'audio/slide-12.mp3',
  },
};

/**
 * Mengukur durasi file audio (dalam detik) menggunakan Mediabunny.
 */
export async function getAudioDurationInSeconds(src: string): Promise<number> {
  const input = new Input({
    formats: ALL_FORMATS,
    source: new UrlSource(src),
  });

  const durationInSeconds = await input.computeDuration();
  return durationInSeconds;
}
