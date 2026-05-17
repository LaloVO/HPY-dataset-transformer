# Umbral Inflacion Tasa Consensus 2026 2027

## 1. Metadata

| Field | Value |
|-------|-------|
| **Source Artifact** | `Mexico-2026-Umbral-Macroeconomico-Homepty.html` |
| **Records** | 8 |
| **Features** | 7 |
| **Domain** | macro-monetary |
| **Dataset Type** | cross-sectional enrichment |
| **Target Models** | property-valuation, investment-analysis, rental-analysis |
| **Quality Score** | 90 |
| **Status** | ML-READY |
| **Storage Path** | `/data/shared/Umbral-Inflacion-Tasa-Consensus-2026-2027-macro/` |
| **Generated At** | 2026-05-11 |

## 2. Validation

| Check | Result |
|-------|--------|
| **Filename Valid** | PASS |
| **Model Contract** | Non-compliant (enrichment, not single-model) |
| **Type Verification** | PASS (numeric columns validated) |
| **Data Leakage** | None detected |
| **Spot-checks** | PASS (4/4) |
| **Quality Score** | 90/100 |

**Required Fixes:** None

**Warnings:**
- Enrichment dataset — no single model has all required features
- SHCP values are government projections (is_real=0)
## 3. How to Use

JOIN on institucion for monetary policy consensus. recortes_2026_pb captures expected Banxico cuts (negative = cuts). SHCP is is_real=0 (policy projection). Combine with macro time-series for inflation trajectory context.
