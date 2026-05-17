# INPC Ciudades Vivienda Inflacion 1Q Mar 2026

## 1 — Metadata

| Field | Value |
|-------|-------|
| **Source Artifact** | `INPC-1Q-Marzo-2026-Vivienda-Inflacion-Homepty.html` |
| **Records** | 20 |
| **Features** | 5 |
| **Target Models** | property-valuation, investment-analysis, semantic-search |
| **Domain** | macro-inflation / spatial |
| **Dataset Type** | cross-sectional enrichment |
| **Storage Path** | `/data/shared/INPC-Ciudades-Vivienda-Inflacion-1Q-Mar-2026-macro/` |
| **Filename** | `INPC-Ciudades-Vivienda-Inflacion-1Q-Mar-2026-macro.csv` |
| **Generated At** | 2026-05-10 |

## 2 — Validation

| Check | Result |
|-------|--------|
| Filename valid | PASS |
| Model contract | N/A (enrichment) |
| Type verification | PASS |
| Missing values | 0% null |
| Data leakage | PASS |
| Spot-checks | PASS: 1.41 (Izúcar), 0.11 (Cd Juárez) found in source HTML |
| Quality Score | **100/100** |

### Required Fixes
None.

### Warnings
- Only 20 cities (top 10 + bottom 10), not a complete national catalog
- Enrichment dataset — no single model has all required features

## 3 — How to Use

### JOIN Strategy
- For semantic-search: JOIN by ciudad → zoneId geographic enrichment
- For property-valuation: `deltaVsNacional` as `zoneAppreciation` proxy
- For investment-analysis: `varQuincenal` → localized inflation as macroInflation adjustment

### Limitations
- Only 20 cities (top 10 + bottom 10), not a complete national list
- Quincenal variation, not monthly or annual
- is_real=1 for all rows