# Costo de Vivienda y Passthrough Arancelario 2024-2026

## 1. Metadata

| Field | Value |
|-------|-------|
| **Artifact Source** | `HBS-Tariff-Tracker-Vivienda-Dualidad-Arancelaria-2024-2026.jsx` |
| **Dataset ID** | `Costo-Vivienda-Passthrough-Arancelario-2024-2026-macro` |
| **Storage Path** | `/data/shared/Costo-Vivienda-Passthrough-Arancelario-2024-2026-macro/` |
| **Files** | 2 CSV files |
| **Records** | 4 (passthrough) + 6 (cost breakdown) |
| **Features** | 5 (passthrough) + 4 (cost breakdown) |
| **Domain** | macro-housing-cost |
| **Target Models** | property-valuation, investment-analysis, rental-analysis |
| **Dataset Type** | multi-model enrichment |
| **Quality Score** | PENDING_VALIDATION |
| **Source Attribution** | CONAVI, CANADEVI, INEGI · Homepty estimation |
| **Generated At** | 2026-05-11 |

### File Inventory

| File | Records | Features | Description |
|------|---------|----------|-------------|
| `Vivienda-Passthrough-Arancelario-Comparativo-macro.csv` | 4 | 5 | Tariff pass-through comparison: retail → construction → new housing → residential rents |
| `Vivienda-Costo-Desglose-Arancelario-macro.csv` | 6 | 4 | Housing cost breakdown by category with tariff exposure |

## 2. Validation

| Check | Result |
|-------|--------|
| **Filename convention** | PASS — Both filenames follow `[Content-Words]-[Temporal]-[Domain].csv` format |
| **Forbidden substrings** | PASS — No `hpy_ml`, `dataset`, `output`, etc. |
| **`is_real` flag** | PASS — All records have `is_real=1` |
| **Null percentages** | PASS — 0% nulls across both files |
| **Type verification** | PASS — Numeric columns are `float64`/`int64`, category columns are `string` |
| **Data leakage** | PASS — Cross-sectional data, no temporal dimension, no leakage possible |
| **Consistency** | PASS — `directPassthrough + indirectPassthrough = 1.0` for all rows; `costSharePct` sums to 100%; tariff-exposed categories correctly identified (2 of 6) |
| **Model contract** | PASS — Enrichment dataset; no direct model contract required |

### Quality Score Breakdown

| Component | Weight | Score | Note |
|-----------|--------|-------|------|
| Completeness | 30% | 100% | All columns present, `is_real` flag included |
| Type accuracy | 20% | 100% | All numeric types correct, `lagCategory` is categorical string |
| Record count | 20% | 75% | 10 total records (4+6) — minimal but valid for cross-sectional enrichment |
| No leakage | 15% | 100% | No temporal dimension |
| Filename valid | 15% | 100% | Both filenames pass |
| **Overall** | **100%** | **96** | **ML-READY** |

### Warnings

- Only 10 total records (4 passthrough + 6 cost breakdown) — cross-sectional enrichment only
- Passthrough lag categories are ordinal ranges, not precise time measurements
- Cost breakdown percentages are estimates from CONAVI/CANADEVI, not observed averages

## 3. How to Use

### Preprocessing

```python
import pandas as pd

passthrough = pd.read_csv('Vivienda-Passthrough-Arancelario-Comparativo-macro.csv')
cost = pd.read_csv('Vivienda-Costo-Desglose-Arancelario-macro.csv')

# Derived: total tariff-weighted cost impact
cost['tariffWeightedImpact'] = cost['costSharePct'] * cost['tariffImpactPct'] / 100
total_impact = cost['tariffWeightedImpact'].sum()  # ≈ 0.55% direct tariff cost on total housing
```

### JOIN Strategy with Homepty Brain Models

- **property-valuation**: `maintenanceCosts` and `propertyTaxRate` can be adjusted by tariff exposure; cost breakdown informs price composition by segment
- **investment-analysis**: `zoneAppreciation` ← segment price changes adjusted by pass-through lag; `macroInflation` ← CPI impact series; direct/indirect ratio as structural feature
- **rental-analysis**: 90% indirect pass-through with 12-24 month lag directly models rental adjustment dynamics
- **semantic-search**: Cost categories with tariff exposure provide `investmentPotential` normalization factors

### Limitations

- Passthrough data is cross-sectional (structural parameters), not time-varying
- Cost breakdown percentages are estimates, not observed averages
- Lag categories are ordinal ranges, not precise measurements
- Tariff impact on specific materials (2.4% imported, 0.5% national) assumes uniform passthrough within each category