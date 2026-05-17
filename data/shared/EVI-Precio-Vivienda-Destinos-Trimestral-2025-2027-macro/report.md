# EVI Precio Vivienda Destinos Trimestral 2025-2027 macro

## Section 1 — Metadata

| Field | Value |
|-------|-------|
| **Source Artifact** | EVI-Turismo-Vivienda-Mexico-Enero-2026-Homepty.html |
| **Records** | 27 |
| **Features** | 5 |
| **Target Models** | [rental-analysis, property-valuation, investment-analysis] |
| **Storage Path** | /data/shared/EVI-Precio-Vivienda-Destinos-Trimestral-2025-2027-macro/ |
| **Filename** | EVI-Precio-Vivienda-Destinos-Trimestral-2025-2027-macro.csv |
| **Domain** | macro-housing-price |
| **Quality Score** | (pending) |
| **Status** | PENDING_VALIDATION |

### Feature Mapping

| Column | Type | Source Series | Provenance |
|--------|------|---------------|------------|
| timestamp | string (ISO quarter) | Quarterly time index | Extracted from EVI housing price series |
| ciudad | string (categorical) | City/destination name | EVI destination label |
| precio_m2_usd | numeric (USD) | Price per m² in USD | SHF/INEGI housing index, converted to USD |
| is_real | binary (0/1) | Observation flag | 1=observed, 0=projected |
| tipo | string (categorical) | Tourism/destination type | SECTUR destination classification |

## Section 2 — Validation

| Check | Result |
|-------|--------|
| **Filename** | ✅ PASS — follows [Content]-[Temporal]-[Domain].csv pattern |
| **Model Contract** | N/A — enrichment dataset, not direct model input |
| **Type Verification** | ✅ PASS — all numeric columns parse correctly |
| **Missing Values** | 0% null overall |
| **Data Leakage** | ✅ No leakage — future projections flagged with is_real=0 |
| **Spot-Check** | PASS — values found in source HTML |
| **Quality Score** | 90/100 |

### Required Fixes
None.

### Warnings
- Enrichment dataset — no single model has all required features, but provides valuable macro context
- Only 27 records; enrichment datasets acceptable at this size but consider merging for model training
- 12 of 27 rows have is_real=0 (projected quarters from Q2-2026 onward); tipo is categorical

Validation timestamp: 2026-05-10T12:00:00Z

## Section 3 — How to Use

**Join with model datasets:** Join on `ciudad` + `timestamp` to city-level enrichment tables (SHF prices, INPC city data, Banxico regional). Use `precio_m2_usd` as `zoneAppreciation` proxy and tourism-adjusted housing price context for property-valuation models.

**What you CANNOT do with this dataset:**
- Cannot use `is_real=0` projected values as observed data in training without downweighting.
- Cannot join on property-level keys (no address or property ID).
- Cannot use as sole source for housing prices — should be cross-referenced with SHF and INPC datasets.
- Quarterly frequency requires temporal alignment for monthly model JOINs.

**Feature engineering notes:**
- `precio_m2_usd` is in USD — convert to MXN using quarterly average exchange rate for model consistency.
- `tipo` provides tourism destination classification — useful for rental-analysis yield differentiation.
- Create `delta_precio_q_pct` (quarterly % change) and `delta_precio_aa_pct` (annual % change) as derived features.
- Consider merging with EVI-Turismo-Vivienda-Panel-Ocho-Ciudades for richer city-level features (STR yield, tourism intensity).
- `is_real=0` rows represent projected/forecast prices — weight accordingly in training pipelines.