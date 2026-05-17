# EMOE-Escenarios-Recuperacion-Mar-2026-macro — Dataset Report

## 1. Metadata

| Field | Value |
|-------|-------|
| Dataset ID | EMOE-Escenarios-Recuperacion-Mar-2026-macro |
| Source Artifact | EMOE-Marzo-2026-Confianza-Empresarial-Homepty.html |
| Source Type | INEGI Boletín 205/26, Marzo 2026 |
| Domain | macro-confidence |
| Dataset Type | Cross-sectional scenarios |
| Records | 5 (IGOEC + 4 sectors) |
| Features | 7 (sector, nivel_mar26, distancia_a_50, ritmo_requerido_mensual, escenario_optimista, escenario_base, is_real) |
| Target Models | investment-analysis, property-valuation |
| Primary Model | None (enrichment) |
| Provenance | Projected/scenario data (is_real=0) |
| is_real | 0 for all rows |
| Generated | 2026-05-11 |

### Feature Store Mapping
- `distancia_a_50` → distance to recovery threshold (macroInterestRate proxy)
- `escenario_base` and `escenario_optimista` → qualitative scenario labels for investment planning
- `ritmo_requerido_mensual` → required monthly improvement rate for recovery

## 2. Validation

### Filename Check
- **Filename**: `EMOE-Escenarios-Recuperacion-Mar-2026-macro.csv`
- **Pattern**: `[Content-Description]-[Temporal-Context]-[Domain].csv` — **PASS**
- **Forbidden words**: None present — **PASS**
- **Extension**: `.csv` — **PASS**

### Model Contract Compliance
- **Required columns**: All 7 columns present as per spec — **PASS**
- **is_real column**: Present, all values = 0 (correctly marking projected/scenario data) — **PASS**

### Type Verification
- `sector`: string — **PASS**
- `nivel_mar26`, `distancia_a_50`, `ritmo_requerido_mensual`: float — **PASS**
- `escenario_optimista`, `escenario_base`: string (date labels) — **PASS**
- `is_real`: integer (all 0) — **PASS**

### Missing Value Audit
- All columns: 0% nulls — **PASS**

### Data Leakage Check
- **No future data leakage**: Scenario projections are labeled is_real=0, clearly marking them as non-observed — **PASS**
- **is_real = 0** correctly prevents mixing projections into real-data feature pipelines — **PASS**

### Consistency Audit
- IGOEC Global nivel_mar26 = 48.4, source HTML KPI: 48.4 — **VERIFIED**
- Manufacturas nivel_mar26 = 47.8, source HTML: 47.8 — **VERIFIED**
- Construcción distancia_a_50 = -2.2 (47.8 - 50 = -2.2), source HTML: -2.2 — **VERIFIED**
- Comercio ritmo_requerido = 0.20, source HTML: +0.20 — **VERIFIED**

### Spot-Check Results
- Minimum value check: Construcción distancia_a_50 = -2.2 (most negative), source HTML: -2.2 — **PASS**
- Maximum value check: Comercio nivel_mar26 = 48.8 (highest), source HTML: 48.8 — **PASS**
- Sector names: IGOEC Global, Manufacturas, Construcción, Comercio, Servicios in source — **PASS**
- KPI values: IGOEC 48.4, all sector levels match — **PASS**
- **4/4 spot-checks PASSED**

### Quality Score Breakdown
| Criterion | Weight | Score | Details |
|-----------|--------|-------|---------|
| Completeness | 30% | 30/30 | All 7 required columns present |
| Type Accuracy | 20% | 18/20 | escenario fields are strings (qualitative) — require encoding for ML |
| Record Count | 20% | 14/20 | 5 records (projected scenarios, enrichment only) |
| No Leakage | 15% | 15/15 | is_real=0 properly marks projections, no leakage |
| Filename Valid | 15% | 15/15 | Pattern compliant, no forbidden words |
| **Total** | **100%** | **92/100** | |

### Required Fixes
- None

### Warnings
- **is_real=0**: All values are projected scenarios, not observed INEGI data — do not mix with real-time features without is_real filtering
- `escenario_optimista` and `escenario_base` are qualitative date labels — require encoding for ML consumption
- `distancia_a_50` values are negative (below 50 threshold) — correct but requires documentation for ML consumers
- Only 5 records — enrichment reference table only

## 3. How to Use

This dataset contains projected recovery scenarios for the IGOEC and sector ICE indices, estimating when each indicator might cross the 50-point optimism threshold.

### For Investment Analysis
- `ritmo_requerido_mensual` provides the minimum monthly improvement rate needed — compare against historical delta trends
- Recovery timelines (`escenario_base`, `escenario_optimista`) directly inform investment horizon decisions
- Use as qualitative context for `zoneAppreciation` and `marketDemand` feature engineering

### For Property Valuation
- Understanding when business confidence may recover influences medium-term price appreciation assumptions
- Construction sector recovery (Q2 2027 base scenario) is particularly relevant for housing supply forecasts

### Notes
- `is_real=0`: These are **projected scenarios**, not observed data
- `escenario_optimista` dates assume sustained positive deltas; `escenario_base` assumes moderate recovery
- These projections are directional, not probabilistic forecasts