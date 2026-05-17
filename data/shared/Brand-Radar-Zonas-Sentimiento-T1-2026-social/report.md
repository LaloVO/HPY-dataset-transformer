# Brand-Radar-Zonas-Sentimiento-T1-2026-social

## Section 1: Metadata

| Field | Value |
|-------|-------|
| **Dataset ID** | Brand-Radar-Zonas-Sentimiento-T1-2026-social |
| **Source Artifact** | Homepty-Brand-Radar-Social-Listening-T1-2026.html |
| **Domain** | social-brand-intelligence / spatial |
| **Dataset Type** | Cross-sectional zonal |
| **Records** | 10 |
| **Features** | 7 |
| **Temporal Context** | T1 2026 (Ene-Mar 2026) |
| **Provenance** | Real (Brandwatch Consumer Research API) |
| **Target Models** | property-valuation, investment-analysis, semantic-search, rental-analysis |
| **Primary Model** | None (enrichment) |
| **is_real** | 1 for all rows |
| **Generated At** | 2026-05-11 |

### Column Description

| Column | Type | Description |
|--------|------|-------------|
| zoneName | string | Metropolitan zone name with neighborhoods |
| metroArea | string | Metropolitan area (ZM) designation |
| sentimentNet | integer | Net sentiment score for the zone |
| mentions | string | Mention volume with K suffix (e.g., "412K") |
| volumeK | integer | Numeric mention volume in thousands |
| trend | string | Trend direction (up, flat, down) |
| is_real | integer | 1 = real observed data |

### Notes

- `mentions` uses "K" suffix (e.g., "412K") for display; `volumeK` provides raw numeric value in thousands.
- Zone names follow SUN/CONAPO 2020 metropolitan zone classification.
- Spatial join at AGEB/ZM level available for geographic enrichment.

### Model Enrichment Mapping

| Target Model | Enriches Feature | Method |
|-------------|-----------------|--------|
| property-valuation | avgIncomeZone, zoneDensity | Sentiment as zone desirability proxy |
| investment-analysis | zoneAppreciation | Trend (up/flat/down) + sentiment as appreciation signal |
| semantic-search | locationScore, investmentPotential | Sentiment + volume as location scoring input |
| rental-analysis | demand (context) | Volume + sentiment as rental market context |

## Section 2: Validation

**Validated:** 2026-05-11 | **Quality Score:** 98 | **Status:** ML-READY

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
| Type Accuracy | 20% | 18/20 | `mentions` has "K" suffix (412K); `trend` is categorical string — both documented |
| Record Count | 20% | 20/20 | 10 metropolitan zones — sufficient for spatial enrichment |
| No Leakage | 15% | 15/15 | is_real=1 for all rows; no future data |
| Filename Valid | 15% | 15/15 | No forbidden words; follows pattern |

### Warnings
- `mentions` uses "K" suffix for display; `volumeK` provides raw numeric value
- Zone names follow SUN/CONAPO 2020 metropolitan zone classification
- CDMX zone has highest mentions (412K) and high net sentiment (52) — consistent with source HTML

### Null Check
- 0 null values across all 10 records × 7 columns

## Section 3: How to Use

### For property-valuation

Map `zoneName` to property zones and use `sentimentNet` as a location quality feature:

```python
import pandas as pd
zones = pd.read_csv('Brand-Radar-Zonas-Sentimiento-T1-2026-social.csv')
zone_lookup = zones.set_index('zoneName')['sentimentNet'].to_dict()
# Map to properties via zoneName
```

### For investment-analysis

Encode `trend` as numeric: up=1, flat=0, down=-1. Use as `zoneAppreciation` enrichment:

```python
zones['trend_numeric'] = zones['trend'].map({'up': 1, 'flat': 0, 'down': -1})
zones['zoneAppreciation'] = zones['sentimentNet'] / 100  # Normalize to [-1, 1]
```

### For rental-analysis

Use `volumeK` as a demand/supply signal and `sentimentNet` as market sentiment normalization for rental pricing models.

### For semantic-search

Combine `sentimentNet` and `volumeK` to compute `locationScore` and `investmentPotential` for zone embeddings.