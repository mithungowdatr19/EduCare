# Lyric Lite by 10X Technologies. Use is subject to the Lyric Community License (see LICENSE).
"""Text to speech with a Lyric Lite model, using the files in this folder.

    pip install -r requirements.txt
    python inference.py "<text>" [--voice voices/ahana.wav] [--out out.wav]

The text is normalised before tokenizing (see `normalize_text`): Unicode NFC, invisible characters removed
(zero-width non-joiner and joiner, zero-width space, BOM, soft hyphen), unusual spaces made plain. Characters
the tokenizer still does not know (digits, Latin letters, emoji, ...) are listed in a warning.
Long text is split into sentences (at । . ? !) and, where a sentence is too long, at commas; each piece is spoken
separately and the audio joined (see `split_text`).
"""
import argparse
import os
import re
import sys
import tempfile
import unicodedata
from pathlib import Path

import yaml
from scipy.io import wavfile

from pocket_tts import TTSModel

HERE = Path(__file__).resolve().parent
LANGUAGE = "kn"

# Old Malayalam chillu sequences (consonant + virama + ZWJ) -> atomic chillu letters, as in the training data.
CHILLU = {"ണ്‍": "ൺ", "ന്‍": "ൻ", "ര്‍": "ർ",
          "ല്‍": "ൽ", "ള്‍": "ൾ", "ക്‍": "ൿ"}
INVISIBLE = re.compile("[​‌﻿­]")     # zero-width space, ZWNJ, BOM, soft hyphen
SPACES = re.compile("[   -   　\t\r\n\f\v]")


def normalize_text(text, language=LANGUAGE):
    """Make text typed in different ways produce the same tokens. The tokenizer never saw ZWNJ/ZWJ in training,
    so e.g. a word typed with a ZWNJ after the virama would otherwise become an unknown token."""
    text = unicodedata.normalize("NFC", text)
    text = INVISIBLE.sub("", text)
    if language == "ml":
        for old, new in CHILLU.items():
            text = text.replace(old, new)
    text = text.replace("‍", "")                     # any ZWJ left, every language
    text = SPACES.sub(" ", text)
    return re.sub(" {2,}", " ", text).strip()


def unknown_characters(text, tokenizer_path):
    """Characters of `text` that the tokenizer maps to its unknown token."""
    import sentencepiece

    sp = sentencepiece.SentencePieceProcessor(model_file=str(tokenizer_path))
    unk = sp.unk_id()
    return sorted({ch for ch in text if not ch.isspace() and unk in sp.encode(ch)})


LICENSE_NOTICE = """Lyric Lite by 10X Technologies
By using this model, you agree to the Lyric Community License (see the LICENSE file in this repository).
Free for personal use, research, and companies with annual revenue under USD 1M.
A commercial licence is needed above that, for APIs or hosted services, and for use in educational institutions' products.
Using Lyric or its outputs to train other models is not permitted.
Commercial licensing: manibhavan@10xtechnologies.tech
This notice is shown once. Set LYRIC_HIDE_LICENSE_NOTICE=1 to hide it.
"""


def show_license_notice_once() -> None:
    if os.environ.get("LYRIC_HIDE_LICENSE_NOTICE") == "1":
        return
    try:
        _show_license_notice_once()
    except Exception:
        pass  # the notice must never stop the model from loading


def _show_license_notice_once() -> None:
    cache_root = Path(os.environ.get("XDG_CACHE_HOME", Path.home() / ".cache"))
    marker = cache_root / "lyric" / "lite_license_notice_shown"
    if marker.exists():
        return
    print(LICENSE_NOTICE, file=sys.stderr)
    try:
        marker.parent.mkdir(parents=True, exist_ok=True)
        marker.write_text("1")
    except OSError:
        pass  # read-only environment: the notice may show again, which is fine


def load_model():
    show_license_notice_once()
    # config.yaml names its files relative to this folder; the loader wants paths it can open from anywhere.
    cfg = yaml.safe_load((HERE / "config.yaml").read_text(encoding="utf-8"))
    cfg["weights_path"] = str(HERE / cfg["weights_path"])
    table = cfg["flow_lm"]["lookup_table"]
    table["tokenizer_path"] = str(HERE / table["tokenizer_path"])
    with tempfile.TemporaryDirectory() as tmp:
        resolved = Path(tmp) / "config.yaml"
        resolved.write_text(yaml.safe_dump(cfg, allow_unicode=True, sort_keys=False), encoding="utf-8")
        return TTSModel.load_model(config=resolved)


def prepare_text(text):
    """Normalise, then warn about characters the model cannot read."""
    text = normalize_text(text)
    bad = unknown_characters(text, HERE / "tokenizer.model")
    if bad:
        print("warning: these characters are not supported and will be read badly or skipped: "
              + " ".join(f"{c!r} (U+{ord(c):04X})" for c in bad), file=sys.stderr)
    return text


MAX_TOKENS = 50                                    # the most text tokens the model reads in one go
SENTENCE_END = re.compile(r"(?<=[।.?!])\s+")      # Devanagari danda as well: pocket-tts only splits at . ! ?
COMMA = re.compile(r"(?<=,)\s+")


def split_text(text, tokenizer_path=HERE / "tokenizer.model", max_tokens=MAX_TOKENS):
    """Pieces the model can read in one go: sentences (split at । . ? !); a sentence over `max_tokens` tokens is split
    at commas, the parts regrouped up to `max_tokens`. A part with no comma is kept whole, even if long."""
    import sentencepiece

    sp = sentencepiece.SentencePieceProcessor(model_file=str(tokenizer_path))
    n = lambda s: len(sp.encode(s))

    def group(parts, sep=" "):
        out = []
        for p in parts:
            if out and n(out[-1] + sep + p) <= max_tokens:
                out[-1] += sep + p
            else:
                out.append(p)
        return out

    pieces = []
    for sentence in (s.strip() for s in SENTENCE_END.split(text) if s.strip()):
        if n(sentence) <= max_tokens:
            pieces.append(sentence)
            continue
        pieces.extend(group([c.strip() for c in COMMA.split(sentence) if c.strip()]))
    return pieces


def speak(model, state, text):
    """Generate each piece of `split_text(text)` and join the audio in order."""
    import torch

    return torch.cat([model.generate_audio(state, piece) for piece in split_text(text)], dim=-1)


def main():
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument("text")
    parser.add_argument("--voice", default=str(HERE / "voices" / "ahana.wav"), help="voice prompt, 5 s or less")
    parser.add_argument("--out", default="out.wav")
    args = parser.parse_args()

    text = prepare_text(args.text)
    model = load_model()
    state = model.get_state_for_audio_prompt(Path(args.voice))
    audio = speak(model, state, text)
    wavfile.write(args.out, model.sample_rate, audio.detach().cpu().numpy())
    print(f"wrote {args.out}: {audio.shape[-1] / model.sample_rate:.1f} s at {model.sample_rate} Hz")


if __name__ == "__main__":
    main()
