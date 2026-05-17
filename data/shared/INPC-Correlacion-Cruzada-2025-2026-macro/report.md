# Dataset: INPC Correlación Cruzada 2025-2026

## 1. Metadata

| Field | Value |
|-------|-------|
| **Source Artifact** | `INPC-Marzo-2026-Tablero-Analitico-Homepty.html` |
| **Records** | 64 (8x8 correlation matrix in long format) |
| **Features** | var1, var2, correlacion, is_real |
| **Target Models** | property-valuation, investment-analysis |
| **Domain** | macro-inflation / econometric |
| **Dataset Type** | multi-model enrichment |
| **Storage Path** | `/data/shared/INPC-Correlacion-Cruzada-2025-2026-macro/` |
| **Generated At** | 2026-05-10 |

## 2. Validation

*Pending — Data Validator will populate this section.*

## 3. How to Use

### JOIN Strategy
- **property-valuation**: Use correlation matrix for feature selection in macroInflation group
- **investment-analysis**: Use `correlacion` between components for diversification risk scoring

### Limitations
- All `is_real=0` (estimated, not directly observed). Correlations based on 15 monthly observations (Ene-2025 to Mar-2026).
- Statistical significance is limited by small sample size (n=15). Correlations |r| > 0.51 are significant at p<0.05.
- This is a symmetric matrix; each pair appears twice. Deduplicate by filtering `var1 < var2` for unique pairs.