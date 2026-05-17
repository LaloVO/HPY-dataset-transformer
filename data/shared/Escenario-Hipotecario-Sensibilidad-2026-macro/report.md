# Dataset Report: Escenario-Hipotecario-Sensibilidad-2026-macro

## Section 1 — Metadata

| Field | Value |
|-------|-------|
| **Artifact Source** | Escenarios-2026-2028-Mercado-Hipotecario-Mexicano.html |
| **Records** | 5 |
| **Features** | 5 |
| **Domain** | macro-sensitivity |
| **Target Models** | property-valuation, investment-analysis |
| **Primary Model** | null (multi-model enrichment) |
| **Storage Path** | `/data/shared/Escenario-Hipotecario-Sensibilidad-2026-macro/` |
| **Filename** | `Escenario-Hipotecario-Sensibilidad-2026-macro.csv` |

### Feature Inventory

| Column | Type | Description |
|--------|------|-------------|
| `tasa_pct` | number | Mortgage rate scenario (%) |
| `mensualidad_mx` | number | Monthly payment (MXN) on $1.94M credit, 20yr, LTV 90% |
| `costo_total_mx` | number | Total cost over 20 years (MXN) |
| `ahorro_vs_actual_mx` | number | Savings vs 10.2% rate (MXN) |
| `ingreso_min_mx` | number | Minimum qualifying income (MXN) at 30% debt-to-income |
| `is_real` | number | 1=observed/simulated from model parameters |

## Section 2 — Validation

| Check | Result |
|-------|--------|
| **Filename valid** | PASS — follows naming convention |
| **Model contract** | N/A — enrichment panel |
| **Type verification** | PASS — all columns numeric (float64/int64), zero nulls |
| **Null audit** | 0% nulls across all 5 rows and 5 columns |
| **Data leakage** | PASS — cross-sectional reference, no temporal dimension |
| **Quality Score** | **90/100** — Completeness: 100/100, Type accuracy: 100/100, Record count: 70/100 (5 rows, lookup table), No leakage: 100/100, Filename: 100/100 |
| **Status** | **ML-READY** |
| **Required fixes** | None |
| **Warnings** | Only 5 records (lookup/reference table); assumptions baked in ($1.94M, 20yr, LTV 90%); cross-sectional only |

## Section 3 — How to Use

### Preprocessing Code (Python)

```python
import pandas as pd

df = pd.read_csv('Escenario-Hipotecario-Sensibilidad-2026-macro.csv')

# For investment-analysis: derive affordabilitThreshold
# At tasa 10.2%, ingreso_min = 56157 MXN
# Normalize tasa_pct → macroInterestRate (divide by 100 to get [0,1] range)
df['macroInterestRate'] = df['tasa_pct'] / 10  # scale to approximate [-1,1] range

# For property-valuation: monthly payment as fraction of ticket
ticket = 1_940_000  # MXN
df['paymentToPriceRatio'] = df['mensualidad_mx'] * 12 * 20 / ticket
```

### JOIN Strategy

- **investment-analysis**: Use as lookup table. Given a `macroInterestRate`, interpolate `ingreso_min_mx` to determine affordability thresholds. Maps to `macroInterestRate` feature.
- **property-valuation**: Use `tasa_pct` → `macroInterestRate`; `ingreso_min_mx` → contextual feature for `avgIncomeZone` validation.

### Limitations

- Only 5 data points (discrete rate levels).
- Assumptions baked in: $1.94M credit, 20-year term, LTV 90%.
- Cross-sectional, not temporal — cannot be used for time-series models directly.