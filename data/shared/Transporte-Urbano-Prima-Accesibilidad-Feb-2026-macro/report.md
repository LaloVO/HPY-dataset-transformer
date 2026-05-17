# Dataset: Transporte Urbano Prima Accesibilidad Feb 2026

## Section 1 — Metadata

| Field | Value |
|-------|-------|
| **Artifact Source** | `ETUP-Feb-2026-Movilidad-Mercado-Inmobiliario-Homepty.html` |
| **Records** | 17 |
| **Features** | 21 |
| **Target Models** | `property-valuation`, `investment-analysis`, `semantic-search` |
| **Storage Path** | `/data/shared/Transporte-Urbano-Prima-Accesibilidad-Feb-2026-macro/` |
| **Filename** | `Transporte-Urbano-Prima-Accesibilidad-Feb-2026-macro.csv` |
| **Domain** | macro (transport + real estate accessibility) |
| **Format** | Wide CSV |
| **Generated At** | 2026-05-10T07:17:31.467200Z |

### Feature Mapping

| Feature | Type | Model Mapping | Source |
|---------|------|---------------|--------|
| `city` | string | zone/city identifier | ETUP CITIES array |
| `transport_mode` | string | mode descriptor | ZMVM_SUBS + city modes |
| `transport_type` | string | categorization | ZMVM_SUBS.type |
| `distance_band` | string | proximity category | Transit premium chart |
| `pax_feb25_M` | number | macro indicator | CITIES.pax25 |
| `pax_feb26_M` | number | macro indicator | CITIES.pax26 |
| `deltaPax_pct` | number | zoneAppreciation proxy | Computed |
| `km_feb25_M` | number | macro indicator | CITIES.km25 |
| `km_feb26_M` | number | macro indicator | CITIES.km26 |
| `deltaKm_pct` | number | macro indicator | Computed |
| `paxPerKm` | number | efficiency ratio | Computed |
| `transit_premium_pct` | number | proximityToMetro proxy | Transit premium chart |
| `hedonic_coefficient` | number | proximityToMetro | Hedonic model (Ángeles-Castro) |
| `observed_price_mxn_per_m2` | number | market indicator | Gradient chart (CDMX) |
| `hedonic_price_mxn_per_m2` | number | market indicator | Hedonic model |
| `investment_signal_idx` | number | marketDemand proxy | Investment signal chart |
| `tod_potential_idx` | number | investmentPotential | TOD matrix |
| `tod_maturity_idx` | number | accessibilityScore | TOD matrix |
| `accessibility_status` | string | categorical | City status cards |
| `is_real` | number (0/1) | provenance flag | 1 = observed data |

## Section 2 — Validation

| Check | Result |
|-------|--------|
| **Filename** | ✅ PASS — Passes naming convention |
| **Records** | 17 |
| **Columns** | 20 |
| **Type violations** | 0 |
| **Null percentage** | 5.3% |
| **Data leakage** | ✅ None |
| **Quality Score** | **84/100** |
| **Status** | **ML-READY** |

### Quality Score Breakdown

| Component | Weight | Score |
|-----------|--------|-------|
| Completeness | 30% | 100/100 |
| Type accuracy | 20% | 100/100 |
| Record count | 20% | 21/100 |
| No leakage | 15% | 100/100 |
| Filename valid | 15% | 100/100 |

### Model Contract Compliance

- ✅ **property-valuation**: 4/5 features present. Missing: proximityToAmenities
- ❌ **investment-analysis**: 2/5 features present. Missing: zoneAppreciation, marketDemand, macroInflation
- ❌ **semantic-search**: 1/3 features present. Missing: accessibilityScore, investmentPotential

### Null Percentages (non-zero only)

- `observed_price_mxn_per_m2`: 47.1%
- `hedonic_price_mxn_per_m2`: 47.1%
- `tod_potential_idx`: 5.9%
- `tod_maturity_idx`: 5.9%

### Warnings

- Only 17 records; enrichment datasets are acceptable at this size but consider merging with other datasets for model training

### Required Fixes

None

## Section 3 — How to Use

### Property Valuation Model
```python
import pandas as pd
df = pd.read_csv('Transporte-Urbano-Prima-Accesibilidad-Feb-2026-macro.csv')
# JOIN with property-level data on city/zone
# Use transit_premium_pct for proximityToMetro feature
# Use hedonic_coefficient for regression-based accessibility adjustment
df['proximityToMetro'] = df['transit_premium_pct'] / 35.0  # normalize to [0,1]
```

### Investment Analysis Model
```python
# Use deltaPax_pct as proxy for zoneAppreciation
# Use investment_signal_idx as proxy for marketDemand
df['zoneAppreciation'] = df['deltaPax_pct'] / 100.0  # normalize to [-1,1]
df['marketDemand'] = df['investment_signal_idx'] / 100.0  # normalize to [0,1]
```

### Semantic Search Model
```python
# Use accessibility_status, tod_potential_idx for embedding features
df['accessibilityScore'] = df['tod_potential_idx'] / 100.0
df['investmentPotential'] = df['investment_signal_idx'] / 100.0
```

### JOIN Strategy
- **property-valuation**: JOIN on `city` + `transport_mode` → enrich property records with accessibility premium
- **investment-analysis**: JOIN on `city` → add zone appreciation and market demand signals
- **semantic-search**: JOIN on `city` → add location and investment scores

### Limitations
- Price gradient data is CDMX-specific; extrapolation to other cities requires local calibration
- OD flow data is simulated (gravity model), not real OD matrix
- Investment signals are composite indices, not directly observed
- Only 2 time periods (Feb 2025, Feb 2026); insufficient for time-series modeling
