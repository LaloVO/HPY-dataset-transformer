# EJE-Mx-Hallazgos-Empiricos-2026-macro

## Section 1 — Metadata

| Field | Value |
|-------|-------|
| **Source Artifact** | EJE-Mx-Agenda-Economica-Mexico-2026-2035.jsx |
| **Dataset ID** | EJE-Mx-Hallazgos-Empiricos-2026-macro |
| **Records** | 8 |
| **Features** | 5 |
| **Domain** | macro-empirical |
| **Target Models** | investment-analysis |
| **Storage Path** | /data/shared/EJE-Mx-Hallazgos-Empiricos-2026-macro/ |
| **Filename** | EJE-Mx-Hallazgos-Empiricos-2026-macro.csv |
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

This dataset enriches `investment-analysis` models as a **causal identification reference**. It provides eight central empirical findings from EJE.Mx with identification methods, including: informal economy (28% GDP via MIMIC), flypaper effect (-0.31), carbon subsidy (~$47/ton), corruption (β_IV=-8.9%), pension disincentive (τ̂=-6.3pp), and more.

**Feature schema**: `hallazgo` (string), `estimacion_central` (string), `metodo` (string), `implicacion_politica` (string), `is_real` (int).

**JOIN strategies**:
- JOIN on `hallazgo` keyword matching with thematic axis datasets (informalidad, carbono, recaudación) to add causal effect sizes.
- Use `estimacion_central` as calibration parameters in `investment-analysis` scenario models.
- Map `metodo` to filter by identification strength (e.g. IV, MIMIC, RD) for robustness weighting.

**What it can do**:
- Provide empirically grounded effect sizes for causal relationships relevant to Mexico's structural challenges.
- Calibrate `investment-analysis` model coefficients with identification-method-tagged estimates.
- Prioritize which structural axes have the strongest causal evidence for policy impact.

**What it cannot do**:
- `estimacion_central` is heterogeneous across findings (percentages, coefficients, dollar amounts) — not directly comparable without normalization.
- Does not include confidence intervals or standard errors alongside point estimates.
- Findings are context-specific to Mexico and should not be generalized to other countries without adjustment.