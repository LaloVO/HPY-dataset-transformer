# Brand-Radar-Distribucion-Sentimiento-T1-2026-social

## Section 1: Metadata

| Field | Value |
|-------|-------|
| **Dataset ID** | Brand-Radar-Distribucion-Sentimiento-T1-2026-social |
| **Source Artifact** | Homepty-Brand-Radar-Social-Listening-T1-2026.html |
| **Domain** | social-brand-intelligence / sentiment |
| **Dataset Type** | Cross-sectional sentiment distribution |
| **Records** | 4 |
| **Features** | 6 |
| **Temporal Context** | T1 2026 (Ene-Mar 2026) |
| **Provenance** | Real (Brandwatch Consumer Research API) |
| **Target Models** | investment-analysis, property-valuation, rental-analysis |
| **Primary Model** | None (enrichment) |
| **is_real** | 1 for all rows |
| **Generated At** | 2026-05-11 |

### Column Description

| Column | Type | Description |
|--------|------|-------------|
| segment | string | Segment code (dev, proptech, banca, onavis) |
| segmentLabel | string | Human-readable segment name |
| pctPositive | integer | Percentage of positive sentiment mentions |
| pctNeutral | integer | Percentage of neutral sentiment mentions |
| pctNegative | integer | Percentage of negative sentiment mentions |
| is_real | integer | 1 = real observed data |

### Notes

- Percentages sum to 100 within each segment.
- ONAVIS segment has highest negative sentiment (32%), reflecting INFONAVIT's service reputation challenges.
- PropTech segment has highest positive sentiment (62%), reflecting market optimism around digital platforms.

### Model Enrichment Mapping

| Target Model | Enriches Feature | Method |
|-------------|-----------------|--------|
| investment-analysis | marketDemand | Segment sentiment distribution as demand confidence signal |
| property-valuation | zoneDensity / location | Proptech positive sentiment as zone development proxy |
| rental-analysis | demand (context) | Banca sentiment as financing availability signal |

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
| Completeness | 30% | 30/30 | All 6 columns present |
| Type Accuracy | 20% | 20/20 | All types correct (segment/segmentLabel=str, pct*=int, is_real=int) |
| Record Count | 20% | 18/20 | 4 segment rows — adequate for cross-sectional enrichment |
| No Leakage | 15% | 15/15 | is_real=1 for all rows; no future data |
| Filename Valid | 15% | 15/15 | No forbidden words; follows pattern |

### Warnings
- Only 4 records (one per segment) — cross-sectional enrichment only
- Percentages sum to 100 per segment row (verified: 58+26+16=100, 62+24+14=100, 42+32+26=100, 38+30+32=100)

### Null Check
- 0 null values across all 4 records × 6 columns

## Section 3: How to Use

### For investment-analysis

Use sentiment distribution ratios as segment-level demand indicators:

```python
import pandas as pd
df = pd.read_csv('Brand-Radar-Distribucion-Sentimiento-T1-2026-social.csv')
df['sentiment_ratio'] = df['pctPositive'] / (df['pctNegative'] + 1)  # Avoid div/0
# Higher ratio = stronger demand signal for that segment
```

### For property-valuation

PropTech positive sentiment (62%) can serve as a proxy for digital adoption and zone desirability.

### For rental-analysis

Banca segment sentiment (42% positive, 26% negative) reflects financing accessibility — correlate with rental demand.