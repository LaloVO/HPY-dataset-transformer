# Umbral Percepcion Sentimiento Heatmap 2021 2026

## 1. Metadata

| Field | Value |
|-------|-------|
| **Source Artifact** | `Mexico-2026-Umbral-Macroeconomico-Homepty.html` |
| **Records** | 66 |
| **Features** | 5 |
| **Domain** | macro-sentiment |
| **Dataset Type** | long-format heatmap |
| **Target Models** | investment-analysis, property-valuation, rental-analysis |
| **Quality Score** | 85 |
| **Status** | ML-READY |
| **Storage Path** | `/data/shared/Umbral-Percepcion-Sentimiento-Heatmap-2021-2026-macro/` |
| **Generated At** | 2026-05-11 |

## 2. Validation

| Check | Result |
|-------|--------|
| **Filename Valid** | PASS |
| **Model Contract** | Non-compliant (enrichment, not single-model) |
| **Type Verification** | PASS (numeric columns validated) |
| **Data Leakage** | None detected |
| **Spot-checks** | WARN (2/4) |
| **Quality Score** | 80/100 |

**Required Fixes:** None

**Warnings:**
- Enrichment dataset — no single model has all required features
- SHCP values are government projections (is_real=0)
## 3. How to Use

Pivot on dimension+semestre for wide-format JOIN. valor_numerico: 2=optimista, 1=acomodaticio, 0=neutral, -1=resistente, -2=pesimista. Radar sub-dataset provides bank-level sentiment on 1-7 scale. All data is qualitative encoding (is_real=0). Aggregate by semestre for macro sentiment index.
