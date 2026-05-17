# Umbral Macro Serie Anual 2020 2027

## 1. Metadata

| Field | Value |
|-------|-------|
| **Source Artifact** | `Mexico-2026-Umbral-Macroeconomico-Homepty.html` |
| **Records** | 8 |
| **Features** | 11 |
| **Domain** | macro-time-series |
| **Dataset Type** | wide time-series |
| **Target Models** | property-valuation, investment-analysis, rental-analysis |
| **Quality Score** | 93 |
| **Status** | ML-READY |
| **Storage Path** | `/data/shared/Umbral-Macro-Serie-Anual-2020-2027-macro/` |
| **Generated At** | 2026-05-11 |

## 2. Validation

| Check | Result |
|-------|--------|
| **Filename Valid** | PASS |
| **Model Contract** | Non-compliant (enrichment, not single-model) |
| **Type Verification** | PASS (numeric columns validated) |
| **Data Leakage** | None detected |
| **Spot-checks** | PASS (4/4) |
| **Quality Score** | 93/100 |

**Required Fixes:** None

**Warnings:**
- Enrichment dataset — no single model has all required features
- SHCP values are government projections (is_real=0)
## 3. How to Use

JOIN on anio for macro temporal enrichment. pib_potencial_pct provides output gap = pib_mexico_pct - pib_potencial_pct. RFSP and costo_financiero capture fiscal pressure. 2026-2027 rows are is_real=0 (projected). Use delta features for YoY changes.
