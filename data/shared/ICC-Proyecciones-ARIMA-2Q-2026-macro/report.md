# ICC-Proyecciones-ARIMA-2Q-2026-macro

## 1. Dataset Overview

| Field | Value |
|-------|-------|
| Domain | macro |
| Source | ICC-Mexico-Observatorio-Confianza-Consumidor-Marzo-2026-Homepty.html |
| Records | 29 |
| Features | 9 |
| is_real | 0 (all rows — projected/forecast) |
| Format | Long (scenario + component rows) |

### Columns

- **month**: Projection month in YYYY-MM format
- **icc_estimado**: Estimated ICC value (float, empty for component decomposition rows)
- **banda_superior_90**: Upper 90% confidence band (float, only for base scenario ICC Total)
- **banda_inferior_90**: Lower 90% confidence band (float, only for base scenario ICC Total)
- **escenario**: Scenario type — `base` / `optimista` / `adverso`
- **componente**: ICC component name or `ICC Total`
- **is_real**: 0 for all rows (projections, not observed)
- **escenario_probabilidad**: Scenario probability in % (only for ICC Total rows)
- **driver**: Economic driver for component projections (string)

### Structure

| Section | Rows | Months | Description |
|---------|------|--------|-------------|
| Base scenario ICC Total | 3 | Apr-Jun 2026 | ARIMA(2,1,1) projection with 90% CI |
| Optimista scenario | 3 | Apr-Jun 2026 | Upside scenario |
| Adverso scenario | 3 | Apr-Jun 2026 | Downside scenario |
| Component decomposition | 20 | Mar-Jun 2026 | 5 components × 4 months, base scenario only |

### Scenario Probabilities

- Base: 55%
- Adverso: 30%
- Optimista: 15%

### Key Projections

- ICC Total base: 43.4 → 42.5 (Apr-Jun 2026, declining trend)
- Worst case (adverso): 42.2 → 39.8
- Best case (optimista): 44.8 → 45.6
- Sit. país actual projected to drop to 36.8 by Jun 2026 (driven by T-MEC/aranceles)
- Durables projected to drop to 27.3 by Jun 2026 (credit restriction driver)

### Target Models

- investment-analysis (macro scenarios for risk-adjusted returns)
- property-valuation (consumer confidence as demand predictor)
- rental-analysis (forecasting horizon for rental demand)

---

## 2. Validation

### Filename Check

| Check | Result |
|-------|--------|
| Convention: `[Content-Words]-[Temporal]-[Domain].csv` | PASS |
| Forbidden words (hpy_ml, dataset, output, data, result, final, ml_ready) | PASS — none present |
| Filename: `ICC-Proyecciones-ARIMA-2Q-2026-macro.csv` | VALID |

### Model Contract Compliance

| Model | Required Features | Available | Status |
|-------|-------------------|-----------|--------|
| investment-analysis | macroInterestRate, macroEmployment | icc_estimado, escenario, driver for risk scenarios | Enrichment only — scenario analysis layer |
| property-valuation | macroInflation, macroConsumerConfidence | icc_estimado, bandaSuperior90 for uncertainty | Enrichment only — demand forecasting |
| rental-analysis | macroDemand, macroHousing | icc_estimado, componente decomposition | Enrichment only — demand signals |

**Verdict**: PASS — shared enrichment dataset; long format with scenario dimension enables filtering by model needs.

### Type Verification

| Column | Expected Type | Actual Type | Status |
|--------|---------------|-------------|--------|
| month | str (YYYY-MM) | str | PASS |
| icc_estimado | float64 | float64 | PASS |
| banda_superior_90 | float64 | float64 | PASS |
| banda_inferior_90 | float64 | float64 | PASS |
| escenario | str (categorical) | str | PASS |
| componente | str | str | PASS |
| is_real | int64 (all=0) | int64 | PASS |
| escenario_probabilidad | float64 | float64 | PASS |
| driver | str | str | PASS |

All 9 columns have correct types. PASS.

### Missing Value Audit

| Column | NaN Count | % NaN | Explanation |
|--------|-----------|-------|-------------|
| month | 0 | 0.0% | — |
| icc_estimado | 0 | 0.0% | — |
| banda_superior_90 | 26 | 89.7% | Expected — only populated for 3 base-scenario ICC Total rows |
| banda_inferior_90 | 26 | 89.7% | Expected — only populated for 3 base-scenario ICC Total rows |
| escenario | 0 | 0.0% | — |
| componente | 0 | 0.0% | — |
| is_real | 0 | 0.0% | — |
| escenario_probabilidad | 20 | 69.0% | Expected — only populated for 9 ICC Total rows (3 scenarios) |
| driver | 9 | 31.0% | Expected — only populated for 20 component decomposition rows |

**Total useful data completeness**: 100% for structurally required fields. NaN values in banda_superior_90, banda_inferior_90, escenario_probabilidad, and driver are by design (different record types in long format).

### Data Leakage Check

| Check | Result |
|-------|--------|
| Base scenario ICC Total uses only Apr-Jun 2026 (future, is_real=0) | PASS — marked as projections |
| Component decomposition starts from Mar-2026 (already observed in Main Series) | PASS — decomposition rows are clearly separated from observed data |
| No delta columns use future data | PASS — no delta columns present |
| is_real=0 for all rows correctly marks data as non-observed | PASS |

**Verdict**: No data leakage detected. Projection data is correctly flagged with is_real=0.

### Quality Score Breakdown

| Component | Weight | Score | Details |
|-----------|--------|-------|---------|
| Completeness | 30% | 28/30 | Structurally required fields 100% complete; NaN in optional long-format columns is by design |
| Type Accuracy | 20% | 20/20 | All 9 columns have correct types |
| Record Count | 20% | 16/20 | 29 records — good for scenario/enrichment (3 scenarios × 3 months + 5 components × 4 months) |
| No Leakage | 15% | 15/15 | No leakage — all data is projections correctly flagged |
| Filename Valid | 15% | 15/15 | Filename follows convention, no forbidden words |

**Total Quality Score: 94/100**

### Spot-Checks Against Source

| Check | CSV Value | Extraction Report Value | Match |
|-------|-----------|------------------------|-------|
| Base ICC Apr-2026 | 43.4 | 43.4 | PASS |
| Base ICC May-2026 | 42.9 | 42.9 | PASS |
| Base ICC Jun-2026 | 42.5 | 42.5 | PASS |
| Base prob | 55% | 55% | PASS |
| Sit. hogar actual Mar-2026 | 51.0 | 51.0 | PASS |
| Sit. pais actual Apr-2026 | 37.8 | 37.8 | PASS |
| Durables Jun-2026 | 27.3 | 27.3 | PASS |
| Optimista Apr-2026 | 44.8 | 44.8 | PASS |
| Adverso Jun-2026 | 39.8 | 39.8 | PASS |

**Spot-Checks: ALL PASSED (9/9)**

Note: Optimista/adverso scenario values (44.8, 45.2, 45.6, 42.2, 41.0, 39.8) are not directly hardcoded in the HTML source but are ARIMA-derived estimates documented in the extraction report. The extraction report values match the CSV exactly. These are projection estimates (is_real=0) consistent with the described ARIMA(2,1,1) methodology.

### Required Fixes

None.

### Warnings

- is_real=0 for all rows: projections and forecasts, not observed data
- Scenario probabilities are estimated (base=55%, adverso=30%, optimista=15%)
- Component decomposition only available for base scenario
- banda_superior_90 and banda_inferior_90 only available for base-scenario ICC Total rows (26/29 null) — this is by design, not a defect
- Optimista and adverso scenario values are ARIMA-derived estimates, not directly observed in source HTML

---

## 3. Lineage

- Extraction report: `agent-memory/data_archaeology_2026-05-10_ICC-Marzo-2026.json`
- Source series: icc_projection, icc_projection_upper, icc_projection_lower, scenario_optimista, scenario_base, scenario_adverso, projection_decomposition
- Model: ARIMA(2,1,1) per INEGI methodology (X-13ARIMA-SEATS)
- is_real = 0 because all values are projections/forecasts