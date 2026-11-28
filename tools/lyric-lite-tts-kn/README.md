---
license: other
license_name: lyric-community-license
license_link: LICENSE
language:
  - kn
pipeline_tag: text-to-speech
tags:
  - text-to-speech
  - tts
  - kannada
  - on-device
  - lyric
  - lyric-lite
  - 10x-technologies
thumbnail: https://huggingface.co/10X-Technologies/lyric-lite-tts-kn/resolve/main/assets/lyric-lite-banner.jpg
---

![Lyric Lite by 10X Technologies](assets/lyric-lite-banner.jpg)

> **By downloading or using Lyric Lite, you agree to the [Lyric Community License](LICENSE).**

# Lyric Lite — Kannada

**A 110M-parameter voice model for Kannada that runs 3.2 × faster than real time, even on a budget Android phone.**

Lyric Lite is the compact model in the Lyric family by 10X Technologies. It is distilled from [Lyric Voice](https://huggingface.co/10X-Technologies/lyric-voice-tts-kn), our 336M-parameter model, into a third of the size, and it keeps the same accuracy. It is built for the devices people already have: phones, laptops and small computers, with no GPU and no internet connection needed.

| | |
|---|---|
| **Accuracy** | 1.30% character error rate, on par with Lyric Voice (1.41%) |
| **On a CPU** | 3.2× faster than Lyric Voice, 1.9× faster than real time on one thread |
| **Size** | 418 MB, about a third of Lyric Voice |
| **On a budget Android phone** | 3.2 × faster than real time |

Lyric Lite is a monolingual model. This model supports Kannada only.

## Listen

Samples generated with this model and the included Ahana voice, from Kannada text.

**A quick reaction**

<img src="https://huggingface.co/10X-Technologies/lyric-lite-tts-kn/resolve/main/assets/waveform_kn_05s.png" alt="Waveform of the Kannada quick reaction sample" width="100%">

<audio controls preload="none" src="https://huggingface.co/10X-Technologies/lyric-lite-tts-kn/resolve/main/assets/sample_kn_05s.mp3"></audio>

> ಅಯ್ಯೋ, ನಿಜವಾಗ್ಲೂನಾ! ಇದು ತುಂಬಾ ಚೆನ್ನಾಗಿದೆ!

**Everyday speech with English words**

<img src="https://huggingface.co/10X-Technologies/lyric-lite-tts-kn/resolve/main/assets/waveform_kn_15s.png" alt="Waveform of the Kannada everyday speech with English words sample" width="100%">

<audio controls preload="none" src="https://huggingface.co/10X-Technologies/lyric-lite-tts-kn/resolve/main/assets/sample_kn_15s.mp3"></audio>

> ಭಾನುವಾರ ನನ್ನ ಫ್ರೆಂಡ್ ಜೊತೆ ಸಿನಿಮಾಗೆ ಹೋಗಿದ್ದೆ. ಟಿಕೆಟ್ಗಳನ್ನು ಮೊದಲೇ ಆನ್ಲೈನ್ನಲ್ಲಿ ಬುಕ್ ಮಾಡಿದ್ದೆವು. ಇಂಟರ್ವಲ್ನಲ್ಲಿ ಪಾಪ್ಕಾರ್ನ್ ತಿನ್ನುತ್ತಾ ತುಂಬಾ ನಕ್ಕೆವು. ಸಿನಿಮಾ ಮುಗಿದ ಮೇಲೆ ಹತ್ತಿರದ ಹೋಟೆಲ್ನಲ್ಲಿ ಬಿರಿಯಾನಿ ತಿಂದೆವು.

**Long-form storytelling**

<img src="https://huggingface.co/10X-Technologies/lyric-lite-tts-kn/resolve/main/assets/waveform_kn_45s.png" alt="Waveform of the Kannada long-form storytelling sample" width="100%">

<audio controls preload="none" src="https://huggingface.co/10X-Technologies/lyric-lite-tts-kn/resolve/main/assets/sample_kn_45s.mp3"></audio>

> ನಮಸ್ಕಾರ! ನಾನು ಒಂದು ಕನ್ನಡ ಎಐ ವಾಯ್ಸ್ ಮಾಡೆಲ್. ನನ್ನನ್ನು ಅಭಿವೃದ್ಧಿಪಡಿಸಿದ್ದು ಟೆನ್ ಎಕ್ಸ್ ಟೆಕ್ನಾಲಜೀಸ್. ನಾವು ದಿನನಿತ್ಯ ಹೇಗೆ ಮಾತನಾಡುತ್ತೇವೋ, ಅದೇ ರೀತಿ ನಿಮ್ಮ ಜೊತೆ ಮಾತನಾಡಲು ನಾನು ಪ್ರಯತ್ನಿಸುತ್ತೇನೆ. ಸಣ್ಣ ಪುಟ್ಟ ವಿಷಯಗಳಿಂದ ಹಿಡಿದು ದೊಡ್ಡ ಕಥೆಗಳವರೆಗೆ ಕನ್ನಡದಲ್ಲೇ ಮಾತನಾಡಬಹುದು. ನಿಮಗೆ ಏನಾದರೂ ಪ್ರಶ್ನೆಗಳಿದ್ದರೆ ಕೇಳಿ. ಹೊಸ ವಿಷಯಗಳನ್ನು ತಿಳಿದುಕೊಳ್ಳಬೇಕಿದ್ದರೂ ನನ್ನ ಜೊತೆ ಮಾತನಾಡಬಹುದು. ನಮ್ಮದೇ ಭಾಷೆಯಲ್ಲಿ ತಂತ್ರಜ್ಞಾನದ ಜೊತೆ ಮಾತನಾಡುವುದು ಒಂದು ವಿಶೇಷ ಅನುಭವ ಅಲ್ವಾ? ಹಾಗಾದರೆ ಹೇಳಿ, ನನ್ನ ಧ್ವನಿ ನಿಮಗೆ ಹೇಗನಿಸಿತು?

---

## Want more expressive speech? Try Lyric Voice

Lyric Voice is our bigger 336M-parameter model for Kannada, built for more expressive speech when you have more compute to spare.

**[Try Lyric Voice — Kannada →](https://huggingface.co/10X-Technologies/lyric-voice-tts-kn)**

## Explore Lyric Lite in other languages

| Language | Model |
|---|---|
| Telugu | [Lyric Lite — Telugu](https://huggingface.co/10X-Technologies/lyric-lite-tts-te) |
| Hindi | [Lyric Lite — Hindi](https://huggingface.co/10X-Technologies/lyric-lite-tts-hi) |
| Tamil | [Lyric Lite — Tamil](https://huggingface.co/10X-Technologies/lyric-lite-tts-ta) |
| Malayalam | [Lyric Lite — Malayalam](https://huggingface.co/10X-Technologies/lyric-lite-tts-ml) |

---

## Quick start

You need Python 3.10 or newer and git.

**1. Download the model**

```bash
pip install -U huggingface_hub
hf download 10X-Technologies/lyric-lite-tts-kn --local-dir lyric-lite-tts-kn
```

**2. Install dependencies**

```bash
cd lyric-lite-tts-kn
pip install -r requirements.txt
```

**3. Generate speech**

```bash
python inference.py "ನಮಸ್ಕಾರ, ಹೇಗಿದ್ದೀರಾ?" --out out.wav
```

This writes `out.wav` (24 kHz). It runs on a CPU, and the first run loads about 420 MB of weights. The included Ahana voice prompt (`voices/ahana.wav`) is used by default.

To use it from Python, import `load_model` from `inference.py` and call it once. It loads `config.yaml`, the weights and the tokenizer from this folder.

---

## Writing text for Lyric

Lyric reads exactly what you give it. For the best results:

- **Use Kannada script only.** English words work when written in Kannada script. English in Latin letters is not supported.
- **Write numbers as words.** Digits are not supported.
- **Punctuate long text.** `inference.py` splits text at `. ? !` and splits very long sentences at commas. Text with no punctuation at all should be split before you pass it in.

Text copied from the web or typed on some keyboards can contain invisible characters. `inference.py` cleans these up automatically and warns you about any character the model cannot speak.

---

## Evaluation

Lyric Lite and Lyric Voice were tested on the same held-out sentences, with the same seeds, voice clip and code: 254 clips per model.

| Measure | Lyric Lite | Lyric Voice |
|---|---|---|
| Character error rate, sentences | 1.30% | 1.41% |
| Character error rate, 17-sentence paragraphs | 1.3% | — |
| Model failures (skipped words, cut endings, bursts, loops) | 1.2% (3 of 254 clips) | see Lyric Voice card |

Character error rate was measured by transcribing the generated audio with AI4Bharat IndicConformer 600M (CTC, greedy, no language model). It includes the recogniser's own mistakes. Differences between Lite and Voice are small and mostly within measurement noise.

### Speed

| Device | Result |
|---|---|
| Budget Android smartphone | 3.2 × faster than real time |
| Server CPU, one thread (AWS ml.c5.4xlarge) | 1.9 × faster than real time |
| Lyric Voice on the same CPU | 1.66 s of computing per second of audio, slower than real time (Lite is 3.2× faster) |

---

## Known limitations

- **Numbers and Latin-script English are not supported.**
- **Text without punctuation** can lose words if a sentence is very long.
- **Prosody** is read-aloud in style rather than conversational.

---

## Model details

| | |
|---|---|
| Architecture | A causal transformer that generates speech one 80 ms frame at a time, with a flow sampling head and the Mimi audio codec |
| Parameters | 109.5M in total: 79.7M trained, plus the frozen flow and end-of-speech heads and the 20.1M Mimi codec |
| Backbone | 6 layers, width 1024, 16 attention heads |
| Generation | one pass per frame (guidance is built in by distillation) |
| Teacher | [Lyric Voice — Kannada](https://huggingface.co/10X-Technologies/lyric-voice-tts-kn) (24 layers) |
| Distillation | depth distillation: the student learns the teacher's output at every frame; initialised from teacher layers 0, 1, 2, 21, 22 and 23; 200,000 steps; final distillation loss 0.0044 |
| Tokenizer | SentencePiece unigram, 4,000 tokens, trained for Kannada by 10X Technologies (identical to Lyric Voice) |
| Audio codec | Kyutai Mimi, 20.1M parameters, included unmodified |
| Model file | `model.safetensors`, 418 MB |

---

## Licence

Lyric Lite is released under the [Lyric Community License](LICENSE). In plain words:

- **Free** for personal use, research, and individual students and teachers.
- **Free for commercial use** in your own apps, websites, services and devices, for individuals and companies with annual revenue below USD 1 million.
- **Educational institutions and edtech companies** (schools, colleges, universities, coaching centres, edtech platforms, for-profit or not) may use Lyric free only for research and small pilots (up to 90 days, up to 100 users, free of charge). Using it in their products or services needs a commercial licence, whatever their revenue.
- **Commercial licence required** for companies at or above USD 1 million, for anyone offering Lyric or a modified version as a model, API or hosted service, and for work delivered to clients above USD 1 million.
- **Not permitted:** distillation, or using Lyric or its outputs to train any other model.
- **Attribution:** products must show "Powered by Lyric by 10X Technologies".

The full licence text is legally binding; this summary is not. For a commercial licence, contact **manibhavan@10xtechnologies.tech**.

---

## Responsible use

Lyric generates realistic synthetic speech. You must not use it to impersonate a real person without their consent, to deceive or defraud anyone, to present synthetic speech as a real recording, or to bypass voice-based security. Where the law requires it, disclose that speech is AI-generated. See Section 6 of the licence for the full rules.

---

## Acknowledgements

Lyric Lite builds on the work of others:

- **[Kyutai](https://huggingface.co/kyutai/pocket-tts)** for Pocket TTS, the original base model, and for the distillation recipe (CC BY 4.0).
- **[Kyutai](https://huggingface.co/kyutai/mimi)** for the Mimi audio codec, included unmodified (CC BY 4.0).
- **[Maya Research](https://huggingface.co/maya-research/maya2-native)** for Maya 2 Native, used to generate the synthetic training audio for Lyric Voice.

Full third-party notices are in [NOTICE](NOTICE).

---

## Citation

```bibtex
@misc{lyric2026,
  title  = {Lyric: Open Voice Models for On-Device Use},
  author = {{10X Technologies}},
  year   = {2026},
  url    = {https://huggingface.co/10X-Technologies/lyric-lite-tts-kn}
}
```

## Contact

10X Technologies · [10xtechnologies.tech](https://10xtechnologies.tech) · manibhavan@10xtechnologies.tech
