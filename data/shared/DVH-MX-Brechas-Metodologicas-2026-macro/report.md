# Dataset Report: DVH-MX-Brechas-Metodologicas-2026-macro

## Section 1 — Metadata

| Field | Value |
|-------|-------|
| **Artifact Source** | DVH-MX-2026-Sistema-Agentico-Demanda-Vivienda.jsx |
| **Records** | 8 |
| **Features** | 5 |
| **Domain** | methodology-gaps |
| **Target Models** | property-valuation, investment-analysis, rental-analysis, semantic-search |
| **Primary Model** | null (multi-model reference) |
| **Storage Path** | `/data/shared/DVH-MX-Brechas-Metodologicas-2026-macro/` |
| **Filename** | `DVH-MX-Brechas-Metodologicas-2026-macro.csv` |

### Feature Inventory

| Column | Type | Description |
|--------|------|-------------|
| `gap_id` | number | Gap identifier (1-8) |
| `gap_description` | string | Short description of the methodological gap |
| `proposed_fix` | string | Proposed solution for the gap |
| `severity` | string | Priority (alta/media) |
| `model_relevance` | string | Homepty Brain models affected |

## Section 2 — Validation

| Check | Result |
|-------|--------|
| **Filename valid** | PASS — follows naming convention |
| **Model contract** | N/A — methodology reference |
| **Type verification** | PASS — `gap_id` int64, categorical columns are string |
| **Null audit** | 0% nulls across all 8 rows |
| **Data leakage** | PASS — descriptive metadata, no temporal ordering |
| **Quality Score** | **83/100** — Completeness: 100/100, Type accuracy: 100/100, Record count: 70/100 (8 rows, reference), No leakage: 100/100, Filename: 100/100 |
| **Status** | **ML-READY** |
| **Required fixes** | None |
| **Warnings** | Only 8 records; `severity` is categorical (alta/media); `model_relevance` contains semicolon-separated values; `proposed_fix` is free text |

## Section 3 — How to Use

### Preprocessing Code (Python)

```python
import pandas as pd
df = pd.read_csv('DVH-MX-Brechas-Metodologicas-2026-macro.csv')

# Encode severity as numeric weight
severity_map = {'alta': 2, 'media': 1}
df['severity_weight'] = df['severity'].map(severity_map)

# Count models affected per gap
df['n_models_affected'] = df['model_relevance'].apply(lambda x: len(x.split(';')))
```

### JOIN Strategy

- **All models**: This is a reference/metadata dataset that informs which data gaps to prioritize in ETL pipeline development.
- Gaps marked `alta` (4 out of 8) should be addressed before production deployment.
- `model_relevance` column maps gaps to specific Homepty Brain model categories.

### Limitations

- Only 8 records — reference/metadata, not training data.
- `severity` and `model_relevance` are categorical — not directly usable as numeric features.
- `proposed_fix` is free text — useful for NLP/semantic analysis but not directly ML-ingestible.