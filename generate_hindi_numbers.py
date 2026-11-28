import asyncio
import ast
import re
from pathlib import Path
import edge_tts

JS_FILE = Path("static/js/hindi_numbers.js")
OUTPUT = Path("static/audio/hindi/numbers")
VOICE = "hi-IN-SwaraNeural"
RATE = "-30%"

source = JS_FILE.read_text(encoding="utf-8")
match = re.search(r"const hindiWords\s*=\s*(\[.*?\]);", source, re.S)

if not match:
    raise SystemExit("ERROR: Hindi number array not found")

words = ast.literal_eval(match.group(1))

if len(words) != 101 or any(not word for word in words[1:]):
    raise SystemExit("ERROR: Expected exactly 100 Hindi number names")

OUTPUT.mkdir(parents=True, exist_ok=True)

async def main():
    success = 0

    for number in range(1, 101):
        output = OUTPUT / f"{number}.mp3"

        if output.exists() and output.stat().st_size > 1000:
            print(f"SKIP {number}/100: Already exists", flush=True)
            success += 1
            continue

        print(
            f"Generating {number}/100: {words[number]}",
            flush=True
        )

        for attempt in range(1, 4):
            try:
                audio = edge_tts.Communicate(
                    text=words[number],
                    voice=VOICE,
                    rate=RATE
                )
                await audio.save(str(output))

                if not output.exists() or output.stat().st_size <= 1000:
                    raise RuntimeError("Audio file is missing or too small")

                success += 1
                print(f"PASS: {number}.mp3", flush=True)
                break

            except Exception as error:
                print(
                    f"Retry {attempt}/3 failed for {number}: {error}",
                    flush=True
                )

                if attempt == 3:
                    raise

    print(f"\nCOMPLETED: {success}/100 audio files")

asyncio.run(main())
