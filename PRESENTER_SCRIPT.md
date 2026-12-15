# Naskah Pembawa Presentasi & Voice-Over (`PRESENTER_SCRIPT.md`)

**Topik**: From Vibe Coding to Vibe Content — *Mengenal Remotion: Membangun Video Secara Terprogram Menggunakan React*  
**Total Slide**: 12 Slide (`01` – `12`)

> **Panduan Penggunaan:**
> - **Presentasi Live**: Gunakan estimasi waktu *Live* (total ~11–14 menit termasuk demo/jeda). Anda juga dapat membuka panel **Catatan Pembicara** langsung di aplikasi web dengan menekan tombol **`N`** atau tombol **Catatan** di bar navigasi bawah.
> - **Voice-Over Video MP4**: Gunakan versi ringkas/tempo padat per slide atau rekam file audio terpisah per slide (`public/audio/slide-01.mp3` s.d. `slide-12.mp3`) agar durasi tiap slide di `out/presentation.mp4` otomatis menyesuaikan panjang rekaman.

---

## Slide 01 — Sampul Utama (`From Vibe Coding to Vibe Content`)
- **Estimasi Waktu**: Live `30–45 detik` | Voice-Over MP4 `6–7 detik`
- **Cue Visual**: Ikon 3D *Code-to-Content* berputar di sisi kanan; 3 pilar (`Vibe Coding` → `Framework` → `Vibe Content`) menyala bergiliran.
- **Penekanan Istilah**: `Vibe Coding`, `Vibe Content`, `Framework`

### Naskah Siap Baca
> Halo semuanya, selamat datang. Hari ini kita akan membahas sebuah topik yang sangat relevan dengan cara kita berkarya di era modern: **"From Vibe Coding to Vibe Content — generating content with a framework"**.
>
> Kalau selama ini kita terbiasa menulis kode untuk membangun aplikasi web atau backend, hari ini kita akan melihat bagaimana pola pikir yang sama bisa dipakai untuk menghasilkan konten video yang terstruktur, dinamis, dan otomatis.

- **Kalimat Jembatan (*Transition Cue*)**:  
  *"Sebelum langsung masuk ke tools-nya, mari kita mundur sejenak dan melihat kebutuhan apa yang sebenarnya mendorong pendekatan ini muncul."*

---

## Slide 02 — Latar Belakang (`Bagaimana Jika Video Bisa Dibuat Seperti Kita Menulis Kode?`)
- **Estimasi Waktu**: Live `60–75 detik` | Voice-Over MP4 `7 detik`
- **Cue Visual**: Kartu kebutuhan industri muncul berurutan, lalu *timeline* video bermorfosis menuju pertanyaan **"CAN WE CREATE VIDEOS WITH CODE?"** dan cuplikan kode.
- **Penekanan Istilah**: `Programmatic Video Creation`, `Data-driven`, `Dynamic Content`

### Naskah Siap Baca
> Semua berawal dari satu pertanyaan sederhana: **bagaimana jika video bisa dibuat seperti kita menulis kode?**
>
> Saat ini, video tidak lagi sekadar media hiburan. Perusahaan dan kreator membutuhkan video setiap hari untuk komunikasi bisnis, *digital marketing*, edukasi digital, visualisasi data, hingga personalisasi konten.
>
> Di sisi lain, developer sudah terbiasa membangun sistem yang dinamis dan terhubung ke data. Dari titik inilah muncul pertanyaan besar di layar: **"Can we create videos with code?"**

- **Kalimat Jembatan (*Transition Cue*)**:  
  *"Pertanyaan ini menjadi semakin penting ketika kita melihat tantangan nyata dalam produksi video konvensional."*

---

## Slide 03 — Permasalahan (`Semakin Banyak Video, Semakin Kompleks Prosesnya.`)
- **Estimasi Waktu**: Live `60–90 detik` | Voice-Over MP4 `7 detik`
- **Cue Visual**: 5 kartu masalah di kiri; grafik perbandingan *Effort Manual* (94% *bottleneck*) vs *Pendekatan Terprogram* di kanan.
- **Penekanan Istilah**: `Repetitive Editing`, `Dynamic Content`, `Personalization`, `Scalability`, `Automation`

### Naskah Siap Baca
> Semakin banyak video yang harus diproduksi, semakin kompleks pula proses di baliknya. Setidaknya ada lima tantangan utama yang sering ditemui.
>
> Pertama, **Repetitive Editing** — template yang sama harus diedit berulang kali. Kedua, **Dynamic Content** — begitu ada satu angka atau teks yang berubah, editor harus revisi manual. Ketiga, **Personalization** dan keempat, **Scalability** — membuat ratusan atau ribuan video yang konsisten nyaris mustahil dilakukan secara manual.
>
> Kelima, **Automation** — software editing konvensional sulit dihubungkan langsung dengan API, database, atau aplikasi kita. Nah, bagaimana jika semua proses ini bisa dikendalikan lewat kode?

- **Kalimat Jembatan (*Transition Cue*)**:  
  *"Untuk menjawab kebutuhan itulah hadir sebuah pendekatan modern yang mempertemukan dunia video creation dengan React."*

---

## Slide 04 — Solusi Remotion (`Video Creation Meets React.`)
- **Estimasi Waktu**: Live `60–75 detik` | Voice-Over MP4 `7 detik`
- **Cue Visual**: Logo Remotion, React, dan TypeScript di kanan atas; diagram alur arsitektur 5 tahap berdenyut dari kiri ke kanan.
- **Penekanan Istilah**: `Framework`, `React Components`, `Animation & Timeline`, `Rendering Engine`

### Naskah Siap Baca
> Memperkenalkan **Remotion**: *Video Creation Meets React*.
>
> **Remotion** adalah sebuah **Framework** berbasis **React** yang memungkinkan developer membangun video menggunakan kode. Artinya, kita bisa memakai **React Components**, **TypeScript**, CSS, dan logika pemrograman yang sudah kita kuasai.
>
> Perhatikan alurnya di bagian bawah: kita menulis **React + TypeScript**, menyusunnya dalam **Remotion Components**, menggerakkannya lewat **Animation & Timeline**, lalu **Rendering Engine** mengubahnya menjadi **Final Video MP4**.

- **Kalimat Jembatan (*Transition Cue*)**:  
  *"Secara teknis, bagaimana cara Remotion mengubah komponen React menjadi frame-frame video yang bergerak?"*

---

## Slide 05 — Cara Kerja (`Setiap Frame Dapat Dikendalikan Melalui Kode.`)
- **Estimasi Waktu**: Live `75–90 detik` | Voice-Over MP4 `8 detik`
- **Cue Visual**: 6 konsep fundamental di kiri; demo sinkron kode `FadeAndSpring.tsx` menggerakkan kotak *Fade In* dan bola *Spring Motion* di kanan.
- **Penekanan Istilah**: `Frame`, `Composition`, `Sequence`, `Interpolation`, `Spring Animation`, `useCurrentFrame()`

### Naskah Siap Baca
> Prinsip utamanya adalah: **setiap Frame dapat dikendalikan melalui kode**.
>
> Ada enam konsep fundamental di Remotion. Video tersusun dari **Frame**, dibungkus dalam **Composition** yang mengatur resolusi, FPS, dan durasi. Kapan elemen muncul diatur oleh **Sequence**, perubahan nilai dipetakan oleh **Interpolation**, dan gerakan natural dibuat lewat **Spring Animation** sebelum akhirnya masuk tahap **Rendering**.
>
> Lihat demo di kanan: cukup dengan hook `useCurrentFrame()` dan fungsi `interpolate(frame, [0, 30], [0, 1])`, setiap perpindahan frame otomatis mengubah nilai *opacity* dan posisi objek secara deterministik.

- **Kalimat Jembatan (*Transition Cue*)**:  
  *"Dari fondasi yang sederhana inilah lahir berbagai fitur utama yang membuat produksi video sangat fleksibel."*

---

## Slide 06 — Fitur Utama (`Powerful Features. Unlimited Possibilities.`)
- **Estimasi Waktu**: Live `60–75 detik` | Voice-Over MP4 `7 detik`
- **Cue Visual**: Grid 4×2 menampilkan 8 kartu fitur dengan animasi *floating* lembut.
- **Penekanan Istilah**: `Reusable Components`, `Frame-perfect Animation`, `Programmatic Rendering`, `Scalable Video Production`

### Naskah Siap Baca
> Ini adalah delapan fitur utama yang menjadi kekuatan Remotion.
>
> Mulai dari pembuatan video berbasis **React Components**, dukungan **Dynamic Content** dari data langsung, komponen yang **Reusable** di banyak proyek, hingga **Frame-perfect Animation**.
>
> Selain itu, Remotion mendukung **Audio & Video Composition**, **Custom Motion Graphics**, serta **Programmatic Rendering** untuk **Scalable Video Production** hingga ribuan video.

- **Kalimat Jembatan (*Transition Cue*)**:  
  *"Menariknya, Remotion tidak bekerja sendirian — ia terhubung langsung dengan ekosistem teknologi web modern."*

---

## Slide 07 — Ekosistem (`Terhubung dengan Ekosistem Teknologi Modern.`)
- **Estimasi Waktu**: Live `75–90 detik` | Voice-Over MP4 `8 detik`
- **Cue Visual**: Peta teknologi 6 kategori (`A`–`F`) dengan badge pembeda antara core bawaan, library pihak ketiga, dan API eksternal.
- **Penekanan Istilah**: `Three.js`, `FFmpeg`, `External APIs`, `Remotion CLI`, `Remotion Lambda`

### Naskah Siap Baca
> Remotion dirancang agar langsung menyatu dengan ekosistem yang sudah dipakai developer sehari-hari.
>
> Di sisi **Core Development** ada React, TypeScript, HTML, CSS, SVG, dan Canvas. Untuk grafis lanjutan dan 3D, kita bisa menggabungkannya dengan library pihak ketiga seperti **Three.js**, **React Three Fiber**, atau **Lottie** — bahkan ikon 3D di slide pembuka tadi dibangun dengan integrasi ini.
>
> Untuk pengolahan media, Remotion bekerja berdampingan dengan **FFmpeg**. Sedangkan untuk **AI & Automation** — seperti OpenAI API, Claude API, atau Gemini API — perlu dicatat bahwa AI ini terhubung melalui **API eksternal** untuk menghasilkan teks, gambar, atau suara, bukan fitur bawaan *native* Remotion. Terakhir, proses **Rendering** dapat dijalankan lokal via **Remotion CLI** maupun di cloud lewat **Remotion Lambda**.

- **Kalimat Jembatan (*Transition Cue*)**:  
  *"Sekarang mari kita lihat seperti apa alur kerja nyata seorang developer dari menulis kode sampai menjadi file video."*

---

## Slide 08 — Code to Video (`One Workflow. From Code to Creation.`)
- **Estimasi Waktu**: Live `75–90 detik` | Voice-Over MP4 `8 detik`
- **Cue Visual**: Pipeline 5 langkah di atas; di bawah kode `MyVideo.tsx` menggerakkan teks `"Hello Remotion"` di preview Studio serta bar progres render.
- **Penekanan Istilah**: `Real-time Preview`, `Remotion Studio`, `Remotion CLI`, `Workflow`

### Naskah Siap Baca
> Alur kerjanya terdiri dari lima langkah yang sangat familier: **Write Components**, **Build Composition**, **Create Animation**, **Preview**, dan **Render**.
>
> Di sebelah kiri kita menulis komponen `MyVideo` dengan `useCurrentFrame()` dan `interpolate()` untuk menggeser teks dari `-200px` ke posisi `0` dalam 60 frame.
>
> Di sebelah kanan kita langsung bisa melihat hasilnya secara *real-time* di **Remotion Studio**. Ketika sudah sesuai, cukup jalankan satu perintah di terminal — `npx remotion render` — dan video MP4 siap dihasilkan.

- **Kalimat Jembatan (*Transition Cue*)**:  
  *"Dengan alur kerja seperti ini, apa saja produk nyata yang bisa dibangun di dunia industri?"*

---

## Slide 09 — Use Cases (`From Simple Animations to Automated Video Production.`)
- **Estimasi Waktu**: Live `60–75 detik` | Voice-Over MP4 `7.5 detik`
- **Cue Visual**: 8 kartu *use case* lengkap dengan *mini-preview* animatif (*waveform*, *bar chart*, KPI, *UI flow*).
- **Penekanan Istilah**: `Social Media Content`, `Personalized Videos`, `Data Visualization`, `AI-powered Video Generation`

### Naskah Siap Baca
> Penerapannya sangat luas, mulai dari animasi sederhana hingga sistem produksi video otomatis.
>
> Di industri, Remotion banyak digunakan untuk **Social Media Content** seperti Reels dan TikTok otomatis, **Marketing Videos** dengan variasi *copy*, **Personalized Videos** untuk tiap pengguna, hingga **Data Visualization** dan **Dashboard Reports** berkala.
>
> Tim produk juga memanfaatkannya untuk **Product Demo** yang selalu konsisten, konten edukasi interaktif, serta **AI-powered Video Generation** dengan menghubungkan pipeline AI ke template Remotion.

- **Kalimat Jembatan (*Transition Cue*)**:  
  *"Tentu kita perlu bersikap objektif: kapan Remotion tepat dipilih dan apa saja keterbatasannya?"*

---

## Slide 10 — Perbandingan (`Lebih dari Sekadar Video Editing.`)
- **Estimasi Waktu**: Live `75–90 detik` | Voice-Over MP4 `8 detik`
- **Cue Visual**: Tabel perbandingan *Traditional Editing* vs *Remotion* di kiri; kartu *Keunggulan Utama* & *Keterbatasan* di kanan.
- **Penekanan Istilah**: `Programmatic Control`, `Automation`, `Developer Experience`

### Naskah Siap Baca
> Jika dibandingkan dengan *Traditional Editing*, kekuatan utama Remotion ada pada *workflow* berbasis kode, *reusability* lewat **React Components**, integrasi **Automation**, dan personalisasi berbasis data.
>
> Developer bisa langsung memakai skill React dan TypeScript tanpa harus belajar software *motion graphics* yang rumit dari nol.
>
> Namun ada keterbatasan yang perlu dipertimbangkan: pendekatan ini membutuhkan kemampuan *programming*, proses *rendering* tetap memerlukan *resource* komputasi yang memadai, dan untuk editing kreatif *ad-hoc* seperti pemotongan film sinematik manual, software video editing tradisional tetap lebih praktis.

- **Kalimat Jembatan (*Transition Cue*)**:  
  *"Sebagai penutup materi, mari kita rangkum pesan utama dari pendekatan ini."*

---

## Slide 11 — Penutup (`Saatnya Mengubah Kode Menjadi Kreativitas.`)
- **Estimasi Waktu**: Live `30–45 detik` | Voice-Over MP4 `7 detik`
- **Cue Visual**: Logo Remotion di tengah dengan partikel kode mengambang dan dua tombol tautan `remotion.dev`.
- **Penekanan Istilah**: `Think in Code`, `Create in Motion`, `remotion.dev`

### Naskah Siap Baca
> **Think in Code. Create in Motion.**
>
> Remotion membuka pendekatan baru dengan menggabungkan kekuatan React, *programming*, dan **Motion Graphics**. Dari konten sederhana hingga *automated video production*, semuanya dapat dibangun melalui kode.
>
> Jika Anda tertarik mencoba, langsung saja eksplorasi dokumentasi resminya di **remotion.dev** dan **remotion.dev/docs**.

- **Kalimat Jembatan (*Transition Cue*)**:  
  *"Terakhir, izinkan saya menutup sesi presentasi ini dengan ucapan terima kasih."*

---

## Slide 12 — Terima Kasih (`Indonesia • 日本語 • العربية`)
- **Estimasi Waktu**: Live `20–30 detik` | Voice-Over MP4 `7 detik`
- **Cue Visual**: Tiga kartu ucapan terima kasih (*Terima Kasih*, *ありがとうございます*, *شُكْرًا كَثِيْرًا*) dengan sorotan bergiliran dan cincin orbital.
- **Penekanan Istilah**: `Terima Kasih`, `Arigatou Gozaimasu`, `Syukran Katsiron`

### Naskah Siap Baca
> Terima kasih banyak atas waktu dan perhatian Anda selama menyimak presentasi ini.
>
> **Terima Kasih** — **Arigatou Gozaimasu** — **Syukran Katsiron**. Semoga materi ini menginspirasi Anda untuk mulai mengubah kode menjadi karya visual yang luar biasa. Sampai jumpa!

- **Penutup Sesi**:  
  *"Sesi presentasi selesai — silakan buka sesi tanya jawab atau demo langsung."*
