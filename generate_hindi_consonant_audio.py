import asyncio
from pathlib import Path
import edge_tts

VOICE = "hi-IN-SwaraNeural"
RATE = "-30%"

DATA = [
    ("क", "कमल"), ("ख", "खरगोश"),
    ("ग", "गमला"), ("घ", "घर"),
    ("ङ", "अंग"),
    ("च", "चम्मच"), ("छ", "छाता"),
    ("ज", "जहाज"), ("झ", "झंडा"),
    ("ञ", "पञ्च"),
    ("ट", "टमाटर"), ("ठ", "ठेला"),
    ("ड", "डमरू"), ("ढ", "ढक्कन"),
    ("ण", "गणेश"),
    ("त", "तरबूज"), ("थ", "थाली"),
    ("द", "दरवाजा"), ("ध", "धनुष"),
    ("न", "नल"),
    ("प", "पतंग"), ("फ", "फल"),
    ("ब", "बतख"), ("भ", "भालू"),
    ("म", "मछली"),
    ("य", "योग"), ("र", "रथ"),
    ("ल", "लड्डू"), ("व", "वन"),
    ("श", "शेर"), ("ष", "षट्कोण"),
    ("स", "सूरज"), ("ह", "हाथी"),
    ("ड़", "पेड़"), ("ढ़", "पढ़ना"),
]

OUTPUT = Path("static/audio/hindi/varnamala/consonants")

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
