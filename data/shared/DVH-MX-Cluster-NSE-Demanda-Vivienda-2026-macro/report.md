# Dataset Report: DVH-MX-Cluster-NSE-Demanda-Vivienda-2026-macro

## Section 1 — Metadata

| Field | Value |
|-------|-------|
| **Artifact Source** | DVH-MX-2026-Sistema-Agentico-Demanda-Vivienda.jsx |
| **Records** | 5 |
| **Features** | 8 |
| **Domain** | macro-clustering |
| **Target Models** | investment-analysis, semantic-search, rental-analysis |
| **Primary Model** | null (multi-model enrichment) |
| **Storage Path** | `/data/shared/DVH-MX-Cluster-NSE-Demanda-Vivienda-2026-macro/` |
| **Filename** | `DVH-MX-Cluster-NSE-Demanda-Vivienda-2026-macro.csv` |

### Feature Inventory

| Column | Type | Description |
|--------|------|-------------|
| `cluster_name` | string | NSE segment name (Spanish) |
| `cucr_center` | number | Center CUCR (%) for cluster (negative = net capital gain) |
| `gsv_y_center` | number | Center GSV/Income ratio (%) for cluster |
| `n_points` | number | Number of synthetic data points in cluster |
| `nse_segment` | number | NSE segment ordinal (1=lowest, 5=highest) |
| `description` | string | Spanish-language description of segment |

## Section 2 — Validation

| Check | Result |
|-------|--------|
| **Filename valid** | PASS — follows naming convention |
| **Model contract** | N/A — cluster reference panel |
| **Type verification** | PASS — `cucr_center` int64, `gsv_y_center` float64, `nse_segment` int64 |
| **Null audit** | 0% nulls across all 5 rows and 8 columns |
| **Data leakage** | PASS — cluster centroids are synthetic references |
| **Quality Score** | **80/100** — Completeness: 100/100, Type accuracy: 100/100, Record count: 60/100 (5 rows, minimal), No leakage: 100/100, Filename: 100/100 |
| **Status** | **ML-READY** |
| **Required fixes** | None |
| **Warnings** | Only 5 records (cluster center definitions); n=100 refers to synthetic scatter points, not actual observations; `color` and `color_hex` columns are visualization-only |

## Section 3 — How to Use

### Preprocessing Code (Python)

```python
import pandas as pd
df = pd.read_csv('DVH-MX-Cluster-NSE-Demanda-Vivienda-2026-macro.csv')

# For semantic-search: map nse_segment to zoneId-like categories
# CUCR center is key for investment-analysis: Precario=25% cost burden, Premium=-1% (net gain)
# nse_segment 1-5 maps to investmentPotential inversely (higher NSE = lower investment potential for affordable housing)
df['investmentPotential'] = 1 - (df['nse_segment'] - 1) / 4  # normalize to [0.25, 1.0]
```

### JOIN Strategy

- **semantic-search**: `nse_segment` → `zoneId` proxy; `cucr_center` → contextual feature for `investmentPotential` normalization.
- **investment-analysis**: `cucr_center` maps to `vacancyRate` proxy (higher CUCR = lower affordability = potentially higher vacancy). `nse_segment` as categorical feature.
- **rental-analysis**: `gsv_y_center` as rental demand indicator; clusters Precario+Popular = high demand but low affordability.

### Limitations

- Only 5 records (one per cluster center) — reference segmentation, not training data.
- Cluster centers are synthetic anchors; actual ENIGH microdata would produce different centroid values.
- N=100 total points is a simplified visualization, not actual household-level data.
- Color columns are for visualization only and carry no analytical information.