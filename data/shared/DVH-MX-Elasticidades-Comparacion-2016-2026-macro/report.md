# Dataset Report: DVH-MX-Elasticidades-Comparacion-2016-2026-macro

## Section 1 — Metadata

| Field | Value |
|-------|-------|
| **Artifact Source** | DVH-MX-2026-Sistema-Agentico-Demanda-Vivienda.jsx |
| **Records** | 7 |
| **Features** | 5 |
| **Domain** | macro-econometric |
| **Target Models** | property-valuation, investment-analysis |
| **Primary Model** | null (multi-model enrichment) |
| **Storage Path** | `/data/shared/DVH-MX-Elasticidades-Comparacion-2016-2026-macro/` |
| **Filename** | `DVH-MX-Elasticidades-Comparacion-2016-2026-macro.csv` |
| **is_real flag** | Not present (all values are elasticity estimates from published/planned models) |

### Feature Inventory

| Column | Type | Description |
|--------|------|-------------|
| `variable` | string | Determinant variable name |
| `elasticidad_2016` | number | Elasticity estimate from Adamuz-González (2016) |
| `elasticidad_2026` | number | Projected elasticity from DVH-MX 2026 ML-augmented model |
| `delta` | number | Change from 2016 to 2026 |
| `model_source` | string | Estimation method source |

## Section 2 — Validation

| Check | Result |
|-------|--------|
| **Filename valid** | PASS — follows `[Content]-[Temporal]-[Domain].csv` convention, no forbidden substrings |
| **Model contract** | N/A — enrichment panel, not bound to single model contract |
| **Type verification** | PASS — `elasticidad_2016`, `elasticidad_2026`, `delta` are float64; `variable`, `model_source` are string |
| **Null audit** | 0% nulls across all 7 rows and 5 columns |
| **Data leakage** | PASS — elasticity estimates are model parameters, not temporal data |
| **Quality Score** | **85/100** — Completeness: 100/100, Type accuracy: 95/100 (|TamHogar|, |Empleados| signed values noted), Record count: 75/100 (7 rows, enrichment), No leakage: 100/100, Filename: 100/100 |
| **Status** | **ML-READY** |
| **Required fixes** | None |
| **Warnings** | Only 7 records; elasticity values are 2016 published vs 2026 projected (not yet estimated); TamHogar/Empleados shown as absolute values (original coefficients are negative) |

## Section 3 — How to Use

### Preprocessing Code (Python)

```python
import pandas as pd
df = pd.read_csv('DVH-MX-Elasticidades-Comparacion-2016-2026-macro.csv')

# For property-valuation: elasticity shifts inform macro feature weighting
# Higher CUCR elasticity (0.09→0.13) means macroInterestRate becomes more important
# Higher IngPermanente (0.08→0.12) suggests income stability matters more than in 2016

# For investment-analysis: use delta as zoneAppreciation proxy modifier
# Negative delta in |TamHogar| and |Empleados| signals reduced household size effect
```

### JOIN Strategy

- **property-valuation**: Use `elasticidad_2026` values as feature importance weights. `CUCR` elasticity maps to `macroInterestRate` importance; `IngCorriente` maps to `avgIncomeZone`.
- **investment-analysis**: `delta` column indicates trend direction for feature relevance. Positive delta on `CUCR` (+0.04) and `IngPermanente` (+0.04) means these factors are gaining importance.

### Limitations

- Only 7 records — elasticity comparison reference, not standalone training data.
- 2016 values are from published Adamuz-González paper; 2026 values are projected/planned estimates, not yet estimated.
- Elasticity signs: `TamHogar` and `Empleados` are absolute values (originals are negative).