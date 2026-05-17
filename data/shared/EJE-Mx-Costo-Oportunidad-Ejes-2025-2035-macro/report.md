# EJE-Mx-Costo-Oportunidad-Ejes-2025-2035-macro

## Section 1 — Metadata

| Field | Value |
|-------|-------|
| **Source Artifact** | EJE-Mx-Agenda-Economica-Mexico-2026-2035.jsx |
| **Dataset ID** | EJE-Mx-Costo-Oportunidad-Ejes-2025-2035-macro |
| **Records** | 10 |
| **Features** | 4 |
| **Domain** | macro-structural |
| **Target Models** | investment-analysis |
| **Storage Path** | /data/shared/EJE-Mx-Costo-Oportunidad-Ejes-2025-2035-macro/ |
| **Filename** | EJE-Mx-Costo-Oportunidad-Ejes-2025-2035-macro.csv |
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

This dataset enriches `investment-analysis` models in the **macroInflation** zone via cost-of-inaction estimation. It provides structural cost vs policy opportunity by thematic axis (billones MXN, 2025–2035 horizon), sourced from the article's bar chart.

**Feature schema**: `eje` (string), `costo_estructural_b_mxn` (float), `oportunidad_b_mxn` (float), `is_real` (int).

**JOIN strategies**:
- JOIN on `eje` with `EJE-Mx-Costo-Estructural-Detalle-2025-2035-macro` to add min/max ranges to the point estimates.
- Map `costo_estructural_b_mxn` into `investment-analysis` as a macroInflation cost-of-inaction multiplier.
- Aggregate across axes for a total national structural cost figure.

**What it can do**:
- Quantify the economic cost of structural deficiencies (informality, low tax revenue, corruption, etc.) and the opportunity gain from policy reform.
- Feed `investment-analysis` scenario models that weigh policy reform upside against status-quo cost.
- Prioritize thematic axes by cost/opportunity ratio for capital allocation.

**What it cannot do**:
- Point estimates only — for ranges see the companion Detail dataset.
- Does not break down costs by sub-national region.
- Estimates are author's research projections; not official government figures.