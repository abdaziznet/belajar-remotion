#!/usr/bin/env node
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');

const SCRIPTS_PATH = path.join(__dirname, 'voiceover-scripts.json');
const AUDIO_DIR = path.join(ROOT_DIR, 'public', 'audio');
const CAPTIONS_PUBLIC_DIR = path.join(ROOT_DIR, 'public', 'captions');
const CAPTIONS_TS_PATH = path.join(ROOT_DIR, 'src', 'data', 'captionsData.ts');

/**
 * Analyze MP3 waveform via ffmpeg silencedetect + ffprobe/ffmpeg duration
 * to extract true active speech intervals [startMs, endMs].
 */
function analyzeAudioSpeechSegments(audioPath) {
  const output = execFileSync(
    'ffmpeg',
    [
      '-i',
      audioPath,
      '-af',
      'silencedetect=noise=-34dB:d=0.16',
      '-f',
      'null',
      '-',
    ],
    { encoding: 'utf-8', stdio: ['ignore', 'pipe', 'pipe'] }
  );
  // ffmpeg prints diagnostics to stderr, which execFileSync captures only if we merge or catch;
  // Wait: execFileSync puts stderr on error or we can redirect via spawnSync!
  return output;
}

import { spawnSync } from 'node:child_process';

function getSpeechSegments(audioPath) {
  const res = spawnSync(
    'ffmpeg',
    [
      '-i',
      audioPath,
      '-af',
      'silencedetect=noise=-36dB:d=0.22',
      '-f',
      'null',
      '-',
    ],
    { encoding: 'utf-8' }
  );

  const log = `${res.stdout ?? ''}\n${res.stderr ?? ''}`;

  // Extract total duration from ffmpeg output: "Duration: 00:00:38.88"
  const durMatch = log.match(/Duration:\s*(\d+):(\d+):(\d+(?:\.\d+)?)/);
  if (!durMatch) {
    throw new Error(`Tidak dapat membaca durasi audio dari ${audioPath}`);
  }
  const totalSec =
    Number(durMatch[1]) * 3600 +
    Number(durMatch[2]) * 60 +
    Number(durMatch[3]);
  const totalMs = Math.round(totalSec * 1000);

  // Extract silence intervals
  const silences = [];
  let pendingStart = null;

  for (const line of log.split(/\r?\n/)) {
    const startMatch = line.match(/silence_start:\s*([0-9.]+)/);
    if (startMatch) {
      pendingStart = Math.round(Number(startMatch[1]) * 1000);
      continue;
    }
    const endMatch = line.match(/silence_end:\s*([0-9.]+)/);
    if (endMatch) {
      const endMs = Math.round(Number(endMatch[1]) * 1000);
      const startMs = pendingStart ?? 0;
      silences.push({ startMs, endMs });
      pendingStart = null;
    }
  }

  if (pendingStart !== null) {
    silences.push({ startMs: pendingStart, endMs: totalMs });
  }

  // Convert silences into active speech segments, ignoring tiny sub-250ms dips
  const segments = [];
  let cursor = 0;
  for (const s of silences) {
    if (s.startMs > cursor + 40) {
      segments.push({ startMs: cursor, endMs: s.startMs });
    }
    cursor = Math.max(cursor, s.endMs);
  }
  if (totalMs > cursor + 40) {
    segments.push({ startMs: cursor, endMs: totalMs });
  }

  // Merge unrealistically short speech slivers (< 650ms) into the nearest neighbor
  while (segments.length > 1) {
    const shortIdx = segments.findIndex((seg) => seg.endMs - seg.startMs < 650);
    if (shortIdx === -1) break;
    if (shortIdx === 0) {
      segments[1].startMs = segments[0].startMs;
      segments.splice(0, 1);
    } else {
      segments[shortIdx - 1].endMs = segments[shortIdx].endMs;
      segments.splice(shortIdx, 1);
    }
  }

  if (segments.length === 0) {
    segments.push({ startMs: 0, endMs: totalMs });
  }

  return { totalMs, segments };
}

/**
 * Split slide text into natural spoken clauses on punctuation boundaries,
 * while preserving exact tokens and weights.
 */
function splitIntoClauses(text) {
  const words = text.trim().split(/\s+/);
  const clauses = [];
  let current = [];

  for (const word of words) {
    current.push(word);
    if (/[.,:;?!]$/.test(word)) {
      clauses.push(current);
      current = [];
    }
  }
  if (current.length > 0) {
    clauses.push(current);
  }
  return clauses;
}

function getWordWeight(word) {
  // Base weight from spoken letters + small micro-pause for punctuation
  const clean = word.replace(/[^a-zA-Z0-9\u0600-\u06FF\u3040-\u30FF\u4E00-\u9FFF-]/g, '');
  const base = Math.max(2, clean.length);
  const punctBonus = /[.,?!:]$/.test(word) ? 1.8 : 0;
  return base + punctBonus;
}

/**
 * Merge small/over-fragmented speech segments if there are more segments than clauses,
 * or map clauses onto real active speech segments using monotonic DP alignment.
 */
function alignClausesToSegments(clauses, segments) {
  const M = clauses.length;
  const K = segments.length;

  const clauseWeights = clauses.map((c) =>
    c.reduce((sum, w) => sum + getWordWeight(w), 0)
  );
  const totalClauseWeight = clauseWeights.reduce((a, b) => a + b, 0);

  const segDurations = segments.map((s) => s.endMs - s.startMs);
  const totalSegDuration = segDurations.reduce((a, b) => a + b, 0);

  // If only 1 segment or clauses <= segments, merge adjacent closest segments or align via DP:
  // If K > M, coalesce smallest-gap segments until K <= M
  const mergedSegments = segments.map((s) => ({ ...s }));
  while (mergedSegments.length > M && mergedSegments.length > 1) {
    let minGapIdx = 0;
    let minGap = Infinity;
    for (let i = 0; i < mergedSegments.length - 1; i++) {
      const gap = mergedSegments[i + 1].startMs - mergedSegments[i].endMs;
      if (gap < minGap) {
        minGap = gap;
        minGapIdx = i;
      }
    }
    mergedSegments[minGapIdx].endMs = mergedSegments[minGapIdx + 1].endMs;
    mergedSegments.splice(minGapIdx + 1, 1);
  }

  const S = mergedSegments.length;
  if (S === 1) {
    return [
      {
        startMs: mergedSegments[0].startMs,
        endMs: mergedSegments[0].endMs,
        words: clauses.flat(),
      },
    ];
  }

  // Prefix sums for DP: assign contiguous clauses [i..j) to segment s
  const prefixW = [0];
  for (let i = 0; i < M; i++) prefixW.push(prefixW[i] + clauseWeights[i]);

  const dp = Array.from({ length: S + 1 }, () => Array(M + 1).fill(Infinity));
  const choice = Array.from({ length: S + 1 }, () => Array(M + 1).fill(0));
  dp[0][0] = 0;

  for (let s = 1; s <= S; s++) {
    const segDur = mergedSegments[s - 1].endMs - mergedSegments[s - 1].startMs;
    const expectedShare = segDur / totalSegDuration;

    for (let j = s; j <= M - (S - s); j++) {
      for (let i = s - 1; i < j; i++) {
        if (dp[s - 1][i] === Infinity) continue;
        const groupWeight = prefixW[j] - prefixW[i];
        const actualShare = groupWeight / totalClauseWeight;
        const ratio = Math.max(actualShare, 1e-4) / Math.max(expectedShare, 1e-4);
        const cost = (Math.log(ratio) ** 2) * (segDur / 1000);
        if (dp[s - 1][i] + cost < dp[s][j]) {
          dp[s][j] = dp[s - 1][i] + cost;
          choice[s][j] = i;
        }
      }
    }
  }

  // Reconstruct assignment
  const groups = new Array(S);
  let curJ = M;
  for (let s = S; s >= 1; s--) {
    const prevI = choice[s][curJ];
    groups[s - 1] = {
      startMs: mergedSegments[s - 1].startMs,
      endMs: mergedSegments[s - 1].endMs,
      words: clauses.slice(prevI, curJ).flat(),
    };
    curJ = prevI;
  }

  return groups;
}

/**
 * Convert aligned word groups into Remotion `Caption[]` objects.
 * Preserves leading whitespace on words per @remotion/captions rules.
 */
function buildCaptionsForSlide(text, audioPath) {
  const wordTimingsPath = audioPath.replace(/\.mp3$/i, '.words.json');
  if (fs.existsSync(wordTimingsPath)) {
    const wordTimings = JSON.parse(fs.readFileSync(wordTimingsPath, 'utf-8'));
    const captions = wordTimings.map((word, index) => ({
      text: index === 0 ? word.text : ` ${word.text}`,
      startMs: word.startMs,
      endMs: Math.max(word.startMs + 1, word.endMs),
      timestampMs: Math.round((word.startMs + word.endMs) / 2),
      confidence: 1,
    }));
    const totalMs = captions.at(-1)?.endMs ?? 0;
    return { totalMs, segmentCount: captions.length, captions, timingSource: 'Edge TTS word boundary' };
  }

  const { totalMs, segments } = getSpeechSegments(audioPath);
  const clauses = splitIntoClauses(text);
  const alignedGroups = alignClausesToSegments(clauses, segments);

  const captions = [];
  let isFirstWord = true;

  for (const group of alignedGroups) {
    const groupDuration = Math.max(120, group.endMs - group.startMs);
    const weights = group.words.map(getWordWeight);
    const totalW = weights.reduce((a, b) => a + b, 0);

    let cursorMs = group.startMs;
    group.words.forEach((word, idx) => {
      const share = weights[idx] / totalW;
      const wordDur = Math.max(60, Math.round(groupDuration * share));
      const startMs = Math.round(cursorMs);
      const endMs =
        idx === group.words.length - 1
          ? group.endMs
          : Math.min(group.endMs, Math.round(cursorMs + wordDur));

      captions.push({
        text: isFirstWord ? word : ` ${word}`,
        startMs,
        endMs: Math.max(startMs + 40, endMs),
        timestampMs: Math.round((startMs + Math.max(startMs + 40, endMs)) / 2),
        confidence: 1,
      });

      isFirstWord = false;
      cursorMs = endMs;
    });
  }

  return { totalMs, segmentCount: segments.length, captions, timingSource: 'waveform estimate' };
}

function main() {
  const slides = JSON.parse(fs.readFileSync(SCRIPTS_PATH, 'utf-8'));
  fs.mkdirSync(CAPTIONS_PUBLIC_DIR, { recursive: true });

  const captionsBySlideId = {};

  for (const slide of slides) {
    const audioPath = path.join(AUDIO_DIR, slide.filename);
    if (!fs.existsSync(audioPath)) {
      throw new Error(`Audio tidak ditemukan: ${audioPath}`);
    }

    const { totalMs, segmentCount, captions, timingSource } = buildCaptionsForSlide(
      slide.text,
      audioPath
    );
    captionsBySlideId[slide.id] = captions;

    const jsonOut = path.join(
      CAPTIONS_PUBLIC_DIR,
      `slide-${slide.slideNumber}.json`
    );
    fs.writeFileSync(jsonOut, JSON.stringify(captions, null, 2));

    console.log(
      `[Slide ${slide.slideNumber}] ${slide.id}: ${(totalMs / 1000).toFixed(2)}s | ${segmentCount} timing | ${timingSource} | ${captions.length} kata -> public/captions/slide-${slide.slideNumber}.json`
    );
  }

  const tsContent = `import type { Caption } from '@remotion/captions';

/**
 * Data caption per slide hasil sinkronisasi otomatis terhadap durasi & segmen suara
 * pada public/audio/slide-01.mp3 s.d. slide-12.mp3.
 * Di-generate oleh scripts/generate-captions.mjs.
 */
export const SLIDE_CAPTIONS: Record<string, Caption[]> = ${JSON.stringify(
    captionsBySlideId,
    null,
    2
  )};
`;

  fs.writeFileSync(CAPTIONS_TS_PATH, tsContent);
  console.log(`\nBerhasil menulis ${CAPTIONS_TS_PATH}`);
}

main();
