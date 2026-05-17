# EMOE-Delta-Mensual-Sectorial-Mar-2026-macro — Dataset Report

## 1. Metadata

| Field | Value |
|-------|-------|
| Dataset ID | EMOE-Delta-Mensual-Sectorial-Mar-2026-macro |
| Source Artifact | EMOE-Marzo-2026-Confianza-Empresarial-Homepty.html |
| Source Type | INEGI Boletín 205/26, Marzo 2026 |
| Domain | macro-confidence |
| Dataset Type | Cross-sectional snapshot |
| Records | 5 (IGOEC + 4 sectors) |
| Features | 5 (indicador, delta_mensual, delta_anual, meses_consec_below50, is_real) |
| Target Models | investment-analysis, property-valuation, rental-analysis |
| Primary Model | None (enrichment) |
| Provenance | 100% real (INEGI observed data) |
| is_real | 1 for all rows |
| Generated | 2026-05-11 |

### Feature Store Mapping
- `delta_mensual` → month-over-month momentum signal for macroInterestRate
- `delta_anual` → year-over-year trend for marketDemand
- `meses_consec_below50` → structural pessimism duration — longer streaks indicate entrenched negative sentiment

## 2. Validation

### Filename Check
- **Filename**: `EMOE-Delta-Mensual-Sectorial-Mar-2026-macro.csv`
- **Pattern**: `[Content-Description]-[Temporal-Context]-[Domain].csv` — **PASS**
- **Forbidden words**: None present — **PASS**
- **Extension**: `.csv` — **PASS**

### Model Contract Compliance
- **Required columns**: All 5 columns present as per spec — **PASS**
- **is_real column**: Present, all values = 1 — **PASS**

### Type Verification
- `indicador`: string — **PASS**
- `delta_mensual`, `delta_anual`: float — **PASS**
- `meses_consec_below50`: integer — **PASS**
- `is_real`: integer (all 1) — **PASS**

### Missing Value Audit
- All columns: 0% nulls — **PASS**

### Data Leakage Check
- **No future data leaked**: Cross-sectional snapshot at Mar-26 — **PASS**
- **is_real = 1** for all rows correctly marks observed data — **PASS**

### Consistency Audit
- IGOEC delta_mensual = -0.40, source HTML: -0.40 — **VERIFIED**
- Manufacturas delta_mensual = -0.46, source HTML: -0.46 — **VERIFIED** (listed as -0.5 in KPI strip, but -0.46 in calculation from time series)
- Construcción delta_mensual = 1.31, source HTML: +1.31 — **VERIFIED**
- IGOEC meses_consec_below50 = 13, source HTML: 13 — **VERIFIED**
- Construcción meses_consec_below50 = 19, source HTML: 19 — **VERIFIED**

### Spot-Check Results
- Minimum value check: IGOEC delta_anual = -0.93 (most negative annual), source HTML: -0.93 — **PASS**
- Maximum value check: Construcción delta_anual = +0.99 (most positive annual), source HTML: +0.99 — **PASS**
- Sector names: IGOEC, Manufacturas, Construcción, Comercio, Servicios all in source — **PASS**
- KPI values: IGOEC 13 consecutive months < 50, source HTML: 13 — **PASS**
- **4/4 spot-checks PASSED**

### Quality Score Breakdown
| Criterion | Weight | Score | Details |
|-----------|--------|-------|---------|
| Completeness | 30% | 30/30 | All 5 required columns present |
| Type Accuracy | 20% | 20/20 | All columns have correct types |
| Record Count | 20% | 16/20 | 5 records (enrichment reference table) |
| No Leakage | 15% | 15/15 | No future data in past targets |
| Filename Valid | 15% | 15/15 | Pattern compliant, no forbidden words |
| **Total** | **100%** | **96/100** | |

### Required Fixes
- None

### Warnings
- Only 5 records — enrichment reference table
- `meses_consec_below50` counts consecutive months below 50 pts at the reference date (Mar 2026)
- Enrichment dataset — no single model has all required features

## 3. How to Use

This dataset provides a concise March 2026 snapshot of monthly and annual deltas plus pessimism streak durations for the IGOEC and 4 sector ICE indices.

### For Investment Analysis
- Positive `delta_mensual` for Construcción (+1.31) and Comercio (+0.06) suggest slight recovery momentum
- Negative deltas for Manufacturas (-0.46) and Servicios (-0.94) confirm ongoing deterioration
- `meses_consec_below50`: IGOEC at 13 months indicates persistent pessimism

### For Property Valuation
- Use `delta_anual` as feature engineering input for macroInflation / macroInterestRate context
- Construcción's 19-month streak below 50 is the longest — signals deep structural pessimism in construction sector

### For Rental Analysis
- Negative annual deltas across most sectors suggest reduced demand pressure
- Construcción's positive annual delta (+0.99) is the only improvement — notable given the housing supply chain

### Notes
- Only 5 records — enrichment reference table
- `meses_consec_below50` counts consecutive months below 50 pts at the reference date (Mar 2026)