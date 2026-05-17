# EMOE-Dominios-ICE-Mar-2025-2026-macro — Dataset Report

## 1. Metadata

| Field | Value |
|-------|-------|
| Dataset ID | EMOE-Dominios-ICE-Mar-2025-2026-macro |
| Source Artifact | EMOE-Marzo-2026-Confianza-Empresarial-Homepty.html |
| Source Type | INEGI Boletín 205/26, Marzo 2026 |
| Domain | macro-confidence |
| Dataset Type | Cross-sectional comparison |
| Records | 14 (7 manuf domains + 7 commerce/services domains) |
| Features | 6 (sector, dominio, mar_2025, mar_2026, delta_anual, is_real) |
| Target Models | investment-analysis, property-valuation, semantic-search |
| Primary Model | None (enrichment) |
| Provenance | 100% real (INEGI observed data) |
| is_real | 1 for all rows |
| Generated | 2026-05-11 |

### Feature Store Mapping
- `delta_anual` → sector-level marketDemand trend signal
- `mar_2026` → current confidence level per sub-sector
- Domain names can be encoded as categorical features for semantic-search `investmentPotential`

## 2. Validation

### Filename Check
- **Filename**: `EMOE-Dominios-ICE-Mar-2025-2026-macro.csv`
- **Pattern**: `[Content-Description]-[Temporal-Context]-[Domain].csv` — **PASS**
- **Forbidden words**: None present — **PASS**
- **Extension**: `.csv` — **PASS**

### Model Contract Compliance
- **Required columns**: All 6 columns present as per spec — **PASS**
- **is_real column**: Present, all values = 1 — **PASS**

### Type Verification
- `sector`: string — **PASS**
- `dominio`: string — **PASS**
- `mar_2025`, `mar_2026`: float — **PASS**
- `delta_anual`: float — **PASS**
- `is_real`: integer (all 1) — **PASS**

### Missing Value Audit
- All columns: 0% nulls — **PASS**

### Data Leakage Check
- **No future data leaked**: Mar-25 and Mar-26 are both historical reference points — **PASS**
- **is_real = 1** for all rows — **PASS**

### Consistency Audit
- Alimentos: Mar-25=53.0, Mar-26=51.3, source HTML: 53.0, 51.3 — **VERIFIED**
- Transporte/Almacenamiento: Mar-25=48.4, Mar-26=47.1, source HTML: 48.4, 47.1 — **VERIFIED**
- Productos metálicos: Mar-26=47.2, source HTML: 47.2 — **VERIFIED**
- Comercio menudeo: Mar-26=50.3, source HTML: 50.3 — **VERIFIED**

### Spot-Check Results
- Minimum value check: Textiles Mar-26 = 41.2 (lowest), source HTML: 41.2 — **PASS**
- Maximum value check: Alimentos Mar-25 = 53.0 (highest), source HTML: 53.0 — **PASS**
- Domain names: All 14 domain names found in source HTML — **PASS**
- KPI values: delta_anual for Productos metálicos = -3.9, verified by (47.2-51.1) = -3.9 — **PASS**
- **4/4 spot-checks PASSED**

### Quality Score Breakdown
| Criterion | Weight | Score | Details |
|-----------|--------|-------|---------|
| Completeness | 30% | 30/30 | All 6 required columns present |
| Type Accuracy | 20% | 20/20 | All columns have correct types |
| Record Count | 20% | 17/20 | 14 records (enrichment reference table) |
| No Leakage | 15% | 15/15 | No future data in past targets |
| Filename Valid | 15% | 15/15 | Pattern compliant, no forbidden words |
| **Total** | **100%** | **97/100** | |

### Required Fixes
- None

### Warnings
- Only two time points (Mar-25, Mar-26) — not suitable for standalone time-series modeling
- All domain values are below 50 in Mar-26 except Comercio menudeo (50.3) and Alojamiento (50.6)
- Enrichment dataset — no single model has all required features

## 3. How to Use

This dataset provides a year-over-year comparison (Mar-25 vs Mar-26) of ICE values at the sub-sector domain level across Manufacturing (7 domains) and Commerce/Services (7 domains).

### For Investment Analysis
- Use `delta_anual` as a sector-granularity `marketDemand` signal
- Domains with `delta_anual` < -2 indicate significant deterioration (e.g., Productos metálicos: -3.9)

### For Property Valuation
- Domain-level confidence is a macro context variable for zone-level property modeling
- Sectors in sustained pessimism (all below 50) imply reduced demand pressure

### For Semantic Search
- Domain names and confidence levels can enrich `investmentPotential` scoring for zone embeddings
- Positive delta domains (none in this period) would indicate emerging opportunities

### Notes
- Only two time points (Mar-25, Mar-26) — not suitable for standalone time-series modeling
- All values are below 50 in Mar-26 except Comercio menudeo (50.3) and Alojamiento (50.6), indicating broad pessimism