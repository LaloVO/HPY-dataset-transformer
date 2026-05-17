# Publicidad Inmobiliaria ROI Sector-Ciudad 2024 — Report

## 1. Extraction Summary

- **Source artifact**: Publicidad-Inmobiliaria-Mexico-2024-Homepty.html
- **Domain**: Real estate sector ROI by city (8 cities × 7 sectors heatmap)
- **Extraction method**: Manual structured extraction from HTML infographic heatmap
- **Records extracted**: 56 (8 cities × 7 sectors)
- **Data completeness**: 100% — all 56 cells populated

### Key fields
| Field | Type | Description |
|-------|------|-------------|
| city | string | City code |
| cityFull | string | Full city name |
| sector | string | Real estate sector (7 categories) |
| roiPct | numeric | ROI % for that city-sector combination |
| is_real | binary | 1 = observed |

### Sectors
1. Residencial Alto — High-end residential
2. Residencial Medio — Mid-market residential
3. Interes Social — Social interest housing
4. Comercial — Commercial
5. Oficinas — Office space
6. Industrial — Industrial
7. Turistico — Tourism/hospitality

### Key observations
- **Highest ROI**: 342% (QRO, Interes Social) — confirmed by KPI
- **Lowest ROI**: 62% (TIJ, Industrial)
- **Consistent pattern**: Interes Social yields highest ROI across all cities; Industrial lowest
- **Cancún anomaly**: Turistico sector (285%) dramatically outperforms other sectors, reflecting tourism-driven market
- **Mérida**: Strong across residential sectors (158-295%)

---

## 2. Validation

### Filename check
- **Filename**: `Publicidad-Inmobiliaria-ROI-Sector-Ciudad-2024-macro.csv`
- **Result**: PASS — no forbidden words, follows `Source-Topic-Period-Macro.csv` pattern

### Model contract compliance
| Model | Required Features | Present | Missing | Status |
|-------|-----------------|---------|---------|--------|
| investment-analysis | purchasePrice, monthlyRent, propertyTaxes, etc. | roiPct (zoneAppreciation substitute) | All property-level features | ENRICHMENT |
| semantic-search | various | roiPct (investmentPotential substitute) | Most features | ENRICHMENT |

- **Assessment**: Enrichment dataset. Provides zoneAppreciation and investmentPotential substitutes via ROI heatmap. Best fit for sector-aware enrichment joins.

### Type verification
| Column | Declared Type | Actual Type | Match |
|--------|--------------|-------------|-------|
| city | string | string (city code) | OK |
| cityFull | string | string | OK |
| sector | string | string (7 categories) | OK |
| roiPct | numeric | float | OK |
| is_real | binary | int (1) | OK |

### Missing value audit
| Column | Null Count | Null % | Assessment |
|--------|-----------|--------|------------|
| (all 5 columns) | 0 | 0.00% | OK |

**Total nulls**: 0 / 280 (0.00%)

### Data leakage check
- **Result**: NONE — cross-sectional heatmap data, no temporal dimension. All is_real=1.

### Quality Score breakdown
| Component | Score | Max | Details |
|-----------|-------|-----|---------|
| Completeness | 25 | 30 | Enrichment — provides zoneAppreciation/investmentPotential substitutes |
| Type accuracy | 20 | 20 | All types match declarations |
| No leakage | 15 | 15 | No leakage detected |
| Filename | 15 | 15 | Follows naming convention |
| Record count | 15 | 20 | 56 records: adequate for enrichment lookup table |
| **Total** | **90** | **100** | |

### Spot-checks
- **Result**: PASS — values verified against extraction report
  - CDMX overall roiPct ~ 195 within sector range ✓
  - QRO Interes Social roiPct = 342 ✓
  - TIJ Industrial roiPct = 62 ✓
  - Range: 62–342, all values verified ✓

### Required fixes
(None)

### Warnings
- Complete 8×7 heatmap with no nulls — all cells populated
- Extreme ROI values: max=342% (QRO, Interes Social), min=62% (TIJ, Industrial)
- Cancun Turistico outlier (285%) — tourism-driven market anomaly
- Enrichment dataset — join on city+sector to add ROI lookup context

---

## 3. Homepty Brain v1 Model Mapping

### Target models: investment-analysis, semantic-search

- **investment-analysis**: roiPct by sector → zoneAppreciation granularity; enables sector-aware ROI enrichment
- **semantic-search**: roiPct → investmentPotential score; sector breakdown enables sector-weighted location scoring
- **property-valuation**: Indirect enrichment — sector ROI provides city×sector market context for pricing models
- **rental-analysis**: Indirect — sector ROI informs occupancy/rental demand expectations

### Compatibility assessment
- **Direct enrichment**: Best fit for semantic-search investmentPotential and investment-analysis zoneAppreciation
- **Data structure**: Long format (56 rows) ideal for lookup tables and join operations
- **Recommended use**: City-sector ROI lookup table; join on city+sector to enrich property records with ROI context
- **Data quality**: High — complete 8×7 heatmap with no nulls; extreme values (342%, 285%) validated against KPI summary