# EJE-Mx-Costo-Estructural-Detalle-2025-2035-macro

## Section 1 — Metadata

| Field | Value |
|-------|-------|
| **Source Artifact** | EJE-Mx-Agenda-Economica-Mexico-2026-2035.jsx |
| **Dataset ID** | EJE-Mx-Costo-Estructural-Detalle-2025-2035-macro |
| **Records** | 10 |
| **Features** | 10 |
| **Domain** | macro-structural |
| **Target Models** | investment-analysis |
| **Storage Path** | /data/shared/EJE-Mx-Costo-Estructural-Detalle-2025-2035-macro/ |
| **Filename** | EJE-Mx-Costo-Estructural-Detalle-2025-2035-macro.csv |
| **Format** | csv |
| **is_real** | 1 |
| **Generated At** | 2026-05-10 |

## Section 2 — Validation

- **Filename Check**: PENDING
- **Model Contract Compliance**: PENDING
- **Type Verification**: PENDING
- **Missing Value Audit**: PENDING
- **Data Leakage Check**: PENDING
- **Quality Score**: PENDING

## Section 3 — How to Use

This dataset enriches `investment-analysis` models via an **opportunity cost framework**. It provides detailed structural cost ranges by thematic axis (billones MXN, 2025–2035), including min/max for cost, opportunity, and required investment, plus % of annual GDP. Total orientativo: MXN 29.1–44.1B cost, 23.1–38.5B opportunity, 4.56–7.50B investment.

**Feature schema**: `eje` (string), `costo_min_b_mxn` (float), `costo_max_b_mxn` (float), `opp_min_b_mxn` (float), `opp_max_b_mxn` (float), `inv_min_b_mxn` (float), `inv_max_b_mxn` (float), `pct_pib_min` (float), `pct_pib_max` (float), `is_real` (int).

**JOIN strategies**:
- JOIN on `eje` with `EJE-Mx-Costo-Oportunidad-Ejes-2025-2035-macro` to map point estimates to confidence ranges.
- Aggregate across axes (`SUM`) for total national cost/opportunity/investment figures.
- Map `pct_pib_min`/`pct_pib_max` into `investment-analysis` as macro fiscal-impact weights.

**What it can do**:
- Provide a full opportunity-cost framework with uncertainty ranges for each structural axis.
- Enable sensitivity analysis in `investment-analysis` by running scenarios with min vs max bounds.
- Prioritize policy reform axes by comparing investment required (`inv_*`) vs opportunity gained (`opp_*`).

**What it cannot do**:
- Ranges are author research estimates — not official government projections.
- Does not include time-phasing within the 2025–2035 horizon.
- No sub-national breakdown of cost or opportunity.