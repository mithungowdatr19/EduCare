import re
import ast
import asyncio
from pathlib import Path
import edge_tts

js = Path("static/js/kannada_numbers.js").read_text(encoding="utf-8")
match = re.search(r"const kannadaWords\s*=\s*(\[.*?\]);", js, re.S)
if not match:
    raise SystemExit("Could not find kannadaWords array")

words = ast.literal_eval(match.group(1))
if len(words) != 101:
    raise SystemExit(f"Expected 101 entries, found {len(words)}")

folder = Path("static/audio/numbers")
folder.mkdir(parents=True, exist_ok=True)

async def main():
    for number in range(1, 101):
        output = folder / f"{number}.mp3"
        if output.exists():
            continue
        print(f"Generating {number}/100: {words[number]}", flush=True)
        audio = edge_tts.Communicate(
            words[number], "kn-IN-SapnaNeural"
        )
        await audio.save(str(output))
    print("Generation finished.")

asyncio.run(main())
