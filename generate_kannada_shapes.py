import asyncio
from pathlib import Path
import edge_tts

shapes = [
    ("ವೃತ್ತ", "ವೃತ್ತವು ದುಂಡಗಿನ ಆಕಾರವಾಗಿದೆ. ಇದಕ್ಕೆ ಮೂಲೆಗಳಿಲ್ಲ."),
    ("ಚೌಕ", "ಚೌಕಕ್ಕೆ ನಾಲ್ಕು ಸಮಾನ ಬದಿಗಳಿವೆ."),
    ("ತ್ರಿಭುಜ", "ತ್ರಿಭುಜಕ್ಕೆ ಮೂರು ಬದಿಗಳಿವೆ."),
    ("ಆಯತ", "ಆಯತಕ್ಕೆ ನಾಲ್ಕು ಬದಿಗಳಿವೆ."),
    ("ಅಂಡಾಕಾರ", "ಅಂಡಾಕಾರವು ಉದ್ದವಾದ ವೃತ್ತದಂತೆ ಕಾಣುತ್ತದೆ."),
    ("ನಕ್ಷತ್ರ", "ನಕ್ಷತ್ರಕ್ಕೆ ಐದು ಮೊನೆಗಳಿವೆ."),
    ("ವಜ್ರಾಕಾರ", "ವಜ್ರಾಕಾರವು ಓರೆಯಾದ ಚೌಕದಂತೆ ಕಾಣುತ್ತದೆ."),
    ("ಹೃದಯಾಕಾರ", "ಹೃದಯವು ಪ್ರೀತಿಯ ಸಂಕೇತವಾಗಿದೆ."),
    ("ಪಂಚಭುಜ", "ಪಂಚಭುಜಕ್ಕೆ ಐದು ಬದಿಗಳಿವೆ."),
    ("ಷಡ್ಭುಜ", "ಷಡ್ಭುಜಕ್ಕೆ ಆರು ಬದಿಗಳಿವೆ."),
    ("ಅಷ್ಟಭುಜ", "ಅಷ್ಟಭುಜಕ್ಕೆ ಎಂಟು ಬದಿಗಳಿವೆ."),
    ("ಸಮಲಂಬ ಚತುರ್ಭುಜ", "ಈ ಆಕಾರಕ್ಕೆ ನಾಲ್ಕು ಬದಿಗಳಿವೆ."),
    ("ಸಮಾಂತರ ಚತುರ್ಭುಜ", "ಈ ಆಕಾರದಲ್ಲಿ ಎದುರು ಬದಿಗಳು ಸಮಾಂತರವಾಗಿವೆ."),
    ("ಸಮಬಾಹು ಚತುರ್ಭುಜ", "ಈ ಆಕಾರಕ್ಕೆ ನಾಲ್ಕು ಸಮಾನ ಬದಿಗಳಿವೆ."),
    ("ಅರ್ಧಚಂದ್ರಾಕಾರ", "ಈ ಆಕಾರವು ಬಾಗಿದ ಚಂದ್ರನಂತೆ ಕಾಣುತ್ತದೆ."),
    ("ಅರ್ಧವೃತ್ತ", "ಅರ್ಧವೃತ್ತವು ವೃತ್ತದ ಅರ್ಧ ಭಾಗವಾಗಿದೆ."),
    ("ಅಡ್ಡ ಗುರುತು", "ಎರಡು ಗೆರೆಗಳು ಒಂದನ್ನೊಂದು ದಾಟಿದಾಗ ಈ ಆಕಾರ ಬರುತ್ತದೆ."),
    ("ಬಾಣ", "ಬಾಣವು ಒಂದು ದಿಕ್ಕನ್ನು ತೋರಿಸುತ್ತದೆ."),
    ("ಶಂಕು", "ಶಂಕುವಿಗೆ ದುಂಡಗಿನ ಅಡಿಭಾಗ ಮತ್ತು ಮೊನಚಾದ ತುದಿ ಇರುತ್ತದೆ."),
    ("ಘನ", "ಘನಕ್ಕೆ ಆರು ಚೌಕಾಕಾರದ ಮುಖಗಳಿವೆ.")
]

output = Path("static/audio/shapes")
output.mkdir(parents=True, exist_ok=True)

async def main():
    for index, (name, description) in enumerate(shapes, start=1):
        target = output / f"{index}.mp3"

        if target.exists():
            print(f"Already exists: {target.name}")
            continue

        text = f"{name}. {description}"
        print(f"Generating {index}/20: {name}", flush=True)

        communicate = edge_tts.Communicate(
            text=text,
            voice="kn-IN-SapnaNeural"
        )

        await communicate.save(str(target))

    print("\nAll 20 Kannada shape recordings are ready.")

if __name__ == "__main__":
    asyncio.run(main())
