# MEITEF Correlación y PCA Q3-2025 — Dataset Report

## Section 1: Metadata

| Field | Value |
|-------|-------|
| **Dataset ID** | MEITEF-Correlacion-PCA-Q3-2025-macro |
| **Source Artifact** | MEITEF-Informalidad-Vivienda-Q3-2025-Homepty.html |
| **Format** | 2 CSV files |
| **Domain** | macro |
| **Dataset Type** | multi-model enrichment (statistical reference) |
| **Target Models** | property-valuation, investment-analysis, rental-analysis |
| **is_real** | 1 (derived from real cross-sectional state data) |
| **Provenance** | MEITEF.correlacion.matrix (6×6 Pearson) + MEITEF.pca |

### File A: Correlation Matrix (36 rows)

| Column | Type | Description |
|--------|------|-------------|
| var1 | string | Variable label |
| var2 | string | Variable label |
| pearson_r | float | Pearson correlation coefficient |

### File B: PCA Variance (6 rows)

| Column | Type | Description |
|--------|------|-------------|
| componente | string | CP1–CP6 |
| varianza_pct | float | Variance explained (%) |
| varianza_acumulada_pct | float | Cumulative variance (%) |

### Key Findings

- **CP1** explains 38.4% of variance — captures the "size" dimension (employment + remuneration growth).
- **CP2** explains 22.1% — captures the VAB composition (SI vs OMI split).
- Top 3 components explain 75.2% — sufficient for dimensionality reduction.
- Highest correlation: Empleo↔Emp SI (r=0.78), SI↔VAB EI (r=0.72).
- OMI is weakly correlated with SI (r=0.14) and Emp SI (r=0.13) — distinct sector.

## Section 2: Validation

**Status**: ML-READY | **Quality Score**: 98/100 | **Validated**: 2026-05-11T23:30:00Z

| Check | Result |
|-------|--------|
| Filename convention | PASS — Both `MEITEF-Correlacion-Q3-2025-macro.csv` and `MEITEF-PCA-Q3-2025-macro.csv` follow naming pattern, no forbidden words |
| Type accuracy | PASS — pearson_r is float64 (Correlacion), varianza_pct/varianza_acumulada_pct are float64 (PCA), string columns are str |
| Spot-checks | PASS — Correlation matrix 6×6 symmetric (36 rows), PCA cumulative variance=85.5% at CP4, CP1+CP2+CP3=75.2% |
| Missing values | 0% NaN across all columns in both files |
| Data leakage | PASS — Statistical reference data (no target variable, no is_real column) |
| Model contract | PASS — Provides feature selection guidance and dimensionality reduction context for DS1/DS5 feature engineering |

**Quality Score Breakdown**: completeness 30/30 · type_accuracy 20/20 · record_count 18/20 · no_leakage 15/15 · filename_valid 15/15

**Note**: record_count scored 18/20 because 36+6=42 combined rows is sufficient for statistical reference but not standalone ML training.

## Section 3: How to Use

This dataset provides **statistical structure** for feature engineering decisions rather than direct model input.

**Dimensionality Reduction**: The PCA loadings suggest 3 components capture 75.2% variance. For models with collinearity concerns, consider using the first 3 principal components as composite features instead of the raw 6 variables.

**Feature Selection Guidance**: The correlation matrix reveals strong multicollinearity between Empleo and Emp SI (r=0.78). Investment Analysis model should avoid using both simultaneously; prefer `empleoInformal_pct` as the aggregated metric.

**Confidence Intervals**: Use `ic90_pp` from the Proyecciones dataset to build prediction intervals in rental/investment models.