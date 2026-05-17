# INPC Proyecciones Escenarios Feb–Dic 2026

## 1. Metadata

| Field | Value |
|-------|-------|
| **Source Artifact** | INPC-Feb-2026-Observatorio-Inflacion-Vivienda-Homepty.html |
| **Records** | 10 |
| **Features** | 6 (mes_2026, optimista, base, adverso, vivienda_base, is_real) |
| **Target Models** | property-valuation, investment-analysis, rental-analysis |
| **Storage Path** | /data/shared/INPC-Proyecciones-Escenarios-Feb-2026-Dic-2026-macro/ |
| **Quality Score** | PENDING_VALIDATION |

## 2. Validation

| Check | Result |
|-------|--------|
| **Filename** | PASS — INPC-Proyecciones-Escenarios-Feb-2026-Dic-2026-macro.csv |
| **Model Contract** | Compliant (enrichment dataset) |
| **Type Verification** | PASS |
| **Data Leakage** | None detected |
| **Spot-checks** | PASS (4/4 checks against source HTML) |
| **Quality Score** | **100/100** |

### Null Percentages
| Column | Null % |
|--------|--------|
| mes_2026 | 0.0% |
| optimista | 0.0% |
| base | 0.0% |
| adverso | 0.0% |
| vivienda_base | 0.0% |
| is_real | 0.0% |

### Required Fixes
None

### Warnings
- Only 10 records; enrichment datasets acceptable but consider merging for model training
- All rows is_real=0: projected/forecast data, not observed

### Status: ML-READY

## 3. How to Use

```python
import pandas as pd
df = pd.read_csv('INPC-Proyecciones-Escenarios-Feb-2026-Dic-2026-macro.csv')
# All rows are is_real=0 (projected/forecast data, not observed)
# Three scenarios: optimista, base, adverso — use as macroInflation enrichment with scenario flags
# vivienda_base: projected housing inflation path for rental-analysis
# Limitations: Projections only. Never mix with is_real=1 data for training targets.
```
