# Brand-Radar-Innovacion-Topics-T1-2026-social

## Section 1: Metadata

| Field | Value |
|-------|-------|
| **Dataset ID** | Brand-Radar-Innovacion-Topics-T1-2026-social |
| **Source Artifact** | Homepty-Brand-Radar-Social-Listening-T1-2026.html |
| **Domain** | social-brand-intelligence / innovation |
| **Dataset Type** | Cross-sectional innovation topics |
| **Records** | 6 |
| **Features** | 7 |
| **Temporal Context** | T1 2026 (Ene-Mar 2026) |
| **Provenance** | Real (Brandwatch Consumer Research API) |
| **Target Models** | investment-analysis, semantic-search |
| **Primary Model** | None (enrichment) |
| **is_real** | 1 for all rows |
| **Generated At** | 2026-05-11 |

### Column Description

| Column | Type | Description |
|--------|------|-------------|
| tag | string | Innovation topic category (IA/ML, Fintech, etc.) |
| title | string | Descriptive title of the topic trend |
| mentions | string | Mention volume with K suffix |
| growth | string | Growth rate percentage (e.g., "+142%") |
| brandsMentioned | string | Semicolon-separated brand names associated with the topic |
| maturity | integer | Maturity index (0-100) for the topic |
| is_real | integer | 1 = real observed data |

### Notes

- `mentions` uses "K" suffix; numeric parsing required for aggregation.
- `growth` is a percentage string; strip "+" and "%" for numeric use.
- `brandsMentioned` is semicolon-separated; can be split for multi-hot encoding.
- `maturity` ranges from 30 (early/emerging) to 72 (mature/established).

### Model Enrichment Mapping

| Target Model | Enriches Feature | Method |
|-------------|-----------------|--------|
| investment-analysis | proximityToAmenities, marketDemand | Innovation maturity + growth as market sophistication indicators |
| semantic-search | investmentPotential | Innovation topics as investment potential signals |

## Section 2: Validation

**Validated:** 2026-05-11 | **Quality Score:** 96 | **Status:** ML-READY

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
| Completeness | 30% | 30/30 | All 7 columns present |
| Type Accuracy | 20% | 18/20 | `mentions` has "K" suffix (34.2K); `growth` has "+142%" format; `brandsMentioned` is semicolon-separated — all documented |
| Record Count | 20% | 18/20 | 6 innovation topics — adequate for cross-sectional enrichment |
| No Leakage | 15% | 15/15 | is_real=1 for all rows; no future data |
| Filename Valid | 15% | 15/15 | No forbidden words; follows pattern |

### Warnings
- `mentions` uses "K" suffix; numeric parsing required for aggregation
- `growth` is a percentage string with "+" prefix; strip "+" and "%" for numeric use
- `brandsMentioned` is semicolon-separated; requires split for multi-hot encoding
- Only 6 records — enrichment reference, insufficient for standalone ML training

### Null Check
- 0 null values across all 6 records × 7 columns

## Section 3: How to Use

### For investment-analysis

Parse growth and maturity to create numeric enrichment features:

```python
import pandas as pd
df = pd.read_csv('Brand-Radar-Innovacion-Topics-T1-2026-social.csv')
df['growth_pct'] = df['growth'].str.replace('+','').str.replace('%','').astype(float)
df['maturity_norm'] = df['maturity'] / 100  # Normalize to [0,1]
# Use maturity as proximityToAmenities proxy; growth as marketDemand signal
```

### For semantic-search

Use `maturity` and `growth_pct` to enrich `investmentPotential` scores. Map innovation topics to zone embeddings via `brandsMentioned` brand-zone associations.