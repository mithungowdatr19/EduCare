import asyncio
from pathlib import Path
import edge_tts

VOICE = "hi-IN-SwaraNeural"
RATE = "-5%"
OUTPUT = Path("static/audio/hindi/varnamala")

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

async def generate_audio(text, filename):
    output_file = OUTPUT / filename

    if output_file.exists() and output_file.stat().st_size > 1000:
        print(f"Already exists: {filename}")
        return

    communicate = edge_tts.Communicate(
        text=text,
        voice=VOICE,
        rate=RATE
    )

    await communicate.save(str(output_file))

    if not output_file.exists() or output_file.stat().st_size < 1000:
        raise RuntimeError(f"Audio generation failed: {filename}")

    print(f"Generated: {filename}")

async def main():
    OUTPUT.mkdir(parents=True, exist_ok=True)

    for index, (letter, word) in enumerate(DATA, start=1):
        number = f"{index:02d}"

        print(f"\n[{number}/13] Generating {letter} – {word}")

        await generate_audio(
            letter,
            f"letter-{number}.mp3"
        )

        await generate_audio(
            word,
            f"word-{number}.mp3"
        )

    print("\nAll Hindi Varnamala audio files generated.")

if __name__ == "__main__":
    asyncio.run(main())
