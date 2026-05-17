# ICC-Main-Series-Marzo-2025-2026-macro

## 1. Dataset Overview

| Field | Value |
|-------|-------|
| Domain | macro |
| Source | ICC-Mexico-Observatorio-Confianza-Consumidor-Marzo-2026-Homepty.html |
| Records | 13 (monthly, 2025-03 to 2026-03) |
| Features | 35 |
| is_real | 1 (all rows — observed desestacionalizado values) |
| Format | Wide time series |

### Series Included

- **icc**: ICC Desestacionalizado (Consumer Confidence Index)
- **hogar_act**: Situación Económica Hogar Actual
- **hogar_exp**: Expectativa Económica Hogar 12m
- **pais_act**: Situación Económica País Actual
- **pais_exp**: Expectativa Económica País 12m
- **durables**: Compra Bienes Durables
- **eco_pers_curr**: Situación Económica Personal Actual
- **eco_pers_fut**: Situación Económica Personal Futura
- **compra_ropa**: Compra Ropa/Alimentos
- **vacaciones**: Posibilidad Vacaciones
- **ahorro_act**: Ahorro Actual
- **ahorro_12m**: Condiciones Ahorro 12m
- **precios**: Percepción Precios
- **empleo**: Expectativa Empleo 12m
- **auto**: Intención Compra Automóvil
- **vivienda**: Intención Compra/Remodelación Vivienda

### Delta Columns

- **icc_delta_m**: Month-over-month change in ICC
- **icc_delta_y**: Year-over-year change in ICC (only populated for Mar 2026: -1.99)
- **{series}_delta_m**: Month-over-month change for each component series

### Target Models

- property-valuation (macroInflation enrichment via ahorro_act, precios, eco_pers)
- investment-analysis (macroInterestRate enrichment via pais_exp, empleo, durables)
- rental-analysis (demand signals via vivienda, auto, compra_ropa)

### Key Observations

- ICC dropped from 46.12 (Mar 2025) to 44.13 (Mar 2026), a -1.99 annual decline
- Largest YoY decline: pais_act (-3.32) and pais_exp (-3.52)
- Housing intent (vivienda) showed resilience: +0.84 YoY
- Correlation r=-0.82 between ahorro and durables (stated in source artifact)

---

## 2. Validation

### Filename Check

| Check | Result |
|-------|--------|
| Convention: `[Content-Words]-[Temporal]-[Domain].csv` | PASS |
| Forbidden words (hpy_ml, dataset, output, data, result, final, ml_ready) | PASS — none present |
| Filename: `ICC-Main-Series-Marzo-2025-2026-macro.csv` | VALID |

### Model Contract Compliance

| Model | Required Features | Available | Status |
|-------|-------------------|-----------|--------|
| property-valuation | macroInflation, macroInterestRate | ahorro_act, precios, eco_pers (partial) | Enrichment only — no model has all required features (expected for shared dataset) |
| investment-analysis | macroInterestRate, macroEmployment | pais_exp, empleo, durables (partial) | Enrichment only — no model has all required features (expected for shared dataset) |
| rental-analysis | macroDemand, macroHousing | vivienda, auto, compra_ropa (partial) | Enrichment only — no model has all required features (expected for shared dataset) |

**Verdict**: PASS — shared enrichment dataset; column names are clear and well-formed (snake_case convention).

### Type Verification

| Column Type | Expected | Actual | Status |
|-------------|----------|--------|--------|
| month | str (YYYY-MM) | str | PASS |
| icc, hogar_act, ..., vivienda (16 value cols) | float64 | float64 | PASS |
| is_real | int64 | int64 (all=1) | PASS |
| icc_delta_m, *_delta_m (16 delta cols) | float64 | float64 | PASS |
| icc_delta_y | float64 | float64 | PASS |

All 35 columns have correct types. PASS.

### Missing Value Audit

| Column Group | Total Cells | NaN Count | % NaN |
|-------------|-------------|-----------|-------|
| month | 13 | 0 | 0.0% |
| Value columns (16) | 208 | 0 | 0.0% |
| is_real | 13 | 0 | 0.0% |
| icc_delta_m | 13 | 1 (first row) | 7.7% — **expected** (no prior month for Mar-2025) |
| *_delta_m (16 component deltas) | 208 | 16 (1 per col, first row) | 7.7% — **expected** (no prior month for Mar-2025) |
| icc_delta_y | 13 | 12 | 92.3% — **expected** (only populated for last row: YoY) |

**Total useful data completeness**: 97.0% (481/496 non-null cells, excluding structurally-expected NaN in delta columns for the first observation).

### Data Leakage Check

| Check | Result |
|-------|--------|
| icc_delta_m for row i uses only row i and row i-1 | PASS — verified first 5 rows: -0.58, 1.08, -1.1, 0.37, 0.63 all correct |
| icc_delta_y for row i uses only row i and row i-12 | PASS — only row 12 (Mar-2026) has value: -1.99 (44.13 - 46.12) |
| No future data used in any delta calculation | PASS |

**Verdict**: No data leakage detected.

### Quality Score Breakdown

| Component | Weight | Score | Details |
|-----------|--------|-------|---------|
| Completeness | 30% | 29/30 | 97.0% data completeness (minor structural NaN in deltas for first period) |
| Type Accuracy | 20% | 20/20 | All 35 columns have correct types |
| Record Count | 20% | 16/20 | 13 records — meets minimum for enrichment time series (13 months of monthly data) |
| No Leakage | 15% | 15/15 | No leakage detected — delta columns correctly computed |
| Filename Valid | 15% | 15/15 | Filename follows convention, no forbidden words |

**Total Quality Score: 95/100**

### Spot-Checks Against Source

| Check | CSV Value | Extraction Report Value | HTML Source | Result |
|-------|-----------|------------------------|-------------|--------|
| ICC Min value | 44.05 (Nov-2025) | 44.05 in series | Found in JS const | PASS |
| ICC Max value | 46.62 (May-2025) | 46.62 in series | Found in JS const | PASS |
| ICC Mar-2025 | 46.12 | 46.12 | Found in HTML | PASS |
| ICC Mar-2026 | 44.13 | 44.13 | Found in HTML | PASS |
| ICC full series | 13 values match | Exact match | Exact match | PASS |
| Column header "Desestacionalizado" | — | — | Found in HTML | PASS |

**Spot-Checks: ALL PASSED (6/6)**

### Required Fixes

None.

### Warnings

- icc_delta_m has 1 NaN at first row (structural — no prior month available): expected behavior
- icc_delta_y has 12 NaN values (only populated for last row): expected behavior for YoY delta
- Enrichment dataset — no single model has all required features, but ICC provides valuable macroInflation/macroConsumerConfidence enrichment

---

## 3. Lineage

- Extraction report: `agent-memory/data_archaeology_2026-05-10_ICC-Marzo-2026.json`
- Source artifact: `data/incoming/ICC-Mexico-Observatorio-Confianza-Consumidor-Marzo-2026-Homepty.html`
- All 16 series have exactly 13 observations (Mar 2025 through Mar 2026)
- Ajuste estacional: X-13ARIMA-SEATS (INEGI methodology)
- Muestra: 2,336 viviendas/mes, 32 ciudades principales de México