#!/usr/bin/env python3
"""Generate one Edge TTS MP3 voice-over for each slide in VOICEOVER_SCRIPT.md."""

from __future__ import annotations

import argparse
import asyncio
import json
import re
import sys
from pathlib import Path


ROOT_DIR = Path(__file__).resolve().parent.parent
SCRIPT_PATH = ROOT_DIR / "VOICEOVER_SCRIPT.md"
DEFAULT_OUTPUT_DIR = ROOT_DIR / "public" / "audio"
DEFAULT_VOICE = "id-ID-ArdiNeural"
MAX_ATTEMPTS = 5

SLIDE_PATTERN = re.compile(
    r"^## Slide (?P<number>\d{2})\s+—\s+`(?P<path>[^`]+)`\s*\n"
    r"```text\s*\n(?P<text>.*?)\n```",
    re.MULTILINE | re.DOTALL,
)


def parse_slides(markdown: str) -> list[dict[str, str]]:
    slides = []
    for match in SLIDE_PATTERN.finditer(markdown):
        text = match.group("text").strip()
        if not text:
            continue
        slides.append(
            {
                "number": match.group("number"),
                "filename": Path(match.group("path")).name,
                "text": text,
            }
        )
    return slides


def parse_args() -> argparse.Namespace:
    parser = argparse.ArgumentParser(
        description="Generate per-slide MP3 voice-over using Microsoft Edge TTS."
    )
    parser.add_argument(
        "--voice", default=DEFAULT_VOICE, help=f"Edge TTS voice (default: {DEFAULT_VOICE})"
    )
    parser.add_argument(
        "--only",
        metavar="NUMBER",
        help="Generate only one slide, for example: --only 3 or --only 03",
    )
    parser.add_argument(
        "--output-dir",
        type=Path,
        default=DEFAULT_OUTPUT_DIR,
        help="Output directory (default: public/audio)",
    )
    parser.add_argument(
        "--overwrite",
        action="store_true",
        help="Regenerate files that already exist (default resumes missing slides)",
    )
    parser.add_argument("--rate", help="Optional speaking rate, e.g. +5%% or -10%%")
    parser.add_argument("--volume", help="Optional volume, e.g. +0%% or -10%%")
    return parser.parse_args()


async def generate(slides: list[dict[str, str]], args: argparse.Namespace) -> None:
    try:
        import edge_tts
    except ImportError:
        print(
            "Package edge-tts belum terpasang. Install dengan: python -m pip install edge-tts",
            file=sys.stderr,
        )
        raise SystemExit(1)

    args.output_dir.mkdir(parents=True, exist_ok=True)
    for slide in slides:
        output_path = args.output_dir / slide["filename"]
        words_path = output_path.with_suffix(".words.json")
        if (
            output_path.is_file()
            and output_path.stat().st_size > 0
            and words_path.is_file()
            and not args.overwrite
        ):
            print(f"Slide {slide['number']} sudah ada, dilewati.", flush=True)
            continue

        temporary_path = output_path.with_name(f".{output_path.name}.part")
        temporary_words_path = words_path.with_name(f".{words_path.name}.part")
        options = {"text": slide["text"], "voice": args.voice}
        options["boundary"] = "WordBoundary"
        if args.rate is not None:
            options["rate"] = args.rate
        if args.volume is not None:
            options["volume"] = args.volume
        for attempt in range(1, MAX_ATTEMPTS + 1):
            try:
                communicate = edge_tts.Communicate(**options)
                print(
                    f"Slide {slide['number']} -> {output_path} "
                    f"(percobaan {attempt}/{MAX_ATTEMPTS})",
                    flush=True,
                )
                word_boundaries = []
                with temporary_path.open("wb") as audio_file:
                    async for message in communicate.stream():
                        if message["type"] == "audio":
                            audio_file.write(message["data"])
                        elif message["type"] == "WordBoundary":
                            start_ms = round(message["offset"] / 10_000)
                            end_ms = round(
                                (message["offset"] + message["duration"]) / 10_000
                            )
                            word_boundaries.append(
                                {
                                    "text": message["text"],
                                    "startMs": start_ms,
                                    "endMs": max(start_ms + 1, end_ms),
                                }
                            )

                if not word_boundaries:
                    raise RuntimeError("Edge TTS tidak mengembalikan timestamp kata.")
                temporary_words_path.write_text(
                    json.dumps(word_boundaries, ensure_ascii=False, indent=2),
                    encoding="utf-8",
                )
                temporary_path.replace(output_path)
                temporary_words_path.replace(words_path)
                break
            except Exception as error:
                temporary_path.unlink(missing_ok=True)
                temporary_words_path.unlink(missing_ok=True)
                if attempt == MAX_ATTEMPTS:
                    raise RuntimeError(
                        f"Gagal membuat slide {slide['number']} setelah "
                        f"{MAX_ATTEMPTS} percobaan: {error}"
                    ) from error
                delay = attempt * 2
                print(f"Koneksi gagal; coba lagi dalam {delay} detik.", flush=True)
                await asyncio.sleep(delay)


def main() -> None:
    args = parse_args()
    if not SCRIPT_PATH.is_file():
        raise SystemExit(f"File referensi tidak ditemukan: {SCRIPT_PATH}")

    slides = parse_slides(SCRIPT_PATH.read_text(encoding="utf-8"))
    if not slides:
        raise SystemExit(f"Tidak menemukan bagian slide di {SCRIPT_PATH}")

    if args.only:
        requested = args.only.zfill(2)
        slides = [slide for slide in slides if slide["number"] == requested]
        if not slides:
            raise SystemExit(f"Slide {requested} tidak ditemukan di {SCRIPT_PATH}")

    print(f"Membuat {len(slides)} file dengan voice {args.voice}...")
    try:
        asyncio.run(generate(slides, args))
    except RuntimeError as error:
        raise SystemExit(
            f"{error}\nFile slide yang sudah selesai tetap tersimpan. "
            "Jalankan perintah lagi setelah koneksi pulih untuk melanjutkan."
        ) from error
    print("Selesai.")


if __name__ == "__main__":
    main()
