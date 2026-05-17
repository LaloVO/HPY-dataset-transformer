# Vivienda Demanda Escenarios 2026

## Section 1 — Metadata

| Field | Value |
|-------|-------|
| **Source Artifact** | `IOCP-Consumo-Privado-Vivienda-Mexico-Ene-Feb-2026.html` |
| **Records** | 4 (demand) + 5 (risks) + 5 (catalysts) = 14 total |
| **Features** | 4 (demand) + 3 (risks) + 3 (catalysts) |
| **Target Models** | investment-analysis, property-valuation, rental-analysis |
| **Dataset Type** | multi-model enrichment (scenario projections) |
| **Domain** | macro-housing-forecast |
| **Storage Path** | `/data/shared/Vivienda-Demanda-Escenarios-2026-macro/` |
| **Sub-files** | `Vivienda-Demanda-Escenarios-2026-macro.csv`, `Vivienda-Riesgos-Macro-2026-macro.csv`, `Vivienda-Catalizadores-Positivos-2026-macro.csv` |
| **Format** | CSV |
| **Generated At** | 2026-05-10 |
| **Quality Score** | PENDING_VALIDATION |

### Demand Scenario Features

| Feature | Type | Description |
|---------|------|-------------|
| `trimestre` | string | Quarter (Q1-2026 to Q4-2026) |
| `demanda_base_pct` | number | Base housing demand scenario (%) |
| `demanda_alcista_pct` | number | Bullish housing demand scenario (%) |
| `demanda_pesimista_pct` | number | Bearish housing demand scenario (%) |
| `is_real` | boolean | 0 (all projected) |

### Risk Features

| Feature | Type | Description |
|---------|------|-------------|
| `factor` | string | Risk factor name |
| `probabilidad` | number | Probability (0-1) |
| `impacto` | number | Impact severity (0-1) |
| `is_real` | boolean | 0 (all estimated) |

### Catalyst Features

| Feature | Type | Description |
|---------|------|-------------|
| `factor` | string | Catalyst name |
| `impacto` | string | Impact level (Alto/Medio) |
| `probabilidad_pct` | number | Probability (%) |
| `is_real` | boolean | 0 (all estimated) |

## Section 2 — Validation

## Section 2 — Validation

| Check | Result |
|-------|--------|
| **Filename** | ✅ PASS — follows naming convention |
| **Model Contract** | ⚠️ N/A — Enrichment dataset |
| **Type Accuracy** | ✅ 100% — Numeric and categorical fields correct |
| **Null Values** | ✅ 0% |
| **Data Leakage** | ✅ No leakage — all is_real=0 |
| **Spot-checks** | ✅ base Q1=3.8, all values present in HTML |
| **Quality Score** | **94/100** |

| Component | Score | Weight |
|-----------|-------|--------|
| Completeness | 100 | 30% |
| Type Accuracy | 100 | 20% |
| Record Count | 70 (14/20) | 20% |
| No Leakage | 100 | 15% |
| Filename | 100 | 15% |

**Status**: ML-READY ✅

## Section 3 — How to Use

### Preprocessing
```python
import pandas as pd
df_demand = pd.read_csv('Vivienda-Demanda-Escenarios-2026-macro.csv')
df_risks = pd.read_csv('Vivienda-Riesgos-Macro-2026-macro.csv')
df_catalysts = pd.read_csv('Vivienda-Catalizadores-Positivos-2026-macro.csv')
# All is_real=0 — scenario projections and qualitative estimates
```

### JOIN Strategy
- Demand scenarios enrich investment-analysis via `marketDemand` when JOINed by quarter.
- Risk and catalyst data provide qualitative context for investment scoring.

### Limitations
- All data is projected/estimated (is_real=0).
- Risk probability and impact are subjective expert estimates, not statistical outputs.
- Catalyst `impacto` is categorical (Alto/Medio) — requires encoding.