import asyncio
from pathlib import Path
import edge_tts

VOICE = "hi-IN-SwaraNeural"
RATE = "-30%"

DATA = [
    ("अ", "अनार"),
    ("आ", "आम"),
    ("इ", "इमली"),
    ("ई", "ईख"),
    ("उ", "उल्लू"),
    ("ऊ", "ऊन"),
    ("ऋ", "ऋषि"),
    ("ए", "एड़ी"),
    ("ऐ", "ऐनक"),
    ("ओ", "ओखली"),
    ("औ", "औजार"),
    ("अं", "अंगूर"),
    ("अः", "दुःख"),
]

OUTPUT = Path("static/audio/hindi/varnamala/combined")

async def main():
    OUTPUT.mkdir(parents=True, exist_ok=True)

    for i, (letter, word) in enumerate(DATA, 1):
        filename = OUTPUT / f"pair-{i:02d}.mp3"

        # One continuous speech generation request.
        text = f"{letter} से {word}"

        communicate = edge_tts.Communicate(
            text=text,
            voice=VOICE,
            rate=RATE
        )

        await communicate.save(str(filename))

        print(f"Generated: {filename}")

asyncio.run(main())

