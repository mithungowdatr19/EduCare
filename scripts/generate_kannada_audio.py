from pathlib import Path
import sys

from google.cloud import texttospeech

VOICE = "kn-IN-Chirp3-HD-Achernar"
OUTPUT = Path("static/audio/kannada")

LETTERS = [
    ("a", "ಅ"), ("aa", "ಆ"), ("i", "ಇ"), ("ii", "ಈ"),
    ("u", "ಉ"), ("uu", "ಊ"), ("ru", "ಋ"), ("e", "ಎ"),
    ("ee", "ಏ"), ("ai", "ಐ"), ("o", "ಒ"), ("oo", "ಓ"),
    ("au", "ಔ"), ("am", "ಅಂ"), ("aha", "ಅಃ"),

    ("ka", "ಕ"), ("kha", "ಖ"), ("ga", "ಗ"), ("gha", "ಘ"),
    ("nga", "ಙ"), ("cha", "ಚ"), ("chha", "ಛ"), ("ja", "ಜ"),
    ("jha", "ಝ"), ("nya", "ಞ"), ("tta", "ಟ"), ("ttha", "ಠ"),
    ("dda", "ಡ"), ("ddha", "ಢ"), ("nna", "ಣ"), ("ta", "ತ"),
    ("tha", "ಥ"), ("da", "ದ"), ("dha", "ಧ"), ("na", "ನ"),
    ("pa", "ಪ"), ("pha", "ಫ"), ("ba", "ಬ"), ("bha", "ಭ"),
    ("ma", "ಮ"), ("ya", "ಯ"), ("ra", "ರ"), ("la", "ಲ"),
    ("va", "ವ"), ("sha", "ಶ"), ("ssha", "ಷ"), ("sa", "ಸ"),
    ("ha", "ಹ"), ("lla", "ಳ"),

    ("ksha", "ಕ್ಷ"), ("jnya", "ಜ್ಞ"),
]

def generate(sample_only=False):
    OUTPUT.mkdir(parents=True, exist_ok=True)
    client = texttospeech.TextToSpeechClient()

    entries = LETTERS[:1] if sample_only else LETTERS

    for filename, letter in entries:
        destination = OUTPUT / f"{filename}.mp3"

        if destination.exists() and not sample_only:
            print(f"Already exists: {destination}")
            continue

        response = client.synthesize_speech(
            input=texttospeech.SynthesisInput(text=letter),
            voice=texttospeech.VoiceSelectionParams(
                language_code="kn-IN",
                name=VOICE,
            ),
            audio_config=texttospeech.AudioConfig(
                audio_encoding=texttospeech.AudioEncoding.MP3
            ),
        )

        destination.write_bytes(response.audio_content)
        print(f"Generated: {letter} -> {destination}")

    print("\nAudio generation completed.")

if __name__ == "__main__":
    generate(sample_only="--sample" in sys.argv)
