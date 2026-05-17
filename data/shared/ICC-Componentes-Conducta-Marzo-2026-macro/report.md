# ICC-Componentes-Conducta-Marzo-2026-macro

## 1. Dataset Overview

| Field | Value |
|-------|-------|
| Domain | macro |
| Source | ICC-Mexico-Observatorio-Confianza-Consumidor-Marzo-2026-Homepty.html |
| Records | 5 |
| Features | 7 |
| is_real | 0 (all rows — estimated/derived behavioral metrics) |
| Format | Cross-sectional |

### Columns

- **componente**: ICC component name (string)
- **nivel**: Current level of the component (float)
- **delta_mensual**: Month-over-month change (float)
- **delta_anual**: Year-over-year change (float)
- **sesgo_dominante**: Dominant cognitive bias identified for this component (string)
- **implicacion_vivienda**: Housing market implication of this behavioral pattern (string)
- **is_real**: 0 for all rows (behavioral metrics are estimated/derived, not directly observed)

### Components Included

| Componente | Nivel | Sesgo | Implicacion Vivienda |
|------------|-------|-------|---------------------|
| Sit. económica hogar actual | 51.0 | Status quo | Estabilidad != capacidad de compra |
| Expectativa hogar 12m | 56.7 | Optimism bias | Sobreestimación de capacidad futura |
| Sit. económica país actual | 38.8 | Loss aversion | Freno directo a inversión inmobiliaria |
| Expectativa país 12m | 45.1 | Anchoring | Ancla en deterioro sistémico |
| Compra bienes durables | 29.1 | Scarcity mindset | Desplazamiento de gasto hacia supervivencia |

### Target Models

- investment-analysis (behavioral enrichment for risk assessment)
- property-valuation (consumer sentiment as demand proxy)
- rental-analysis (purchase intent signals)

### Key Behavioral Insights

- Loss aversion dominates country-economy perception (pais_act = 38.8, lowest component)
- Optimism bias in household expectations creates gap vs. reality (hogar_exp = 56.7 vs. hogar_act = 51.0)
- Scarcity mindset in durables (29.1) signals compressed discretionary spending
- Gap hogar-país = 11.6 points (micro-level optimism not matched by macro perception)

---

## 2. Validation

### Filename Check

| Check | Result |
|-------|--------|
| Convention: `[Content-Words]-[Temporal]-[Domain].csv` | PASS |
| Forbidden words (hpy_ml, dataset, output, data, result, final, ml_ready) | PASS — none present |
| Filename: `ICC-Componentes-Conducta-Marzo-2026-macro.csv` | VALID |

### Model Contract Compliance

| Model | Required Features | Available | Status |
|-------|-------------------|-----------|--------|
| investment-analysis | macroInterestRate, macroEmployment | Behavioral sesgos as qualitative risk signals | Enrichment only — behavioral layer supplement |
| property-valuation | macroInflation, macroConsumerConfidence | nivel/delta as confidence proxies | Enrichment only — behavioral layer supplement |
| rental-analysis | macroDemand, macroHousing | implicacion_vivienda as qualitative signals | Enrichment only — behavioral layer supplement |

**Verdict**: PASS — shared enrichment dataset; column names are clear. This is a cross-sectional behavioral metrics dataset providing qualitative enrichment.

### Type Verification

| Column | Expected Type | Actual Type | Status |
|--------|---------------|-------------|--------|
| componente | str | str | PASS |
| nivel | float64 | float64 | PASS |
| delta_mensual | float64 | float64 | PASS |
| delta_anual | float64 | float64 | PASS |
| sesgo_dominante | str | str | PASS |
| implicacion_vivienda | str | str | PASS |
| is_real | int64 | int64 (all=0) | PASS |

All 7 columns have correct types. PASS.

### Missing Value Audit

| Column | NaN Count | % NaN |
|--------|-----------|-------|
| componente | 0 | 0.0% |
| nivel | 0 | 0.0% |
| delta_mensual | 0 | 0.0% |
| delta_anual | 0 | 0.0% |
| sesgo_dominante | 0 | 0.0% |
| implicacion_vivienda | 0 | 0.0% |
| is_real | 0 | 0.0% |

**Total data completeness: 100%** — zero NaN values across all 35 cells.

### Data Leakage Check

| Check | Result |
|-------|--------|
| Cross-sectional dataset (no time ordering) | N/A — no sequential data |
| delta_mensual and delta_anual are derived from Main Series | PASS — no future information leak |
| is_real=0 correctly marks all rows as estimated/derived | PASS |

**Verdict**: No data leakage detected.

### Quality Score Breakdown

| Component | Weight | Score | Details |
|-----------|--------|-------|---------|
| Completeness | 30% | 30/30 | 100% data completeness, zero NaN |
| Type Accuracy | 20% | 20/20 | All 7 columns have correct types |
| Record Count | 20% | 12/20 | 5 records — minimum for cross-sectional enrichment (acceptable: 5 ICC components) |
| No Leakage | 15% | 15/15 | No leakage possible (cross-sectional derived data) |
| Filename Valid | 15% | 15/15 | Filename follows convention, no forbidden words |

**Total Quality Score: 92/100**

### Spot-Checks Against Source

| Check | CSV Value | Extraction Report Value | Match |
|-------|-----------|------------------------|-------|
| Sit. hogar actual nivel | 51.0 | 51.0 | PASS |
| Expectativa hogar nivel | 56.7 | 56.7 | PASS |
| Sit. país actual nivel | 38.8 | 38.8 | PASS |
| Expectativa país nivel | 45.1 | 45.1 | PASS |
| Durables nivel | 29.1 | 29.1 | PASS |
| Sit. país actual delta_anual | -3.3 | -3.3 | PASS |
| Durables delta_anual | -2.0 | -2.0 | PASS |

**Spot-Checks: ALL PASSED (7/7)**

### Required Fixes

None.

### Warnings

- is_real=0 for all rows: behavioral metrics are estimated/derived, not directly observed
- Only 5 records (one per ICC component) — appropriate for cross-sectional enrichment, insufficient for ML training standalone
- sesgo_dominante and implicacion_vivienda are string columns — useful for qualitative enrichment but require encoding for ML

---

## 3. Lineage

- Extraction report: `agent-memory/data_archaeology_2026-05-10_ICC-Marzo-2026.json`
- Source: behavioral_matrix + behavioral_metrics (estimated provenance)
- Derived from: ENCO survey microdata + behavioral economics framework
- is_real = 0 because these are interpreted behavioral patterns, not directly observed survey values