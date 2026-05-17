# IOCP Proyecciones ARIMA 2026

## Section 1 — Metadata

| Field | Value |
|-------|-------|
| **Source Artifact** | `IOCP-Consumo-Privado-Vivienda-Mexico-Ene-Feb-2026.html` |
| **Records** | 14 total (10 monthly + 4 quarterly) |
| **Features** | 4 (monthly) + 8 (quarterly) |
| **Target Models** | property-valuation, investment-analysis, rental-analysis |
| **Dataset Type** | multi-model enrichment (scenario projections) |
| **Domain** | macro-forecasting |
| **Storage Path** | `/data/shared/IOCP-Proyecciones-ARIMA-2026-macro/` |
| **Sub-files** | `IOCP-Proyecciones-ARIMA-Mensual-2026-macro.csv`, `IOCP-Proyecciones-Trimestrales-2026-macro.csv` |
| **Format** | CSV |
| **Generated At** | 2026-05-10 |
| **Quality Score** | PENDING_VALIDATION |

### Monthly Projection Features

| Feature | Type | Description |
|---------|------|-------------|
| `periodo` | string | Month label (Mar-26 to Dic-26) |
| `iocp_proyeccion_base_pct` | number | ARIMA(2,1,2) base projection (%) |
| `iocp_proyeccion_ic95_sup_pct` | number | 95% CI upper bound (%) |
| `iocp_proyeccion_ic95_inf_pct` | number | 95% CI lower bound (%) |
| `is_real` | boolean | 0 (all projected) |

### Quarterly Projection Features

| Feature | Type | Description |
|---------|------|-------------|
| `trimestre` | string | Quarter (Q1-2026 to Q4-2026) |
| `iocp_base_pct` | number | IOCP base scenario (%) |
| `iocp_alcista_pct` | number | IOCP bullish scenario (%) |
| `iocp_pesimista_pct` | number | IOCP bearish scenario (%) |
| `shf_precios_pct` | number | SHF housing prices forecast (%) |
| `credito_hipotecario_pct` | number | Mortgage credit forecast (%) |
| `inpc_vivienda_pct` | number | INPC housing inflation forecast (%) |
| `senal_ciclo` | string | Cycle signal (EXPANSIÓN/ACELERACIÓN/CONSOLIDACIÓN) |
| `is_real` | boolean | 0 (all projected) |

## Section 2 — Validation

## Section 2 — Validation

| Check | Result |
|-------|--------|
| **Filename** | ✅ PASS — follows naming convention |
| **Model Contract** | ⚠️ N/A — Enrichment dataset |
| **Type Accuracy** | ✅ 100% — Numeric columns correct, senal_ciclo string correct |
| **Null Values** | ✅ 0% — All values populated |
| **Data Leakage** | ✅ No leakage — all is_real=0 (projected) |
| **Spot-checks** | ✅ 3.2 (base Q1), 6.3 (upper bound), 6.8 (Q1 credito) — found in HTML |
| **Quality Score** | **94/100** |

| Component | Score | Weight |
|-----------|-------|--------|
| Completeness | 100 | 30% |
| Type Accuracy | 100 | 20% |
| Record Count | 70 (14/20 threshold) | 20% |
| No Leakage | 100 | 15% |
| Filename | 100 | 15% |

**Status**: ML-READY ✅

## Section 3 — How to Use

### Preprocessing
```python
import pandas as pd
df_m = pd.read_csv('IOCP-Proyecciones-ARIMA-Mensual-2026-macro.csv')
df_q = pd.read_csv('IOCP-Proyecciones-Trimestrales-2026-macro.csv')
# All is_real=0 — these are ARIMA projections with scenario bands
```

### JOIN Strategy
- Use monthly projections as `macroInflation` or `macroInterestRate` enrichment via temporal JOIN.
- Use quarterly projections for investment-analysis `label` classification: base→hold, alcista→buy, pesimista→sell thresholds.

### Limitations
- All data is projected (is_real=0) — ARIMA model outputs, not observed.
- `senal_ciclo` is categorical and requires encoding for ML.
- The three scenarios (base/alcista/pesimista) are mutually exclusive forecasts, not independent observations.