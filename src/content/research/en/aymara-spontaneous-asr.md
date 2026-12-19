---
lang: "en"
slugKey: "aymara-spontaneous-asr"
code: "AT-02"
title: "Automatic Speech Recognition (ASR) for spontaneous Aymara speech"
subtitle: "Training robust acoustic models directly on field-collected audio from real environments."
category: "Speech · ASR"
date: "2026-05"
readingTime: "4 min"
status: "Active Project"
authors: "AimaraTec · Speech Division"
tags: ["ASR", "Aymara", "Spontaneous speech", "Acoustic modeling", "Transcription"]
keyFindings:
  - "Off-the-shelf global ASR models break down on Aymara postvelar, aspirated, and ejective consonants."
  - "Training on in-situ field audio yields far greater resilience to ambient acoustics and speaker diversity."
  - "Faithful ASR unlocks oral preservation, bilingual education, and native voice-first AI interfaces."
bibtex: |
  @techreport{aimaratec2026aymaraasr,
    title       = {Automatic Speech Recognition (ASR) for spontaneous Aymara speech},
    author      = {{AimaraTec Research}},
    year        = {2026},
    institution = {AimaraTec},
    url         = {https://aimaratec.org/en/research/aymara-spontaneous-asr}
  }
---

## From acoustic signal to faithful text

Orality is the living heart of Aymara. Yet its rich phonological inventory—contrasting plain, aspirated, and ejective stops alongside postvelar consonants—poses severe challenges for speech models built around majority languages.

## Technical approach

1. **Field-grounded acoustic adaptation:** Fine-tuning modern speech architectures directly on AimaraTec’s in-situ Aymara audio corpus.
2. **Consistent orthographic normalization:** Alignment with the unified Aymara alphabet while honoring natural morphophonemic realization.
3. **Real-world benchmarking:** Strict `WER` and `CER` evaluation on unseen speakers and uncontrolled acoustic settings.
