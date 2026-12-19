---
lang: "en"
slugKey: "low-resource-morphological-models"
code: "AT-01"
title: "Subword modeling and cross-lingual transfer for agglutinative Andean languages"
subtitle: "Data-efficient architectures for neural machine translation, ASR, and speech synthesis in Aymara and Quechua."
category: "Language"
date: "2026-03"
readingTime: "6 min"
status: "Technical Note"
authors: "Language Division · AimaraTec"
tags: ["Low-resource NLP", "Aymara", "Quechua", "Morphology", "ASR / TTS"]
keyFindings:
  - "Generic BPE tokenizers over-fragment agglutinative Andean stems, inflating sequence lengths and degrading semantic fidelity."
  - "Morphologically aware subword vocabularies paired with participatory curation significantly improve educational and civic accuracy."
  - "Automated scores (chrF++) must be paired with structured bilingual evaluations for cultural fidelity."
bibtex: |
  @techreport{aimaratec2026morphological,
    title       = {Subword modeling and cross-lingual transfer for agglutinative Andean languages},
    author      = {{AimaraTec Language Division}},
    year        = {2026},
    institution = {AimaraTec},
    url         = {https://aimaratec.org/en/research/low-resource-morphological-models}
  }
---

## The structural gap

Large language models have dramatically improved performance across high-resource languages while reinforcing deep representation gaps for Indigenous languages in Latin America. In agglutinative languages such as **Aymara** and **Quechua**, a single word encodes grammatical case, evidentiality, tense, and relational roles.

Standard tokenizers trained primarily on English or Spanish shatter these words into arbitrary byte sequences, raising compute costs and erasing pragmatic meaning.

## Proposed architecture

1. **Participatory text-and-speech corpora:** Community-validated data collection spanning contemporary education, healthcare, civic guidance, and narrative registers.
2. **Morphology-aware tokenization:** Subword vocabularies designed to respect productive roots and suffix chains.
3. **Compute-efficient transfer:** Compact open-weight adaptation across neural translation, automatic speech recognition (ASR), and text-to-speech (TTS).
4. **Dual evaluation:** Reproducible automated metrics (`chrF++`, `WER`) paired with native bilingual audits.
