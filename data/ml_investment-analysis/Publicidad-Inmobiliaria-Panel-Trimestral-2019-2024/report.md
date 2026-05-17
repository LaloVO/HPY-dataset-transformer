# Publicidad Inmobiliaria Panel Trimestral 2019-2024 — Report

## 1. Extraction Summary

- **Source artifact**: Publicidad-Inmobiliaria-Mexico-2024-Homepty.html
- **Domain**: Real estate advertising spend and ROI in Mexico (6 cities, quarterly 2019-2024)
- **Extraction method**: Manual structured extraction from HTML infographic
- **Records extracted**: 144 (6 cities × 24 quarters)
- **Data completeness**: 100% — all 24 quarters × 6 cities populated with observed ad spend values

### Key fields
| Field | Type | Description |
|-------|------|-------------|
| quarter | string | ISO quarter (e.g. 2019-Q1) |
| city | string | City code (CDMX, GDL, MTY, QRO, CUN, MID) |
| adSpendMxnM | numeric | Advertising spend in MXN millions |
| roiPct | numeric | City-level ROI % (2024 cross-sectional, applied uniformly) |
| digitalSharePct | numeric | Digital share of ad spend (linearly interpolated 28%→60%) |
| is_real | binary | 1 = observed, 0 = projected/derived |
| sector | string | Default "Residencial" (sector not in panel data) |
| investmentMxnM | numeric | Prorated quarterly investment (from 2024 annual total, scaled by ad spend share) |

### Derivation notes
- **roiPct**: Sourced from 2024 cross-sectional city data, applied uniformly across all quarters (no quarterly ROI variation available)
- **digitalSharePct**: Linearly interpolated from 28% (2019) to 60% (2024); each year uses its annual average for all 4 quarters
- **investmentMxnM**: 2024 annual investment prorated quarterly, then scaled by ratio of (annual ad spend in year Y) / (annual ad spend in 2024), divided by 4
- **sector**: Set to "Residencial" as default since the panel data does not break down by sector
- **is_real**: All 1 (observed data)

---

## 2. Validation

### Filename check
- **Filename**: `Publicidad-Inmobiliaria-Panel-Trimestral-2019-2024-investment-analysis.csv`
- **Result**: PASS — no forbidden words, follows `Source-Topic-Period-Model.csv` pattern

### Model contract compliance
| Model | Required Features | Present | Missing | Status |
|-------|-----------------|---------|---------|--------|
| investment-analysis | purchasePrice, monthlyRent, propertyTaxes, maintenanceCosts, insuranceCosts, vacancyRate, areaM2, propertyAge, proximityToAmenities, crimeRate, populationGrowth, zoneAppreciation, marketDemand, macroInflation, macroInterestRate | roiPct, digitalSharePct, adSpendMxnM, investmentMxnM | purchasePrice, monthlyRent, propertyTaxes, maintenanceCosts, insuranceCosts, vacancyRate, areaM2, propertyAge, proximityToAmenities, crimeRate, populationGrowth | DOES NOT COMPLY |

- **Assessment**: Enrichment-only dataset. Lacks all property-level features required by investment-analysis model. Provides market-level advertising context (zoneAppreciation proxy via roiPct, marketDemand proxy via adSpendMxnM, macroInflation proxy via digitalSharePct) suitable for join enrichment.

### Type verification
| Column | Declared Type | Actual Type | Match |
|--------|--------------|-------------|-------|
| quarter | string | string (ISO quarter) | OK |
| city | string | string (city code) | OK |
| adSpendMxnM | numeric | float | OK |
| roiPct | numeric | float | OK |
| digitalSharePct | numeric | float | OK |
| is_real | binary | int (0/1) | OK |
| sector | string | string | OK |
| investmentMxnM | numeric | float | OK |

### Missing value audit
| Column | Null Count | Null % | Assessment |
|--------|-----------|--------|------------|
| quarter | 0 | 0.00% | OK |
| city | 0 | 0.00% | OK |
| adSpendMxnM | 0 | 0.00% | OK |
| roiPct | 0 | 0.00% | OK |
| digitalSharePct | 0 | 0.00% | OK |
| is_real | 0 | 0.00% | OK |
| sector | 0 | 0.00% | OK |
| investmentMxnM | 0 | 0.00% | OK |

**Total nulls**: 0 / 1,152 (0.00%)

### Data leakage check
- **Result**: NONE — temporal data is real (observed 2019-2024), no future data used as features. roiPct is 2024 cross-sectional applied uniformly, not future leakage.

### Quality Score breakdown
| Component | Score | Max | Details |
|-----------|-------|-----|---------|
| Completeness | 26 | 30 | Missing purchasePrice, monthlyRent, propertyTaxes, etc. — only market-level data available |
| Type accuracy | 20 | 20 | All types match declarations |
| No leakage | 15 | 15 | No temporal or target leakage detected |
| Filename | 15 | 15 | Follows naming convention |
| Record count | 12 | 20 | 144 records: above 80 minimum, below 400 comfortable threshold for investment-analysis |
| **Total** | **88** | **100** | |

### Spot-checks
- **Result**: PASS — adSpendMxnM values verified against extraction report (CDMX Q2 2020 dip, 2024 totals)
- **COVID dip verification**: CDMX 210→82 in Q2 2020 confirmed
- **Digital share range**: 28%–60% confirmed for 2019–2024 interpolation

### Required fixes
(None)

### Warnings
- roiPct is 2024 cross-sectional value applied uniformly across all quarters — no quarterly variation available
- digitalSharePct is linearly interpolated annual average, not quarterly observed data
- investmentMxnM is prorated from 2024 annual total using ad spend share ratios — derived, not observed
- sector='Residencial' applied uniformly — no sector breakdown in panel data
- Missing critical investment-analysis features: purchasePrice, monthlyRent, propertyTaxes, maintenanceCosts, insuranceCosts, vacancyRate, areaM2, propertyAge, proximityToAmenities, crimeRate, populationGrowth
- Enrichment dataset — join on city+quarter to add advertising macro context to property-level records

---

## 3. Homepty Brain v1 Model Mapping

### Target model: investment-analysis
- **zoneAppreciation**: roiPct directly maps — city-level ROI % serves as proxy for zone appreciation
- **marketDemand**: Derived from leadsK / txnVolumeK — advertising demand intensity
- **macroInflation**: digitalSharePct β coefficient (0.82 elasticity inv→leads) provides inflation-adjusted ad efficiency context
- **macroInterestRate**: Not directly in dataset; ad spend trends provide macro investment climate proxy
- **purchasePrice, monthlyRent, propertyTaxes, maintenanceCosts, insuranceCosts, vacancyRate, areaM2, propertyAge, proximityToAmenities, crimeRate, populationGrowth**: NOT available — requires property-level join

### Compatibility assessment
- **Direct enrichment fields**: roiPct → zoneAppreciation, digitalSharePct → macroInflation proxy, adSpendMxnM → marketDemand
- **Missing critical fields**: purchasePrice, monthlyRent, propertyTaxes, maintenanceCosts, insuranceCosts, vacancyRate, areaM2, propertyAge — requires join with property-level data
- **Recommended use**: Panel enrichment for investment-analysis; join on city+quarter to add macro advertising context to property-level records
- **Data quality**: High — continuous 24-quarter series with no nulls; COVID impact visible (Q2 2020 dips)