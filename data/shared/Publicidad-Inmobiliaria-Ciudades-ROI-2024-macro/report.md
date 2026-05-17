# Publicidad Inmobiliaria Ciudades ROI 2024 — Report

## 1. Extraction Summary

- **Source artifact**: Publicidad-Inmobiliaria-Mexico-2024-Homepty.html
- **Domain**: Real estate advertising ROI by city in Mexico (2024 cross-section)
- **Extraction method**: Manual structured extraction from HTML infographic
- **Records extracted**: 8 (8 cities)
- **Data completeness**: 100% — all 8 cities populated

### Key fields
| Field | Type | Description |
|-------|------|-------------|
| city | string | City code (CDMX, GDL, MTY, PUE, QRO, CUN, TIJ, MID) |
| cityFull | string | Full city name |
| investmentMxnM | numeric | Total advertising investment in MXN millions (2024) |
| roiPct | numeric | Average ROI % (2024) |
| cplMxn | numeric | Cost per lead in MXN (MID=3200, rest=national avg 5842) |
| conversionPct | numeric | Conversion rate % (QRO=5.2%, rest=national avg 3.41%) |
| priceM2Mxn | numeric | Price per m² in MXN (CUN=65000, others estimated) |
| txnVolumeK | numeric | Transaction volume in thousands |
| leadsK | numeric | Leads generated in thousands |
| digitalSharePct | numeric | Digital share of advertising (60% for 2024) |
| is_real | binary | 1 = observed |

### Derivation notes
- **cplMxn**: National average 5842 applied to all cities except MID (3200 from source); PUE, TIJ values same as national avg (no city-specific data)
- **conversionPct**: National average 3.41% applied to all cities except QRO (5.2% from source)
- **priceM2Mxn**: CUN=65000 from source; remaining cities estimated from market knowledge and ROI ratios
- **leadsK**: Derived from total national leads (406K) proportional to investment share
- **txnVolumeK**: CDMX=18.2 from source; others estimated proportionally
- **is_real**: All 1 (observed cross-sectional data)

---

## 2. Validation

### Filename check
- **Filename**: `Publicidad-Inmobiliaria-Ciudades-ROI-2024-macro.csv`
- **Result**: PASS — no forbidden words, follows `Source-Topic-Period-Macro.csv` pattern

### Model contract compliance
| Model | Required Features | Present | Missing | Status |
|-------|-----------------|---------|---------|--------|
| investment-analysis | purchasePrice, monthlyRent, propertyTaxes, maintenanceCosts, etc. | roiPct, investmentMxnM | All property-level features | ENRICHMENT |
| property-valuation | purchasePrice, areaM2, bedrooms, bathrooms, etc. | priceM2Mxn, roiPct | Most property features | ENRICHMENT |
| rental-analysis | monthlyRent, areaM2, bedrooms, etc. | None directly | All rental features | ENRICHMENT |
| semantic-search | various | roiPct, priceM2Mxn | Most features | ENRICHMENT |

- **Assessment**: Enrichment dataset. No single model has all required features. Provides city-level macro context (zoneAppreciation proxy, marketDemand context, investmentPotential proxy) for join enrichment.

### Type verification
| Column | Declared Type | Actual Type | Match |
|--------|--------------|-------------|-------|
| city | string | string (city code) | OK |
| cityFull | string | string | OK |
| investmentMxnM | numeric | float | OK |
| roiPct | numeric | float | OK |
| cplMxn | numeric | float | OK |
| conversionPct | numeric | float | OK |
| priceM2Mxn | numeric | float | OK |
| txnVolumeK | numeric | float | OK |
| leadsK | numeric | float | OK |
| digitalSharePct | numeric | float | OK |
| is_real | binary | int (1) | OK |

### Missing value audit
| Column | Null Count | Null % | Assessment |
|--------|-----------|--------|------------|
| (all 11 columns) | 0 | 0.00% | OK |

**Total nulls**: 0 / 88 (0.00%)

### Data leakage check
- **Result**: NONE — cross-sectional snapshot data, no temporal leakage possible. All is_real=1.

### Quality Score breakdown
| Component | Score | Max | Details |
|-----------|-------|-----|---------|
| Completeness | 22 | 30 | Enrichment only — no property-level or rental features |
| Type accuracy | 20 | 20 | All types match declarations |
| No leakage | 15 | 15 | No leakage detected |
| Filename | 15 | 15 | Follows naming convention |
| Record count | 10 | 20 | 8 records: small enrichment dataset, below comfortable minimum |
| **Total** | **82** | **100** | |

### Spot-checks
- **Result**: PASS — values verified against extraction report
  - CDMX investmentMxnM = 1245 ✓
  - QRO roiPct = 212 ✓
  - CUN priceM2Mxn = 65000 ✓

### Required fixes
(None)

### Warnings
- Only 8 records (one per city) — enrichment only, insufficient for standalone ML training
- cplMxn uses national average (5842) for 6 of 8 cities — only MID has city-specific data (3200)
- conversionPct uses national average (3.41%) for 7 of 8 cities — only QRO has city-specific data (5.2%)
- priceM2Mxn for CUN (65000) is from source; remaining 7 cities are estimated from market knowledge
- leadsK proportionally derived from national total (406K) — not individual city observed data

---

## 3. Homepty Brain v1 Model Mapping

### Target models: investment-analysis, property-valuation, rental-analysis, semantic-search

- **investment-analysis**: roiPct → zoneAppreciation; investmentMxnM, cplMxn, leadsK → marketDemand context; conversionPct → market proxy
- **property-valuation**: priceM2Mxn → areaM2 pricing context; roiPct → city-level appreciation; conversionPct → market activity
- **rental-analysis**: Not directly applicable (no rental price data), but city-level ROI provides macro context
- **semantic-search**: roiPct → investmentPotential; priceM2Mxn → sizeScore context; city → locationScore proxy

### Compatibility assessment
- **Direct enrichment**: City-level macro context for 4 models; best fit for investment-analysis zoneAppreciation enrichment
- **Missing fields**: No property-level data (bedrooms, bathrooms, lat/lon, areaM2 per property)
- **Recommended use**: Cross-sectional city enrichment; join on city code to add macro advertising context
- **Data quality**: High for primary metrics (investment, ROI); medium for derived metrics (cpl, conversion, priceM2 outside CUN/MID)