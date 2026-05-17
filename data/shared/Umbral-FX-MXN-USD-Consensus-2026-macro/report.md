# Umbral FX MXN USD Consensus 2026

## 1. Metadata

| Field | Value |
|-------|-------|
| **Source Artifact** | `Mexico-2026-Umbral-Macroeconomico-Homepty.html` |
| **Records** | 8 |
| **Features** | 6 |
| **Domain** | macro-fx |
| **Dataset Type** | cross-sectional enrichment |
| **Target Models** | property-valuation, investment-analysis, rental-analysis |
| **Quality Score** | 88 |
| **Status** | ML-READY |
| **Storage Path** | `/data/shared/Umbral-FX-MXN-USD-Consensus-2026-macro/` |
| **Generated At** | 2026-05-11 |

## 2. Validation

| Check | Result |
|-------|--------|
| **Filename Valid** | PASS |
| **Model Contract** | Non-compliant (enrichment, not single-model) |
| **Type Verification** | PASS (numeric columns validated) |
| **Data Leakage** | None detected |
| **Spot-checks** | PASS (4/4) |
| **Quality Score** | 88/100 |

**Required Fixes:** None

**Warnings:**
- Enrichment dataset — no single model has all required features
- SHCP values are government projections (is_real=0)
- UBS eda14 FX=22.0 is an extreme outlier — verify before use
## 3. How to Use

JOIN on institucion for FX consensus. distancia_mediana shows divergence from market center. UBS eda14=22.0 is outlier — verify before using in models. fx_eda14 missing for SHCP. Combine with PIB consensus for full macro view.
