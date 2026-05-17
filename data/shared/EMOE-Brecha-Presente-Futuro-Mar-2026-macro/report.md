# EMOE-Brecha-Presente-Futuro-Mar-2026-macro — Dataset Report

## 1. Metadata

| Field | Value |
|-------|-------|
| Dataset ID | EMOE-Brecha-Presente-Futuro-Mar-2026-macro |
| Source Artifact | EMOE-Marzo-2026-Confianza-Empresarial-Homepty.html |
| Source Type | INEGI Boletín 205/26, Marzo 2026 |
| Domain | macro-confidence |
| Dataset Type | Cross-sectional snapshot |
| Records | 4 (one per sector) |
| Features | 6 (sector, futuro_empresa, presente_empresa, momento_invertir, brecha_fut_pres, is_real) |
| Target Models | investment-analysis, property-valuation |
| Primary Model | None (enrichment) |
| Provenance | 100% real (INEGI observed data) |
| is_real | 1 for all rows |
| Generated | 2026-05-11 |

### Derived Columns
- `brecha_fut_pres` = `futuro_empresa` - `presente_empresa`: Measures optimism gap. Higher values indicate businesses expect improvement despite current pessimism.

### Feature Store Mapping
- `brecha_fut_pres` → forward-looking confidence signal (macroInterestRate / marketDemand proxy)
- `momento_invertir` → direct investment appetite indicator (marketDemand)

## 2. Validation

### Filename Check
- **Filename**: `EMOE-Brecha-Presente-Futuro-Mar-2026-macro.csv`
- **Pattern**: `[Content-Description]-[Temporal-Context]-[Domain].csv` — **PASS**
- **Forbidden words**: None present — **PASS**
- **Extension**: `.csv` — **PASS**

### Model Contract Compliance
- **Required columns**: All 6 columns present as per spec — **PASS**
- **is_real column**: Present, all values = 1 — **PASS**

### Type Verification
- `sector`: string — **PASS**
- `futuro_empresa`, `presente_empresa`, `momento_invertir`, `brecha_fut_pres`: float — **PASS**
- `is_real`: integer (all 1) — **PASS**

### Missing Value Audit
- All columns: 0% nulls — **PASS**

### Data Leakage Check
- **No future data leaked**: Cross-sectional snapshot at Mar-26 — **PASS**
- **is_real = 1** for all rows correctly marks observed data — **PASS**

### Consistency Audit
- Manufacturas: futuro_empresa=55.5, presente_empresa=50.3, source HTML: 55.5, 50.3 — **VERIFIED**
- Construcción: futuro_empresa=61.5, presente_empresa=50.3, source HTML: 61.5, 50.3 — **VERIFIED**
- Construcción: momento_invertir=25.9, source HTML: 25.9 — **VERIFIED**
- brecha_fut_pres calculation: Manufacturas 55.5-50.3=5.2 ✓, Construcción 61.5-50.3=11.2 ✓ — **VERIFIED**

### Spot-Check Results
- Minimum value check: Construcción momento_invertir = 25.9 (min), source HTML: 25.9 — **PASS**
- Maximum value check: Construcción futuro_empresa = 61.5 (max), source HTML: 61.5 — **PASS**
- Sector names: All 4 sectors found in Brecha table of source HTML — **PASS**
- KPI values: brecha Calculations verified (futuro_empresa - presente_empresa) — **PASS**
- **4/4 spot-checks PASSED**

### Quality Score Breakdown
| Criterion | Weight | Score | Details |
|-----------|--------|-------|---------|
| Completeness | 30% | 30/30 | All 6 required columns present |
| Type Accuracy | 20% | 20/20 | All columns have correct types |
| Record Count | 20% | 15/20 | 4 records (enrichment snapshot) |
| No Leakage | 15% | 15/15 | No future data in past targets |
| Filename Valid | 15% | 15/15 | Pattern compliant, no forbidden words |
| **Total** | **100%** | **95/100** | |

### Required Fixes
- None

### Warnings
- Only 4 records — enrichment only, not suitable for standalone ML training
- `brecha_fut_pres` is a derived column (futuro_empresa - presente_empresa)
- All data is Mar-2026 snapshot

## 3. How to Use

This dataset captures the "presente-futuro gap" for each sector, showing how businesses perceive current vs. future economic conditions.

### For Investment Analysis
- `brecha_fut_pres`: Larger gaps (e.g., Construcción: 11.2) indicate strong recovery expectations despite current weakness
- `momento_invertir`: Very low values (Construcción: 25.9) confirm that current investment appetite is suppressed
- Combine: high gap + low investment willingness = contrarian opportunity signal

### For Property Valuation
- Construction sector has the highest gap (11.2) and lowest investment willingness (25.9) — suggests future supply constraints
- Servicios (7.0 gap, 34.1 investir) suggests service-sector stability expectations

### Notes
- Only 4 records — enrichment only, not suitable for standalone ML training
- `brecha_fut_pres` is a derived column (futuro_empresa - presente_empresa)
- All data is Mar-2026 snapshot