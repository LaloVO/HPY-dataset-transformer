# INPC Vivienda Inflacion Quincenal Mar 2025 – Mar 2026

## 1 — Metadata

| Field | Value |
|-------|-------|
| **Source Artifact** | `INPC-1Q-Marzo-2026-Vivienda-Inflacion-Homepty.html` |
| **Records** | 25 |
| **Features** | 13 |
| **Target Models** | property-valuation, investment-analysis, rental-analysis |
| **Domain** | macro-inflation |
| **Dataset Type** | multi-model enrichment (wide time-series) |
| **Storage Path** | `/data/shared/INPC-Vivienda-Inflacion-Quincenal-Mar-2025-Mar-2026-macro/` |
| **Filename** | `INPC-Vivienda-Inflacion-Quincenal-Mar-2025-Mar-2026-macro.csv` |
| **Generated At** | 2026-05-10 |

## 2 — Validation

| Check | Result |
|-------|--------|
| Filename valid | PASS: `INPC-Vivienda-Inflacion-Quincenal-Mar-2025-Mar-2026-macro.csv` |
| Model contract | N/A (enrichment dataset — no single model expects all columns) |
| Type verification | PASS: all numeric columns are float64/int64, periodo is string |
| Missing values | delta columns have 4% null at row 1 (structural — no prior period for delta) |
| Data leakage | PASS: no future data in features for past observations |
| Spot-checks | PASS: values 0.620 (general max), -2.096 (energeticos min), 3.830 (agropecuarios max) found in source HTML |
| Quality Score | **100/100** |

### Required Fixes
None.

### Warnings
- delta columns have 4% null at row 1 (structural — no prior period available)
- Enrichment dataset — no single model has all required features, but `inflacionGeneral` maps directly to `macroInflation`

## 3 — How to Use

### Preprocessing
```python
import pandas as pd
df = pd.read_csv('INPC-Vivienda-Inflacion-Quincenal-Mar-2025-Mar-2026-macro.csv')
df['periodo_dt'] = pd.to_datetime(df['periodo'], format='%dQ %b %y', errors='coerce')
```

### JOIN Strategy
- For **property-valuation**: JOIN on nearest date to `macroInflation` = `inflacionGeneral`
- For **investment-analysis**: JOIN on nearest date to `macroInflation` = `inflacionGeneral`, `macroInterestRate` from external source
- For **rental-analysis**: JOIN as time-series enrichment for `macroInflation`

### Limitations
- 25 observations (quincenal) — structural gap between quincenal and monthly model expectations
- `viviendaQ` not included (was proxy) — use `inflacionServicios` as closest proxy for housing inflation
- Deltas computed from adjacent quincenas (not monthly or year-over-year)
- is_real=1 for all rows (observed INPC data)