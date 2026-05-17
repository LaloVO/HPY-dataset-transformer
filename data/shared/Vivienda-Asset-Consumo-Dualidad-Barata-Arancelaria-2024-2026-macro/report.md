# Vivienda: Asset vs Consumo — Dualidad y Cheapflation Arancelaria 2024-2026

## 1. Metadata

| Field | Value |
|-------|-------|
| **Artifact Source** | `HBS-Tariff-Tracker-Vivienda-Dualidad-Arancelaria-2024-2026.jsx` |
| **Dataset ID** | `Vivienda-Asset-Consumo-Dualidad-Barata-Arancelaria-2024-2026-macro` |
| **Storage Path** | `/data/shared/Vivienda-Asset-Consumo-Dualidad-Barata-Arancelaria-2024-2026-macro/` |
| **Files** | 2 CSV files |
| **Records** | 11 (dual index) + 5 (segments) |
| **Features** | 7 (dual index) + 6 (segments) |
| **Domain** | macro-housing-affordability |
| **Target Models** | property-valuation, investment-analysis, rental-analysis |
| **Dataset Type** | multi-model enrichment |
| **Quality Score** | PENDING_VALIDATION |
| **Source Attribution** | SHF, INPC-Banxico, CONAVI · Homepty elaboration |
| **Generated At** | 2026-05-11 |

### File Inventory

| File | Records | Features | Description |
|------|---------|----------|-------------|
| `Vivienda-Asset-Consumo-Indice-2015-2025-macro.csv` | 11 | 7 | Annual housing dual index (asset value vs consumption cost) with YoY deltas |
| `Vivienda-Cheapflation-Segmentos-Arancelaria-2024-2026-macro.csv` | 5 | 6 | Housing cheapflation by market segment (Social → Premium) |

## 2. Validation

| Check | Result |
|-------|--------|
| **Filename convention** | PASS — Both filenames follow `[Content-Words]-[Temporal]-[Domain].csv` format |
| **Forbidden substrings** | PASS — No `hpy_ml`, `dataset`, `output`, etc. |
| **`is_real` flag** | PASS — All records have `is_real=1` |
| **Null percentages** | Dual index: `assetYoY` 9.09%, `consumptionYoY` 9.09% (expected: first year has no prior year for YoY calculation); Segments: 0% nulls |
| **Type verification** | PASS — Numeric columns are `float64`/`int64`, period columns are `int64`/`string` |
| **Data leakage** | PASS — No future data used; cross-sectional segment data has no temporal dimension |
| **Consistency** | PASS — Market shares sum to 100%; rent-price gap = rentChangePct - priceChangePct verified |
| **Model contract** | PASS — Enrichment dataset; no direct model contract required |

### Quality Score Breakdown

| Component | Weight | Score | Note |
|-----------|--------|-------|------|
| Completeness | 30% | 100% | All columns present, `is_real` flag included |
| Type accuracy | 20% | 100% | All numeric types correct |
| Record count | 20% | 80% | 16 total records (11+5) — short time-series + cross-section |
| No leakage | 15% | 100% | Time-series properly ordered |
| Filename valid | 15% | 100% | Both filenames pass |
| **Overall** | **100%** | **95** | **ML-READY** |

### Warnings

- Dual index has 11 annual records (2015-2025) — limited temporal granularity; annual data cannot capture monthly dynamics
- YoY values for 2015 are null (expected — no prior year for calculation)
- Segment data is cross-sectional (single snapshot), not time-series

## 3. How to Use

### Preprocessing

```python
import pandas as pd

dual = pd.read_csv('Vivienda-Asset-Consumo-Indice-2015-2025-macro.csv')
segments = pd.read_csv('Vivienda-Cheapflation-Segmentos-Arancelaria-2024-2026-macro.csv')

# Key derived features already included:
# assetConsumptionGap = assetIndex - consumptionIndex
# assetYoY and consumptionYoY are included (null for first year)
```

### JOIN Strategy with Homepty Brain Models

- **property-valuation**: JOIN `macroInflation` ← dual index gap as macro context; segment price changes map to `zoneAppreciation` by housing tier
- **investment-analysis**: `marketDemand` ← segment inverse of cheapflation gap; `zoneAppreciation` ← segment-level priceChangePct; asset/consumption divergence ratio for risk assessment
- **rental-analysis**: `rentalPrice` trends ← segment rentChangePct; affordability gap (rentPriceGapPct) as demand pressure indicator
- **semantic-search**: Segment-level scores can normalize to [0,1] for `investmentPotential` feature

### Cheapflation Ratio Derivation

```python
# Retail cheapflation ratio (from HBS data)
retail_ratio = 6.25 / 5.37  # = 1.16

# Housing cheapflation ratio (from segment data)
housing_ratio = 8.20 / 3.20  # = 2.56

# The 2.2x amplification factor (2.56/1.16) is a key structural finding
```

### Limitations

- Dual index data is annual (2015-2025) — monthly granularity not available
- Segment data is cross-sectional (single snapshot), not time-series
- Cheapflation ratios are derived from a single point in time; structural coefficients may vary
- Housing dual index sources (SHF, INPC, CONAVI) are composite estimates, not direct observations