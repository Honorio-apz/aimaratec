---
lang: "en"
slugKey: "verifiable-public-rag-systems"
code: "AT-02"
title: "Verifiable retrieval and calibrated abstention for public-sector AI systems"
subtitle: "Auditable reference architecture for university and civic assistants with mandatory statutory traceability."
category: "Systems"
date: "2026-04"
readingTime: "5 min"
status: "Architecture"
authors: "Systems Division · AimaraTec"
tags: ["Auditable RAG", "Public sector", "Education", "Abstention", "Privacy"]
keyFindings:
  - "In civic and university deployments, principled abstention with human handoff outperforms fluent unverified speculation."
  - "Version-controlled regulatory indexing enables instant policy updates without model retraining."
  - "Clause-level mandatory citations turn every user interaction into an inspectable audit record."
bibtex: |
  @techreport{aimaratec2026publicrag,
    title       = {Verifiable retrieval and calibrated abstention for public-sector AI systems},
    author      = {{AimaraTec Systems Division}},
    year        = {2026},
    institution = {AimaraTec},
    url         = {https://aimaratec.org/en/research/verifiable-public-rag-systems}
  }
---

## Reliability over fluency

Public universities and municipal agencies operate under evolving regulations governing admissions, degrees, scholarships, and citizen procedures. Deploying ungrounded generative models in these domains introduces unacceptable operational risk: plausible fabrication of requirements or deadlines.

## Four-layer blueprint

1. **Versioned policy ingestion:** Indexing statutes by clause and effective date so superseded rules never leak into answers.
2. **Hybrid citable retrieval:** Combining exact identifier search for resolution numbers with dense semantic matching.
3. **Calibrated abstention:** Declaring explicit coverage boundaries and escalating to human officers when primary evidence falls short.
4. **Privacy by design:** Processing citizen inquiries without retaining personal identifiers for external model training.
