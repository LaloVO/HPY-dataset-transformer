# INPC Productos Incidencia Vivienda 1Q Mar 2026

## 1 — Metadata

| Field | Value |
|-------|-------|
| **Source Artifact** | `INPC-1Q-Marzo-2026-Vivienda-Inflacion-Homepty.html` |
| **Records** | 20 |
| **Features** | 4 |
| **Target Models** | property-valuation, investment-analysis |
| **Domain** | macro-inflation / products |
| **Dataset Type** | cross-sectional enrichment |
| **Storage Path** | `/data/shared/INPC-Productos-Incidencia-Vivienda-1Q-Mar-2026-macro/` |
| **Filename** | `INPC-Productos-Incidencia-Vivienda-1Q-Mar-2026-macro.csv` |
| **Generated At** | 2026-05-10 |

## 2 — Validation

| Check | Result |
|-------|--------|
| Filename valid | PASS |
| Model contract | N/A (enrichment) |
| Type verification | PASS |
| Missing values | 0% null |
| Data leakage | PASS |
| Spot-checks | PASS: 0.223 (jitomate incidencia), -0.039 (paq internet incidencia) found in source |
| Quality Score | **100/100** |

### Required Fixes
None.

### Warnings
- Single-period snapshot (1Q Mar 2026 only)
- Enrichment dataset — no single model has all required features

## 3 — How to Use

### JOIN Strategy
- Reference table for macro-inflation product-level drivers
- Use `incidencia_pp` to weight cost-of-living adjustments for investment-analysis
- Vivienda propia incidencia = 0.024 directly usable in housing cost models

### Limitations
- Cross-sectional snapshot (1Q Mar 2026 only)
- is_real=1 for all rows