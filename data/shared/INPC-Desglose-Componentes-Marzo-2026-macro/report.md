# Dataset: INPC Desglose Componentes Marzo 2026

## 1. Metadata

| Field | Value |
|-------|-------|
| **Source Artifact** | `INPC-Marzo-2026-Tablero-Analitico-Homepty.html` |
| **Records** | 14 (components), 15 (monthly series), 20 (products), 6 (KPI) |
| **Features** | Variable per sub-file |
| **Target Models** | property-valuation, investment-analysis, rental-analysis |
| **Domain** | macro-inflation |
| **Dataset Type** | multi-model enrichment |
| **Storage Path** | `/data/shared/INPC-Desglose-Componentes-Marzo-2026-macro/` |
| **Generated At** | 2026-05-10 |

### Sub-files
| File | Records | Description |
|------|---------|-------------|
| `INPC-Desglose-Componentes-Marzo-2026-macro.csv` | 14 | Componentes del INPC con variaciones mensuales (2024/2025/2026) y anual + incidencia |
| `INPC-Serie-Mensual-Componentes-2025-2026-macro.csv` | 15 | Serie mensual Ene-2025 a Mar-2026: General, Subyacente, No Subyacente, Servicios |
| `INPC-Productos-Incidencia-Marzo-2026-macro.csv` | 20 | Top 20 productos por incidencia mensual (pp), dirección alza/baja |
| `INPC-KPI-Marzo-2026-macro.csv` | 6 | KPIs principales del boletín |

## 2. Validation

*Pending — Data Validator will populate this section.*

## 3. How to Use

### Preprocessing (Python)
```python
import pandas as pd
df = pd.read_csv('INPC-Desglose-Componentes-Marzo-2026-macro.csv')
# Filter real data only
df_real = df[df['is_real'] == 1]
```

### JOIN Strategy for Homepty Brain Models
- **property-valuation**: JOIN `macroInflation` indicator via `fecha` → feeds `macroInflation` feature
- **investment-analysis**: JOIN component incidences → feeds `macroInflation` and sector risk scoring
- **rental-analysis**: JOIN monthly series → time-series features for rent adjustment modeling

### Limitations
- Monthly series only covers 15 months (Ene-2025 to Mar-2026). For longer horizons, merge with existing `INPC-Macro-Inflacion-Quincenal-2025-2026` dataset.
- Product incidence data is cross-sectional (single month). Time-series analysis not possible on this sub-file alone.
- Correlation values in separate dataset (`INPC-Correlacion-Cruzada`) are estimated (n=15), not statistically significant at conventional thresholds.