import { loadFont as loadInter } from '@remotion/google-fonts/Inter';
import { loadFont as loadManrope } from '@remotion/google-fonts/Manrope';
import { loadFont as loadJetBrainsMono } from '@remotion/google-fonts/JetBrainsMono';
import { loadFont as loadNotoSansJP } from '@remotion/google-fonts/NotoSansJP';
import { loadFont as loadNotoSansArabic } from '@remotion/google-fonts/NotoSansArabic';

const inter = loadInter('normal', {
  weights: ['400', '500', '600', '700', '800'],
  subsets: ['latin'],
});

const manrope = loadManrope('normal', {
  weights: ['500', '600', '700', '800'],
  subsets: ['latin'],
});

const mono = loadJetBrainsMono('normal', {
  weights: ['400', '500', '600'],
  subsets: ['latin'],
});

const notoJP = loadNotoSansJP('normal', {
  weights: ['700'],
  subsets: ['[113]', '[117]', '[118]', '[119]'] as unknown as Array<'japanese'>,
});

const notoArabic = loadNotoSansArabic('normal', {
  weights: ['700'],
  subsets: ['arabic'],
});

export const FONTS = {
  sans: `${inter.fontFamily}, -apple-system, BlinkMacSystemFont, sans-serif`,
  display: `${manrope.fontFamily}, ${inter.fontFamily}, sans-serif`,
  mono: `${mono.fontFamily}, ui-monospace, SFMono-Regular, monospace`,
  japanese: `${notoJP.fontFamily}, ${inter.fontFamily}, sans-serif`,
  arabic: `${notoArabic.fontFamily}, sans-serif`,
};

export const COLORS = {
  bgBase: '#080B14',
  bgSecondary: '#111827',
  bgElevated: 'rgba(17, 24, 39, 0.72)',
  bgGlass: 'rgba(255, 255, 255, 0.035)',
  bgGlassHover: 'rgba(255, 255, 255, 0.065)',
  primaryAccent: '#7C5CFC',
  secondaryAccent: '#00D4FF',
  highlight: '#A3FFCB',
  textPrimary: '#FFFFFF',
  textSecondary: '#9CA3AF',
  textMuted: '#6B7280',
  border: '#263247',
  borderBright: 'rgba(255, 255, 255, 0.16)',
  accents: {
    violet: {
      solid: '#7C5CFC',
      glow: 'rgba(124, 92, 252, 0.34)',
      soft: 'rgba(124, 92, 252, 0.14)',
      text: '#B7A4FF',
    },
    cyan: {
      solid: '#00D4FF',
      glow: 'rgba(0, 212, 255, 0.3)',
      soft: 'rgba(0, 212, 255, 0.12)',
      text: '#7CEBFF',
    },
    mint: {
      solid: '#A3FFCB',
      glow: 'rgba(163, 255, 203, 0.28)',
      soft: 'rgba(163, 255, 203, 0.12)',
      text: '#A3FFCB',
    },
    amber: {
      solid: '#F59E0B',
      glow: 'rgba(245, 158, 11, 0.26)',
      soft: 'rgba(245, 158, 11, 0.12)',
      text: '#FCD34D',
    },
  },
} as const;

export type AccentKey = keyof typeof COLORS.accents;

export interface SlideMeta {
  id: string;
  number: string;
  eyebrow: string;
  shortTitle: string;
  title: string;
  durationInFrames: number;
  variant: 'story' | 'problem' | 'solution' | 'code' | 'grid' | 'ecosystem' | 'workflow' | 'showcase' | 'compare' | 'closing';
}

export const PRESENTATION_CONFIG = {
  title: 'Mengenal Remotion — Membangun Video Secara Terprogram Menggunakan React',
  fps: 30,
  width: 1920,
  height: 1080,
  transitionDurationInFrames: 20,
  interactiveTransitionMs: 460,
};

export const SLIDES_META: SlideMeta[] = [
  {
    id: 'cover',
    number: '01',
    eyebrow: 'MENGENAL REMOTION • OPENING',
    shortTitle: 'Sampul Utama',
    title: 'From Vibe Coding to Vibe Content — generating content with a framework',
    durationInFrames: 195, // 6.5s
    variant: 'story',
  },
  {
    id: 'background',
    number: '02',
    eyebrow: 'SEMUA BERAWAL DARI SEBUAH KEBUTUHAN',
    shortTitle: 'Latar Belakang',
    title: 'Bagaimana Jika Video Bisa Dibuat Seperti Kita Menulis Kode?',
    durationInFrames: 210, // 7.0s
    variant: 'story',
  },
  {
    id: 'problem',
    number: '03',
    eyebrow: 'PRODUKSI VIDEO MENGHADAPI TANTANGAN BARU',
    shortTitle: 'Permasalahan',
    title: 'Semakin Banyak Video, Semakin Kompleks Prosesnya.',
    durationInFrames: 210, // 7.0s
    variant: 'problem',
  },
  {
    id: 'solution',
    number: '04',
    eyebrow: 'MEMPERKENALKAN REMOTION',
    shortTitle: 'Solusi Remotion',
    title: 'Video Creation Meets React.',
    durationInFrames: 210, // 7.0s
    variant: 'solution',
  },
  {
    id: 'how-it-works',
    number: '05',
    eyebrow: 'BAGAIMANA REMOTION BEKERJA?',
    shortTitle: 'Cara Kerja',
    title: 'Setiap Frame Dapat Dikendalikan Melalui Kode.',
    durationInFrames: 240, // 8.0s
    variant: 'code',
  },
  {
    id: 'features',
    number: '06',
    eyebrow: 'FITUR UTAMA REMOTION',
    shortTitle: 'Fitur Utama',
    title: 'Powerful Features. Unlimited Possibilities.',
    durationInFrames: 210, // 7.0s
    variant: 'grid',
  },
  {
    id: 'ecosystem',
    number: '07',
    eyebrow: 'EKOSISTEM DAN TOOLS PENDUKUNG',
    shortTitle: 'Ekosistem',
    title: 'Terhubung dengan Ekosistem Teknologi Modern.',
    durationInFrames: 240, // 8.0s
    variant: 'ecosystem',
  },
  {
    id: 'workflow',
    number: '08',
    eyebrow: 'DARI KODE MENJADI VIDEO',
    shortTitle: 'Code to Video',
    title: 'One Workflow. From Code to Creation.',
    durationInFrames: 240, // 8.0s
    variant: 'workflow',
  },
  {
    id: 'use-cases',
    number: '09',
    eyebrow: 'APA YANG BISA DIBANGUN DENGAN REMOTION?',
    shortTitle: 'Use Cases',
    title: 'From Simple Animations to Automated Video Production.',
    durationInFrames: 225, // 7.5s
    variant: 'showcase',
  },
  {
    id: 'comparison',
    number: '10',
    eyebrow: 'MENGAPA MEMILIH REMOTION?',
    shortTitle: 'Perbandingan',
    title: 'Lebih dari Sekadar Video Editing.',
    durationInFrames: 240, // 8.0s
    variant: 'compare',
  },
  {
    id: 'closing',
    number: '11',
    eyebrow: 'THINK IN CODE. CREATE IN MOTION.',
    shortTitle: 'Penutup',
    title: 'Saatnya Mengubah Kode Menjadi Kreativitas.',
    durationInFrames: 210, // 7.0s
    variant: 'closing',
  },
  {
    id: 'thank-you',
    number: '12',
    eyebrow: 'APRESIASI & TERIMA KASIH',
    shortTitle: 'Terima Kasih',
    title: 'Terima Kasih Telah Menyimak Presentasi Ini.',
    durationInFrames: 210, // 7.0s
    variant: 'closing',
  },
];

export const TOTAL_REMOTION_FRAMES =
  SLIDES_META.reduce((acc, slide) => acc + slide.durationInFrames, 0) -
  (SLIDES_META.length - 1) * PRESENTATION_CONFIG.transitionDurationInFrames;
