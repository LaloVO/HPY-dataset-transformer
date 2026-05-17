# EJE-Mx-Convergencia-Regional-1993-2023-macro

## Section 1 — Metadata

| Field | Value |
|-------|-------|
| **Source Artifact** | EJE-Mx-Agenda-Economica-Mexico-2026-2035.jsx |
| **Dataset ID** | EJE-Mx-Convergencia-Regional-1993-2023-macro |
| **Records** | 16 |
| **Features** | 3 |
| **Domain** | macro-regional |
| **Target Models** | property-valuation, investment-analysis |
| **Storage Path** | /data/shared/EJE-Mx-Convergencia-Regional-1993-2023-macro/ |
| **Filename** | EJE-Mx-Convergencia-Regional-1993-2023-macro.csv |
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

This dataset enriches `property-valuation` and `investment-analysis` models in the **zoneAppreciation** enrichment path via β-convergence analysis. It provides the standard deviation of log per-capita state GDP (σ) for Mexico, 1993–2023, showing regional divergence dynamics.

**Feature schema**: `año` (int), `sigma` (float), `is_real` (int).

**JOIN strategies**:
- JOIN on `año` with any year-keyed macro dataset to add a σ-convergence indicator.
- Compute derivative (`delta_sigma`) to infer acceleration or deceleration of regional divergence.
- Use in `zoneAppreciation` regression as a macro structural trend variable.

**What it can do**:
- Quantify whether Mexican states are converging or diverging in per-capita income over time.
- Feed `property-valuation` models that need a structural appreciation/disappreciation signal for entire regions.
- Support `investment-analysis` scenario planning where divergence reduces effective demand in lagging states.

**What it cannot do**:
- Does not identify which specific states are converging/diverging — only the aggregate dispersion.
- Cannot be used alone to predict individual state GDP; it is a summary statistic.
- No price-level or PPP adjustment information included.