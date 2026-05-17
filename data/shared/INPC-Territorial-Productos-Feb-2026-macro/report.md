# INPC Territorial Productos Feb 2026

## 1. Metadata

| Field | Value |
|-------|-------|
| **Source Artifact** | INPC-Feb-2026-Observatorio-Inflacion-Vivienda-Homepty.html |
| **Records** | 40 |
| **Features** | 7 (tipo, nombre, var_pct_mensual, incidencia_pp, categoria, desv_vs_promedio, is_real) |
| **Target Models** | property-valuation, investment-analysis, semantic-search |
| **Storage Path** | /data/shared/INPC-Territorial-Productos-Feb-2026-macro/ |
| **Quality Score** | PENDING_VALIDATION |

## 2. Validation

| Check | Result |
|-------|--------|
| **Filename** | PASS — INPC-Territorial-Productos-Feb-2026-macro.csv |
| **Model Contract** | Compliant (enrichment dataset) |
| **Type Verification** | PASS |
| **Data Leakage** | None detected |
| **Spot-checks** | PASS (4/4 checks against source HTML) |
| **Quality Score** | **100/100** |

### Null Percentages
| Column | Null % |
|--------|--------|
| tipo | 0.0% |
| nombre | 0.0% |
| var_pct_mensual | 0.0% |
| incidencia_pp | 60.0% |
| categoria | 60.0% |
| desv_vs_promedio | 40.0% |
| is_real | 0.0% |

### Required Fixes
None

### Warnings
None

### Status: ML-READY

## 3. How to Use

```python
import pandas as pd
df = pd.read_csv('INPC-Territorial-Productos-Feb-2026-macro.csv')
# Spatial + product-level inflation panel
# Filter by tipo: ciudad_alta, ciudad_baja, entidad_alta, entidad_baja, producto_alza, producto_baja
# desv_vs_promedio useful for zone-level spatial features in semantic-search
# Limitations: Single-month snapshot — combine with monthly time-series for temporal modeling
```
