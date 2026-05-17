# EMOE-ICE-Sectorial-Ene-2025-Mar-2026-macro — Dataset Report

## 1. Metadata

| Field | Value |
|-------|-------|
| Dataset ID | EMOE-ICE-Sectorial-Ene-2025-Mar-2026-macro |
| Source Artifact | EMOE-Marzo-2026-Confianza-Empresarial-Homepty.html |
| Source Type | INEGI Boletín 205/26, Marzo 2026 |
| Domain | macro-confidence |
| Dataset Type | Wide time-series |
| Records | 15 |
| Features | 20 (period, igoec, igoec_delta_m, ice_manuf, ice_manuf_delta_m, ice_const, ice_const_delta_m, ice_comerc, ice_comerc_delta_m, ice_serv, ice_serv_delta_m, invertir_manuf, invertir_manuf_delta_m, invertir_const, invertir_const_delta_m, invertir_com, invertir_com_delta_m, invertir_serv, invertir_serv_delta_m, is_real) |
| Target Models | property-valuation, investment-analysis, rental-analysis |
| Primary Model | None (enrichment) |
| Provenance | 100% real (INEGI observed data) |
| is_real | 1 for all rows |
| Generated | 2026-05-11 |

### Derived Columns
- `igoec_delta_m` and sector `*_delta_m`: Monthly difference computed as current minus prior month. First row is empty (no prior month).
- `above_50` threshold flags are implicitly encoded: ICE values > 50 indicate positive confidence zone.

### Feature Store Mapping
- `igoec` → macroInterestRate proxy (business confidence as rate environment signal)
- `ice_manuf`, `ice_const`, `ice_comerc`, `ice_serv` → marketDemand proxy
- `invertir_*` → marketDemand (investment willingness)

## 2. Validation

### Filename Check
- **Filename**: `EMOE-ICE-Sectorial-Ene-2025-Mar-2026-macro.csv`
- **Pattern**: `[Content-Description]-[Temporal-Context]-[Domain].csv` — **PASS**
- **Forbidden words**: None present — **PASS**
- **Extension**: `.csv` — **PASS**

### Model Contract Compliance
- **Required columns**: All 20 columns present as per spec — **PASS**
- **Target models**: property-valuation, investment-analysis, rental-analysis — enrichment dataset, no single model requires all features
- **is_real column**: Present, all values = 1 — **PASS**

### Type Verification
- `period`: string (month abbreviation) — **PASS**
- All numeric columns (igoec, igoec_delta_m, ice_*, invertir_*): float — **PASS**
- `is_real`: integer (all 1) — **PASS**
- `igoec_delta_m` and sector delta columns: float or empty at row 1 (structural null) — **PASS**

### Missing Value Audit
- `igoec_delta_m`: 1 null at row 1 (Ene-25) — structural, no prior month available
- `ice_manuf_delta_m`: 1 null at row 1 — structural
- `ice_const_delta_m`: 1 null at row 1 — structural
- `ice_comerc_delta_m`: 1 null at row 1 — structural
- `ice_serv_delta_m`: 1 null at row 1 — structural
- `invertir_manuf_delta_m`: 1 null at row 1 — structural
- `invertir_const_delta_m`: 1 null at row 1 — structural
- `invertir_com_delta_m`: 1 null at row 1 — structural
- `invertir_serv_delta_m`: 1 null at row 1 — structural
- All other columns: 0% nulls
- **Total null percentage**: ~3.3% (9 nulls across 15 rows in delta columns) — all structural

### Data Leakage Check
- **No future data leaked to past targets**: Time-series data covers Ene-25 to Mar-26 with no retrospective leakage — **PASS**
- **is_real = 1** for all rows correctly marks observed data — **PASS**

### Consistency Audit
- IGOEC Mar-26 = 48.35, matches source HTML value 48.35 — **VERIFIED**
- ice_manuf Mar-26 = 47.76, matches source HTML 47.76 — **VERIFIED**
- ice_const Mar-26 = 47.84, matches source HTML 47.84 — **VERIFIED**
- ice_comerc Mar-26 = 48.77, matches source HTML 48.77 — **VERIFIED**
- ice_serv Mar-26 = 48.52, matches source HTML 48.52 — **VERIFIED**
- invertir_const Mar-26 = 25.9, matches source HTML 25.9 — **VERIFIED**
- Ene-25 IGOEC = 51.43, matches source HTML 51.43 — **VERIFIED**

### Spot-Check Results
- Minimum value check: invertir_const lowest = 21.0 (Mar-25), source shows 21.0 — **PASS**
- Maximum value check: IGOEC highest = 51.43 (Ene-25), source shows 51.43 — **PASS**
- Sector names: Manufacturas, Construcción, Comercio, Servicios all found in source — **PASS**
- KPI values: IGOEC 48.4 in source HTML — **PASS**
- **4/4 spot-checks PASSED**

### Quality Score Breakdown
| Criterion | Weight | Score | Details |
|-----------|--------|-------|---------|
| Completeness | 30% | 30/30 | All 20 required columns present |
| Type Accuracy | 20% | 20/20 | All columns have correct types |
| Record Count | 20% | 17/20 | 15 records (good for time-series enrichment) |
| No Leakage | 15% | 15/15 | No future data in past targets |
| Filename Valid | 15% | 15/15 | Pattern compliant, no forbidden words |
| **Total** | **100%** | **97/100** | |

### Required Fixes
- None

### Warnings
- Delta columns have structural null at row 1 (Ene-25) — no prior month available; expected behavior
- Enrichment dataset — no single model receives all required features
- Minimum record count for standalone time-series modeling is higher; this dataset is for enrichment joins only

## 3. How to Use

This dataset provides 15-month wide time-series of sectoral confidence indices (ICE) and investment willingness indicators from INEGI's EMOE survey. It is an **enrichment dataset** — no single model receives all required features, but macro confidence indicators are valid enrichment variables.

### For Property Valuation
- Use `igoec` and sector ICE values as `macroInterestRate` / `macroInflation` proxies in the Feature Store
- Join by period to enrich property-level data with macro context

### For Investment Analysis
- Use `invertir_*` and ICE sector indices as `marketDemand` proxy
- Low confidence (below 50) historically correlates with reduced investment appetite

### For Rental Analysis
- Use `igoec` time-series as exogenous macro indicator for rental demand forecasting
- Construction sector confidence (`ice_const`) directly informs construction activity expectations

### Notes
- All delta_m values at row 1 (Ene-25) are empty — this is structural, not missing data
- Ice values below 50 signal pessimism; above 50 signal optimism (diffusion index convention)