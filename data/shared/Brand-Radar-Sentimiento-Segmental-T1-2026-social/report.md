# Brand-Radar-Sentimiento-Segmental-T1-2026-social

## Section 1: Metadata

| Field | Value |
|-------|-------|
| **Dataset ID** | Brand-Radar-Sentimiento-Segmental-T1-2026-social |
| **Source Artifact** | Homepty-Brand-Radar-Social-Listening-T1-2026.html |
| **Domain** | social-brand-intelligence |
| **Dataset Type** | Wide time-series |
| **Records** | 6 |
| **Features** | 6 |
| **Temporal Context** | Oct 25 - Mar 26 (monthly) |
| **Provenance** | Real (Brandwatch Consumer Research API) |
| **Target Models** | investment-analysis, property-valuation, rental-analysis |
| **Primary Model** | None (enrichment) |
| **is_real** | 1 for all rows |
| **Generated At** | 2026-05-11 |

### Column Description

| Column | Type | Description |
|--------|------|-------------|
| period | string | Month label (Oct 25 - Mar 26) |
| sent_desarrolladores | integer | Net sentiment for Desarrolladores segment |
| sent_proptech | integer | Net sentiment for PropTech segment |
| sent_banca | integer | Net sentiment for Banca segment |
| sent_onavis | integer | Net sentiment for ONAVIS segment (negative values = net negative) |
| is_real | integer | 1 = real observed data |

### Notes

- ONAVIS segment has negative sentiment values for Oct 25 (-5), Nov 25 (-8), Dic 25 (-3), indicating net negative sentiment. First positive month: Ene 26 (+5).
- Wide format: each row = 1 month, columns = segment sentiment scores.
- No data for Jan 2025-Sep 2025 (GAP-001 from extraction report).

### Model Enrichment Mapping

| Target Model | Enriches Feature | Method |
|-------------|-----------------|--------|
| investment-analysis | marketDemand | Segment sentiment trend as demand indicator |
| property-valuation | zoneDensity | Sentiment by segment as market health signal |
| rental-analysis | demand (time-series) | Temporal sentiment changes as rental demand proxy |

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
| Type Accuracy | 20% | 20/20 | period (str), sent_* columns (int), is_real (int) — all correct |
| Record Count | 20% | 18/20 | 6 monthly rows (Oct 25-Mar 26) — adequate for time-series enrichment |
| No Leakage | 15% | 15/15 | is_real=1 for all rows; chronological order; no future data |
| Filename Valid | 15% | 15/15 | No forbidden words; follows pattern |

### Warnings
- ONAVIS segment has negative sentiment values for Oct 25 (-5), Nov 25 (-8), Dic 25 (-3) — correct, reflects net negative sentiment
- No data for Jan 2025-Sep 2025 (GAP-001 from extraction report)
- Only 6 records — adequate for trend enrichment but below comfortable minimum for standalone time-series modeling

### Null Check
- 0 null values across all 6 records × 6 columns

## Section 3: How to Use

### For investment-analysis

Compute sentiment deltas between months to derive trend features:

```python
import pandas as pd
df = pd.read_csv('Brand-Radar-Sentimiento-Segmental-T1-2026-social.csv')
df['sent_dev_delta'] = df['sent_desarrolladores'].diff()
df['sent_proptech_delta'] = df['sent_proptech'].diff()
# Use deltas as marketDemand enrichment signals
```

### For rental-analysis

Use `sent_desarrolladores` and `sent_proptech` as temporal features for rental demand modeling. Normalize to `[0,1]` range for model input.

### For property-valuation

Aggregate latest-month sentiment values as static enrichment features for zone-level property scoring.