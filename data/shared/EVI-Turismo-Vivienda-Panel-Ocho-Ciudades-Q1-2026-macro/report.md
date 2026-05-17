# EVI Turismo Vivienda Panel Ocho Ciudades Q1 2026 macro

## Section 1 — Metadata

| Field | Value |
|-------|-------|
| **Source Artifact** | EVI-Turismo-Vivienda-Mexico-Enero-2026-Homepty.html |
| **Records** | 8 |
| **Features** | 12 |
| **Target Models** | [investment-analysis, property-valuation, semantic-search] |
| **Storage Path** | /data/shared/EVI-Turismo-Vivienda-Panel-Ocho-Ciudades-Q1-2026-macro/ |
| **Filename** | EVI-Turismo-Vivienda-Panel-Ocho-Ciudades-Q1-2026-macro.csv |
| **Domain** | macro-tourism-housing |
| **Quality Score** | (pending) |
| **Status** | PENDING_VALIDATION |

### Feature Mapping

| Column | Type | Source Series | Provenance |
|--------|------|---------------|------------|
| ciudad | string (categorical) | City name | EVI panel city label |
| tipo | string (categorical) | Tourism/housing type classification | Derived from source segmentation |
| precio_m2_usd | numeric (USD) | Price per m² in USD | SHF/INEGI housing index, converted to USD |
| apreciacion_aa_pct | numeric (percent) | Year-over-year price appreciation | Derived from price series |
| str_penetracion_pct | numeric (percent) | STR (short-term rental) penetration rate | AirDNA/Homepty STR analytics |
| rend_str_bruto_pct | numeric (percent) | Gross STR yield | Derived: STR revenue / property value |
| rend_renta_tradicional_pct | numeric (percent) | Traditional rental yield | Derived: annual rent / property value |
| turistas_intl | numeric (thousands) | International tourist arrivals per city | SECTUR city tourism data |
| indice_presion | numeric (index) | Tourism pressure index | Composite derived from tourist density and housing impact |
| intensidad_turistica_pct | numeric (percent) | Tourism intensity (tourists per resident) | Derived from population and tourist counts |
| zonaAppreciation | numeric (percent) | Zone-level appreciation | Derived from SHF index by zone |
| is_real | binary (0/1) | Observation flag | 1=observed, 0=projected/estimated |

## Section 2 — Validation

| Check | Result |
|-------|--------|
| **Filename** | ✅ PASS — follows [Content]-[Temporal]-[Domain].csv pattern |
| **Model Contract** | N/A — enrichment dataset, not direct model input |
| **Type Verification** | ✅ PASS — all numeric columns parse correctly |
| **Missing Values** | 0% null overall |
| **Data Leakage** | ✅ No leakage — future projections flagged with is_real=0 |
| **Spot-Check** | PASS — values found in source HTML |
| **Quality Score** | 84/100 |

### Required Fixes
None.

### Warnings
- Enrichment dataset — no single model has all required features, but provides valuable macro context
- Only 8 records; enrichment datasets acceptable at this size but consider merging for model training
- Only 8 records (one per city); turistas_intl and tipo are categorical, require encoding for ML

Validation timestamp: 2026-05-10T12:00:00Z

## Section 3 — How to Use

**Join with model datasets:** Join on `ciudad` to city-level enrichment tables (SHF prices, INPC city data, Banxico regional data). Use `precio_m2_usd` and `apreciacion_aa_pct` as `zoneAppreciation` proxies for property-valuation. Use `rend_str_bruto_pct` for rental-analysis yield context.

**What you CANNOT do with this dataset:**
- Cannot join on property-level keys (no address or property ID).
- Cannot use for standalone ML training (only 8 records).
- Cannot treat `indice_presion` and `intensidad_turistica_pct` as directly observed — they are derived composites.
- `is_real=0` rows (if any) are estimates, not observed.

**Feature engineering notes:**
- `ciudad` is categorical (8 cities) — requires encoding for ML.
- `tipo` provides tourism type segmentation (e.g., "Sol y Playa", "Cultural") — useful for semantic-search enrichment.
- `rend_str_bruto_pct` vs `rend_renta_tradicional_pct` gap measures Airbnb/STR premium — key for rental-analysis.
- `str_penetracion_pct` indicates short-term rental saturation — high values signal regulatory risk.
- `indice_presion` is a composite metric; decompose into components for transparent feature engineering if needed.
- Only 8 records — cross-sectional enrichment only; combine with time-series datasets for temporal modeling.