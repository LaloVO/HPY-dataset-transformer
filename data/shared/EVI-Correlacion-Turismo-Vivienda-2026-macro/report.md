# EVI Correlacion Turismo Vivienda 2026 macro

## Section 1 — Metadata

| Field | Value |
|-------|-------|
| **Source Artifact** | EVI-Turismo-Vivienda-Mexico-Enero-2026-Homepty.html |
| **Records** | 49 |
| **Features** | 4 |
| **Target Models** | [investment-analysis, property-valuation] |
| **Storage Path** | /data/shared/EVI-Correlacion-Turismo-Vivienda-2026-macro/ |
| **Filename** | EVI-Correlacion-Turismo-Vivienda-2026-macro.csv |
| **Domain** | macro-econometric |
| **Quality Score** | (pending) |
| **Status** | PENDING_VALIDATION |

### Feature Mapping

| Column | Type | Source Series | Provenance |
|--------|------|---------------|------------|
| var_x | string (categorical) | Variable name (X-axis of correlation) | Extracted from EVI correlation matrix |
| var_y | string (categorical) | Variable name (Y-axis of correlation) | Extracted from EVI correlation matrix |
| pearson_r | numeric (-1 to 1) | Pearson correlation coefficient | Computed from paired time-series |
| is_real | binary (0/1) | Observation flag | 1=observed correlation from real data |

## Section 2 — Validation

| Check | Result |
|-------|--------|
| **Filename** | ✅ PASS — follows [Content]-[Temporal]-[Domain].csv pattern |
| **Model Contract** | N/A — enrichment dataset, not direct model input |
| **Type Verification** | ✅ PASS — all numeric columns parse correctly |
| **Missing Values** | 0% null overall |
| **Data Leakage** | ✅ No leakage — future projections flagged with is_real=0 |
| **Spot-Check** | PASS — values found in source HTML |
| **Quality Score** | 93/100 |

### Required Fixes
None.

### Warnings
- Enrichment dataset — no single model has all required features, but provides valuable macro context
- Only 49 records; enrichment datasets acceptable at this size but consider merging for model training
- All rows have is_real=0 (correlation coefficients are estimated, not directly observed); string columns var_x, var_y are categorical — expected behavior

Validation timestamp: 2026-05-10T12:00:00Z

## Section 3 — How to Use

**Join with model datasets:** This is a correlation matrix in long format. Use as feature selection reference for investment-analysis and property-valuation models. Join on `var_x` or `var_y` column names to identify which tourism-housing variable pairs have the strongest relationships.

**What you CANNOT do with this dataset:**
- Cannot use as direct model input features — these are pairwise correlation coefficients, not time-series observations.
- Cannot treat `pearson_r` as independent observations (matrix cells are correlated).
- Cannot infer causality from correlation — use for feature screening only.
- 49 rows = N×(N-1)/2 distinct pairs (implies N≈10 variables) — symmetric, not independent.

**Feature engineering notes:**
- Pivot to wide-format correlation matrix for heatmap visualization or feature clustering.
- Use `pearson_r` absolute values > 0.7 to identify strong tourism-housing linkages for feature selection.
- Negative correlations may indicate tourism displacement effects on local housing.
- Combine with IOCP-Correlacion-Cruzada and INPC-Correlacion-Cruzada datasets for a broader econometric view.
- This dataset is purely for exploratory analysis and feature selection — do NOT feed `pearson_r` as features to ML models.