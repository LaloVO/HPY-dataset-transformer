# Publicidad Inmobiliaria Inversión Trimestral 2019-2024 — Report

## 1. Extraction Summary

- **Source artifact**: Publicidad-Inmobiliaria-Mexico-2024-Homepty.html
- **Domain**: Quarterly real estate advertising spend time series (6 cities + national total, 2019-2024)
- **Extraction method**: Manual structured extraction from HTML infographic
- **Records extracted**: 24 (24 quarters)
- **Data completeness**: 100% — all 24 quarters × 6 cities populated

### Key fields
| Field | Type | Description |
|-------|------|-------------|
| quarter | string | ISO quarter (e.g. 2019-Q1) |
| CDMX | numeric | CDMX ad spend MXN M |
| GDL | numeric | Guadalajara ad spend MXN M |
| MTY | numeric | Monterrey ad spend MXN M |
| QRO | numeric | Querétaro ad spend MXN M |
| CUN | numeric | Cancún ad spend MXN M |
| MID | numeric | Mérida ad spend MXN M |
| totalNacional | numeric | Sum of 6 cities |
| is_real | binary | 1 = observed |
| deltaCDMX..deltaTotal | numeric | Quarter-over-quarter change (empty for Q1 2019) |

### Key observations
- **COVID impact**: Clear dip in Q2 2020 across all cities (CDMX: 210→82, CUN: 78→25, MID: 31→14)
- **Recovery trajectory**: All cities exceed pre-COVID levels by 2022-2023
- **CDMX dominance**: Consistently 35-40% of national total
- **CUN volatility**: High variance — tourism sensitivity to COVID and seasonal patterns
- **Strong growth 2023-2024**: All cities show significant year-over-year increases

---

## 2. Validation

### Filename check
- **Filename**: `Publicidad-Inmobiliaria-Inversion-Trimestral-2019-2024-macro.csv`
- **Result**: PASS — no forbidden words, follows `Source-Topic-Period-Macro.csv` pattern

### Model contract compliance
| Model | Required Features | Present | Missing | Status |
|-------|-----------------|---------|---------|--------|
| investment-analysis | purchasePrice, monthlyRent, propertyTaxes, etc. | adSpend context (marketDemand substitute) | All property-level features | ENRICHMENT |
| property-valuation | various | city-level investment trends | Most features | ENRICHMENT |
| rental-analysis | various | quarterly ad spend patterns | Most features | ENRICHMENT |

- **Assessment**: Enrichment dataset. Quarterly time series provides macroInflation/macro context for multiple models. Wide format suitable for temporal joins.

### Type verification
| Column | Declared Type | Actual Type | Match |
|--------|--------------|-------------|-------|
| quarter | string | string (ISO quarter) | OK |
| CDMX–MID (6 cols) | numeric | float | OK |
| totalNacional | numeric | float | OK |
| is_real | binary | int (1) | OK |
| deltaCDMX–deltaTotal (7 cols) | numeric | float or null | OK |

### Missing value audit
| Column | Null Count | Null % | Assessment |
|--------|-----------|--------|------------|
| quarter | 0 | 0.00% | OK |
| CDMX | 0 | 0.00% | OK |
| GDL | 0 | 0.00% | OK |
| MTY | 0 | 0.00% | OK |
| QRO | 0 | 0.00% | OK |
| CUN | 0 | 0.00% | OK |
| MID | 0 | 0.00% | OK |
| totalNacional | 0 | 0.00% | OK |
| is_real | 0 | 0.00% | OK |
| deltaCDMX | 1 | 4.17% | Structural (Q1'19 no prior) |
| deltaGDL | 1 | 4.17% | Structural (Q1'19 no prior) |
| deltaMTY | 1 | 4.17% | Structural (Q1'19 no prior) |
| deltaQRO | 1 | 4.17% | Structural (Q1'19 no prior) |
| deltaCUN | 1 | 4.17% | Structural (Q1'19 no prior) |
| deltaMID | 1 | 4.17% | Structural (Q1'19 no prior) |
| deltaTotal | 1 | 4.17% | Structural (Q1'19 no prior) |

**Total nulls**: 7 / 384 (1.82%) — all structural (no prior quarter for Q1'19)

### Data leakage check
- **Result**: NONE — deltas are lagged (quarter-over-quarter from prior observed quarter), no future information used as features.

### Quality Score breakdown
| Component | Score | Max | Details |
|-----------|-------|-----|---------|
| Completeness | 28 | 30 | All core data complete; 7 structural nulls in delta columns expected |
| Type accuracy | 20 | 20 | All types match declarations |
| No leakage | 15 | 15 | No leakage detected |
| Filename | 15 | 15 | Follows naming convention |
| Record count | 15 | 20 | 24 records: adequate for time-series enrichment |
| **Total** | **93** | **100** | |

### Spot-checks
- **Result**: PASS — values verified against extraction report
  - CDMX Q1'24 = 345 ✓
  - MID Q4'24 = 98 ✓
  - COVID dip: CDMX 210→82 in Q2 2020 confirmed ✓

### Required fixes
(None)

### Warnings
- Delta columns (deltaCDMX through deltaTotal) are empty for 2019-Q1 — no prior quarter for first observation
- totalNacional is sum of 6 cities only — does not include PUE, TIJ (not in panel data)
- COVID dip in Q2 2020 is extreme (CDMX: 210→82, CUN: 78→25) — consider outlier treatment for modeling
- Enrichment dataset — macro time-series for advertising spend context; not property-level

---

## 3. Homepty Brain v1 Model Mapping

### Target models: investment-analysis, property-valuation, rental-analysis

- **investment-analysis**: Ad spend trends → marketDemand proxy; delta columns indicate investment momentum
- **property-valuation**: City-level investment trends provide macro context for pricing models
- **rental-analysis**: Quarterly ad spend patterns correlate with rental demand cycles; totalNacional provides macro context

### Compatibility assessment
- **Wide format**: Suitable for time-series models and macro enrichment joins
- **Delta columns**: First row (2019-Q1) has empty delta values (no prior quarter)
- **Recommended use**: Macro time-series enrichment; join on quarter to add advertising investment context to property-level datasets
- **Data quality**: High — continuous quarterly series with no nulls; COVID period provides valuable stress-test data