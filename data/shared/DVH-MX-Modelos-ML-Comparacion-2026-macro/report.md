# Dataset Report: DVH-MX-Modelos-ML-Comparacion-2026-macro

## Section 1 — Metadata

| Field | Value |
|-------|-------|
| **Artifact Source** | DVH-MX-2026-Sistema-Agentico-Demanda-Vivienda.jsx |
| **Records** | 8 |
| **Features** | 6 |
| **Domain** | macro-ml-benchmark |
| **Target Models** | investment-analysis, property-valuation |
| **Primary Model** | null (multi-model enrichment) |
| **Storage Path** | `/data/shared/DVH-MX-Modelos-ML-Comparacion-2026-macro/` |
| **Filename** | `DVH-MX-Modelos-ML-Comparacion-2026-macro.csv` |

### Feature Inventory

| Column | Type | Description |
|--------|------|-------------|
| `model` | string | Model name and type |
| `r2` | number | R-squared (coefficient of determination) |
| `rmse` | number | Root Mean Squared Error |
| `mae` | number | Mean Absolute Error |
| `aic` | number | Akaike Information Criterion (null for ML models) |
| `type` | string | Model category: classic, ml, spatial, ts |

## Section 2 — Validation

| Check | Result |
|-------|--------|
| **Filename valid** | PASS — follows naming convention |
| **Model contract** | N/A — benchmark reference dataset |
| **Type verification** | PASS — `r2`, `rmse`, `mae` are float64; `aic` is float64 with 5/8 nulls (not applicable to ML models); `type` is string |
| **Null audit** | `aic`: 62.5% nulls (expected — AIC is not applicable to non-parametric ML/NN models) |
| **Data leakage** | PASS — benchmark metrics, no temporal ordering |
| **Quality Score** | **88/100** — Completeness: 95/100 (aic nulls expected), Type accuracy: 100/100, Record count: 80/100 (8 rows), No leakage: 100/100, Filename: 100/100 |
| **Status** | **ML-READY** |
| **Required fixes** | None |
| **Warnings** | Only 8 records (benchmark reference); R²>0.995 may indicate overfitting or synthetic validation; AIC null for ML models is expected behavior |

## Section 3 — How to Use

### Preprocessing Code (Python)

```python
import pandas as pd
df = pd.read_csv('DVH-MX-Modelos-ML-Comparacion-2026-macro.csv')

# For model selection guidance: Spatial ML (GWR+RF) has best R² (0.9991) and lowest RMSE (0.052)
# Classic models (OLS, FE/RE) serve as baseline benchmarks
# ML models (XGBoost, RF, MLP) fill the middle ground
```

### JOIN Strategy

- **investment-analysis**: Use as benchmark metadata. When training XGBoost for Homepty Brain, compare R² against the 0.9985 reported here for the DVH context.
- **property-valuation**: The performance gap between classic (0.9961) and spatial ML (0.9991) justifies spatial feature inclusion in valuation models.

### Limitations

- Only 8 records — benchmark reference, not training data.
- R² values are extremely high (>0.995) which may indicate overfitting or synthetic validation; real out-of-sample performance may differ.
- AIC is null for ML models (not applicable to non-parametric methods).
- `type` column uses underscores instead of hyphens due to CSV constraints.