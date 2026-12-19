---
lang: "es"
slugKey: "low-resource-morphological-models"
code: "AT-01"
title: "Modelos subléxicos y transferencia multilingüe para lenguas aglutinantes andinas"
subtitle: "Estrategias eficientes en datos para traducción neuronal, ASR y síntesis vocal en aymara y quechua."
category: "Language"
date: "2026-03"
readingTime: "6 min"
status: "Nota Técnica"
authors: "División Language · AimaraTec"
tags: ["Bajos recursos", "Aymara", "Quechua", "Morfología", "ASR / TTS"]
keyFindings:
  - "Los tokenizadores BPE estándar fragmentan artificialmente raíces aglutinantes andinas y degradan la representación semántica."
  - "La adaptación subléxica combinada con curación participativa mejora la fidelidad en contextos educativos y cívicos."
  - "La evaluación automática (chrF++) debe complementarse con auditorías bilingües de pertinencia cultural."
bibtex: |
  @techreport{aimaratec2026morphological,
    title       = {Modelos sublexicos y transferencia multilingue para lenguas aglutinantes andinas},
    author      = {{AimaraTec Language Division}},
    year        = {2026},
    institution = {AimaraTec},
    url         = {https://aimaratec.org/investigacion/low-resource-morphological-models}
  }
---

## El problema estructural

Los grandes modelos de lenguaje han elevado drásticamente el desempeño en idiomas de altos recursos, pero perpetúan una brecha profunda frente a las lenguas originarias de América Latina. En lenguas aglutinantes como el **aymara** y el **quechua**, una única palabra concentra sufijos gramaticales, evidenciales, temporales y relacionales.

Los tokenizadores convencionales entrenados sobre inglés o español dividen estas palabras en fragmentos arbitrarios, incrementando la longitud de secuencia y rompiendo el sentido pragmático.

## Arquitectura propuesta

1. **Corpora texto-audio con hablantes nativos:** Recolección participativa enfocada en registros vivos (educación, salud, trámites y narrativa regional).
2. **Tokenización consciente de la morfología:** Vocabularios subléxicos que preservan raíces y sufijos regulares.
3. **Transferencia multilingüe compacta:** Adaptación eficiente sobre pesos abiertos para traducción neuronal, reconocimiento automático de voz (ASR) y síntesis vocal (TTS).
4. **Evaluación dual:** Métricas reproducibles (`chrF++`, `WER`) acompañadas de evaluación humana bilingüe.
