from pathlib import Path
import gc
from scipy.io import wavfile

from inference import load_model, prepare_text, speak

PROJECT_AUDIO = Path.home() / "EduCare/static/audio/kannada"
VOICE = Path("voices/ahana.wav")

# Existing Kannada JavaScript audio filename mapping
letters = {
    "ಅ": "a", "ಆ": "aa", "ಇ": "i", "ಈ": "ii",
    "ಉ": "u", "ಊ": "uu", "ಋ": "ru", "ಎ": "e",
    "ಏ": "ee", "ಐ": "ai", "ಒ": "o", "ಓ": "oo",
    "ಔ": "au", "ಅಂ": "am", "ಅಃ": "aha",

    "ಕ": "ka", "ಖ": "kha", "ಗ": "ga", "ಘ": "gha", "ಙ": "nga",
    "ಚ": "cha", "ಛ": "chha", "ಜ": "ja", "ಝ": "jha", "ಞ": "nya",
    "ಟ": "tta", "ಠ": "ttha", "ಡ": "dda", "ಢ": "ddha", "ಣ": "nna",
    "ತ": "ta", "ಥ": "tha", "ದ": "da", "ಧ": "dha", "ನ": "na",
    "ಪ": "pa", "ಫ": "pha", "ಬ": "ba", "ಭ": "bha", "ಮ": "ma",
    "ಯ": "ya", "ರ": "ra", "ಲ": "la", "ವ": "va",
    "ಶ": "sha", "ಷ": "ssha", "ಸ": "sa", "ಹ": "ha", "ಳ": "lla",

    "ಕ್ಷ": "ksha", "ಜ್ಞ": "jnya"
}

def main():
    PROJECT_AUDIO.mkdir(parents=True, exist_ok=True)

    print("Loading Lyric Lite model...")
    model = load_model()
    state = model.get_state_for_audio_prompt(VOICE)

    print(f"Generating {len(letters)} Kannada audio files...")

    for number, (letter, filename) in enumerate(letters.items(), start=1):
        output = PROJECT_AUDIO / f"{filename}.wav"

        if output.exists():
            print(f"[{number}/{len(letters)}] Exists: {filename}.wav")
            continue

        text = prepare_text(letter + ".")
        audio = speak(model, state, text)

        wavfile.write(
            str(output),
            model.sample_rate,
            audio.detach().cpu().numpy()
        )

        print(f"[{number}/{len(letters)}] Created: {filename}.wav")

        del audio
        gc.collect()

    print("\nKannada audio generation completed.")
    print("Audio folder:", PROJECT_AUDIO)

if __name__ == "__main__":
    main()
