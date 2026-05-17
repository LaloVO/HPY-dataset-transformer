# PropTech API Prospección 2026-2030 — Dataset Report

## Section 1 — Metadata

| Field | Value |
|-------|-------|
| **Source Artifact** | `Global-PropTech-API-Intelligence-Report-2026.html` |
| **Storage Path** | `/data/shared/PropTech-API-Prospeccion-2026-2030-macro/` |
| **Filename** | `PropTech-API-Prospeccion-2026-2030-macro.csv` |
| **Records** | 3 |
| **Features** | 4 |
| **Domain** | macro-forecasting / PropTech-market |
| **Dataset Type** | multi-model enrichment (forecast / narrative) |
| **Target Models** | investment-analysis, property-valuation, rental-analysis |
| **Quality Score** | PENDING_VALIDATION |
| **Status** | PENDING_VALIDATION |
| **Generated At** | 2026-05-10 |

### Feature Mapping

| Column | Type | Description | Provenance |
|--------|------|-------------|------------|
| period | string | Forecast period | projected |
| title | string | Forecast title | projected |
| body | string | Forecast narrative description | projected |
| is_real | number | 0=projected/forecast | projected |

## Section 2 — Validation

### Filename Check
- **Filename:** `PropTech-API-Prospeccion-2026-2030-macro.csv`
- **Contains forbidden substrings:** No
- **Follows pattern:** Yes
- **Result:** PASS

### Model Contract Compliance
Enrichment reference dataset — qualitative forecasts, not ML training features.

### Type Verification
- `period`: string — PASS
- `title`: string — PASS
- `body`: string — PASS
- `is_real`: int64 (all 0) — PASS

### Missing Value Audit
- **Total nulls:** 0

### Data Leakage Check
- No temporal series — 3 cross-sectional forecast scenarios
- No leakage possible

### Quality Score Breakdown
| Component | Weight | Score | Result |
|-----------|--------|-------|--------|
| Completeness | 30% | 100% (0 nulls) | 30 |
| Type Accuracy | 20% | 100% | 20 |
| Record Count | 20% | 3 records (enrichment: minimal) | 12 |
| No Leakage | 15% | PASS | 15 |
| Filename Valid | 15% | PASS | 15 |
| **Total** | **100%** | | **92** |

### Spot-Checks
1. First period "2026-2027" — found in HTML forecast section — PASS
2. Title "Consolidación enterprise" — found in HTML — PASS
3. All `is_real=0` (projected) — correct per provenance — PASS

### Warnings
- `is_real=0` for all records — qualitative forecasts, not observed data
- Only 3 records — enrichment/narrative reference only, insufficient for standalone ML training
- `body` column contains free text — requires NLP encoding for quantitative use

## Section 3 — How to Use

### Preprocessing Code (Python)

```python
import pandas as pd

df = pd.read_csv('PropTech-API-Prospeccion-2026-2030-macro.csv')

# All records are projected (is_real=0)
# Use as contextual enrichment for strategic planning, not as ML training features
```

### JOIN Strategy

This dataset is narrative/strategic enrichment only. It can JOIN to a time-series macro dataset on `period` for context but should NOT be used as ML features directly.

### Limitations

- `is_real=0` for all records — these are qualitative forecasts, not observed data.
- Only 3 records (one per forecast period).
- `body` is free text — requires NLP encoding for quantitative use.
- This dataset is for strategic reference only, not for model training.