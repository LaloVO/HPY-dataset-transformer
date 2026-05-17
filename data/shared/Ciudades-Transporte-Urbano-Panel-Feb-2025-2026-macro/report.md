# Dataset: Ciudades Transporte Urbano Panel Feb 2025-2026

## Section 1 — Metadata

| Field | Value |
|-------|-------|
| **Artifact Source** | `ETUP-Feb-2026-Movilidad-Mercado-Inmobiliario-Homepty.html` |
| **Records** | 9 |
| **Features** | 21 |
| **Target Models** | `investment-analysis`, `property-valuation`, `rental-analysis` |
| **Storage Path** | `/data/shared/Ciudades-Transporte-Urbano-Panel-Feb-2025-2026-macro/` |
| **Filename** | `Ciudades-Transporte-Urbano-Panel-Feb-2025-2026-macro.csv` |
| **Domain** | macro (urban transport panel) |
| **Format** | Wide CSV |
| **Generated At** | 2026-05-10T07:17:31.467200Z |

### Feature Mapping to Investment Analysis Model

| Feature | Type | Maps To | Source |
|---------|------|---------|--------|
| `deltaPax_pct` | number | `zoneAppreciation` | Computed from CITIES array |
| `investment_signal_idx` | number | `marketDemand` | Investment signal chart |
| `tod_potential_idx` | number | `proximityToAmenities` | TOD matrix |
| `macroInflation` | number | `macroInflation` | INPC Feb 2026 context |
| `macroInterestRate` | number | `macroInterestRate` | Banxico rate context |

### Feature Mapping to Property Valuation Model

| Feature | Type | Maps To | Source |
|---------|------|---------|--------|
| `deltaPax_pct` | number | macro indicator | ETUP |
| `paxPerKm` | number | zoneDensity proxy | Computed |
| `zmvm_share_pct` | number | market context | Computed |

## Section 2 — Validation

| Check | Result |
|-------|--------|
| **Filename** | ✅ PASS — Passes naming convention |
| **Records** | 9 |
| **Columns** | 20 |
| **Type violations** | 1 |
| **Null percentage** | 5.6% |
| **Data leakage** | ✅ None |
| **Quality Score** | **81/100** |
| **Status** | **ML-READY** |

### Quality Score Breakdown

| Component | Weight | Score |
|-----------|--------|-------|
| Completeness | 30% | 100/100 |
| Type accuracy | 20% | 94/100 |
| Record count | 20% | 11/100 |
| No leakage | 15% | 100/100 |
| Filename valid | 15% | 100/100 |

### Model Contract Compliance

- ✅ **property-valuation**: 4/5 features present. Missing: proximityToAmenities
- ✅ **investment-analysis**: 3/5 features present. Missing: zoneAppreciation, marketDemand
- ✅ **rental-analysis**: 5/5 features present. Missing: None

### Null Percentages (non-zero only)

- `zmvm_share_pct`: 88.9%
- `tod_potential_idx`: 11.1%
- `tod_maturity_idx`: 11.1%

### Warnings

- Only 9 records; enrichment datasets are acceptable at this size but consider merging with other datasets for model training

### Required Fixes

- Column 'region' has non-numeric value: 'Centro'

## Section 3 — How to Use

```python
import pandas as pd
df = pd.read_csv('Ciudades-Transporte-Urbano-Panel-Feb-2025-2026-macro.csv')

# For investment-analysis:
df['zoneAppreciation'] = df['deltaPax_pct'] / 100.0  # normalize to [-1,1]
df['marketDemand'] = df['investment_signal_idx'] / 100.0  # normalize to [0,1]
df['proximityToAmenities'] = df['tod_maturity_idx'] / 100.0  # normalize [0,1]
df['populationGrowth'] = df['deltaPax_pct'] / 100.0  # proxy

# For property-valuation:
df['proximityToMetro'] = df['investment_signal_idx'] / 100.0  # proxy
df['zoneDensity'] = df['paxPerKm'] / df['paxPerKm'].max()  # normalize
```

### JOIN Strategy
- Join on `(city)` to enrich city-level property or investment records
- For time-series: JOIN with INPC-Macro datasets on temporal index
- For ZMVM subsystem detail: JOIN with ZMVM-Subsistemas dataset

### Limitations
- Only 9 records (one city per row, not individual properties)
- Macro indicators (inflation, interest rate) are approximate context values, not city-specific
- `zmvm_share_pct` is only meaningful for ZMVM row (blank for others)
