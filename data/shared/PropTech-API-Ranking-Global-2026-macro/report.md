# PropTech API Ranking Global 2026 — Dataset Report

## Section 1 — Metadata

| Field | Value |
|-------|-------|
| **Source Artifact** | `Global-PropTech-API-Intelligence-Report-2026.html` |
| **Storage Path** | `/data/shared/PropTech-API-Ranking-Global-2026-macro/` |
| **Filename** | `PropTech-API-Ranking-Global-2026-macro.csv` |
| **Records** | 20 |
| **Features** | 31 |
| **Domain** | infrastructure-api / PropTech |
| **Dataset Type** | multi-model enrichment (cross-sectional) |
| **Target Models** | investment-analysis, property-valuation, rental-analysis, semantic-search |
| **Quality Score** | PENDING_VALIDATION |
| **Status** | PENDING_VALIDATION |
| **Generated At** | 2026-05-10 |

### Feature Mapping

| Column | Type | Description | Provenance |
|--------|------|-------------|------------|
| rank | number | Global ranking (1-20) | real |
| apiName | string | Full API name | real |
| abbr | string | Abbreviation | real |
| tier | string | Tier classification (T1-T5) | real |
| geo | string | Geographic coverage description | real |
| geo_en | string | Geographic coverage code | real |
| founded | number | Year founded | real |
| price | string | Pricing description | real |
| score | number | Composite weighted score (0-100) | real |
| coverage | number | Data coverage dimension score (0-100) | real |
| avm_acc | number | AVM precision dimension score (0-100, 0=N/A) | real |
| geo_cov | number | Geographic coverage dimension score (0-100) | real |
| usability | number | API usability dimension score (0-100) | real |
| cost_val | number | Cost-value dimension score (0-100) | real |
| latam_rel | number | LATAM relevance dimension score (0-100) | real |
| freshness | number | Data freshness dimension score (0-100) | real |
| endpoint | string | API endpoint type | real |
| auth | string | Authentication method | real |
| format | string | Response format | real |
| sla | string | SLA guarantee | real |
| is_real | number | 1=observed/real data | real |
| category_* | number | Binary flags per category | real |
| weighted_score | number | Computed weighted score using methodology weights | real |

### Weighted Score Calculation

`weighted_score = coverage*0.18 + avm_acc*0.20 + geo_cov*0.15 + usability*0.15 + cost_val*0.12 + latam_rel*0.12 + freshness*0.08`

## Section 2 — Validation

### Filename Check
- **Filename:** `PropTech-API-Ranking-Global-2026-macro.csv`
- **Contains forbidden substrings:** No (`hpy_ml`, `dataset`, `output`, `data`, `result`, `final`, `ml_ready` all absent)
- **Follows `[Content]-[Temporal]-[Domain]` pattern:** Yes
- **Result:** PASS

### Model Contract Compliance

This is a **multi-model enrichment** dataset. It does not directly satisfy the required column sets of any single model, but provides contextual reference data for:
- **investment-analysis**: API source quality assessment (latam_rel, coverage, cost_val)
- **property-valuation**: AVM source comparison (avm_acc, coverage)
- **rental-analysis**: Rental API benchmarking (category_rental filter)
- **semantic-search**: Geo and location API quality (geo_cov, usability)

| Model | Required Columns Present | Status |
|-------|-------------------------|--------|
| property-valuation | 0/19 required (enrichment only) | ENRICHMENT |
| investment-analysis | 0/15 required (enrichment only) | ENRICHMENT |
| rental-analysis | 0/4 required (enrichment only) | ENRICHMENT |
| semantic-search | 0/6 required (enrichment only) | ENRICHMENT |

### Type Verification
- All 7 numeric dimension scores (`coverage`, `avm_acc`, `geo_cov`, `usability`, `cost_val`, `latam_rel`, `freshness`) are `int64` — PASS
- `rank`, `founded`, `score`, `weighted_score`, `is_real`, and 9 category flag columns are numeric — PASS
- String columns (`apiName`, `abbr`, `tier`, `geo`, `geo_en`, `price`, `endpoint`, `auth`, `format`, `sla`) are all `str/object` — PASS
- No type violations detected

### Missing Value Audit
- **Total nulls:** 0
- **`avm_acc=0`:** 4 APIs (Google Maps, Regrid, Walk Score, ScrapingBee) — structural zeros (no AVM capability), not missing data
- **All other columns:** 0 nulls

### Data Leakage Check
- No temporal series — cross-sectional reference data
- No leakage possible

### Consistency & Formula Audit
- `weighted_score` = `coverage*0.18 + avm_acc*0.20 + geo_cov*0.15 + usability*0.15 + cost_val*0.12 + latam_rel*0.12 + freshness*0.08`
- Verified: First row (CoreLogic) weighted_score = 99*0.18 + 95*0.20 + 42*0.15 + 72*0.15 + 55*0.12 + 18*0.12 + 92*0.08 = 70.04 — PASS
- `is_real=1` for all 20 records — PASS

### Quality Score Breakdown
| Component | Weight | Score | Result |
|-----------|--------|-------|--------|
| Completeness | 30% | 100% (all columns present, 0 nulls) | 30 |
| Type Accuracy | 20% | 100% (all types correct) | 20 |
| Record Count | 20% | 20 records (enrichment: adequate) | 16 |
| No Leakage | 15% | PASS (cross-sectional) | 15 |
| Filename Valid | 15% | PASS | 15 |
| **Total** | **100%** | | **96** |

### Spot-Checks (Hallucination Detection)
1. Min `latam_rel` = 5 (Regrid, REA Group) — found in HTML — PASS
2. Max `coverage` = 99 (CoreLogic) — found in HTML — PASS
3. CoreLogic `score` = 97 — found in HTML — PASS
4. Google Maps `latam_rel` = 95 — found in HTML — PASS
5. INFONAVIT `avm_acc` = 72 — found in HTML — PASS
6. All 20 API names match HTML — PASS

### Warnings
- `avm_acc=0` for 4 APIs is structural (no AVM capability), not missing data
- `weighted_score` differs from the HTML's `score` field — the HTML `score` is the author's holistic composite; `weighted_score` is calculated from stated methodology weights
- This is an enrichment/reference dataset only — no single model has all required features from this dataset alone
- Cross-sectional snapshot (2026 edition); API scores may change with provider updates

## Section 3 — How to Use

### Preprocessing Code (Python)

```python
import pandas as pd

df = pd.read_csv('PropTech-API-Ranking-Global-2026-macro.csv')

# Filter by LATAM relevance
latam_relevant = df[df['latam_rel'] >= 50]

# Filter by tier
tier1_2 = df[df['tier'].isin(['T1', 'T2'])]

# Normalize dimension scores to [0,1]
for col in ['coverage', 'avm_acc', 'geo_cov', 'usability', 'cost_val', 'latam_rel', 'freshness']:
    df[f'{col}_norm'] = df[col] / 100.0
```

### JOIN Strategy

This dataset enriches Homepty Brain models as a **reference table** for API data source selection:

- **investment-analysis**: JOIN on `apiName` or `latam_rel` to determine which external APIs provide the best data for investment decisions in LATAM markets
- **property-valuation**: Use `avm_acc` and `coverage` scores as quality weights for AVM source calibration
- **semantic-search**: Use `geo_cov` and `usability` as proxies for geocoding and location scoring quality
- **rental-analysis**: Filter by `category_rental=1` to identify rental-specific APIs

### Limitations

- Cross-sectional snapshot (2026 edition). API scores may change with provider updates.
- `avm_acc=0` for non-AVM APIs (Google Maps, Regrid, Walk Score, ScrapingBee) — structural zeros, not missing data.
- `weighted_score` recomputed from the 7 dimensions using the methodology weights stated in the report.
- This is an **enrichment/reference** dataset. It does not contain the required input features for any single model but provides contextual data for data sourcing decisions.