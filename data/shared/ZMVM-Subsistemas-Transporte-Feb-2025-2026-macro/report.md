# Dataset: ZMVM Subsistemas Transporte Feb 2025-2026

## Section 1 — Metadata

| Field | Value |
|-------|-------|
| **Artifact Source** | `ETUP-Feb-2026-Movilidad-Mercado-Inmobiliario-Homepty.html` |
| **Records** | 9 |
| **Features** | 16 |
| **Target Models** | `property-valuation`, `investment-analysis`, `rental-analysis` |
| **Storage Path** | `/data/shared/ZMVM-Subsistemas-Transporte-Feb-2025-2026-macro/` |
| **Filename** | `ZMVM-Subsistemas-Transporte-Feb-2025-2026-macro.csv` |
| **Domain** | macro (ZMVM transport subsystems) |
| **Format** | Wide CSV |
| **Generated At** | 2026-05-10T07:17:31.467200Z |

### Key Features

| Feature | Type | Description |
|---------|------|-------------|
| `subsystem` | string | ZMVM subsystem name (Metro, Metrobús, etc.) |
| `type` | string | Transport type classification |
| `deltaPax_pct` | number | Year-over-year passenger change % |
| `paxPerKm` | number | Efficiency ratio (pax/km of line length) |
| `zmvm_share_pct` | number | Share of total ZMVM passengers |
| `electric` | number | Binary: 1=electric system, 0=fossil |
| `zoneAppreciation` | number | Derived appreciation signal from growth |
| `marketDemand` | number | Derived demand score from growth |
| `proximityToAmenities` | number | Amenities proximity by mode type |

## Section 2 — Validation

| Check | Result |
|-------|--------|
| **Filename** | ✅ PASS — Passes naming convention |
| **Records** | 9 |
| **Columns** | 16 |
| **Type violations** | 0 |
| **Null percentage** | 0.0% |
| **Data leakage** | ✅ None |
| **Quality Score** | **82/100** |
| **Status** | **ML-READY** |

### Quality Score Breakdown

| Component | Weight | Score |
|-----------|--------|-------|
| Completeness | 30% | 100/100 |
| Type accuracy | 20% | 100/100 |
| Record count | 20% | 11/100 |
| No leakage | 15% | 100/100 |
| Filename valid | 15% | 100/100 |

### Model Contract Compliance

- ✅ **property-valuation**: 4/5 features present. Missing: investment_signal_idx
- ✅ **investment-analysis**: 3/5 features present. Missing: investment_signal_idx, macroInflation
- ✅ **rental-analysis**: 3/5 features present. Missing: macroInflation, macroInterestRate

### Null Percentages (non-zero only)

No null values detected.

### Warnings

- Only 9 records; enrichment datasets are acceptable at this size but consider merging with other datasets for model training

### Required Fixes

None

## Section 3 — How to Use

```python
import pandas as pd
df = pd.read_csv('ZMVM-Subsistemas-Transporte-Feb-2025-2026-macro.csv')

# Use electric flag for sustainability scoring
# Use zmvm_share_pct for market weight
# Use deltaPax_pct as zoneAppreciation proxy for investment-analysis
# Use paxPerKm for property-valuation density scoring
```

### JOIN Strategy
- JOIN with city-level panel on `city='ZMVM'`
- JOIN with price gradient on `transport_mode`
- JOIN with INPC macro datasets for inflation context

### Limitations
- Only ZMVM subsystems; no breakdown by line/station
- Km values appear to use different units (possibly billions of vehicle-km) - pax/km ratio seems high for some modes
- Derived features (zoneAppreciation, marketDemand) are heuristic transformations, not direct measurements
