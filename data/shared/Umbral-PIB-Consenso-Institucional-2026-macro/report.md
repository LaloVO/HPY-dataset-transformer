# Umbral PIB Consenso Institucional 2026

## 1. Metadata

| Field | Value |
|-------|-------|
| **Source Artifact** | `Mexico-2026-Umbral-Macroeconomico-Homepty.html` |
| **Records** | 8 |
| **Features** | 6 |
| **Domain** | macro-consensus |
| **Dataset Type** | cross-sectional enrichment |
| **Target Models** | property-valuation, investment-analysis, rental-analysis |
| **Quality Score** | 92 |
| **Status** | ML-READY |
| **Storage Path** | `/data/shared/Umbral-PIB-Consenso-Institucional-2026-macro/` |
| **Generated At** | 2026-05-11 |

## 2. Validation

| Check | Result |
|-------|--------|
| **Filename Valid** | PASS |
| **Model Contract** | Non-compliant (enrichment, not single-model) |
| **Type Verification** | PASS (numeric columns validated) |
| **Data Leakage** | None detected |
| **Spot-checks** | PASS (4/4) |
| **Quality Score** | 92/100 |

**Required Fixes:** None

**Warnings:**
- Enrichment dataset — no single model has all required features
- SHCP values are government projections (is_real=0)
## 3. How to Use

JOIN on institucion for bank-level consensus enrichment. PIB consensus deltas (delta_14_15_pp) capture forecast revision momentum. SHCP values are is_real=0 (government projections, not market). Combine with Umbral-Macro-Serie for temporal context.
