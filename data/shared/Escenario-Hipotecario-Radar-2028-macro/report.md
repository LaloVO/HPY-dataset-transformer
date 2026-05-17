# Dataset Report: Escenario-Hipotecario-Radar-2028-macro

## Section 1 — Metadata

| Field | Value |
|-------|-------|
| **Artifact Source** | Escenarios-2026-2028-Mercado-Hipotecario-Mexicano.html |
| **Records** | 3 |
| **Features** | 7 |
| **Domain** | macro-scenarios |
| **Target Models** | investment-analysis, property-valuation |
| **Primary Model** | null (multi-model enrichment) |
| **Storage Path** | `/data/shared/Escenario-Hipotecario-Radar-2028-macro/` |
| **Filename** | `Escenario-Hipotecario-Radar-2028-macro.csv` |

### Feature Inventory

| Column | Type | Description |
|--------|------|-------------|
| `scenario` | string | Scenario name (Inercia, Reactivacion, Contraccion) |
| `avaluos_k` | number | Appraisals in thousands (2028E) |
| `asequibilidad_inv` | number | Inverse affordability (higher = less affordable, normalized) |
| `pct_usada` | number | Used housing market share (%) |
| `ticket_mxm` | number | Average ticket price (millions MXN) |
| `tasa_hip_inv_norm` | number | Mortgage rate inverse normalizer for radar |
| `pib_pct` | number | GDP growth (%) |
| `is_real` | number | 0=projected |

## Section 2 — Validation

| Check | Result |
|-------|--------|
| **Filename valid** | PASS — follows naming convention |
| **Model contract** | N/A — enrichment panel |
| **Type verification** | PASS — all numeric columns int64/float64, `scenario` string, `is_real` int64 |
| **Null audit** | 0% nulls across all 3 rows |
| **Data leakage** | PASS — all projected data (is_real=0), no historical contamination |
| **Quality Score** | **78/100** — Completeness: 100/100, Type accuracy: 100/100, Record count: 50/100 (3 rows only), No leakage: 100/100, Filename: 100/100 |
| **Status** | **ML-READY** |
| **Required fixes** | None |
| **Warnings** | Only 3 records (reference lookup); radar values are normalized for display; must combine with Escenario-Hipotecario-Tasas-2026-2028-macro for full context |

## Section 3 — How to Use

### Preprocessing Code (Python)

```python
import pandas as pd

df = pd.read_csv('Escenario-Hipotecario-Radar-2028-macro.csv')

# For investment-analysis: scenario-level macro indicators
# Map asequibilidad_inv → inverse of marketDemand (high asequibilidad = low demand)
df['marketDemand'] = 1 - (df['asequibilidad_inv'] / 125)  # normalize to [0,1]

# pib_pct → macroGdp proxy
df['macroGDP'] = df['pib_pct']

# pct_usada maps to vacancyRate inverse (more used = less new supply)
df['vacancyProxy'] = 1 - (df['pct_usada'] / 100)
```

### JOIN Strategy

- **investment-analysis**: Combine with time-series scenario dataset via `scenario` column. Provides 2028E snapshot for `macroGDP`, `macroInterestRate` (from related dataset), and derived `marketDemand`.
- **property-valuation**: `ticket_mxm` provides price-level context per scenario.

### Limitations

- Only 3 records (one per scenario for 2028E) — enrichment reference only.
- Radar values are normalized for chart display; raw values are in the time-series dataset.
- `is_real` = 0 for all records — future projections.