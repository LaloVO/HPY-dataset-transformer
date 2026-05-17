# EJE-Mx-MAC-Carbono-Sectorial-2024-macro

## Section 1 — Metadata

| Field | Value |
|-------|-------|
| **Source Artifact** | EJE-Mx-Agenda-Economica-Mexico-2026-2035.jsx |
| **Dataset ID** | EJE-Mx-MAC-Carbono-Sectorial-2024-macro |
| **Records** | 5 |
| **Features** | 3 |
| **Domain** | macro-environment |
| **Target Models** | investment-analysis |
| **Storage Path** | /data/shared/EJE-Mx-MAC-Carbono-Sectorial-2024-macro/ |
| **Filename** | EJE-Mx-MAC-Carbono-Sectorial-2024-macro.csv |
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

This dataset enriches `investment-analysis` models as a **climate risk and cost proxy**. It provides Marginal Abatement Cost (MAC) by sector in Mexico, 2024. Key figures: electric renewables $12/ton, transport $95/ton, construction $110/ton. Mexico's carbon price is $3.5/ton vs social cost ~$51/ton.

**Feature schema**: `sector` (string), `mac_usd_ton` (float), `is_real` (int).

**JOIN strategies**:
- JOIN on `sector` with sectoral investment datasets to add a carbon-cost overlay.
- Compare `mac_usd_ton` against Mexico's implicit carbon price ($3.5/ton) and social cost ($51/ton) to compute abatement gaps.
- Map into `investment-analysis` as a climate-regulation risk weight for sector allocation.

**What it can do**:
- Quantify the marginal cost of reducing CO₂ emissions by sector in Mexico.
- Identify which sectors offer the cheapest abatement opportunities (electric renewables).
- Feed `investment-analysis` models that evaluate climate-transition risk and policy cost scenarios.

**What it cannot do**:
- Does not provide total emissions by sector — only the marginal cost per ton.
- Does not include time-series projections of MAC evolution.
- Sector granularity is limited to 5 macro-sectors.