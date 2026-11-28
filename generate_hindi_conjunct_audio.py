import asyncio
from pathlib import Path
import edge_tts

VOICE = "hi-IN-SwaraNeural"
RATE = "-30%"

DATA = [
    ("क्ष", "क्षमा"),
    ("त्र", "त्रिशूल"),
    ("ज्ञ", "ज्ञान"),
    ("श्र", "श्रम"),
]

OUTPUT = Path("static/audio/hindi/varnamala/conjuncts")

async def main():
    OUTPUT.mkdir(parents=True, exist_ok=True)

    for i, (letter, word) in enumerate(DATA, 1):
        filename = OUTPUT / f"pair-{i:02d}.mp3"
        text = f"{letter} से {word}"

        communicate = edge_tts.Communicate(
            text=text,
            voice=VOICE,
            rate=RATE
        )

        await communicate.save(str(filename))
        print(f"Generated: {filename}")

asyncio.run(main())
