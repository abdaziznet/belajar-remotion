# Script Voice-Over 12 Slide (Siap Generate di VoiceStudio)

Seluruh teks di bawah sudah **dibersihkan dari simbol Markdown/kode** dan sudah digabungkan dengan **kalimat jembatan (*transition cue*)** ke slide berikutnya, sehingga bisa langsung disalin ke **VoiceStudio** (`https://github.com/debpalash/VoiceStudio`) untuk menghasilkan file MP3 per slide.

### Target Nama File Output
Simpan hasil MP3 di folder `public/audio/` dengan nama:
`slide-01.mp3`, `slide-02.mp3`, ..., `slide-12.mp3`.

> **Cara Otomatis (via API Lokal VoiceStudio):**
> Jika server VoiceStudio Anda aktif (OpenAI-compatible endpoint `POST /v1/audio/speech`), jalankan:
> ```powershell
> pnpm generate:voiceover
> ```
> *(Lihat opsi endpoint & suara di `scripts/generate-voiceover.mjs`.)*

---

## Slide 01 — `public/audio/slide-01.mp3`
```text
Halo semuanya, selamat datang. Hari ini kita akan membahas sebuah topik yang sangat relevan dengan cara kita berkarya di era modern: From Vibe Coding to Vibe Content, generating content with a framework. Kalau selama ini kita terbiasa menulis kode untuk membangun aplikasi web atau backend, hari ini kita akan melihat bagaimana pola pikir yang sama bisa dipakai untuk menghasilkan konten video yang terstruktur, dinamis, dan otomatis. Sebelum langsung masuk ke tools-nya, mari kita mundur sejenak dan melihat kebutuhan apa yang sebenarnya mendorong pendekatan ini muncul.
```

## Slide 02 — `public/audio/slide-02.mp3`
```text
Semua berawal dari satu pertanyaan sederhana: bagaimana jika video bisa dibuat seperti kita menulis kode? Saat ini, video tidak lagi sekadar media hiburan. Perusahaan dan kreator membutuhkan video setiap hari untuk komunikasi bisnis, digital marketing, edukasi digital, visualisasi data, hingga personalisasi konten. Di sisi lain, developer sudah terbiasa membangun sistem yang dinamis dan terhubung ke data. Dari titik inilah muncul pertanyaan besar: Can we create videos with code? Pertanyaan ini menjadi semakin penting ketika kita melihat tantangan nyata dalam produksi video konvensional.
```

## Slide 03 — `public/audio/slide-03.mp3`
```text
Semakin banyak video yang harus diproduksi, semakin kompleks pula proses di baliknya. Setidaknya ada lima tantangan utama yang sering ditemui. Pertama, Repetitive Editing, template yang sama harus diedit berulang kali. Kedua, Dynamic Content, begitu ada satu angka atau teks yang berubah, editor harus melakukan revisi manual. Ketiga, Personalization, dan keempat, Scalability, membuat ratusan atau ribuan video yang konsisten nyaris mustahil dilakukan secara manual. Kelima, Automation, software editing konvensional sulit dihubungkan langsung dengan API, database, atau aplikasi kita. Nah, bagaimana jika semua proses ini bisa dikendalikan lewat kode? Untuk menjawab kebutuhan itulah hadir sebuah pendekatan modern yang mempertemukan dunia video creation dengan React.
```

## Slide 04 — `public/audio/slide-04.mp3`
```text
Memperkenalkan Remotion: Video Creation Meets React. Remotion adalah sebuah Framework berbasis React yang memungkinkan developer membangun video menggunakan kode. Artinya, kita bisa memakai React Components, TypeScript, CSS, dan logika pemrograman yang sudah kita kuasai. Perhatikan alurnya: kita menulis React dan TypeScript, menyusunnya dalam Remotion Components, menggerakkannya lewat Animation dan Timeline, lalu Rendering Engine mengubahnya menjadi Final Video MP4. Secara teknis, bagaimana cara Remotion mengubah komponen React menjadi frame-frame video yang bergerak?
```

## Slide 05 — `public/audio/slide-05.mp3`
```text
Prinsip utamanya adalah: setiap Frame dapat dikendalikan melalui kode. Ada enam konsep fundamental di Remotion. Video tersusun dari Frame, dibungkus dalam Composition yang mengatur resolusi, FPS, dan durasi. Kapan elemen muncul diatur oleh Sequence, perubahan nilai dipetakan oleh Interpolation, dan gerakan natural dibuat lewat Spring Animation sebelum akhirnya masuk tahap Rendering. Cukup dengan hook useCurrentFrame dan fungsi interpolate, setiap perpindahan frame otomatis mengubah nilai opacity dan posisi objek secara deterministik. Dari fondasi yang sederhana inilah lahir berbagai fitur utama yang membuat produksi video sangat fleksibel.
```

## Slide 06 — `public/audio/slide-06.mp3`
```text
Ini adalah delapan fitur utama yang menjadi kekuatan Remotion. Mulai dari pembuatan video berbasis React Components, dukungan Dynamic Content dari data langsung, komponen yang Reusable di banyak proyek, hingga Frame-perfect Animation. Selain itu, Remotion mendukung Audio dan Video Composition, Custom Motion Graphics, serta Programmatic Rendering untuk Scalable Video Production hingga ribuan video. Menariknya, Remotion tidak bekerja sendirian, karena ia terhubung langsung dengan ekosistem teknologi web modern.
```

## Slide 07 — `public/audio/slide-07.mp3`
```text
Remotion dirancang agar langsung menyatu dengan ekosistem yang sudah dipakai developer sehari-hari. Di sisi Core Development ada React, TypeScript, HTML, CSS, SVG, dan Canvas. Untuk grafis lanjutan dan 3D, kita bisa menggabungkannya dengan library pihak ketiga seperti Three.js, React Three Fiber, atau Lottie, bahkan ikon 3D di slide pembuka tadi dibangun dengan integrasi ini. Untuk pengolahan media, Remotion bekerja berdampingan dengan FFmpeg. Sedangkan untuk AI dan Automation, seperti OpenAI API, Claude API, atau Gemini API, perlu dicatat bahwa AI ini terhubung melalui API eksternal untuk menghasilkan teks, gambar, atau suara, bukan fitur bawaan native Remotion. Terakhir, proses Rendering dapat dijalankan lokal via Remotion CLI maupun di cloud lewat Remotion Lambda. Sekarang mari kita lihat seperti apa alur kerja nyata seorang developer dari menulis kode sampai menjadi file video.
```

## Slide 08 — `public/audio/slide-08.mp3`
```text
Alur kerjanya terdiri dari lima langkah yang sangat familier: Write Components, Build Composition, Create Animation, Preview, dan Render. Pertama, kita menulis komponen MyVideo dengan useCurrentFrame dan interpolate untuk menggeser teks dari minus dua ratus pixel ke posisi nol dalam enam puluh frame. Berikutnya, kita langsung bisa melihat hasilnya secara real-time di Remotion Studio. Ketika sudah sesuai, cukup jalankan satu perintah di terminal, npx remotion render, dan video MP4 siap dihasilkan. Dengan alur kerja seperti ini, apa saja produk nyata yang bisa dibangun di dunia industri?
```

## Slide 09 — `public/audio/slide-09.mp3`
```text
Penerapannya sangat luas, mulai dari animasi sederhana hingga sistem produksi video otomatis. Di industri, Remotion banyak digunakan untuk Social Media Content seperti Reels dan TikTok otomatis, Marketing Videos dengan variasi copy, Personalized Videos untuk tiap pengguna, hingga Data Visualization dan Dashboard Reports berkala. Tim produk juga memanfaatkannya untuk Product Demo yang selalu konsisten, konten edukasi interaktif, serta AI-powered Video Generation dengan menghubungkan pipeline AI ke template Remotion. Tentu kita perlu bersikap objektif: kapan Remotion tepat dipilih dan apa saja keterbatasannya?
```

## Slide 10 — `public/audio/slide-10.mp3`
```text
Jika dibandingkan dengan Traditional Editing, kekuatan utama Remotion ada pada workflow berbasis kode, reusability lewat React Components, integrasi automation, dan personalisasi berbasis data. Developer bisa langsung memakai skill React dan TypeScript tanpa harus belajar software motion graphics yang rumit dari nol. Namun ada keterbatasan yang perlu dipertimbangkan: pendekatan ini membutuhkan kemampuan programming, proses rendering tetap memerlukan resource komputasi yang memadai, dan untuk editing kreatif ad-hoc seperti pemotongan film sinematik manual, software video editing tradisional tetap lebih praktis. Sebagai penutup materi, mari kita rangkum pesan utama dari pendekatan ini.
```

## Slide 11 — `public/audio/slide-11.mp3`
```text
Think in Code. Create in Motion. Remotion membuka pendekatan baru dengan menggabungkan kekuatan React, programming, dan Motion Graphics. Dari konten sederhana hingga automated video production, semuanya dapat dibangun melalui kode. Jika Anda tertarik mencoba, langsung saja eksplorasi dokumentasi resminya di remotion dot dev. Terakhir, izinkan saya menutup sesi presentasi ini dengan ucapan terima kasih.
```

## Slide 12 — `public/audio/slide-12.mp3`
```text
Terima kasih banyak atas waktu dan perhatian Anda selama menyimak presentasi ini. Terima kasih, Arigatou Gozaimasu, Syukran Katsiron. Semoga materi ini menginspirasi Anda untuk mulai mengubah kode menjadi karya visual yang luar biasa. Sampai jumpa!
```
