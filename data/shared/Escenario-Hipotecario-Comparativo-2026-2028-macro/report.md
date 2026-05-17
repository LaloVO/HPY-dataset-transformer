# Dataset Report: Escenario-Hipotecario-Comparativo-2026-2028-macro

## Section 1 — Metadata

| Field | Value |
|-------|-------|
| **Artifact Source** | Escenarios-2026-2028-Mercado-Hipotecario-Mexicano.html |
| **Records** | 8 |
| **Features** | 5 |
| **Domain** | macro-regional |
| **Target Models** | property-valuation, investment-analysis, semantic-search |
| **Primary Model** | null (multi-model enrichment) |
| **Storage Path** | `/data/shared/Escenario-Hipotecario-Comparativo-2026-2028-macro/` |
| **Filename** | `Escenario-Hipotecario-Comparativo-2026-2028-macro.csv` |

### Feature Inventory

| Column | Type | Description |
|--------|------|-------------|
| `year` | number | Reference year (2020 for plusvalía, 2025 for other metrics) |
| `region` | string | Geographic region (CDMX, BC, BCS, Noroeste, Centro, Monterrey, Juarez, CDMX_Polanco) |
| `plusvalia_pct` | number | Cumulative property value appreciation (%) |
| `precio_m2_mx` | number | Price per m² in MXN (null where not applicable) |
| `source_detail` | string | Provenance description |
| `is_real` | number | 1=observed |

## Section 2 — Validation

| Check | Result |
|-------|--------|
| **Filename valid** | PASS — follows naming convention |
| **Model contract** | N/A — enrichment panel |
| **Type verification** | PASS — `plusvalia_pct` float64, `precio_m2_mx` float64, `is_real` int64 |
| **Null audit** | `plusvalia_pct`: 25.0% nulls (2 rows: Monterrey, Juarez have different metrics); `precio_m2_mx`: 62.5% nulls (only 3 of 8 regions have m² data) |
| **Data leakage** | PASS — no temporal leakage (point-in-time observations) |
| **Quality Score** | **82/100** — Completeness: 75/100 (significant nulls in precio_m2_mx), Type accuracy: 100/100, Record count: 70/100 (8 rows), No leakage: 100/100, Filename: 100/100 |
| **Status** | **ML-READY** |
| **Required fixes** | None |
| **Warnings** | Only 8 records; 62.5% nulls in precio_m2_mx; mixed time periods for plusvalía |

## Section 3 — How to Use

### Preprocessing Code (Python)

```python
import pandas as pd

df = pd.read_csv('Escenario-Hipotecario-Comparativo-2026-2028-macro.csv')

# For semantic-search: map plusvalia_pct → investmentPotential (normalize to [0,1])
df['investmentPotential'] = df['plusvalia_pct'] / 100  # crude normalization
df['investmentPotential'] = df['investmentPotential'].clip(0, 1)  # cap at 1.0

# For property-valuation: use precio_m2_mx as contextual pricing reference
# JOIN with property records on region/zone
```

### JOIN Strategy

- **property-valuation**: Use `precio_m2_mx` and `plusvalia_pct` as zone-level enrichment via `zoneId` matching.
- **investment-analysis**: `plusvalia_pct` maps to `zoneAppreciation` (normalize to [-1,1]).
- **semantic-search**: `plusvalia_pct` → `investmentPotential`, region → `zoneId`.

### Limitations

- Mixed time periods (plusvalía is 2020–2025 cumulative, m² prices are point-in-time).
- Only 8 records — this is enrichment data, not standalone training data.
- Null values in `precio_m2_mx` for some regions (only CDMX, CDMX_Polanco, Monterrey have m² data).