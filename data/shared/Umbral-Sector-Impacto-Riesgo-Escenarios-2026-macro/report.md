# Umbral Sector Impacto Riesgo Escenarios 2026

## 1. Metadata

| Field | Value |
|-------|-------|
| **Source Artifact** | `Mexico-2026-Umbral-Macroeconomico-Homepty.html` |
| **Records** | 46 |
| **Features** | 3 |
| **Domain** | macro-sectoral-risk |
| **Dataset Type** | multi-section reference |
| **Target Models** | property-valuation, investment-analysis, rental-analysis |
| **Quality Score** | 86 |
| **Status** | ML-READY |
| **Storage Path** | `/data/shared/Umbral-Sector-Impacto-Riesgo-Escenarios-2026-macro/` |
| **Generated At** | 2026-05-11 |

## 2. Validation

| Check | Result |
|-------|--------|
| **Filename Valid** | PASS |
| **Model Contract** | Non-compliant (enrichment, not single-model) |
| **Type Verification** | PASS (numeric columns validated) |
| **Data Leakage** | None detected |
| **Spot-checks** | PASS (4/4) |
| **Quality Score** | 86/100 |

**Required Fixes:** None

**Warnings:**
- Enrichment dataset — no single model has all required features
- SHCP values are government projections (is_real=0)
## 3. How to Use

Multi-section dataset: filter by section prefix (sector, indicadores, escenarios, fiscal, contrib, contexto). Sector impacto_score: 0-10 positive impact, negative = adverse. Risk indicators are probability percentages. Fiscal composition shows structural fiscal pressure trends. All scenario/projection rows are is_real=0.
