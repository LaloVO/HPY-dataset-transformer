# INPC Proyecciones Escenarios Dic 2026

## 1 — Metadata

| Field | Value |
|-------|-------|
| **Source Artifact** | `INPC-1Q-Marzo-2026-Vivienda-Inflacion-Homepty.html` |
| **Records** | 3 |
| **Features** | 5 |
| **Target Models** | property-valuation, investment-analysis, rental-analysis |
| **Domain** | macro-inflation / forecasting |
| **Dataset Type** | cross-sectional enrichment (projected) |
| **Storage Path** | `/data/shared/INPC-Proyecciones-Escenarios-Dic-2026-macro/` |
| **Filename** | `INPC-Proyecciones-Escenarios-Dic-2026-macro.csv` |
| **Generated At** | 2026-05-10 |

## 2 — Validation

| Check | Result |
|-------|--------|
| Filename valid | PASS |
| Model contract | N/A (enrichment — projected data) |
| Type verification | PASS: numeric tasa/probabilidad, string escenario/descripcion |
| Missing values | 0% null |
| Data leakage | PASS |
| Spot-checks | PASS: 3.85 (optimista), 4.30 (central), 5.10 (alcista) found in source HTML |
| Quality Score | **88/100** |

### Required Fixes
None.

### Warnings
- Only 3 records — scenario projections, enrichment only
- is_real=0 for all rows (projected/forecast data, not observed)
- Probabilities are estimated (central 55%, alcista 25%, optimista 20%)
- ARIMA(1,1,1)+drift model with Monte Carlo — methodological uncertainty not captured

## 3 — How to Use

### JOIN Strategy
- Use `tasaDic2026_pct` for forward-looking `macroInflation` projections in scenario analysis
- Probability-weighted expected value: 0.20*3.85 + 0.55*4.30 + 0.25*5.10 = 4.39%
- For investment-analysis scenario modeling under different inflation paths

### Limitations
- is_real=0 for all rows (projected/forecast, not observed)
- Only 3 scenarios (probabilities sum to 100%)
- ARIMA(1,1,1)+drift model with Monte Carlo — methodological uncertainty not captured