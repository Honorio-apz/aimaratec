---
lang: "es"
slugKey: "verifiable-public-rag-systems"
code: "AT-02"
title: "Recuperación verificable y control de abstención en sistemas de IA para instituciones públicas"
subtitle: "Arquitectura auditable para asistentes universitarios y ciudadanos con trazabilidad normativa obligatoria."
category: "Systems"
date: "2026-04"
readingTime: "5 min"
status: "Arquitectura"
authors: "División Systems · AimaraTec"
tags: ["RAG auditable", "Sector público", "Educación", "Abstención", "Privacidad"]
keyFindings:
  - "En servicios institucionales, abstenerse y derivar a un humano es preferible a generar respuestas plausibles sin respaldo."
  - "El indexado versionado de reglamentos permite actualizar políticas en minutos sin reentrenar modelos."
  - "La citación granular por artículo convierte cada respuesta en un registro auditable."
bibtex: |
  @techreport{aimaratec2026publicrag,
    title       = {Recuperacion verificable y control de abstencion en sistemas de IA para instituciones publicas},
    author      = {{AimaraTec Systems Division}},
    year        = {2026},
    institution = {AimaraTec},
    url         = {https://aimaratec.org/investigacion/verifiable-public-rag-systems}
  }
---

## Fiabilidad antes que fluidez

Universidades públicas y entidades gubernamentales operan sobre reglamentos dinámicos —admisión, grados, becas y trámites ciudadanos—. Desplegar modelos generativos sin controles estrictos introduce un riesgo crítico: inventar requisitos o plazos.

## Cuatro capas de diseño

1. **Ingesta normativa versionada:** Segmentación por artículo, inciso y fecha de vigencia para evitar mezcla con normas derogadas.
2. **Recuperación híbrida citable:** Combinación de búsqueda exacta de códigos/resoluciones y recuperación semántica densa.
3. **Umbral de abstención:** Si la evidencia recuperada es insuficiente, el sistema declara el límite y deriva al canal humano correspondiente.
4. **Privacidad por diseño:** Procesamiento sin retención de datos personales para entrenamiento externo.
