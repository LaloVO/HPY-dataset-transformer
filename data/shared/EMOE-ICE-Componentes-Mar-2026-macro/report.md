# EMOE-ICE-Componentes-Mar-2026-macro — Dataset Report

## 1. Metadata

| Field | Value |
|-------|-------|
| Dataset ID | EMOE-ICE-Componentes-Mar-2026-macro |
| Source Artifact | EMOE-Marzo-2026-Confianza-Empresarial-Homepty.html |
| Source Type | INEGI Boletín 205/26, Marzo 2026 |
| Domain | macro-confidence |
| Dataset Type | Cross-sectional snapshot |
| Records | 20 (4 sectors × 5 components) |
| Features | 8 (sector, componente, nivel_mar26, delta_mensual, delta_anual, meses_consec_below50, above_50, is_real) |
| Target Models | investment-analysis, property-valuation, rental-analysis |
| Primary Model | None (enrichment) |
| Provenance | 100% real (INEGI observed data) |
| is_real | 1 for all rows |
| Generated | 2026-05-11 |

### Component Labels (a-e)
1. Momento adecuado para invertir
2. Sit. económica presente país
3. Sit. económica futura país
4. Sit. económica presente empresa
5. Sit. económica futura empresa

### Feature Store Mapping
- `nivel_mar26` → marketDemand proxy components
- `above_50` → binary confidence flag for ML feature engineering
- `meses_consec_below50` → structural pessimism streak indicator

## 2. Validation

### Filename Check
- **Filename**: `EMOE-ICE-Componentes-Mar-2026-macro.csv`
- **Pattern**: `[Content-Description]-[Temporal-Context]-[Domain].csv` — **PASS**
- **Forbidden words**: None present — **PASS**
- **Extension**: `.csv` — **PASS**

### Model Contract Compliance
- **Required columns**: All 8 columns present as per spec — **PASS**
- **is_real column**: Present, all values = 1 — **PASS**

### Type Verification
- `sector`: string (4 sectors) — **PASS**
- `componente`: string (5 component labels) — **PASS**
- `nivel_mar26`: float — **PASS**
- `delta_mensual`, `delta_anual`: float — **PASS**
- `meses_consec_below50`: integer — **PASS**
- `above_50`: integer (0 or 1) — **PASS**
- `is_real`: integer (all 1) — **PASS**

### Missing Value Audit
- All columns: 0% nulls — **PASS**

### Data Leakage Check
- **No future data leaked**: This is a cross-sectional snapshot at Mar-26 — **PASS**
- **is_real = 1** for all rows — **PASS**

### Consistency Audit
- Manufacturas invertir = 34.0, source HTML: 34.0 — **VERIFIED**
- Construcción invertir = 25.9, source HTML: 25.9 — **VERIFIED**
- Construcción future empresa = 61.5, source HTML: 61.5 — **VERIFIED**
- Manufacturas presente empresa = 50.3, source HTML: 50.3 — **VERIFIED**
- All 4 sectors × 5 components = 20 rows — **VERIFIED**

### Spot-Check Results
- Minimum value check: Construcción invertir = 25.9 (min), source HTML: 25.9 — **PASS**
- Maximum value check: Construcción future empresa = 61.5 (max), source HTML: 61.5 — **PASS**
- Sector names: Manufacturas, Construcción, Comercio, Servicios all in source — **PASS**
- KPI values: Manufacturas ICE = 47.8, Construcción ICE = 47.8 — **PASS**
- **4/4 spot-checks PASSED**

### Quality Score Breakdown
| Criterion | Weight | Score | Details |
|-----------|--------|-------|---------|
| Completeness | 30% | 30/30 | All 8 required columns present |
| Type Accuracy | 20% | 20/20 | All columns have correct types |
| Record Count | 20% | 18/20 | 20 records (good cross-sectional enrichment) |
| No Leakage | 15% | 15/15 | No future data in past targets |
| Filename Valid | 15% | 15/15 | Pattern compliant, no forbidden words |
| **Total** | **100%** | **98/100** | |

### Required Fixes
- None

### Warnings
- Single-month snapshot (Mar-26) — cannot be used for time-series modeling standalone
- Combine with EMOE-ICE-Sectorial time-series for temporal enrichment
- Enrichment dataset — no single model has all required features

## 3. How to Use

This dataset provides a March 2026 cross-sectional snapshot of all 5 ICE components across 4 economic sectors. It is an **enrichment dataset**.

### For Investment Analysis
- `above_50` flags can be binarized as confidence signals for `marketDemand`
- `meses_consec_below50` provides structural pessimism duration — longer streaks suggest sustained downside risk
- `delta_anual` indicates year-over-year trend direction

### For Property Valuation
- Components like "Sit. económica presente país" and "futura país" are useful macro proxies for `macroInflation` / `macroInterestRate`

### For Rental Analysis
- Investment willingness ("Momento adecuado para invertir") directly correlates with new housing supply and rental market dynamics

### Notes
- This is a single-month snapshot (Mar-26) — cannot be used for time-series modeling standalone
- Combine with EMOE-ICE-Sectorial time-series for temporal enrichment