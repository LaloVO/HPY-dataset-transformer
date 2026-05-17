# Brand-Radar-BPI-Ranking-T1-2026-social

## Section 1: Metadata

| Field | Value |
|-------|-------|
| **Dataset ID** | Brand-Radar-BPI-Ranking-T1-2026-social |
| **Source Artifact** | Homepty-Brand-Radar-Social-Listening-T1-2026.html |
| **Domain** | social-brand-intelligence |
| **Dataset Type** | Cross-sectional |
| **Records** | 10 |
| **Features** | 16 |
| **Temporal Context** | T1 2026 (Ene-Mar 2026), spark covers Oct 25-Mar 26 |
| **Provenance** | Real (Brandwatch Consumer Research API) |
| **Target Models** | investment-analysis, semantic-search, property-valuation |
| **Primary Model** | None (enrichment) |
| **is_real** | 1 for all rows |
| **Generated At** | 2026-05-11 |

### Column Description

| Column | Type | Description |
|--------|------|-------------|
| rank | integer | BPI ranking position (1-10) |
| brandName | string | Brand name |
| segment | string | Segment code (dev, proptech, banca, onavis) |
| segmentLabel | string | Human-readable segment name |
| bpi | float | Brand Power Index score (0-100) |
| shareOfVoice | float | Share of Voice percentage |
| sentimentNet | integer | Net sentiment score |
| innovationScore | float | Innovation score (0-10) |
| engagementRate | integer | Engagement rate |
| reach | integer | Reach index |
| sentimentPositive | integer | Positive sentiment percentage |
| sentimentNeutral | integer | Neutral sentiment percentage |
| sentimentNegative | integer | Negative sentiment percentage |
| deltaRank | string | Rank change vs prior period |
| bpiTrend_6m | string | Semicolon-separated BPI values for last 6 months |
| is_real | integer | 1 = real observed data |

### Methodology Notes

- BPI formula: `Score = 0.30×SoV + 0.25×Sentimiento_Neto + 0.20×Engagement_Rate + 0.15×Innovation_Mentions + 0.10×Reach`
- BPI scores are derived/synthetic composites; individual components are real observables.
- Yave has dual-category label "PropTech/Fintech" which may affect segment-level aggregations.

### Model Enrichment Mapping

| Target Model | Enriches Feature | Method |
|-------------|-----------------|--------|
| investment-analysis | marketDemand | SoV + engagement as demand proxy |
| investment-analysis | zoneAppreciation | Sentiment by zone as appreciation proxy |
| investment-analysis | proximityToAmenities | Innovation score as amenity proximity proxy |
| property-valuation | Location features | Zone sentiment as location quality signal |
| semantic-search | investmentPotential | BPI + innovation score as investment potential |
| semantic-search | locationScore | Zone sentiment as location scoring signal |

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
| Completeness | 30% | 30/30 | All 16 columns present |
| Type Accuracy | 20% | 18/20 | Numeric columns numeric; deltaRank and bpiTrend_6m are string by design |
| Record Count | 20% | 20/20 | 10 brands — sufficient for cross-sectional enrichment |
| No Leakage | 15% | 15/15 | is_real=1 for all rows; no future data |
| Filename Valid | 15% | 15/15 | No forbidden words; follows `[Content]-[Temporal]-[Domain]` pattern |

### Warnings
- `deltaRank` uses string format (e.g., "+3", "-1", "0"); requires parsing for numeric use
- `bpiTrend_6m` is semicolon-separated string; requires split+cast for time-series features
- Yave has dual segment label "PropTech/Fintech" — may affect segment-level aggregations

### Null Check
- 0 null values across all 10 records × 16 columns

## Section 3: How to Use

### For investment-analysis (XGBoost)

Join `bpi`, `shareOfVoice`, `sentimentNet` as macro enrichment variables. Normalize BPI to `[0,1]` to serve as `marketDemand` proxy. Use `innovationScore` / 10 as `proximityToAmenities` enrichment.

```python
import pandas as pd
bpi = pd.read_csv('Brand-Radar-BPI-Ranking-T1-2026-social.csv')
bpi['marketDemand'] = bpi['bpi'] / 100
bpi['proximityToAmenities'] = bpi['innovationScore'] / 10
```

### For semantic-search (Embeddings)

Use `sentimentNet`, `innovationScore`, and `bpi` as feature inputs for `investmentPotential` and `locationScore`. Segment-level aggregation enables brand-to-zone mapping.

### For property-valuation (Neural Network)

Join zone-level sentiment (from Brand-Radar-Zonas-Sentimiento dataset) to property features via `zoneName → metroArea` mapping. Sentiment can serve as a proxy for `zoneDensity` or location desirability signal.

### bpiTrend_6m Usage

The `bpiTrend_6m` column contains semicolon-separated BPI values for the 6-month spark. Parse with:

```python
bpi['bpiTrend_6m'] = bpi['bpiTrend_6m'].str.split(';').apply(lambda x: [float(v) for v in x])
# Result: [62, 68, 71, 78, 82, 87] for Vinte Viviendas
```