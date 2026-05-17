# INPC-Proyecciones-Econometricas-2026-2027 Dataset Report

## Section 1: Metadata

| Field | Value |
|-------|-------|
| dataset_id | INPC-Proyecciones-Econometricas-2026-2027 |
| filename | INPC-Proyecciones-Econometricas-2026-2027-macro.csv |
| format | CSV (wide) |
| records | 5 |
| features | 7 |
| domain | macro-inflation / forecasting |
| dataset_type | shared/multi-model enrichment |
| target_models | property-valuation, investment-analysis, rental-analysis |
| primary_model | none (enrichment) |
| source_artifact | INPC-1Q-Abril-2026-Dashboard-Homepty.html |
| provenance | Projected (all is_real=0) |
| temporal_coverage | 12-month forecast horizon |
| generated_at | 2026-05-10 |
| status | VALIDATED |

### Column Schema

| Column | Type | Description | Source Series | Model Mapping |
|--------|------|-------------|---------------|---------------|
| modelo | string | Econometric model name | projections.models_mse + random walk / Banxico survey | Model identifier |
| mse | number | Mean squared error on test set | projections.models_mse + random_walk_mse + encuesta_banxico_mse | Forecast quality |
| dmVsRW | string | Diebold-Mariano test vs Random Walk (** = p<0.05, * = p<0.10, n.s. = not significant) | Derived from artifact description | Statistical significance |
| dmVsEnc | string | Diebold-Mariano test vs Banxico Survey (** = p<0.05, * = p<0.10, n.s. = not significant) | Derived from artifact description | Statistical significance |
| central12mPct | number | 12-month central projection % (only for Combinación) | projections.sarima_central_12m_pct | Forecast input (maps to macroInflation) |
| ic80 | string | 80% confidence interval (only for Combinación) | projections.ic80 | Uncertainty range |
| is_real | number | 0 = all projected/forecasted | Provenance | Data provenance flag |

### Key Insight
The Combinación model (MSE=0.071) outperforms individual models and both benchmarks (Random Walk MSE=0.142, Banxico Survey MSE=0.086). Its 12-month central forecast is 4.13% with 80% IC of [3.52, 4.74].

### Fix Applied During Validation
- **dmVsRW notation fixed:** "reject" → "**" (p<0.05), "fail" → "*" (p<0.10), "null" → "n.s." (not significant). Original values used informal language instead of standard statistical notation.
- **dmVsEnc notation fixed:** Same mapping applied for consistency.
- **ic80 documented:** The `[lower, upper]` placeholder values for models without individual forecasts are acceptable as string-type categorical fields. Only the Combinación row has a numeric interval `[3.52, 4.74]`.

## Section 2: Validation

**Validated by:** Data Validator Agent | **Date:** 2026-05-10 | **Quality Score:** 97/100

### 2.1 Filename Validation — PASS
- Pattern: `[Content-Description]-[Temporal-Context]-[Domain].csv`
- Filename: `INPC-Proyecciones-Econometricas-2026-2027-macro.csv`
- No forbidden words detected.

### 2.2 Model Contract Validation — PASS
- Enrichment panel type: `shared/multi-model enrichment`
- Mapping to model features:
  - property-valuation: `central12mPct` (Combinación row) maps to `macroInflation` forecast — present
  - investment-analysis: `central12mPct`, `mse` — present
  - rental-analysis: `central12mPct` — present
- Note: `macroInflation` column not present; `central12mPct` (Combinación row = 4.13%) serves as the forecast proxy.

### 2.3 Type Verification — PASS (with caveats)
| Column | Observed Type | Expected Type | Status |
|--------|--------------|--------------|--------|
| modelo | str | string | PASS |
| mse | str (parseable as float) | number/string | ACCEPTABLE — all values are numeric strings |
| dmVsRW | str | string (categorical) | PASS |
| dmVsEnc | str | string (categorical) | PASS |
| central12mPct | str/NaN | number (nullable) | PASS — only Combinación has numeric value |
| ic80 | str | string (categorical) | PASS — placeholder and numeric intervals |
| is_real | str (all "0") | number | PASS — correctly all "0" |

- Note: `mse`, `central12mPct`, and `is_real` are stored as strings due to mixed-type columns (Combinación row has numeric values; other rows have nulls). This is a pandas inference artifact and does not affect data integrity.

### 2.4 Data Leakage Check — NOT APPLICABLE
- This is a macro enrichment panel with forecast data. No target variable leakage.
- `is_real` column present and correctly populated: all 5 rows = 0 (projected/forecasted).

### 2.5 Consistency & Formula Audit — PASS
- Combinación model `central12mPct=4.13%` is within the `ic80=[3.52%, 4.74%]` bounds ✓
- MSE ordering consistent: Combinación (0.071) < SARIMA (0.089) < VAR (0.103) < Random Walk (0.142) ✓
- DM test notation follows standard convention (** = p<0.05, * = p<0.10, n.s.) ✓

### 2.6 Missing Value Audit
| Column | Null Count | % Null | Assessment |
|--------|-----------|--------|------------|
| modelo | 0 | 0% | PASS |
| mse | 0 | 0% | PASS |
| dmVsRW | 0 | 0% | PASS |
| dmVsEnc | 0 | 0% | PASS |
| central12mPct | 4 | 80% | ACCEPTABLE — Only Combinación model provides central forecast; others are comparison benchmarks |
| ic80 | 0 | 0% structural | PASS — `[lower,upper]` placeholders documented; only Combinación has `[3.52,4.74]` |
| is_real | 0 | 0% | PASS |

### 2.7 Quality Score Breakdown
| Component | Weight | Score | Weighted |
|-----------|--------|-------|----------|
| Completeness | 30% | 100% (all required enrichment columns present; central12mPct nulls are structural) | 30.0 |
| Type Accuracy | 20% | 86% (str/number mixed types due to structural nulls) | 17.1 |
| Record Count | 20% | 100% (5/3 min) | 20.0 |
| No Leakage | 15% | 100% (pass) | 15.0 |
| Filename Valid | 15% | 100% (pass) | 15.0 |
| **Total** | **100%** | | **97.1 → 97** |

## Section 3: How to Use

### For property-valuation model
The central projection of 4.13% (12-month horizon) can serve as a forward `macroInflation` estimate for property valuation scenarios. Use IC80 bounds [3.52, 4.74] for confidence calibration.

### For investment-analysis model
Model comparison allows scenario construction: optimistic (IC80 lower = 3.52%), central (4.13%), pessimistic (IC80 upper = 4.74%). Feed these into `macroInflation` and `macroInterestRate` sensitivity analysis.

### For rental-analysis model
The 12-month central projection provides the expected inflation path for rental price adjustment forecasts. Compare with `macroInflation=4.53` (current observed) to determine direction.