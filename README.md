# Mengenal Remotion — Presentasi Interaktif & Komposisi Video

Presentasi digital interaktif sekaligus komposisi video **Remotion (React + TypeScript)** bertema **"Mengenal Remotion: Membangun Video Secara Terprogram Menggunakan React"**.

Proyek ini memiliki dua mode yang berbagi design system, komponen visual, dan animasi deterministik yang sama:

1. **Interactive Presentation Mode** — Aplikasi web responsif (Desktop, Tablet, Mobile) dengan navigasi manual, shortcut keyboard, *progress bar*, *slide overview*, dan *fullscreen mode*.
2. **Remotion Composition Mode** — Komposisi video 16:9 (`1920×1080`, `30 fps`) berbasis `TransitionSeries` yang dapat di-preview di **Remotion Studio** serta di-render menjadi file **MP4** melalui Remotion CLI.

---

## Prasyarat & Instalasi Dependencies

Proyek ini menggunakan **pnpm** (lihat `pnpm-lock.yaml`).

```bash
pnpm install
```

> Catatan: Saat pertama kali menjalankan rendering atau Remotion Studio, Remotion akan mengunduh Chrome Headless Shell secara otomatis jika belum tersedia secara lokal.

---

## Cara Membuka Interactive Presentation (Browser)

Jalankan Vite development server:

```bash
pnpm dev:web
```

Buka URL yang tampil di terminal (default: `http://localhost:5173/`).

### Kontrol Navigasi Interaktif

- **Tombol UI**: `Sebelumnya`, `Berikutnya`, `Ringkasan Slide`, `Layar Penuh` / `Keluar dari Layar Penuh`, dan tombol putar ulang animasi slide.
- **Keyboard Shortcuts**:
  - `→` (Arrow Right): Slide berikutnya
  - `←` (Arrow Left): Slide sebelumnya
  - `Home`: Kembali ke slide pertama (`01 / 12`)
  - `End`: Langsung ke slide terakhir (`12 / 12`)
  - `F`: Masuk / keluar dari mode Layar Penuh
  - `N`: Buka / tutup panel **Catatan Pembicara** (*Speaker Notes*)
  - `O` atau `G`: Buka / tutup **Ringkasan Slide**
  - `Esc`: Tutup **Ringkasan Slide**
- **Touch / Mobile**: Mendukung geser (swipe) horizontal kiri/kanan.

### Build & Preview Versi Static Web

```bash
pnpm build:web
pnpm preview:web
```

---

## Cara Menjalankan Remotion Studio

Untuk membuka preview timeline Remotion Studio, menginspeksi frame, dan mengedit komposisi secara visual:

```bash
pnpm dev
```

*(Menjalankan `remotion studio` dengan composition ID `Presentation`.)*

---

## Cara Render Video (MP4) & Still Frame

### Render Video MP4 Lengkap

```bash
pnpm build
```

*(Menjalankan `remotion render Presentation out/presentation.mp4` dan menghasilkan file video di `out/presentation.mp4`.)*

### Render Satu Frame (PNG)

```bash
pnpm preview:still
```

*(Menjalankan `remotion still Presentation out/preview.png --frame=45`.)*

### TypeScript Check

```bash
pnpm typecheck
```

---

## Struktur Direktori Project

```text
src/
├── animations/
│   ├── presets.ts               # Konfigurasi spring & helper animasi frame
│   └── transitions.ts           # Pengaturan transisi TransitionSeries
├── components/
│   ├── AnimatedText.tsx         # EyebrowBadge & KineticText
│   ├── CodePreview.tsx          # Mockup editor kode dengan syntax highlight
│   ├── GlassCard.tsx            # Kartu kaca modern dengan aksen warna
│   ├── MotionBackground.tsx     # Background gradien & grid animatif
│   ├── MotionPrimitives.tsx     # Reveal, Floating, AnimatedCounter, MaskReveal
│   ├── Navigation.tsx           # Floating bottom navigation (Bahasa Indonesia)
│   ├── PresenterWindowView.tsx  # Tampilan Presenter View sinkron di jendela terpisah
│   ├── ProgressBar.tsx          # Progress bar teratas sinkron dengan slide aktif
│   ├── SlideOverview.tsx        # Modal Ringkasan Slide (12 slide)
│   ├── SlideShell.tsx           # Wrapper responsif (Interactive) & 1080p (Remotion)
│   ├── SlideTransition.tsx      # Transisi antar-slide pada mode interaktif
│   ├── SpeakerNotesPanel.tsx    # Panel catatan pembicara (shortcut N)
│   ├── VibeToContent3DIcon.tsx  # Ikon 3D Three.js & @remotion/three deterministik
│   └── TechLogos.tsx            # Ikon SVG Remotion, React, TypeScript
├── compositions/
│   └── RemotionPresentation.tsx # Komposisi TransitionSeries 12 slide (+ Audio MP4)
├── config/
│   ├── presentation.ts          # Palet warna, font, ukuran, durasi, & metadata slide
│   └── voiceover.ts             # Konfigurasi voice-over khusus render video MP4
├── context/
│   └── MotionContext.tsx        # Bridge frame clock (Remotion vs Interactive rAF)
├── data/
│   └── speakerNotes.ts          # Data naskah pembicara & cue per slide (01–12)
├── hooks/
│   └── usePresentationNavigation.ts # State navigasi, keyboard, swipe, fullscreen
├── slides/
│   ├── Slide00Title.tsx         # 01 - Cover: From Vibe Coding to Vibe Content (3D)
│   ├── Slide01Background.tsx    # 02 - Latar belakang kebutuhan industri
│   ├── Slide02Problem.tsx       # 02 - Tantangan produksi video konvensional
│   ├── Slide03Solution.tsx      # 03 - Memperkenalkan Remotion & arsitektur
│   ├── Slide04HowItWorks.tsx    # 04 - Konsep inti & demo code-to-animation
│   ├── Slide05Features.tsx      # 05 - 8 fitur utama Remotion
│   ├── Slide06Ecosystem.tsx     # 06 - Ekosistem & tools pendukung
│   ├── Slide07CodeToVideo.tsx   # 07 - Workflow 5 tahap dari kode menjadi video
│   ├── Slide08UseCases.tsx      # 08 - 8 contoh implementasi di industri
│   ├── Slide09Comparison.tsx    # 09 - Perbandingan, keunggulan, & keterbatasan
│   ├── Slide10Closing.tsx       # 10 - Penutup & Call to Action
│   ├── Slide11ThankYou.tsx      # 11 - Ucapan Terima Kasih (ID, JP, AR)
│   └── index.ts                 # Daftar komponen slide terurut
├── styles/
│   ├── global.css               # Style shell interaktif & animasi transisi
│   └── grid.css                 # Utilitas grid responsif (Desktop/Tablet/Mobile)
├── App.tsx                      # Entry UI Interactive Presentation Mode
├── main.tsx                     # Mount React DOM untuk Vite
├── Presentation.tsx             # Re-export RemotionPresentation
├── Root.tsx                     # Registrasi <Composition id="Presentation" />
└── index.ts                     # Entry point Remotion CLI (registerRoot)
```

---

## Cara Mengganti Konfigurasi

Buka `src/config/presentation.ts`:

- **`PRESENTATION_CONFIG`**: Ubah `fps`, `width`, `height`, `transitionDurationInFrames`, atau `interactiveTransitionMs`.
- **`COLORS` & `FONTS`**: Sesuaikan palet warna (`#080B14`, `#7C5CFC`, `#00D4FF`, `#A3FFCB`, dll.) dan font (`Inter`, `Manrope`, `JetBrains Mono`).
- **`SLIDES_META`**: Ubah judul, *eyebrow*, atau `durationInFrames` masing-masing slide. Total frame pada `TOTAL_REMOTION_FRAMES` otomatis terhitung ulang mengikuti perubahan durasi slide.

---

## Naskah Pembawa Presentasi & Voice-Over MP4

- **Naskah Lengkap**: Lihat [PRESENTER_SCRIPT.md](PRESENTER_SCRIPT.md) untuk skrip siap baca per slide (`01`–`12`), kalimat jembatan, istilah penting, serta perkiraan waktu bicara.
- **Speaker Notes di Browser**: Tekan **`N`** atau klik tombol **Catatan** pada bar navigasi. Gunakan tombol **Presenter View** di panel catatan (atau buka `?presenter=1`) untuk tampilan pembicara di jendela/monitor terpisah yang sinkron otomatis.
- **Voice-Over Khusus Video MP4**:
  1. Siapkan file audio per slide di `public/audio/slide-01.mp3` s.d. `public/audio/slide-12.mp3`.
  2. Ubah `enabled: true` pada `VOICEOVER_CONFIG` di `src/config/voiceover.ts`.
  3. Jalankan `pnpm build` — durasi tiap slide dan `<Audio>` dari `@remotion/media` otomatis dihitung lewat `mediabunny` + `calculateMetadata` dan hanya aktif pada hasil video MP4.

---

## Cara Menambahkan Slide Baru

1. Buat komponen slide baru di `src/slides/Slide11NamaBaru.tsx` menggunakan `<SlideShell>` dan komponen animasi dari `src/components/`.
2. Tambahkan komponen tersebut ke array `SLIDE_COMPONENTS` di `src/slides/index.ts`.
3. Tambahkan entri metadata baru (id, nomor, judul, `durationInFrames`, `variant`) ke array `SLIDES_META` di `src/config/presentation.ts` pada posisi urutan yang sama.
4. Tambahkan jenis transisi yang diinginkan pada array `TRANSITION_KINDS` di `src/compositions/RemotionPresentation.tsx`.
5. Jalankan `pnpm typecheck` untuk memastikan tipe data valid, lalu cek hasilnya di `pnpm dev:web` dan `pnpm dev`.
