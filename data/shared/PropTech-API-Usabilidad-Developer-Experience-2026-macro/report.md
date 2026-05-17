# PropTech API Usabilidad Developer Experience 2026 — Dataset Report

## Section 1 — Metadata

| Field | Value |
|-------|-------|
| **Source Artifact** | `Global-PropTech-API-Intelligence-Report-2026.html` |
| **Storage Path** | `/data/shared/PropTech-API-Usabilidad-Developer-Experience-2026-macro/` |
| **Filename** | `PropTech-API-Usabilidad-Developer-Experience-2026-macro.csv` |
| **Records** | 7 |
| **Features** | 6 |
| **Domain** | infrastructure-api / developer-experience |
| **Dataset Type** | multi-model enrichment (cross-sectional) |
| **Target Models** | investment-analysis, property-valuation, rental-analysis, semantic-search |
| **Quality Score** | PENDING_VALIDATION |
| **Status** | PENDING_VALIDATION |
| **Generated At** | 2026-05-10 |

### Feature Mapping

| Column | Type | Description | Provenance |
|--------|------|-------------|------------|
| apiName | string | API name | real |
| auth | string | Authentication method | real |
| apiFormat | string | Response format | real |
| sandbox | string | Sandbox availability | real |
| sla | string | SLA percentage | real |
| uxScore | number | Developer experience UX score (0-100) | real |
| is_real | number | 1=observed data | real |

## Section 2 — Validation

### Filename Check
- **Filename:** `PropTech-API-Usabilidad-Developer-Experience-2026-macro.csv`
- **Contains forbidden substrings:** No
- **Follows pattern:** Yes
- **Result:** PASS

### Model Contract Compliance
Enrichment reference dataset — no model has all required features from this dataset alone.

### Type Verification
- `uxScore`: int64 — PASS
- `is_real`: int64 — PASS
- String columns correct — PASS

### Missing Value Audit
- **Total nulls:** 0

### Data Leakage Check
- Cross-sectional reference data — no leakage possible

### Quality Score Breakdown
| Component | Weight | Score | Result |
|-----------|--------|-------|--------|
| Completeness | 30% | 100% (0 nulls) | 30 |
| Type Accuracy | 20% | 100% | 20 |
| Record Count | 20% | 7 records (enrichment: adequate) | 14 |
| No Leakage | 15% | PASS | 15 |
| Filename Valid | 15% | PASS | 15 |
| **Total** | **100%** | | **94** |

### Spot-Checks
1. Google Maps Platform `uxScore` = 97 — found in HTML editorial table — PASS
2. INFONAVIT/SHF `uxScore` = 55 — found in HTML editorial table — PASS
3. All 7 API names match HTML — PASS

### Warnings
- Only 7 APIs represented (those with detailed usability analysis in the editorial)
- `sla=Variable` for INFONAVIT/SHF requires special handling for numeric conversion
- Enrichment reference only — not standalone ML training data

## Section 3 — How to Use

### Preprocessing Code (Python)

```python
import pandas as pd

df = pd.read_csv('PropTech-API-Usabilidad-Developer-Experience-2026-macro.csv')

# Normalize UX score to [0,1]
df['uxScore_norm'] = df['uxScore'] / 100.0

# Extract SLA as float
df['sla_pct'] = df['sla'].str.replace('%','').apply(lambda x: float(x) if x != 'Variable' else None)
```

### JOIN Strategy

JOIN with `PropTech-API-Ranking-Global-2026-macro` on `apiName` to enrich API entries with developer experience detail not captured in the main 7-dimension scoring.

### Limitations

- Only 7 APIs represented (those with detailed usability analysis in the editorial section).
- `sla=Variable` for INFONAVIT/SHF cannot be converted to numeric without assumptions.
- This is enrichment reference data — no model has all required features from this dataset alone.