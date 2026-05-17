# SHF Precios Vivienda por Ciudad Q4-2024 – Q4-2025

## Section 1 — Metadata

| Field | Value |
|-------|-------|
| **Source Artifact** | `IOCP-Consumo-Privado-Vivienda-Mexico-Ene-Feb-2026.html` |
| **Records** | 10 |
| **Features** | 7 |
| **Target Models** | property-valuation, investment-analysis, semantic-search |
| **Dataset Type** | multi-model enrichment (cross-sectional) |
| **Domain** | macro-housing-price |
| **Storage Path** | `/data/shared/SHF-Precios-Vivienda-Ciudades-Q4-2024-Q4-2025-macro/` |
| **Filename** | `SHF-Precios-Vivienda-Ciudades-Q4-2024-Q4-2025-macro.csv` |
| **Format** | CSV |
| **Generated At** | 2026-05-10 |
| **Quality Score** | PENDING_VALIDATION |

### Feature Description

| Feature | Type | Description |
|---------|------|-------------|
| `ciudad` | string | City abbreviation (CDMX, GDL, MTY, QRO, PUE, MER, TIJ, CUU, SLP, VER) |
| `shf_var_anual_q4_2024_pct` | number | SHF housing price index annual variation Q4-2024 (%) |
| `shf_var_anual_q3_2025_pct` | number | SHF housing price index annual variation Q3-2025 (%) |
| `shf_var_anual_q4_2025_pct` | number | SHF housing price index annual variation Q4-2025 (%) |
| `delta_trimestral_q3_q4_2025_pp` | number | Quarterly change Q3→Q4 2025 (percentage points) |
| `delta_interanual_q4_2024_q4_2025_pp` | number | Year-over-year change Q4-2024→Q4-2025 (pp) |
| `is_real` | boolean | 1 (all observed data from SHF) |

## Section 2 — Validation

## Section 2 — Validation

| Check | Result |
|-------|--------|
| **Filename** | ✅ PASS — follows naming convention |
| **Model Contract** | ⚠️ N/A — Enrichment dataset |
| **Type Accuracy** | ✅ 100% — All numeric, is_real boolean |
| **Null Values** | ✅ 0% — All values populated |
| **Data Leakage** | ✅ No leakage |
| **Spot-checks** | ✅ QRO=8.4, CDMX, VER=3.4 — all found in source HTML |
| **Quality Score** | **90/100** |

| Component | Score | Weight |
|-----------|-------|--------|
| Completeness | 100 | 30% |
| Type Accuracy | 100 | 20% |
| Record Count | 60 (10/20 threshold) | 20% |
| No Leakage | 100 | 15% |
| Filename | 100 | 15% |

**Status**: ML-READY ✅

## Section 3 — How to Use

### Preprocessing
```python
import pandas as pd
df = pd.read_csv('SHF-Precios-Vivienda-Ciudades-Q4-2024-Q4-2025-macro.csv')
# Use delta columns as zoneAppreciation proxy for property-valuation model
```

### JOIN Strategy
- Maps to `zoneAppreciation` feature in property-valuation when JOINed by city.
- Use as `marketDemand` proxy in investment-analysis.

### Limitations
- Cross-sectional snapshot only (10 cities, 3 time points).
- All `is_real=1` — observed SHF data, not projected.