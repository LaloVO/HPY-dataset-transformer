# Dataset: Precio Vivienda Gradiente Metro CDMX Feb 2026

## Section 1 — Metadata

| Field | Value |
|-------|-------|
| **Artifact Source** | `ETUP-Feb-2026-Movilidad-Mercado-Inmobiliario-Homepty.html` |
| **Records** | 7 |
| **Features** | 13 |
| **Target Models** | `property-valuation`, `investment-analysis`, `semantic-search` |
| **Storage Path** | `/data/shared/Precio-Vivienda-Gradiente-Metro-CDMX-Feb-2026-macro/` |
| **Filename** | `Precio-Vivienda-Gradiente-Metro-CDMX-Feb-2026-macro.csv` |
| **Domain** | macro (housing price gradient) |
| **Format** | Wide CSV |
| **Generated At** | 2026-05-10T07:17:31.467200Z |

### Key Features

| Feature | Type | Description | Provenance |
|---------|------|-------------|-----------|
| `distance_min_m` | number | Minimum distance to metro (meters) | Derived |
| `distance_max_m` | number | Maximum distance to metro (meters) | Derived |
| `distance_midpoint_m` | number | Midpoint distance (meters) | Derived |
| `observed_price_mxn_per_m2` | number | Observed market price per m² | ETUP article (SHF data) |
| `hedonic_price_mxn_per_m2` | number | Hedonic model predicted price | ETUP article |
| `premium_vs_5km_pct` | number | Price premium vs 5km+ baseline | Computed |
| `hedonic_coefficient_per_min` | number | Price coefficient per minute walking | Derived (literature: -0.018 to -0.032) |
| `accessibilityScore` | number | Accessibility rating [0,1] | Derived |
| `investmentPotential` | number | Investment potential [0,1] | Derived |
| `is_real` | number | 0 = projected/estimated data | Flag |

## Section 2 — Validation

| Check | Result |
|-------|--------|
| **Filename** | ✅ PASS — Passes naming convention |
| **Records** | 7 |
| **Columns** | 13 |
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
| Record count | 20% | 9/100 |
| No leakage | 15% | 100/100 |
| Filename valid | 15% | 100/100 |

### Model Contract Compliance

- ❌ **property-valuation**: 0/5 features present. Missing: pax_feb26_M, deltaPax_pct, paxPerKm, investment_signal_idx, proximityToAmenities
- ❌ **investment-analysis**: 1/5 features present. Missing: deltaPax_pct, investment_signal_idx, marketDemand, macroInflation
- ✅ **semantic-search**: 2/3 features present. Missing: tod_potential_idx

### Null Percentages (non-zero only)

No null values detected.

### Warnings

- Only 7 records; enrichment datasets are acceptable at this size but consider merging with other datasets for model training

### Required Fixes

None

## Section 3 — How to Use

```python
import pandas as pd
df = pd.read_csv('Precio-Vivienda-Gradiente-Metro-CDMX-Feb-2026-macro.csv')

# For property-valuation:
# proximityToMetro = distance_midpoint_m (inverted)
# Use observed_price as market reference
# Use hedonic_coefficient for regression feature

# For investment-analysis:
# zoneAppreciation derived from transit premium decay
# investmentPotential directly consumable

# For semantic-search:
# accessibilityScore, investmentPotential directly consumable
# locationScore = accessibilityScore
# sizeScore = investmentPotential
```

### JOIN Strategy
- JOIN with city panel on city context (CDMX-specific)
- JOIN with transport premium dataset on distance_band

### Limitations
- Only 7 rows (distance bands, not individual properties)
- CDMX-specific; other cities need local calibration
- Prices are estimated from SHF data and hedonic models (is_real=0)
- Insufficient rows for standalone model training; enrichment only
