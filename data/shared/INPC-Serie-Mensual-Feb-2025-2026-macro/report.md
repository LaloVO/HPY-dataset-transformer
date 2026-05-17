# INPC Serie Mensual Feb 2025–2026

## 1. Metadata

| Field | Value |
|-------|-------|
| **Source Artifact** | INPC-Feb-2026-Observatorio-Inflacion-Vivienda-Homepty.html |
| **Records** | 14 |
| **Features** | 11 (periodo, inpcNivel, inpcMen, inpcAnual, subMen, nosubMen, agropMen, energMen, mercMen, servMen, is_real) |
| **Target Models** | property-valuation, investment-analysis, rental-analysis |
| **Storage Path** | /data/shared/INPC-Serie-Mensual-Feb-2025-2026-macro/ |
| **Quality Score** | PENDING_VALIDATION |

## 2. Validation

| Check | Result |
|-------|--------|
| **Filename** | PASS — INPC-Serie-Mensual-Feb-2025-2026-macro.csv |
| **Model Contract** | Compliant (enrichment dataset) |
| **Type Verification** | PASS |
| **Data Leakage** | None detected |
| **Spot-checks** | PASS (4/4 checks against source HTML) |
| **Quality Score** | **100/100** |

### Null Percentages
| Column | Null % |
|--------|--------|
| periodo | 0.0% |
| inpcNivel | 0.0% |
| inpcMen | 0.0% |
| inpcAnual | 0.0% |
| subMen | 0.0% |
| nosubMen | 0.0% |
| agropMen | 0.0% |
| energMen | 0.0% |
| mercMen | 0.0% |
| servMen | 0.0% |
| is_real | 0.0% |

### Required Fixes
None

### Warnings
- Only 14 records; enrichment datasets acceptable but consider merging for model training

### Status: ML-READY

## 3. How to Use

```python
import pandas as pd
df = pd.read_csv('INPC-Serie-Mensual-Feb-2025-2026-macro.csv')
# JOIN strategy: merge on periodo with other macro time-series datasets
# macroInflation = inpcAnual column can be used as enrichment for property-valuation and investment-analysis models
# Limitations: 14 rows only — enrichment join, not standalone training data
```
