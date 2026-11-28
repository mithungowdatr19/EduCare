import asyncio
import re
from pathlib import Path
import edge_tts

js = Path("static/js/kannada.js").read_text(encoding="utf-8")
block = re.search(r"const kannadaAudioFiles\s*=\s*\{(.*?)\};", js, re.S)

if not block:
    raise RuntimeError("Could not find kannadaAudioFiles mapping")

mapping = re.findall(r'"([^"]+)"\s*:\s*"([^"]+)"', block.group(1))
output = Path("static/audio/kannada_sapna")
output.mkdir(parents=True, exist_ok=True)

async def main():
    for letter, filename in mapping:
        target = output / f"{filename}.mp3"
        if target.exists():
            continue
        communicate = edge_tts.Communicate(
            text=letter,
            voice="kn-IN-SapnaNeural"
        )
        await communicate.save(str(target))
        print(f"Generated: {letter} -> {target.name}")

    print(f"\nTotal mapped letters: {len(mapping)}")
    print(f"MP3 files available: {len(list(output.glob('*.mp3')))}")

asyncio.run(main())
