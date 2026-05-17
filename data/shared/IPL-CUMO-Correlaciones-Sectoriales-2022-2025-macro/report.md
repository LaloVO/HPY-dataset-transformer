# IPL-CUMO Correlaciones Sectoriales 2022-2025 — Report

## Section 1 — Metadata

| Field | Value |
|-------|-------|
| **Source Artifact** | IPL-CUMO-Productividad-Laboral-Mexico-4T-2025.html |
| **Records** | 33 (25 matrix + 8 cross-lag) |
| **Features** | 8 |
| **Target Models** | property-valuation, investment-analysis |
| **Domain** | macro-econometric |
| **Dataset Type** | cross-sectional enrichment |

## Section 2 — Validation

*(To be filled by Data Validator)*

## Section 3 — How to Use

- 5x5 Pearson correlation matrix for IPL sectors (16 quarterly observations).
- 8 cross-correlation pairs with lag-0, lag-1, lag-2 (3-quarter lead/lag analysis).
- `n_observaciones = 16` — small sample, correlations are indicative only.
- Use high-correlation pairs as feature selection guidance for ML models (avoid multicollinearity).