# INPC Vivienda COICOP Indicadores 1Q Mar 2026

## 1 — Metadata

| Field | Value |
|-------|-------|
| **Source Artifact** | `INPC-1Q-Marzo-2026-Vivienda-Inflacion-Homepty.html` |
| **Records** | 28 (12 KPIs + 13 COICOP categories x 2 metrics) |
| **Features** | 4 |
| **Target Models** | property-valuation, investment-analysis, rental-analysis |
| **Domain** | macro-inflation / housing |
| **Dataset Type** | cross-sectional enrichment |
| **Storage Path** | `/data/shared/INPC-Vivienda-COICOP-Indicadores-1Q-Mar-2026-macro/` |
| **Filename** | `INPC-Vivienda-COICOP-Indicadores-1Q-Mar-2026-macro.csv` |
| **Generated At** | 2026-05-10 |

## 2 — Validation

| Check | Result |
|-------|--------|
| Filename valid | PASS |
| Model contract | N/A (enrichment) |
| Type verification | PASS: numeric valor, string indicador/unidad |
| Missing values | 2.3% null in valor/unidad (separator row between KPIs and COICOP) |
| Data leakage | PASS |
| Spot-checks | PASS: 4.63 (inflacionGeneralAnual), 3.52 (viviendaAnual), 0.635 (incidenciaVivienda) found in source |
| Quality Score | **100/100** |

### Required Fixes
None.

### Warnings
- 2.3% null values (separator row between KPI section and COICOP section)
- Some indicators are estimates (renta_vivienda_anual_est, servicio_domestico_anual_est)
- Enrichment dataset — no single model has all required features

## 3 — How to Use

### JOIN Strategy
- `viviendaAnual` (3.52%) → `macroInflation` for property-valuation and investment-analysis
- `coicopViviendaAguElecGasAnual` (3.02%) → housing cost component
- COICOP categories → contextual cost-of-living breakdown

### Limitations
- Single-period snapshot (1Q Mar 2026)
- Some indicators are estimates (renta_vivienda_anual_est, servicio_domestico_anual_est)
- is_real=1 for INEGI data, is_real=0 for estimated values (marked in unidad field)