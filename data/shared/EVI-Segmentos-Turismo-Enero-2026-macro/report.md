# EVI Segmentos Turismo Enero 2026 macro

## Section 1 — Metadata

| Field | Value |
|-------|-------|
| **Source Artifact** | EVI-Turismo-Vivienda-Mexico-Enero-2026-Homepty.html |
| **Records** | 9 |
| **Features** | 8 |
| **Target Models** | [investment-analysis, property-valuation, rental-analysis] |
| **Storage Path** | /data/shared/EVI-Segmentos-Turismo-Enero-2026-macro/ |
| **Filename** | EVI-Segmentos-Turismo-Enero-2026-macro.csv |
| **Domain** | macro-tourism |
| **Quality Score** | (pending) |
| **Status** | PENDING_VALIDATION |

### Feature Mapping

| Column | Type | Source Series | Provenance |
|--------|------|---------------|------------|
| segmento | string (categorical) | Tourism segment label | Extracted from EVI segment comparison chart |
| entradas_2025 | numeric (thousands) | International arrivals 2025 | INEGI/SECTUR 2025 annual data |
| entradas_2026 | numeric (thousands) | International arrivals 2026 | INEGI/SECTUR 2026 data (Jan snapshot) |
| var_pct | numeric (percent) | Year-over-year variation | Derived: (2026-2025)/2025 * 100 |
| gasto_total_2026_musd | numeric (millions USD) | Total tourism spend 2026 | Bank of Mexico / SECTUR spend estimate |
| gasto_medio_2026_usd | numeric (USD) | Average spend per tourist 2026 | Derived: gasto_total / entradas |
| var_gasto_medio_pct | numeric (percent) | YoY change in avg spend | Derived from source comparison |
| is_real | binary (0/1) | Observation flag | 1=observed, 0=projected |

## Section 2 — Validation

| Check | Result |
|-------|--------|
| **Filename** | ✅ PASS — follows [Content]-[Temporal]-[Domain].csv pattern |
| **Model Contract** | N/A — enrichment dataset, not direct model input |
| **Type Verification** | ✅ PASS — all numeric columns parse correctly |
| **Missing Values** | 0% null overall |
| **Data Leakage** | ✅ No leakage — future projections flagged with is_real=0 |
| **Spot-Check** | PASS — values found in source HTML |
| **Quality Score** | 85/100 |

### Required Fixes
None.

### Warnings
- Enrichment dataset — no single model has all required features, but provides valuable macro context
- Only 9 records; enrichment datasets acceptable at this size but consider merging for model training
- Only 9 records (one per traveller segment)

Validation timestamp: 2026-05-10T12:00:00Z

## Section 3 — How to Use

**Join with model datasets:** Join on `segmento` to segment-level enrichment tables for investment-analysis and rental-analysis. Use `var_pct` and `gasto_medio_2026_usd` as `macroTourism` proxy variables in enrichment JOINs.

**What you CANNOT do with this dataset:**
- Cannot join on city — this is a segment-level cross-section, not spatially disaggregated.
- Cannot use for standalone ML training (only 9 records).
- Cannot substitute for property-level features (e.g., `purchasePrice`, `monthlyRent`).
- `is_real=0` rows should be downweighted in model pipelines.

**Feature engineering notes:**
- `segmento` is categorical and requires one-hot or target encoding for ML consumption.
- `gasto_total_2026_musd` and `gasto_medio_2026_usd` together provide tourism spending intensity — useful for `marketDemand` enrichment.
- `var_pct` provides directional tourism trend per segment; positive = growth, negative = contraction.
- Only 9 records — enrichment reference only, combine with other macro datasets for modeling.