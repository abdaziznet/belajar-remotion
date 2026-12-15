export interface SpeakerNote {
  slideNumber: string;
  slideId: string;
  shortTitle: string;
  liveDuration: string;
  voiceOverDuration: string;
  visualCue: string;
  script: string[];
  keyTerms: string[];
  transitionCue: string;
}

export const SPEAKER_NOTES: SpeakerNote[] = [
  {
    slideNumber: '01',
    slideId: 'cover',
    shortTitle: 'Sampul Utama',
    liveDuration: '30 – 45 detik',
    voiceOverDuration: '6 – 7 detik',
    visualCue: 'Ikon 3D Code-to-Content berputar di sisi kanan, 3 pilar (Vibe Coding → Framework → Vibe Content) menyala bergiliran.',
    script: [
      'Halo semuanya, selamat datang. Hari ini kita akan membahas sebuah topik yang sangat relevan dengan cara kita berkarya di era modern: "From Vibe Coding to Vibe Content — generating content with a framework".',
      'Kalau selama ini kita terbiasa menulis kode untuk membangun aplikasi web atau backend, hari ini kita akan melihat bagaimana pola pikir yang sama bisa dipakai untuk menghasilkan konten video yang terstruktur, dinamis, dan otomatis.',
    ],
    keyTerms: ['Vibe Coding', 'Vibe Content', 'Framework'],
    transitionCue: 'Sebelum langsung masuk ke tools-nya, mari kita mundur sejenak dan melihat kebutuhan apa yang sebenarnya mendorong pendekatan ini muncul.',
  },
  {
    slideNumber: '02',
    slideId: 'background',
    shortTitle: 'Latar Belakang',
    liveDuration: '60 – 75 detik',
    voiceOverDuration: '7 detik',
    visualCue: 'Floating cards kebutuhan industri muncul, lalu timeline video bermorfosis menuju pertanyaan "CAN WE CREATE VIDEOS WITH CODE?" dan cuplikan kode.',
    script: [
      'Semua berawal dari satu pertanyaan sederhana: bagaimana jika video bisa dibuat seperti kita menulis kode?',
      'Saat ini, video tidak lagi sekadar media hiburan. Perusahaan dan kreator membutuhkan video setiap hari untuk komunikasi bisnis, digital marketing, edukasi digital, visualisasi data, hingga personalisasi konten.',
      'Di sisi lain, developer sudah terbiasa membangun sistem yang dinamis dan terhubung ke data. Dari titik inilah muncul pertanyaan besar di layar: "Can we create videos with code?"',
    ],
    keyTerms: ['Programmatic Video Creation', 'Data-driven', 'Dynamic Content'],
    transitionCue: 'Pertanyaan ini menjadi semakin penting ketika kita melihat tantangan nyata dalam produksi video konvensional.',
  },
  {
    slideNumber: '03',
    slideId: 'problem',
    shortTitle: 'Permasalahan',
    liveDuration: '60 – 90 detik',
    voiceOverDuration: '7 detik',
    visualCue: '5 kartu masalah masuk berurutan di kiri; di kanan grafik bottleneck membandingkan Effort Manual vs Pendekatan Terprogram.',
    script: [
      'Semakin banyak video yang harus diproduksi, semakin kompleks pula proses di baliknya. Setidaknya ada lima tantangan utama yang sering ditemui.',
      'Pertama, Repetitive Editing — template yang sama harus diedit berulang kali. Kedua, Dynamic Content — begitu ada satu angka atau teks yang berubah, editor harus revisi manual. Ketiga, Personalization dan keempat, Scalability — membuat ratusan atau ribuan video yang konsisten nyaris mustahil dilakukan secara manual.',
      'Kelima, Automation — software editing konvensional sulit dihubungkan langsung dengan API, database, atau aplikasi kita. Nah, bagaimana jika semua proses ini bisa dikendalikan lewat kode?',
    ],
    keyTerms: ['Repetitive Editing', 'Dynamic Content', 'Personalization', 'Scalability', 'Automation'],
    transitionCue: 'Untuk menjawab kebutuhan itulah hadir sebuah pendekatan modern yang mempertemukan dunia video creation dengan React.',
  },
  {
    slideNumber: '04',
    slideId: 'solution',
    shortTitle: 'Solusi Remotion',
    liveDuration: '60 – 75 detik',
    voiceOverDuration: '7 detik',
    visualCue: 'Logo Remotion + React + TypeScript muncul di kanan atas; diagram alur 5 tahap di bawah berdenyut dari kiri ke kanan.',
    script: [
      'Memperkenalkan Remotion: Video Creation Meets React.',
      'Remotion adalah sebuah Framework berbasis React yang memungkinkan developer membangun video menggunakan kode. Artinya, kita bisa memakai React Components, TypeScript, CSS, dan logika pemrograman yang sudah kita kuasai.',
      'Perhatikan alurnya di bagian bawah: kita menulis React + TypeScript, menyusunnya dalam Remotion Components, menggerakkannya lewat Animation & Timeline, lalu Rendering Engine mengubahnya menjadi Final Video MP4.',
    ],
    keyTerms: ['Framework', 'React Components', 'Animation & Timeline', 'Rendering Engine'],
    transitionCue: 'Secara teknis, bagaimana cara Remotion mengubah komponen React menjadi frame-frame video yang bergerak?',
  },
  {
    slideNumber: '05',
    slideId: 'how-it-works',
    shortTitle: 'Cara Kerja',
    liveDuration: '75 – 90 detik',
    voiceOverDuration: '8 detik',
    visualCue: '6 konsep inti di kiri; di kanan kode FadeAndSpring.tsx bergerak sinkron dengan box Fade In dan bola Spring Motion.',
    script: [
      'Prinsip utamanya adalah: setiap Frame dapat dikendalikan melalui kode.',
      'Ada enam konsep fundamental di Remotion. Video tersusun dari Frame, dibungkus dalam Composition yang mengatur resolusi, FPS, dan durasi. Kapan elemen muncul diatur oleh Sequence, perubahan nilai dipetakan oleh Interpolation, dan gerakan natural dibuat lewat Spring Animation sebelum akhirnya masuk tahap Rendering.',
      'Lihat demo di kanan: cukup dengan hook useCurrentFrame() dan fungsi interpolate(frame, [0, 30], [0, 1]), setiap perpindahan frame otomatis mengubah nilai opacity dan posisi objek secara deterministik.',
    ],
    keyTerms: ['Frame', 'Composition', 'Sequence', 'Interpolation', 'Spring Animation', 'useCurrentFrame()'],
    transitionCue: 'Dari fondasi yang sederhana inilah lahir berbagai fitur utama yang membuat produksi video sangat fleksibel.',
  },
  {
    slideNumber: '06',
    slideId: 'features',
    shortTitle: 'Fitur Utama',
    liveDuration: '60 – 75 detik',
    voiceOverDuration: '7 detik',
    visualCue: '8 kartu fitur tersusun rapi dalam grid 4×2 dengan ikon dan animasi floating halus.',
    script: [
      'Ini adalah delapan fitur utama yang menjadi kekuatan Remotion.',
      'Mulai dari pembuatan video berbasis React Components, dukungan Dynamic Content dari data langsung, komponen yang Reusable di banyak proyek, hingga Frame-perfect Animation.',
      'Selain itu, Remotion mendukung Audio & Video Composition, Custom Motion Graphics, serta Programmatic Rendering untuk Scalable Video Production hingga ribuan video.',
    ],
    keyTerms: ['Reusable Components', 'Frame-perfect Animation', 'Programmatic Rendering', 'Scalable Video Production'],
    transitionCue: 'Menariknya, Remotion tidak bekerja sendirian — ia terhubung langsung dengan ekosistem teknologi web modern.',
  },
  {
    slideNumber: '07',
    slideId: 'ecosystem',
    shortTitle: 'Ekosistem',
    liveDuration: '75 – 90 detik',
    voiceOverDuration: '8 detik',
    visualCue: 'Peta teknologi 6 kategori (A–F) dengan badge pemisah Native Core, Library Pihak Ketiga, dan External APIs.',
    script: [
      'Remotion dirancang agar langsung menyatu dengan ekosistem yang sudah dipakai developer sehari-hari.',
      'Di sisi Core Development ada React, TypeScript, HTML, CSS, SVG, dan Canvas. Untuk grafis lanjutan dan 3D, kita bisa menggabungkannya dengan library pihak ketiga seperti Three.js, React Three Fiber, atau Lottie — bahkan ikon 3D di slide pembuka tadi dibangun dengan integrasi ini.',
      'Untuk pengolahan media, Remotion bekerja berdampingan dengan FFmpeg. Sedangkan untuk AI & Automation — seperti OpenAI API, Claude API, atau Gemini API — perlu dicatat bahwa AI ini terhubung melalui API eksternal untuk menghasilkan teks, gambar, atau suara, bukan fitur bawaan native Remotion. Terakhir, proses Rendering dapat dijalankan lokal via Remotion CLI maupun di cloud lewat Remotion Lambda.',
    ],
    keyTerms: ['Three.js', 'FFmpeg', 'External APIs', 'Remotion CLI', 'Remotion Lambda'],
    transitionCue: 'Sekarang mari kita lihat seperti apa alur kerja nyata seorang developer dari menulis kode sampai menjadi file video.',
  },
  {
    slideNumber: '08',
    slideId: 'workflow',
    shortTitle: 'Code to Video',
    liveDuration: '75 – 90 detik',
    voiceOverDuration: '8 detik',
    visualCue: 'Pipeline 5 langkah di atas; di bawah kode MyVideo.tsx menghasilkan animasi teks "Hello Remotion" dan progress bar render CLI.',
    script: [
      'Alur kerjanya terdiri dari lima langkah yang sangat familier: Write Components, Build Composition, Create Animation, Preview, dan Render.',
      'Di sebelah kiri kita menulis komponen MyVideo dengan useCurrentFrame() dan interpolate() untuk menggeser teks dari -200px ke posisi 0 dalam 60 frame.',
      'Di sebelah kanan kita langsung bisa melihat hasilnya secara real-time di Remotion Studio. Ketika sudah sesuai, cukup jalankan satu perintah di terminal — npx remotion render — dan video MP4 siap dihasilkan.',
    ],
    keyTerms: ['Real-time Preview', 'Remotion Studio', 'Remotion CLI', 'Workflow'],
    transitionCue: 'Dengan alur kerja seperti ini, apa saja produk nyata yang bisa dibangun di dunia industri?',
  },
  {
    slideNumber: '09',
    slideId: 'use-cases',
    shortTitle: 'Use Cases',
    liveDuration: '60 – 75 detik',
    voiceOverDuration: '7.5 detik',
    visualCue: '8 kartu showcase lengkap dengan mini-preview animatif (waveform, bar chart, KPI, UI flow).',
    script: [
      'Penerapannya sangat luas, mulai dari animasi sederhana hingga sistem produksi video otomatis.',
      'Di industri, Remotion banyak digunakan untuk Social Media Content seperti Reels dan TikTok otomatis, Marketing Videos dengan variasi copy, Personalized Videos untuk tiap user, hingga Data Visualization dan Dashboard Reports berkala.',
      'Tim produk juga memanfaatkannya untuk Product Demo yang selalu konsisten, konten edukasi interaktif, serta AI-powered Video Generation dengan menghubungkan pipeline AI ke template Remotion.',
    ],
    keyTerms: ['Social Media Content', 'Personalized Videos', 'Data Visualization', 'AI-powered Video Generation'],
    transitionCue: 'Tentu kita perlu bersikap objektif: kapan Remotion tepat dipilih dan apa saja keterbatasannya?',
  },
  {
    slideNumber: '10',
    slideId: 'comparison',
    shortTitle: 'Perbandingan',
    liveDuration: '75 – 90 detik',
    voiceOverDuration: '8 detik',
    visualCue: 'Tabel perbandingan Traditional Editing vs Remotion di kiri; kartu Keunggulan Utama & Keterbatasan di kanan.',
    script: [
      'Jika dibandingkan dengan Traditional Editing, kekuatan utama Remotion ada pada workflow berbasis kode, reusability lewat React Components, integrasi automation, dan personalisasi berbasis data.',
      'Developer bisa langsung memakai skill React dan TypeScript tanpa harus belajar software motion graphics yang rumit dari nol.',
      'Namun ada keterbatasan yang perlu dipertimbangkan: pendekatan ini membutuhkan kemampuan programming, proses rendering tetap memerlukan resource komputasi yang memadai, dan untuk editing kreatif ad-hoc seperti pemotongan film sinematik manual, software video editing tradisional tetap lebih praktis.',
    ],
    keyTerms: ['Programmatic Control', 'Automation', 'Trade-offs', 'Developer Experience'],
    transitionCue: 'Sebagai penutup materi, mari kita rangkum pesan utama dari pendekatan ini.',
  },
  {
    slideNumber: '11',
    slideId: 'closing',
    shortTitle: 'Penutup',
    liveDuration: '30 – 45 detik',
    voiceOverDuration: '7 detik',
    visualCue: 'Logo Remotion di tengah dengan partikel kode mengambang dan dua tombol tautan remotion.dev.',
    script: [
      'Think in Code. Create in Motion.',
      'Remotion membuka pendekatan baru dengan menggabungkan kekuatan React, programming, dan Motion Graphics. Dari konten sederhana hingga automated video production, semuanya dapat dibangun melalui kode.',
      'Jika Anda tertarik mencoba, langsung saja eksplorasi dokumentasi resminya di remotion.dev dan remotion.dev/docs.',
    ],
    keyTerms: ['Think in Code', 'Create in Motion', 'remotion.dev'],
    transitionCue: 'Terakhir, izinkan saya menutup sesi presentasi ini dengan ucapan terima kasih.',
  },
  {
    slideNumber: '12',
    slideId: 'thank-you',
    shortTitle: 'Terima Kasih',
    liveDuration: '20 – 30 detik',
    voiceOverDuration: '7 detik',
    visualCue: 'Tiga kartu ucapan terima kasih (Indonesia, Jepang, Arab) dengan sorotan bergiliran dan cincin orbital.',
    script: [
      'Terima kasih banyak atas waktu dan perhatian Anda selama menyimak presentasi ini.',
      'Terima kasih — Arigatou Gozaimasu — Syukran Katsiron. Semoga materi ini menginspirasi Anda untuk mulai mengubah kode menjadi karya visual yang luar biasa. Sampai jumpa!',
    ],
    keyTerms: ['Terima Kasih', 'Arigatou Gozaimasu', 'Syukran Katsiron'],
    transitionCue: 'Sesi selesai — silakan buka sesi tanya jawab atau demo langsung.',
  },
];
