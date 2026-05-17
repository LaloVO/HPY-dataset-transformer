# INPC Vivienda vs General Ene-2025 – Feb-2026

## Section 1 — Metadata

| Field | Value |
|-------|-------|
| **Source Artifact** | `IOCP-Consumo-Privado-Vivienda-Mexico-Ene-Feb-2026.html` |
| **Records** | 14 |
| **Features** | 5 |
| **Target Models** | property-valuation, investment-analysis, rental-analysis |
| **Dataset Type** | multi-model enrichment (time-series) |
| **Domain** | macro-inflation |
| **Storage Path** | `/data/shared/INPC-Vivienda-General-Ene-2025-Feb-2026-macro/` |
| **Filename** | `INPC-Vivienda-General-Ene-2025-Feb-2026-macro.csv` |
| **Format** | CSV |
| **Generated At** | 2026-05-10 |
| **Quality Score** | PENDING_VALIDATION |

### Feature Description

| Feature | Type | Description |
|---------|------|-------------|
| `periodo` | string | Month (Ene-25 to Feb-26) |
| `inpc_general_var_anual_pct` | number | INPC General annual variation (%) |
| `inpc_vivienda_var_anual_pct` | number | INPC Vivienda annual variation (%) |
| `brecha_vivienda_general_pp` | number | Spread (INPC vivienda - INPC general) in pp |
| `is_real` | boolean | 1 (all observed INEGI data) |

## Section 2 — Validation

## Section 2 — Validation

| Check | Result |
|-------|--------|
| **Filename** | ✅ PASS — follows naming convention |
| **Model Contract** | ⚠️ N/A — Enrichment dataset |
| **Type Accuracy** | ✅ 100% — All numeric correctly typed |
| **Null Values** | ✅ 0% |
| **Data Leakage** | ✅ No leakage |
| **Spot-checks** | ✅ INPC gen Jul-25=5.24, INPC viv Jul-25=4.73, brecha=-0.51 — all verified |
| **Quality Score** | **94/100** |

| Component | Score | Weight |
|-----------|-------|--------|
| Completeness | 100 | 30% |
| Type Accuracy | 100 | 20% |
| Record Count | 70 (14/20) | 20% |
| No Leakage | 100 | 15% |
| Filename | 100 | 15% |

**Status**: ML-READY ✅

## Section 3 — How to Use

### Preprocessing
```python
import pandas as pd
df = pd.read_csv('INPC-Vivienda-General-Ene-2025-Feb-2026-macro.csv')
df['periodo_dt'] = pd.to_datetime(df['periodo'], format='%b-%y')
# brecha_vivienda_general_pp is a derived feature (vivienda - general)
# Positive brecha = housing inflation exceeds general inflation
```

### JOIN Strategy
- Directly maps to `macroInflation` feature in property-valuation and investment-analysis models.
- JOIN with IOCP main series on `periodo` for combined macro enrichment.

### Limitations
- 14 months only (Ene-25 to Feb-26). For longer series, merge with existing INPC datasets.
- All is_real=1 — observed data from INEGI/SHF.