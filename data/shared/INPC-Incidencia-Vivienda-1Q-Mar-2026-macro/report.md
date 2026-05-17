# INPC Incidencia Vivienda 1Q Mar 2026

## 1 — Metadata

| Field | Value |
|-------|-------|
| **Source Artifact** | `INPC-1Q-Marzo-2026-Vivienda-Inflacion-Homepty.html` |
| **Records** | 16 |
| **Features** | 9 |
| **Target Models** | property-valuation, investment-analysis |
| **Domain** | macro-inflation / housing |
| **Dataset Type** | cross-sectional enrichment |
| **Storage Path** | `/data/shared/INPC-Incidencia-Vivienda-1Q-Mar-2026-macro/` |
| **Filename** | `INPC-Incidencia-Vivienda-1Q-Mar-2026-macro.csv` |
| **Generated At** | 2026-05-10 |

## 2 — Validation

| Check | Result |
|-------|--------|
| Filename valid | PASS |
| Model contract | N/A (enrichment) |
| Type verification | PASS: all numeric columns correct |
| Missing values | 0% null |
| Data leakage | PASS |
| Spot-checks | PASS: 4.628 (INPC incidencia), -0.051 (energeticos incidencia), 23.91 (frutas y verduras anual) found in source |
| Quality Score | **96/100** |

### Required Fixes
None.

### Warnings
- Only 16 records; enrichment dataset acceptable at this size

## 3 — How to Use

### Preprocessing
```python
import pandas as pd
df = pd.read_csv('INPC-Incidencia-Vivienda-1Q-Mar-2026-macro.csv')
# Filter for housing: componente == 'Vivienda' for macroInflation housing component
vivienda = df[df['componente'] == 'Vivienda']
```

### JOIN Strategy
- Enrich property-valuation with `varAnual2026` for vivienda component → `macroInflation` proxy
- Enrich investment-analysis with `incidenciaAnual2026` as housing cost pressure indicator

### Limitations
- 16 rows (INPC component breakdown) — cross-sectional snapshot, not time-series
- No geographic granularity (national level only)
- is_real=1 (INEGI official data)