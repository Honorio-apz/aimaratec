---
lang: "es"
slugKey: "aymara-spontaneous-asr"
code: "AT-02"
title: "Reconocimiento Automático de Voz (ASR) para habla espontánea aymara"
subtitle: "Entrenamiento de modelos acústicos robustos sobre audios recolectados en territorio real."
category: "Speech · ASR"
date: "2026-05"
readingTime: "4 min"
status: "Proyecto Activo"
authors: "AimaraTec · División de Voz"
tags: ["ASR", "Aymara", "Habla espontánea", "Modelado acústico", "Transcripción"]
keyFindings:
  - "Los modelos ASR globales fallan severamente ante la fonología postvelar, glotalizada y aspirada del aymara."
  - "Entrenar directamente sobre audio de campo mejora la robustez frente a ruido ambiental y variación de hablantes."
  - "Un ASR fiel desbloquea documentación oral, educación bilingüe e interfaces de IA accesibles por voz."
bibtex: |
  @techreport{aimaratec2026aymaraasr,
    title       = {Reconocimiento Automatico de Voz (ASR) para habla espontanea aymara},
    author      = {{AimaraTec Research}},
    year        = {2026},
    institution = {AimaraTec},
    url         = {https://aimaratec.org/investigacion/aymara-spontaneous-asr}
  }
---

## De la señal acústica al texto fiel

La oralidad es el vehículo central de transmisión del aymara. Sin embargo, su sistema consonántico —que distingue oclusivas simples, aspiradas y glotalizadas, además de fonemas postvelares— representa un reto agudo para los sistemas de reconocimiento de voz entrenados en lenguas mayoritarias.

## Enfoque técnico

1. **Preentrenamiento y adaptación acústica:** Ajuste fino de arquitecturas modernas de voz sobre los audios recolectados en campo por AimaraTec.
2. **Normalización ortográfica consistente:** Alineamiento con el alfabeto unificado aymara respetando la morfofonémica real del habla.
3. **Evaluación en condiciones reales:** Medición rigurosa de `WER` y `CER` en hablantes no vistos y entornos no controlados.
