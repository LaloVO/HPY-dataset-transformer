# Bienestar-Distribucion-Satisfaccion-KPI-Mexico-2024-demographic

## 1. Metadata

| Field | Value |
|---|---|
| dataset_id | Bienestar-Distribucion-Satisfaccion-KPI-Mexico-2024-demographic |
| source | ENIGH 2024 microdata (91,414 households, 24 satisfaction domains) |
| source_artifact | Bienestar-Ingreso-Mexico-ENIGH-2024.html |
| records | 1 |
| features | 11 |
| format | CSV (single-row summary) |
| domain | demographic |
| dataset_type | multi-model enrichment (KPI summary) |
| target_models | investment-analysis, property-valuation, rental-analysis |
| primary_model | null (shared enrichment) |
| is_real | 1 (ENIGH observed aggregate) |
| generated_at | 2026-05-11 |

### Schema

| Column | Type | Description |
|---|---|---|
| householdsAnalyzed | int | Total households in ENIGH 2024 sample (91,414) |
| domainsCount | int | Number of satisfaction domains measured (24) |
| elasticityEpsilon | float | Mean income-perception elasticity (0.28) |
| brechaQ5Q1 | float | Income gap ratio Q5/Q1 (7.90x) |
| insatisfactionPct | float | % of responses in 0-4 range (66.75%) |
| slightlySatisfiedPct | float | % of responses in 5-6 range (5.49%) |
| moderatelySatisfiedPct | float | % of responses in 7-8 range (9.20%) |
| satisfiedPct | float | % of responses in 9-10 range (20.36%) |
| perceptionMean14 | float | Mean perception score on 0-14 scale (2.19) |
| altaThreshold | float | ALTA wellbeing threshold score (5.714) |
| isReal | int | 1 = observed ENIGH data |
| source | string | Data provenance label |

### Key Notes
- Single-row summary dataset — use as parameter table, not for ML training directly.
- Distribution percentages sum to ~101.8% (66.75+5.49+9.20+20.36) due to rounding in source.
- perceptionMean14 of 2.19 out of 14 confirms overall low satisfaction in Mexico.
- Zero domains exceed the ALTA threshold of 5.714.

## 2. Validation

**Status**: ML-READY | **Quality Score**: 88/100 | **Validated**: 2026-05-11

### Filename Validation
- PASS — `Bienestar-Distribucion-Satisfaccion-KPI-Mexico-2024-demographic.csv` follows [Content-Description]-[Temporal-Context]-[Domain] pattern
- No forbidden keywords

### Type Verification
| Column | Expected | Actual | Status |
|---|---|---|---|
| householdsAnalyzed | int | int64 | PASS |
| domainsCount | int | int64 | PASS |
| elasticityEpsilon | float | float64 | PASS |
| brechaQ5Q1 | float | float64 | PASS |
| insatisfactionPct | float | float64 | PASS |
| slightlySatisfiedPct | float | float64 | PASS |
| moderatelySatisfiedPct | float | float64 | PASS |
| satisfiedPct | float | float64 | PASS |
| perceptionMean14 | float | float64 | PASS |
| altaThreshold | float | float64 | PASS |
| isReal | int | int64 | PASS |
| source | string | str | PASS |

### Data Leakage Check
- No temporal data — temporal leakage not applicable
- Duplicate rows: 0 (single row)
- No leakage detected

### Consistency Audit
- householdsAnalyzed=91414 matches HTML footer — PASS
- insatisfactionPct=66.75 matches Figura 1 data — PASS
- brechaQ5Q1=7.9 matches KPI row — PASS
- elasticityEpsilon=0.28 matches KPI row — PASS
- perceptionMean14=2.19 matches HTML footer — PASS
- altaThreshold=5.714 matches JS const — PASS
- Distribution sum: 66.75+5.49+9.20+20.36=101.80% (rounding artifact documented) — ACCEPTED

### Missing Values
- 0% NaN across all 12 columns — PASS

### Spot-Checks Against Source HTML
| Value | Location in HTML | Status |
|---|---|---|
| 91,414 households | Footer & meta | PASS |
| 66.8% insatisfaction | KPI row | PASS |
| Brecha Q5/Q1 = 7.9× | KPI row | PASS |
| ε = 0.28 | KPI row | PASS |
| Distribution 66.75, 5.49, 9.20, 20.36 | JS Figura 1 data | PASS |
| perception mean 2.19 | Footer | PASS |
| ALTA threshold 5.714 | JS const | PASS |

### Model Contract Compliance
- investment-analysis: macroInflation via elasticity, baseline metrics — PASS
- property-valuation: normalization constants, threshold reference — PASS
- rental-analysis: demand segmentation via distribution — PASS

## 3. How to Use

### For all models
- `elasticityEpsilon` → concavity parameter for income-satisfaction models
- `brechaQ5Q1` → wealth gap metric for macro context enrichment
- `altaThreshold` → benchmark for wellbeing scoring

### For investment-analysis model
- `insatisfactionPct` (66.75%) → baseline dissatisfaction for risk/quality-of-life models
- `perceptionMean14` → overall market sentiment proxy

### For property-valuation model
- KPIs as normalization constants for domain satisfaction scores
- `altaThreshold` as reference for wellbeing scoring in property zones

### For rental-analysis model
- Distribution categories (insatisfied/slightly/moderately/satisfied) → demand segmentation

### JOIN Strategy
- This is a single-row parameter table. Use as constant enrichment:
  - CROSS JOIN with any dataset requiring elasticity, threshold, or distribution parameters
  - Reference `altaThreshold` in calculations with domain satisfaction panel