import asyncio
from pathlib import Path
import edge_tts

colors = [
    ("ಕೆಂಪು", "ಸೇಬು ಹಣ್ಣಿನ ಬಣ್ಣ ಕೆಂಪು."),
    ("ನೀಲಿ", "ಆಕಾಶದ ಬಣ್ಣ ನೀಲಿ."),
    ("ಹಸಿರು", "ಎಲೆಗಳ ಬಣ್ಣ ಹಸಿರು."),
    ("ಹಳದಿ", "ಸೂರ್ಯಕಾಂತಿ ಹೂವಿನ ಬಣ್ಣ ಹಳದಿ."),
    ("ಕಿತ್ತಳೆ", "ಕಿತ್ತಳೆ ಹಣ್ಣಿನ ಬಣ್ಣ ಕಿತ್ತಳೆ."),
    ("ನೇರಳೆ", "ಕೆಲವು ಹೂಗಳ ಬಣ್ಣ ನೇರಳೆ."),
    ("ಗುಲಾಬಿ", "ಗುಲಾಬಿ ಒಂದು ಸುಂದರವಾದ ಮೃದುವಾದ ಬಣ್ಣ."),
    ("ಕಪ್ಪು", "ಕಪ್ಪು ಒಂದು ಗಾಢವಾದ ಬಣ್ಣ."),
    ("ಬಿಳಿ", "ಮೋಡಗಳ ಬಣ್ಣ ಬಿಳಿ."),
    ("ಕಂದು", "ಮರದ ಕಾಂಡದ ಬಣ್ಣ ಕಂದು."),
    ("ಬೂದು", "ಕೆಲವು ಕಲ್ಲುಗಳ ಬಣ್ಣ ಬೂದು."),
    ("ಸಯಾನ್", "ಸಯಾನ್ ನೀಲಿ ಮತ್ತು ಹಸಿರು ಮಿಶ್ರಿತ ಬಣ್ಣ."),
    ("ಮಜೆಂಟಾ", "ಮಜೆಂಟಾ ಗುಲಾಬಿ ಮತ್ತು ನೇರಳೆ ಮಿಶ್ರಿತ ಬಣ್ಣ."),
    ("ಗಾಢ ನೀಲಿ", "ಗಾಢ ನೀಲಿ ಒಂದು ಆಳವಾದ ನೀಲಿ ಬಣ್ಣ."),
    ("ಲೈಮ್ ಹಸಿರು", "ಲೈಮ್ ಹಸಿರು ಪ್ರಕಾಶಮಾನವಾದ ಹಸಿರು ಬಣ್ಣ."),
    ("ಟೀಲ್", "ಟೀಲ್ ನೀಲಿ ಮತ್ತು ಹಸಿರು ಮಿಶ್ರಿತ ಬಣ್ಣ."),
    ("ಚಿನ್ನದ ಬಣ್ಣ", "ಚಿನ್ನದ ಬಣ್ಣ ಹಳದಿಯ ಸುಂದರವಾದ ಛಾಯೆ."),
    ("ಮರೂನ್", "ಮರೂನ್ ಒಂದು ಗಾಢ ಕೆಂಪು ಬಣ್ಣ."),
    ("ಬೆಜ್", "ಬೆಜ್ ತಿಳಿ ಕಂದು ಬಣ್ಣ."),
    ("ಬೆಳ್ಳಿ ಬಣ್ಣ", "ಬೆಳ್ಳಿ ಬಣ್ಣ ಹೊಳೆಯುವ ಬೂದು ಬಣ್ಣ.")
]

output = Path("static/audio/colors")
output.mkdir(parents=True, exist_ok=True)

async def main():
    for index, (name, description) in enumerate(colors, start=1):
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

    print("\nAll 20 Kannada color recordings are ready.")

asyncio.run(main())
