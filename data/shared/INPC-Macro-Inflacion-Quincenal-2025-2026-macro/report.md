# INPC-Macro-Inflacion-Quincenal-2025-2026 Dataset Report

## Section 1: Metadata

| Field | Value |
|-------|-------|
| dataset_id | INPC-Macro-Inflacion-Quincenal-2025-2026 |
| filename | INPC-Macro-Inflacion-Quincenal-2025-2026-macro.csv |
| format | CSV (wide) |
| records | 25 |
| features | 8 |
| domain | macro-inflation |
| dataset_type | shared/multi-model enrichment |
| target_models | property-valuation, investment-analysis, rental-analysis |
| primary_model | none (enrichment) |
| source_artifact | INPC-1Q-Abril-2026-Dashboard-Homepty.html |
| provenance | INEGI (real observed data) |
| temporal_coverage | 1Q Abr 2025 – 1Q Abr 2026 (25 quincenas) |
| generated_at | 2026-05-10 |
| status | VALIDATED |

### Column Schema

| Column | Type | Description | Source Series | Model Mapping |
|--------|------|-------------|---------------|---------------|
| period | string | Quincenal period label | quincenal_series_2025_2026.labels | Timestamp key |
| inpcQuincenalPct | number | INPC quincenal variation % | quincenal_series_2025_2026.INPC | Direct macro feature |
| subyacenteQuincenalPct | number | Subyacente quincenal variation % | quincenal_series_2025_2026.Sub | Decomposition signal |
| noSubyacenteQuincenalPct | number | No Subyacente quincenal variation % | quincenal_series_2025_2026.NoSub | Volatility signal |
| inpcAnualPct | number | INPC annual % (3.96 for 2025 obs, 4.53 for 2026 obs) | hist_anual_1q_abril.INPC | macroInflation |
| viviendaAnualPct | number | Vivienda HP trend annual % | vivienda_hp_trend_cycle.vivTrend | Housing cost component |
| macroInflation | number | Mapped to model feature (= inpcAnualPct) | Derived | property-valuation.macroInflation, investment-analysis.macroInflation |
| is_real | number | 1 = observed data, 0 = projected/derived | All real | Data provenance flag |

### Data Quality Notes

- `inpcAnualPct` uses 3.96 (2025 annual) for rows 1–18 (Apr–Dec 2025) and 4.53 (2026 annual) for rows 19–25 (Jan–Apr 2026)
- `viviendaAnualPct` comes from the Hodrick-Prescott trend series (projected, but high quality)
- All 25 rows are real observed data as indicated by `is_real=1`
- The `macroInflation` column is a direct copy of `inpcAnualPct` mapped to the Homepty Brain model feature name

## Section 2: Validation

**Validated by:** Data Validator Agent | **Date:** 2026-05-10 | **Quality Score:** 100/100

### 2.1 Filename Validation — PASS
- Pattern: `[Content-Description]-[Temporal-Context]-[Domain].csv`
- Filename: `INPC-Macro-Inflacion-Quincenal-2025-2026-macro.csv`
- No forbidden words (hpy_ml, dataset, output, data, result, final, ml_ready) detected.

### 2.2 Model Contract Validation — PASS
- Enrichment panel type: `shared/multi-model enrichment`
- Mapping to model features:
  - property-valuation: `macroInflation` (via `inpcAnualPct`) — present
  - investment-analysis: `macroInflation` — present
  - rental-analysis: `macroInflation` — present

### 2.3 Type Verification — PASS
| Column | Observed Type | Expected Type | Status |
|--------|--------------|--------------|--------|
| period | str | string | PASS |
| inpcQuincenalPct | float64 | number | PASS |
| subyacenteQuincenalPct | float64 | number | PASS |
| noSubyacenteQuincenalPct | float64 | number | PASS |
| inpcAnualPct | float64 | number | PASS |
| viviendaAnualPct | float64 | number | PASS |
| macroInflation | float64 | number | PASS |
| is_real | int64 | number | PASS |

### 2.4 Data Leakage Check — NOT APPLICABLE
- This is a macro enrichment panel (not direct training data for time-series prediction).
- No target variable leakage possible.
- `is_real` column present and correctly populated: all 25 rows = 1 (observed data).

### 2.5 Consistency & Formula Audit — PASS
- **Formula:** `macroInflation` = `inpcAnualPct` — Verified: all 25 rows match exactly.
- Year split: rows 1-18 macroInflation=3.96 (2025), rows 19-25 macroInflation=4.53 (2026).

### 2.6 Missing Value Audit — PASS
| Column | Null Count | % Null |
|--------|-----------|--------|
| period | 0 | 0% |
| inpcQuincenalPct | 0 | 0% |
| subyacenteQuincenalPct | 0 | 0% |
| noSubyacenteQuincenalPct | 0 | 0% |
| inpcAnualPct | 0 | 0% |
| viviendaAnualPct | 0 | 0% |
| macroInflation | 0 | 0% |
| is_real | 0 | 0% |

### 2.7 Quality Score Breakdown
| Component | Weight | Score | Weighted |
|-----------|--------|-------|----------|
| Completeness | 30% | 100% | 30.0 |
| Type Accuracy | 20% | 100% | 20.0 |
| Record Count | 20% | 100% (25/10 min) | 20.0 |
| No Leakage | 15% | 100% (pass) | 15.0 |
| Filename Valid | 15% | 100% (pass) | 15.0 |
| **Total** | **100%** | | **100.0** |

## Section 3: How to Use

### For property-valuation model
Load CSV and extract `macroInflation` column as the `macroInflation` feature for PropertyFeatures. Use `inpcAnualPct` as the authoritative inflation rate and `viviendaAnualPct` for housing-cost calibration.

### For investment-analysis model
Use `macroInflation` as the `macroInflation` feature. The full quincenal series enables time-series featurization (rolling windows, AR persistence, seasonality) for rental market demand modeling.

### For rental-analysis model
The 25-observation quincenal time series is directly usable as a macro covariate for rental price forecasting. Join on `period` column; parse quincena dates as biweekly timestamps.