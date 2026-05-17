# IPL-CUMO Proyecciones AR1 2026 — Report

## Section 1 — Metadata

| Field | Value |
|-------|-------|
| **Source Artifact** | IPL-CUMO-Productividad-Laboral-Mexico-4T-2025.html |
| **Records** | 32 (8 variables x 4 quarters) |
| **Features** | 11 (including model parameters) |
| **Forecast Horizon** | 2026Q1 – 2026Q4 |
| **Target Models** | property-valuation, investment-analysis, rental-analysis |
| **Domain** | macro-forecasting |
| **Dataset Type** | multi-model enrichment (forecast) |
| **Model** | AR(1) with linear trend, OLS estimation |
| **CI Method** | Bootstrap parametric, 90% (1.65σ × √h) |

## Section 2 — Validation

*(To be filled by Data Validator)*

## Section 3 — How to Use

- All rows have `is_real=0` — these are forecasts, not observed data.
- `alpha`, `beta`, `phi`, `sd_residuos` are AR(1)+Trend model parameters for reproducibility.
- `ic_90_inferior` / `ic_90_superior` are 90% confidence interval bounds.
- For investment-analysis: use `IPL_Construccion` forecast as `zoneAppreciation` proxy.
- For property-valuation: use `IGPLE` forecast as `macroGDP` proxy.
- **WARNING**: AR(1) with 16 observations is a simple baseline model. Wide CIs indicate high uncertainty.
- Not official INEGI forecasts.