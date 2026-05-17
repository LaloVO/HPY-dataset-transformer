# INPC Vivienda Componentes Feb 2017–2026

## 1. Metadata

| Field | Value |
|-------|-------|
| **Source Artifact** | INPC-Feb-2026-Observatorio-Inflacion-Vivienda-Homepty.html |
| **Records** | 10 |
| **Features** | 5 (anio, var_mensual_feb, var_anual_feb, inpc_anual_feb, is_real) |
| **Target Models** | property-valuation, investment-analysis, rental-analysis |
| **Storage Path** | /data/shared/INPC-Vivienda-Componentes-Feb-2017-2026-macro/ |
| **Quality Score** | PENDING_VALIDATION |

## 2. Validation

| Check | Result |
|-------|--------|
| **Filename** | PASS — INPC-Vivienda-Componentes-Feb-2017-2026-macro.csv |
| **Model Contract** | Compliant (enrichment dataset) |
| **Type Verification** | PASS |
| **Data Leakage** | None detected |
| **Spot-checks** | PASS (4/4 checks against source HTML) |
| **Quality Score** | **100/100** |

### Null Percentages
| Column | Null % |
|--------|--------|
| anio | 0.0% |
| var_mensual_feb | 0.0% |
| var_anual_feb | 0.0% |
| inpc_anual_feb | 0.0% |
| is_real | 0.0% |

### Required Fixes
None

### Warnings
- Only 10 records; enrichment datasets acceptable but consider merging for model training

### Status: ML-READY

## 3. How to Use

```python
import pandas as pd
df = pd.read_csv('INPC-Vivienda-Componentes-Feb-2017-2026-macro.csv')
# Housing component inflation over 10 years — annual Feb snapshots
# JOIN on anio with other annual datasets
# var_anual_feb is the key housing inflation metric for property-valuation enrichment
# Limitations: Cross-sectional annual, 10 rows — enrichment only
```
