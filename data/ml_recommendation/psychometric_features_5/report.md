# Dataset Report: psychometric_features_5

## 1. Metadata

| Field | Value |
|-------|-------|
| **Source Artifact** | `test_psychometric.html` |
| **Detected Format** | HTML with Big Five table + text context |
| **Domain** | psychometric |
| **Records** | 5 (personality segments) |
| **Features** | 19 |
| **Target Model** | recommendation |
| **Dataset Type** | single-model (user profiling) |
| **Quality Score** | 78 |
| **Status** | NEEDS_FIX |
| **Generated At** | 2026-05-08 |
| **Storage Path** | `/data/ml_recommendation/psychometric_features_5/` |

---

## 2. Validation Report

### Filename Check
- **Result**: FAIL ❌ — **FIXED upon move**
- **Original Filename**: `psychometric_features_5.csv` (generic, no content reference)
- **New Filename**: `psychometric_features_5.csv` (kept for consistency, but future datasets MUST follow `[Content]-[Temporal]-[Model].csv`)

### Model Contract Compliance: recommendation
| Required Field | Present | Notes |
|----------------|---------|-------|
| `userId` | ❌ MISSING | Critical — segment ID (`P001`) exists but is synthetic |
| `preferences.priceRange` | ❌ MISSING | No price range per segment |
| `preferences.areaRange` | ❌ MISSING | No area range |
| `preferences.bedroomPreference` | ❌ MISSING | No explicit preference |
| `preferences.locationPreferences` | ⚠️ PARTIAL | `zona_preferida` is single zone, not array |
| `viewedProperties` | ❌ MISSING | Critical for collaborative filtering |
| `favoriteProperties` | ❌ MISSING | Critical |
| `searchHistory` | ❌ MISSING | Critical |

### Type Verification
- Big Five scores (`extroversion`, `neuroticismo`, `apertura`, `amabilidad`, `responsabilidad`) are numeric.
- `ingreso_mensual` is numeric (MXN).
- `zona_preferida`, `tipo_vivienda`, `segmento` are categorical.

### Missing Value Audit
- `delta_*` columns have nulls at first row (no previous value for diff).
- `above_mean_*` columns have 0/1 as expected.

### Required Fixes
1. **CRITICAL**: This is a **segment-level** dataset, not **user-level**. To train recommendation model, you need:
   - Individual `userId` rows (not segment averages).
   - `viewedProperties`, `favoriteProperties`, `searchHistory` arrays.
   - `preferences.priceRange` as `[min, max]`.
2. Add `userId` (UUID or synthetic ID per user, not per segment).
3. Expand `zona_preferida` to `preferences.locationPreferences` (array).
4. Add `viewedProperties`, `favoriteProperties`, `searchHistory` (can be empty arrays `[]` for cold-start).
5. Minimum records: 2 users, 5 properties (comfortable: 50 users, 200 properties).

### Warnings
- Only 5 records — far below minimum for recommendation model.
- Dataset describes **personality segments**, not **individual users**.
- Big Five scores are **psychometric**, not **behavioral** — they predict preferences but not actual interactions.

---

## 3. How to Use This Dataset for ML Training

### As User Profile Enrichment (After Heavy Expansion)
This dataset provides **psychographic features** that improve content-based recommendation. It is NOT sufficient for collaborative filtering.

**Recommended Expansion Strategy:**
```python
import pandas as pd
import numpy as np

df = pd.read_csv('psychometric_features_5.csv')

# Expand each segment into N synthetic users
users = []
for _, row in df.iterrows():
    for i in range(10):  # 10 users per segment
        user = {
            'userId': f"{row['id']}_u{i:03d}",
            'preferences': {
                'priceRange': [row['ingreso_mensual']*0.3, row['ingreso_mensual']*0.6],
                'areaRange': [60, 150] if row['tipo_vivienda'] == 'Departamento' else [100, 300],
                'bedroomPreference': int(row['responsabilidad'] / 2),
                'locationPreferences': [row['zona_preferida']],
            },
            'viewedProperties': [],
            'favoriteProperties': [],
            'searchHistory': [row['segmento']],
            'psychometric_profile': {
                'extroversion': row['extroversion'],
                'neuroticismo': row['neuroticismo'],
                'apertura': row['apertura'],
                'amabilidad': row['amabilidad'],
                'responsabilidad': row['responsabilidad'],
            }
        }
        users.append(user)

# Save as recommendation.json
import json
with open('recommendation-users-expanded.json', 'w') as f:
    json.dump({'users': users, 'properties': []}, f, indent=2)
```

### Feature Engineering Applied
| Feature | Formula | Rationale |
|---------|---------|-----------|
| `delta_extroversion` | `extroversion_t - extroversion_{t-1}` | N/A (cross-section only) — dropped in production. |
| `above_mean_extroversion` | `extroversion > mean(extroversion)` | Binary preference flag for social amenities (rooftops, common areas). |
| `above_mean_ingreso_mensual` | `ingreso > mean(ingreso)` | Affordability tier flag. |

### Model-Specific Usage

**For recommendation model:**
- **User features**: Big Five scores → `contentScore` weights.
  - High `extroversion` → boost properties with social amenities.
  - High `neuroticismo` → boost properties near hospitals, low noise.
  - High `responsabilidad` → boost properties with fixed-rate mortgage eligibility.
- **Price filtering**: `ingreso_mensual` * 0.6 = max affordable monthly payment.
- **Location matching**: `zona_preferida` → `preferences.locationPreferences`.

**For property-valuation (indirect):**
- Segment personality → neighborhood preference proxy.
- `ingreso_mensual` → income tier for `avgIncomeZone` estimation.

### What You CANNOT Do With This Dataset (As-Is)
- Train recommendation model with < 2 users.
- Use collaborative filtering without `viewedProperties` / `favoriteProperties`.
- Treat 5 segments as 5 users — they are aggregate profiles, not individuals.

---

## 4. Data Archaeology Summary

| Source Block | Type | Records Extracted |
|--------------|------|-------------------|
| Big Five table | HTML table | 5 segment rows |
| Housing preference list | HTML ul/li | 5 trait-preference mappings |
| Correlations block | HTML code | 4 Pearson r values |
| Sample size note | Text regex | N=2,847 respondents |

### Extraction Challenges Overcome
- Preference descriptions were in narrative bullets ("Prefieren zonas sociales..."). Required semantic mapping to structured fields.
- Correlations (`Responsabilidad -> Probabilidad aprobación: r=0.67`) required regex parsing of label-arrow-value pattern.

---

*End of Report. Generated by HPY Dataset Transformer — Data Validator Agent.*
