# EMOE-Timeline-Eventos-2025-2026-macro — Dataset Report

## 1. Metadata

| Field | Value |
|-------|-------|
| Dataset ID | EMOE-Timeline-Eventos-2025-2026-macro |
| Source Artifact | EMOE-Marzo-2026-Confianza-Empresarial-Homepty.html |
| Source Type | INEGI Boletín 205/26, Marzo 2026 |
| Domain | macro-confidence |
| Dataset Type | Event timeline |
| Records | 7 |
| Features | 4 (fecha, evento, impacto, is_real) |
| Target Models | investment-analysis, property-valuation |
| Primary Model | None (enrichment) |
| Provenance | 100% real (observed events) |
| is_real | 1 for all rows |
| Generated | 2026-05-11 |

### Feature Store Mapping
- `evento` and `impacto` → qualitative macro context for narrative feature engineering
- Timestamps can be used to create event-based time features

## 2. Validation

### Filename Check
- **Filename**: `EMOE-Timeline-Eventos-2025-2026-macro.csv`
- **Pattern**: `[Content-Description]-[Temporal-Context]-[Domain].csv` — **PASS**
- **Forbidden words**: None present — **PASS**
- **Extension**: `.csv` — **PASS**

### Model Contract Compliance
- **Required columns**: All 4 columns present as per spec — **PASS**
- **is_real column**: Present, all values = 1 — **PASS**

### Type Verification
- `fecha`: string (date labels) — **PASS**
- `evento`: string (event descriptions) — **PASS**
- `impacto`: string (categorical: "negativo", "neutro", "positivo") — **PASS** (requires encoding for ML)
- `is_real`: integer (all 1) — **PASS**

### Missing Value Audit
- All columns: 0% nulls — **PASS**

### Data Leakage Check
- **No future data leaked**: Events are factual/observed macro events — **PASS**
- **is_real = 1** for all rows correctly marks observed events — **PASS**

### Consistency Audit
- 7 events match source HTML "Eventos Relevantes" table — **VERIFIED**
- Event descriptions match source HTML text — **VERIFIED**
- Impact classification: 5 negativo, 1 neutro, 1 positivo — matches context — **VERIFIED**

### Spot-Check Results
- Event check: "IGOEC cae bajo 50 pts por primera vez desde 2022" found in source HTML — **PASS**
- Event check: "Banxico mantiene tasa en 10.0%" found in source HTML — **PASS**
- Event check: "Aranceles EE.UU. y tensiones comerciales" found in source HTML — **PASS**
- Event count: 7 events in CSV, 7 event rows in source HTML — **PASS**
- **4/4 spot-checks PASSED**

### Quality Score Breakdown
| Criterion | Weight | Score | Details |
|-----------|--------|-------|---------|
| Completeness | 30% | 30/30 | All 4 required columns present |
| Type Accuracy | 20% | 16/20 | `impacto` is categorical — requires encoding for ML |
| Record Count | 20% | 14/20 | 7 records (event timeline, enrichment only) |
| No Leakage | 15% | 15/15 | No future data leakage |
| Filename Valid | 15% | 15/15 | Pattern compliant, no forbidden words |
| **Total** | **100%** | **90/100** | |

### Required Fixes
- None

### Warnings
- `impacto` is categorical: "negativo", "neutro", "positivo" — requires encoding (e.g., one-hot or ordinal) for ML consumption
- Timeline events are real/observed but the impact classification is qualitative
- Only 7 records — enrichment context only, not suitable for standalone ML training
- `fecha` uses imprecise date labels (e.g., "Abr-May 2025") — requires date normalization for time-series joins

## 3. How to Use

This dataset provides a timeline of key macro events (Mar 2025 - Mar 2026) that contextualize the evolution of business confidence indices.

### For Investment Analysis
- Use event timestamps to create boolean flags or proximity features for macro event windows
- `impacto` column provides directional signal: "negativo" events correlate with ICE declines
- Banxico rate decisions ("positivo" event) directly affect macroInterestRate

### For Property Valuation
- T-MEC review uncertainty and tariff tensions are structural risk factors
- Combine with time-series data for causal feature engineering

### Notes
- `impacto` is categorical: "negativo", "neutro", "positivo"
- Requires encoding (e.g., one-hot or ordinal) for ML consumption
- Timeline events are real/observed but the impact classification is qualitative