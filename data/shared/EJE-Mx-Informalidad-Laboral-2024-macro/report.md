# EJE-Mx-Informalidad-Laboral-2024-macro

## Section 1 — Metadata

| Field | Value |
|-------|-------|
| **Source Artifact** | EJE-Mx-Agenda-Economica-Mexico-2026-2035.jsx |
| **Dataset ID** | EJE-Mx-Informalidad-Laboral-2024-macro |
| **Records** | 7 |
| **Features** | 4 |
| **Domain** | macro-labor |
| **Target Models** | property-valuation, investment-analysis |
| **Storage Path** | /data/shared/EJE-Mx-Informalidad-Laboral-2024-macro/ |
| **Filename** | EJE-Mx-Informalidad-Laboral-2024-macro.csv |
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

This dataset enriches `property-valuation` and `investment-analysis` models in the **macroInflation zone**. It provides the 2024 labor informality rate (% of economically active population) for Mexico and benchmark countries.

**Feature schema**: `pais` (string), `informalidad_pct` (float), `grupo` (string — e.g. "LatAm", "OCDE", "Referente"), `is_real` (int).

**JOIN strategies**:
- JOIN on `pais` with any country-keyed macro dataset to add an informality column.
- Use `grupo` for GROUP BY aggregations (e.g. average LatAm informality vs OCDE).
- Map Mexico's 54.8% informality rate into `property-valuation` as a labor-market risk discount factor.

**What it can do**:
- Proxy for labor-market rigidity and social-security coverage gaps.
- Adjust property-valuation risk premiums for neighborhoods with high informal employment.
- Weight investment-analysis macroInflation scenarios where informal labor suppresses wage growth.

**What it cannot do**:
- Does not capture sub-national variation (no state/city granularity).
- Single time snapshot (2024) — not suitable for time-series trend analysis.
- Does not distinguish between informal salaried vs self-employed workers.