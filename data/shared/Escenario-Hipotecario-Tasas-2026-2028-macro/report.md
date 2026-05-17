# Dataset Report: Escenario-Hipotecario-Tasas-2026-2028-macro

## Section 1 — Metadata

| Field | Value |
|-------|-------|
| **Artifact Source** | Escenarios-2026-2028-Mercado-Hipotecario-Mexicano.html |
| **Records** | 16 |
| **Features** | 11 |
| **Domain** | macro-scenarios |
| **Target Models** | property-valuation, investment-analysis, rental-analysis |
| **Primary Model** | null (multi-model enrichment) |
| **Storage Path** | `/data/shared/Escenario-Hipotecario-Tasas-2026-2028-macro/` |
| **Filename** | `Escenario-Hipotecario-Tasas-2026-2028-macro.csv` |
| **is_real flag** | Present (1=historical, 0=projected) |

### Feature Inventory

| Column | Type | Description |
|--------|------|-------------|
| `year` | string | Year with scenario suffix (e.g., "2026E-Inercia") |
| `period` | string | Clean period identifier |
| `tasa_banxico` | number | Banxico reference rate (%) |
| `tasa_hipotecaria` | number | Average mortgage rate (%) |
| `spread_bancario_pb` | number | Bank spread (basis points) |
| `inflacion` | number | Inflation rate (%) |
| `pib_pct` | number | GDP growth (%) |
| `avaluos_k` | number | Appraisals (thousands) |
| `ticket_prom_mxm` | number | Average ticket price (millions MXN) |
| `pct_vivienda_usada` | number | Used housing market share (%) |
| `indice_asequibilidad` | number | Affordability index (higher = less affordable) |
| `scenario` | string | Scenario label: real, inercia, reactivacion, contraccion |
| `is_real` | number | 1=observed, 0=projected |

## Section 2 — Validation

| Check | Result |
|-------|--------|
| **Filename valid** | PASS — `Escenario-Hipotecario-Tasas-2026-2028-macro.csv` follows `[Content]-[Temporal]-[Domain].csv` convention |
| **Model contract** | N/A — enrichment panel, not bound to a single model contract |
| **Type verification** | PASS — all numeric columns typed correctly, `is_real` is int64, `scenario` is string |
| **Null audit** | 8 columns have 37.5% nulls (historical rows 2019-2024 where only `tasa_hipotecaria` was available); all other columns complete |
| **Data leakage** | PASS — `is_real` flag properly separates historical from projected data |
| **Quality Score** | **88/100** — Completeness: 80/100 (nulls in historical rows), Type accuracy: 100/100, Record count: 80/100 (16 rows, enrichment), No leakage: 100/100, Filename: 100/100 |
| **Status** | **ML-READY** |
| **Required fixes** | None |
| **Warnings** | 37.5% nulls in 8 historical columns; enrichment dataset size is 16 rows; is_real correctly distinguishes historical/projected |

## Section 3 — How to Use

### Preprocessing Code (Python)

```python
import pandas as pd

df = pd.read_csv('Escenario-Hipotecario-Tasas-2026-2028-macro.csv')

# Split historical vs projected
historical = df[df['is_real'] == 1]
projected = df[df['is_real'] == 0]

# Pivot scenarios to wide format for model ingestion
for scenario in ['inercia', 'reactivacion', 'contraccion']:
    subset = projected[projected['scenario'] == scenario]
    # Feature engineering: year-over-year deltas
    subset = subset.copy()
    subset['delta_tasa_hip'] = subset['tasa_hipotecaria'].diff()
    subset['delta_ticket'] = subset['ticket_prom_mxm'].diff()

# For investment-analysis model: map columns
# macroInflation → inflacion, macroInterestRate → tasa_hipotecaria
# zoneAppreciation — not available (use indice_asequibilidad as proxy for market stress)
```

### JOIN Strategy

- **property-valuation**: JOIN on `year` with property-level datasets; use `tasa_hipotecaria` as `macroInterestRate`, `inflacion` as `macroInflation`, `pib_pct` as `macroGDP`.
- **investment-analysis**: Same macro indicators. `indice_asequibilidad` inversely correlates with `marketDemand`.
- **rental-analysis**: Time-series JOIN on `year`. `avaluos_k` proxies for demand volume; `pct_vivienda_usada` for occupancy signals.

### Limitations

- 2019–2024 historical data missing columns other than `tasa_hipotecaria` (Banxico, spread, inflation, etc. not stated for these years in the artifact).
- Scenario projections are probabilistic estimates (~55/25/20 weight split), not point forecasts.
- `is_real` flag is critical — mixing real and projected data without filtering will introduce look-ahead bias.