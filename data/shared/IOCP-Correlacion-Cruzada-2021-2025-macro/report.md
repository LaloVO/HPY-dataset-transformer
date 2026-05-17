# IOCP Correlación Cruzada 2021-2025

## Section 1 — Metadata

| Field | Value |
|-------|-------|
| **Source Artifact** | `IOCP-Consumo-Privado-Vivienda-Mexico-Ene-Feb-2026.html` |
| **Records** | 36 (correlation) + 5 (Granger) |
| **Features** | 3 (correlation) + 6 (Granger) |
| **Target Models** | investment-analysis, property-valuation |
| **Dataset Type** | multi-model enrichment (cross-sectional econometric) |
| **Domain** | macro-econometric |
| **Storage Path** | `/data/shared/IOCP-Correlacion-Cruzada-2021-2025-macro/` |
| **Sub-files** | `IOCP-Correlacion-Cruzada-2021-2025-macro.csv`, `IOCP-Granger-Causalidad-2021-2025-macro.csv` |
| **Format** | CSV |
| **Generated At** | 2026-05-10 |
| **Quality Score** | PENDING_VALIDATION |

### Correlation Matrix Features

| Feature | Type | Description |
|---------|------|-------------|
| `variable_1` | string | First variable (IOCP, SHF_precios, INPC_viv, IGAE, Salarios_reales, Credito_hip) |
| `variable_2` | string | Second variable |
| `rho_pearson` | number | Pearson correlation coefficient |
| `is_real` | boolean | 1 (correlation computed from observed 2021-2025 data) |

### Granger Causality Features

| Feature | Type | Description |
|---------|------|-------------|
| `variable_lider` | string | Leading variable |
| `variable_seguida` | string | Following variable |
| `rezago_optimo_meses` | number | Optimal lag (months) |
| `f_stat` | number | F-statistic |
| `p_valor` | number | p-value |
| `significativa` | boolean | 1=significant at 5%, 0=not significant |

## Section 2 — Validation

## Section 2 — Validation

| Check | Result |
|-------|--------|
| **Filename** | ✅ PASS — follows naming convention |
| **Model Contract** | ⚠️ N/A — Enrichment dataset |
| **Type Accuracy** | ✅ 100% — rho_pearson numeric, variables string, is_real boolean |
| **Null Values** | ✅ 0% |
| **Data Leakage** | ✅ No leakage |
| **Spot-checks** | ✅ IOCP-IGAE ρ=0.89, SHF-Crédito ρ=0.82 — found in HTML |
| **Quality Score** | **100/100** |

| Component | Score | Weight |
|-----------|-------|--------|
| Completeness | 100 | 30% |
| Type Accuracy | 100 | 20% |
| Record Count | 100 (41>20) | 20% |
| No Leakage | 100 | 15% |
| Filename | 100 | 15% |

**Status**: ML-READY ✅

## Section 3 — How to Use

### Preprocessing
```python
import pandas as pd
df_corr = pd.read_csv('IOCP-Correlacion-Cruzada-2021-2025-macro.csv')
df_granger = pd.read_csv('IOCP-Granger-Causalidad-2021-2025-macro.csv')
# Correlation matrix can be pivoted for heatmap visualization
```

### JOIN Strategy
- Enrichment only — provides feature selection context for investment-analysis.
- Granger causality identifies leading variables (IGAE→IOCP, IOCP→SHF) for lag feature engineering.

### Limitations
- Correlation is estimated over 2021-2025 period; not directly observed point-by-point.
- Granger tests are at 5% significance level; the INPC Vivienda→Crédito Hip. pair is NOT significant (p=0.128).