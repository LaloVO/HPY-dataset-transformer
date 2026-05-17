# Dataset: INPC Proyecciones ARIMA 2026-2027

## 1. Metadata

| Field | Value |
|-------|-------|
| **Source Artifact** | `INPC-Marzo-2026-Tablero-Analitico-Homepty.html` |
| **Records** | 24 (projection series), 3 (scenarios), 12 (model diagnostics) |
| **Features** | Variable per sub-file |
| **Target Models** | property-valuation, investment-analysis, rental-analysis |
| **Domain** | macro-inflation / forecasting |
| **Dataset Type** | multi-model enrichment |
| **Storage Path** | `/data/shared/INPC-Proyecciones-ARIMA-2026-2027-macro/` |
| **Generated At** | 2026-05-10 |

### Sub-files
| File | Records | Description |
|------|---------|-------------|
| `INPC-Proyecciones-ARIMA-2025-2027-macro.csv` | 24 | Serie observada + 3 escenarios + IC 95% (Ene-2025 a Dic-2026) |
| `INPC-Escenarios-Cierre-2026-macro.csv` | 3 | Escenarios de cierre 2026 (base 4.25%, favorable 3.80%, adverso 5.10%) |
| `INPC-ARIMA-Diagnostico-Modelo-macro.csv` | 12 | Métricas del modelo ARIMA(2,1,1) con drift |

## 2. Validation

*Pending — Data Validator will populate this section.*

## 3. How to Use

### JOIN Strategy
- **property-valuation**: JOIN `base` scenario → macro inflation forecast for price adjustment modeling
- **investment-analysis**: JOIN all 3 scenarios → risk-adjusted discount rate modeling (stress scenarios)
- **rental-analysis**: JOIN `observado` + `base` → rental price projection anchoring

### Limitations
- `is_real=0` for all projected values (Abr-2026 onwards). These are **forecasts**, not observed data.
- IC 95% interval is approximate (±0.65pp average per model documentation).
- The `favorable` and `adverso` scenarios are subjective and not probabilistic.
- Model calibrated on 96 obs (ene-2018 to mar-2026). Structural breaks (e.g., tariff shocks) are not explicitly modeled.