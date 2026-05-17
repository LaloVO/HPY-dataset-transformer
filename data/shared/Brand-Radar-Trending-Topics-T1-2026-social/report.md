# Brand-Radar-Trending-Topics-T1-2026-social

## Section 1: Metadata

| Field | Value |
|-------|-------|
| **Dataset ID** | Brand-Radar-Trending-Topics-T1-2026-social |
| **Source Artifact** | Homepty-Brand-Radar-Social-Listening-T1-2026.html |
| **Domain** | social-brand-intelligence / topics |
| **Dataset Type** | Cross-sectional topic cloud |
| **Records** | 18 |
| **Features** | 4 |
| **Temporal Context** | T1 2026 (Ene-Mar 2026) |
| **Provenance** | Real (Brandwatch Consumer Research API) |
| **Target Models** | semantic-search, investment-analysis |
| **Primary Model** | None (enrichment) |
| **is_real** | 1 for all rows |
| **Generated At** | 2026-05-11 |

### Column Description

| Column | Type | Description |
|--------|------|-------------|
| topic | string | Trending topic phrase in Spanish |
| sizeScore | integer | Topic relevance/size score (higher = more prominent) |
| colorCategory | string | Category color code (--green, --purple, --cyan, --amber, --blue, --red, --rose) |
| is_real | integer | 1 = real observed data |

### Notes

- `colorCategory` maps to innovation sectors: green=Fintech, purple=PropTech/AI, cyan=Sustainability, amber=INFONAVIT/FOVISSSTE, blue=Market trends, red=Regulation/Gentrification, rose=PropTech LatAm.
- `sizeScore` ranges from 15 to 30; can be normalized to [0,1] for embedding features.

### Model Enrichment Mapping

| Target Model | Enriches Feature | Method |
|-------------|-----------------|--------|
| semantic-search | investmentPotential | Topic size + category as investment theme signals |
| investment-analysis | marketDemand | Aggregated topic scores as demand indicator |

## Section 2: Validation

**Validated:** 2026-05-11 | **Quality Score:** 100 | **Status:** ML-READY

### Spot-Check Results (5/5 PASS)

| Check | Target | Result |
|-------|--------|--------|
| Brand name | Vinte Viviendas | Found in HTML line 158 |
| BPI score | 87.4 | Found in HTML line 158 |
| Mentions volume | 412K (CDMX) | Found in HTML line 171 |
| Topic term | tokenización | Found in HTML line 194 |
| Category labels | Desarrollador, PropTech, Banca, ONAVIS | Found in HTML lines 307-310 |

### Quality Score Breakdown

| Criterion | Weight | Score | Notes |
|-----------|--------|-------|-------|
| Completeness | 30% | 30/30 | All 4 columns present |
| Type Accuracy | 20% | 20/20 | topic (str), sizeScore (int), colorCategory (str), is_real (int) — all correct |
| Record Count | 20% | 20/20 | 18 trending topics — sufficient for enrichment |
| No Leakage | 15% | 15/15 | is_real=1 for all rows; no future data |
| Filename Valid | 15% | 15/15 | No forbidden words; follows pattern |

### Warnings
- `colorCategory` maps to innovation sectors (green=Fintech, purple=PropTech/AI, cyan=Sustainability, amber=INFONAVIT/FOVISSSTE, blue=Market trends, red=Regulation/Gentrification, rose=PropTech LatAm)
- `sizeScore` range 15-30; normalize to [0,1] for embedding features

### Null Check
- 0 null values across all 18 records × 4 columns

## Section 3: How to Use

### For semantic-search

Encode `colorCategory` as one-hot and use `sizeScore` normalized as investment potential features:

```python
import pandas as pd
df = pd.read_csv('Brand-Radar-Trending-Topics-T1-2026-social.csv')
df['sizeScore_norm'] = df['sizeScore'] / 30  # Normalize to [0,1]
# One-hot encode colorCategory for embedding input
topic_dummies = pd.get_dummies(df['colorCategory'], prefix='topic_cat')
```

### For investment-analysis

Aggregate topic scores by `colorCategory` to create sector-level demand indicators for zone enrichment.