#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');

const SCRIPTS_PATH = path.join(__dirname, 'voiceover-scripts.json');
const OUTPUT_DIR = path.join(ROOT_DIR, 'public', 'audio');

const API_URL =
  process.env.VOICESTUDIO_URL ?? 'http://localhost:3900/v1/audio/speech';
const MODEL = process.env.VOICESTUDIO_MODEL ?? 'omnivoice';
const DEFAULT_VOICE = process.env.VOICESTUDIO_VOICE ?? 'default';
const DEFAULT_SEED = Number(process.env.VOICESTUDIO_SEED ?? 42);
const DEFAULT_SPEED = Number(process.env.VOICESTUDIO_SPEED ?? 1.0);
const DEFAULT_INSTRUCT = process.env.VOICESTUDIO_INSTRUCT ?? '';
const API_KEY = process.env.VOICESTUDIO_API_KEY ?? '';
const RESPONSE_FORMAT = process.env.VOICESTUDIO_FORMAT ?? 'mp3';

function getBaseOrigin(speechUrl) {
  const parsed = new URL(speechUrl);
  return `${parsed.protocol}//${parsed.host}`;
}

function parseArgs(argv) {
  const options = {
    dryRun: false,
    only: null,
    listVoices: false,
    voice: DEFAULT_VOICE,
    model: MODEL,
    seed: Number.isFinite(DEFAULT_SEED) ? DEFAULT_SEED : 42,
    speed: Number.isFinite(DEFAULT_SPEED) ? DEFAULT_SPEED : 1.0,
    instruct: DEFAULT_INSTRUCT,
  };

  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === '--dry-run') options.dryRun = true;
    else if (arg === '--list-voices') options.listVoices = true;
    else if (arg === '--only' && argv[i + 1]) {
      options.only = argv[++i].padStart(2, '0');
    } else if (arg === '--voice' && argv[i + 1]) {
      options.voice = argv[++i];
    } else if (arg === '--model' && argv[i + 1]) {
      options.model = argv[++i];
    } else if (arg === '--seed' && argv[i + 1]) {
      const parsed = Number(argv[++i]);
      if (Number.isFinite(parsed)) options.seed = parsed;
    } else if (arg === '--speed' && argv[i + 1]) {
      const parsed = Number(argv[++i]);
      if (Number.isFinite(parsed)) options.speed = parsed;
    } else if (arg === '--instruct' && argv[i + 1]) {
      options.instruct = argv[++i];
    }
  }
  return options;
}

async function listAvailableVoices() {
  const origin = getBaseOrigin(API_URL);
  const headers = API_KEY ? { Authorization: `Bearer ${API_KEY}` } : {};

  const endpoints = [
    `${origin}/v1/audio/voices`,
    `${origin}/.well-known/voicestudio-speech`,
  ];

  for (const url of endpoints) {
    try {
      const res = await fetch(url, { headers });
      if (!res.ok) continue;
      const data = await res.json();
      console.log(`Daftar suara dari ${url}:\n`);
      console.log(JSON.stringify(data, null, 2));
      return;
    } catch {
      // Try next endpoint
    }
  }

  throw new Error(
    `Tidak dapat terhubung ke ${origin}. Pastikan server VoiceStudio sedang aktif.`
  );
}

async function generateSlideAudio(slide, options) {
  const outPath = path.join(OUTPUT_DIR, slide.filename);
  const headers = { 'Content-Type': 'application/json' };
  if (API_KEY) {
    headers.Authorization = `Bearer ${API_KEY}`;
  }

  const payload = {
    model: options.model,
    voice: options.voice,
    input: slide.text,
    response_format: RESPONSE_FORMAT,
    seed: options.seed,
    speed: options.speed,
  };

  if (options.instruct) {
    payload.instruct = options.instruct;
  }

  const response = await fetch(API_URL, {
    method: 'POST',
    headers,
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    const errBody = await response.text().catch(() => '');
    throw new Error(
      `HTTP ${response.status} saat generate slide ${slide.slideNumber}: ${errBody}`
    );
  }

  const arrayBuffer = await response.arrayBuffer();
  fs.writeFileSync(outPath, Buffer.from(arrayBuffer));
  return outPath;
}

async function main() {
  const options = parseArgs(process.argv.slice(2));

  if (options.listVoices) {
    await listAvailableVoices();
    return;
  }

  const raw = fs.readFileSync(SCRIPTS_PATH, 'utf-8');
  const allSlides = JSON.parse(raw);

  const targets = options.only
    ? allSlides.filter((s) => s.slideNumber === options.only)
    : allSlides;

  if (targets.length === 0) {
    console.error(`Slide ${options.only} tidak ditemukan.`);
    process.exit(1);
  }

  if (options.dryRun) {
    console.log(
      `Dry run (${targets.length} slide) -> endpoint: ${API_URL} | voice: "${options.voice}" | model: "${options.model}" | seed: ${options.seed} | speed: ${options.speed}${options.instruct ? ` | instruct: "${options.instruct}"` : ''}`
    );
    for (const s of targets) {
      console.log(
        `[${s.slideNumber}] -> public/audio/${s.filename} (${s.text.length} chars)`
      );
    }
    return;
  }

  fs.mkdirSync(OUTPUT_DIR, { recursive: true });
  console.log(
    `Menghasilkan ${targets.length} file voice-over via ${API_URL} (voice: "${options.voice}", seed: ${options.seed}) ...`
  );

  for (const slide of targets) {
    process.stdout.write(`- Slide ${slide.slideNumber} (${slide.filename})... `);
    const outPath = await generateSlideAudio(slide, options);
    const sizeKb = (fs.statSync(outPath).size / 1024).toFixed(1);
    console.log(`OK (${sizeKb} KB)`);
  }

  console.log('\nSelesai! Langkah selanjutnya:');
  console.log('1. Set `enabled: true` pada `src/config/voiceover.ts`');
  console.log('2. Jalankan `pnpm build` untuk render video MP4 dengan voice-over.');
}

main().catch((err) => {
  console.error('\nGagal:', err.message);
  console.error(
    'Pastikan server VoiceStudio sudah berjalan atau set env VOICESTUDIO_URL / VOICESTUDIO_VOICE.'
  );
  process.exit(1);
});
