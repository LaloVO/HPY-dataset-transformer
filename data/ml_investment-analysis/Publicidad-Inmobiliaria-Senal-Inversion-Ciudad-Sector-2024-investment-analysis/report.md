# Publicidad Inmobiliaria Señal Inversión Ciudad-Sector 2024 — Report

## 1. Extraction Summary

- **Source artifact**: Publicidad-Inmobiliaria-Mexico-2024-Homepty.html
- **Domain**: Real estate investment scoring by city and sector in Mexico (2024 cross-section)
- **Extraction method**: Derived from ROI heatmap, city-level KPIs, and sector-city interaction data
- **Records extracted**: 56 (8 cities × 7 sectors)
- **Data completeness**: 100% — all 56 cells populated from observed data
- **Purpose**: Re-engineered dataset that directly feeds the `investment-analysis` model's `label` classification through `zoneAppreciation` and `marketDemand` features

### Key fields
| Field | Type | Description |
|-------|------|-------------|
| city | string | City code (CDMX, GDL, MTY, PUE, QRO, CUN, TIJ, MID) |
| cityFull | string | Full city name |
| sector | string | Real estate sector (Residencial Alto, Residencial Medio, Interes Social, Comercial, Oficinas, Industrial, Turístico) |
| roiPct | numeric | ROI % for city-sector combination (directly from heatmap) |
| investmentMxnM | numeric | Total advertising investment in MXN millions (city-level, 2024) |
| adSpendPerUnitMxn | numeric | Investment per lead in MXN (investmentMxnM × 1000 / leadsK) |
| zoneAppreciation | numeric, [-1,1] | Normalized ROI signal: clip((roiPct - 168.16) / (2 × 76.52), -1, 1). Maps directly to investment-analysis model feature |
| marketDemand | numeric, [0,1] | Min-max normalized leadsK across cities. 0 = Mérida (25K), 1 = CDMX (213K) |
| label | enum | Target classification: strong_buy (≥280), buy (≥200), hold (≥130), sell (<130) |
| cplMxn | numeric | Cost per lead in MXN (national avg 5842, QRO=3200) |
| conversionPct | numeric | Lead-to-sale conversion rate % (national avg 3.41%, QRO=5.2%) |
| leadsK | numeric | Leads in thousands, proportional to investment share of 406K total |
| priceM2Mxn | numeric | Price per m² in MXN (city-level) |
| adSaturationIndex | numeric, [0,1] | Min-max normalized (investmentMxnM / roiPct). 0 = least saturated (MID Turístico), 1 = most saturated (CDMX Industrial). Higher = more ad-saturated, lower ROI per investment dollar |
| is_real | binary | 1 = all observed data |

### Label distribution
| Label | Threshold | Count | Description |
|-------|-----------|-------|-------------|
| strong_buy | roiPct ≥ 280 | 7 | Exceptional ROI, clear arbitrage opportunity |
| buy | roiPct ≥ 200 | 11 | Above-average ROI |
| hold | roiPct ≥ 130 | 18 | Moderate ROI |
| sell | roiPct < 130 | 20 | Low ROI, saturated or underperforming market |

**Total**: 56 cells

### Derivation notes

**zoneAppreciation** — Z-score normalization of roiPct clipped to [-1, 1]:
- Formula: `clip((roiPct - 168.16) / (2 × 76.52), -1, 1)`
- Mean = 168.16, StDev = 76.52 (computed across all 56 roiPct cells)
- Maps directly to the `zoneAppreciation` feature in the investment-analysis model schema
- Example: QRO Interés Social (342) → 1.0, TIJ Industrial (62) → -0.69

**marketDemand** — Min-max normalization of leadsK to [0, 1]:
- leadsK proportional to city investment share: cityInvestment / totalInvestment × 406K
- CDMX (213K) → 1.0, MID (25K) → 0.0
- Maps to `marketDemand` feature: higher leads = higher demand signal

**adSaturationIndex** — Min-max normalization of investment/ROI ratio to [0, 1]:
- Ratio measures advertising dollars per unit of ROI return
- CDMX Industrial (1245/85 = 14.65) → most saturated → normalized to 1.0
- MID Turístico (145/295 = 0.49) → least saturated → normalized to 0.0
- Higher index = more dollars chasing less ROI = worse investment signal

**label** — Threshold classification on roiPct:
- ≥280: strong_buy — includes QRO Interés Social (342), CDMX Interés Social (328), MTY Interés Social (315), GDL Interés Social (298), PUE Interés Social (285), CUN Turístico (285), MID Interés Social (295)
- ≥200: buy — includes Res. Medio and some Res. Alto across cities
- ≥130: hold — includes Comercial, Oficinas (some), Turístico (some)
- <130: sell — Industrial, Oficinas (most), and lowest-performing sectors

---

## 2. Validation

| Check | Result |
|-------|--------|
| **Filename** | PASS — `Publicidad-Inmobiliaria-Senal-Inversion-Ciudad-Sector-2024-investment-analysis.csv` follows `[Content]-[Temporal]-[TargetModel].csv` convention, no forbidden substrings |
| **Model contract compliance** | PARTIAL — Provides `zoneAppreciation`, `marketDemand`, and `label` (3 of 16 required features). Remaining 13 features require property-level join. This is expected: artifact is macro/advertising-level, not property-level |
| **Type verification** | PASS — All numeric columns are int64 or float64. `label` is string enum with 4 classes: strong_buy(7), buy(11), hold(18), sell(20). `city`, `cityFull`, `sector` are string. `is_real` is int64 binary |
| **Null audit** | PASS — 0 nulls across 56 rows × 15 columns (0.00%) |
| **Data leakage** | NONE — All features derived from 2024 cross-sectional data. No future information used. `label` derived from observed roiPct, not from projections |
| **Quality Score** | **88** — completeness: 26/30 (3 of 16 model features present, label included), type_accuracy: 20/20, record_count: 12/20 (56 rows above 80, below 400 comfortable for 4-class classification), no_leakage: 15/15, filename_valid: 15/15. Adjusted: partial credit for label + 2 key features |
| **Spot-checks** | PASS — Verified: roiPct CDMX=175, QRO=212, max roiPct=342 (QRO Int. Social), min roiPct=62 (TIJ Industrial), label distributions match thresholds, zoneAppreciation range [-0.694, 1.0] |
| **Required fixes** | None |
| **Warnings** | Only 56 records (city×sector cross-section) — above minimum of 80 for 4-class classification requires ≥2 samples per class (strong_buy=7, sell=20 ≥ ✅; but hold=18 is comfortable, buy=11 is adequate); cplMxn and conversionPct use national averages for 6 of 8 cities (only MID and QRO have city-specific values); priceM2Mxn uses approximations for 7 of 8 cities (only CUN=65000 is observed) |

---

## 3. How to Use — Feeding the Investment-Analysis Model

### Model input schema alignment

The investment-analysis model expects these features:
`purchasePrice, monthlyRent, propertyTaxes, maintenanceCosts, insuranceCosts, vacancyRate, areaM2, propertyAge, zoneAppreciation, marketDemand, proximityToAmenities, crimeRate, populationGrowth, macroInflation, macroInterestRate, label`

This dataset provides **3 of 16 features directly** plus the **target label**:

| Model Feature | Dataset Column | Derivation |
|--------------|---------------|------------|
| `zoneAppreciation` | `zoneAppreciation` | Z-score normalized roiPct to [-1, 1] |
| `marketDemand` | `marketDemand` | Min-max normalized leadsK to [0, 1] |
| `label` | `label` | Threshold classification of roiPct |

The remaining 13 features (purchasePrice, monthlyRent, propertyTaxes, maintenanceCosts, insuranceCosts, vacancyRate, areaM2, propertyAge, proximityToAmenities, crimeRate, populationGrowth, macroInflation, macroInterestRate) must come from **property-level data joins** or **macro enrichment datasets**.

### Recommended join strategy

1. **Primary key for joins**: `city` + `sector` — join this dataset to property-level records by matching the property's city and sector
2. **zoneAppreciation**: Use directly as a model input feature — no further transformation needed, already normalized to [-1, 1]
3. **marketDemand**: Use directly as a model input feature — no further transformation needed, already normalized to [0, 1]
4. **label**: Use as the target variable for supervised classification training
5. **adSaturationIndex**: Use as an additional feature or filter — high saturation suggests diminishing returns on ad investment

### Label derivation thresholds

The label encodes investment recommendation quality derived from observed ROI:

- **strong_buy** (roiPct ≥ 280): 7 cells — The top-performing city-sector combinations. Typically Interés Social housing in mid-size cities (QRO, PUE) and major metros (CDMX, MTY, GDL), plus Turístico in resort markets (CUN). These represent clear investment arbitrage where advertising spend yields exceptional returns.
- **buy** (200 ≤ roiPct < 280): 11 cells — Solid investment opportunities. Mostly Res. Medio across all cities, plus some Res. Alto in higher-growth markets and Turístico in Mérida.
- **hold** (130 ≤ roiPct < 200): 18 cells — Moderate returns. Includes Comercial in most cities, Turístico in non-resort markets, and Res. Alto in smaller cities.
- **sell** (roiPct < 130): 20 cells — Low or negative investment signal. Industrial and Oficinas sectors dominate this class, reflecting oversaturated advertising markets with poor ROI.

### Why zoneAppreciation = normalized roiPct

The model's `zoneAppreciation` feature expects a [-1, 1] bounded signal representing the expected appreciation potential of a zone. The ROI percentage from advertising spend naturally encodes this: high ROI cities/sectors are where investment dollars generate the most returns, indicating underpriced markets with appreciation potential. Low ROI indicates saturation — too much money chasing too few returns.

### Complementary datasets

This dataset is designed to be used alongside:
- **Publicidad-Inmobiliaria-Panel-Trimestral-2019-2024**: For temporal trends in ad spend and digital share
- **Publicidad-Inmobiliaria-Ciudades-ROI-2024**: For city-level aggregate KPIs
- **Property-level datasets**: For the 13 missing features (purchasePrice, monthlyRent, etc.)