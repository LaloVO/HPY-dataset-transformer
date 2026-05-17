# Dataset Report: DVH-MX-APIs-Fuentes-Datos-2026-macro

## Section 1 — Metadata

| Field | Value |
|-------|-------|
| **Artifact Source** | DVH-MX-2026-Sistema-Agentico-Demanda-Vivienda.jsx |
| **Records** | 8 |
| **Features** | 6 |
| **Domain** | infrastructure-api |
| **Target Models** | All (reference metadata) |
| **Primary Model** | null (infrastructure reference) |
| **Storage Path** | `/data/shared/DVH-MX-APIs-Fuentes-Datos-2026-macro/` |
| **Filename** | `DVH-MX-APIs-Fuentes-Datos-2026-macro.csv` |

### Feature Inventory

| Column | Type | Description |
|--------|------|-------------|
| `name` | string | API/data source name |
| `endpoint` | string | API endpoint URL |
| `status` | string | Integration status (all "active") |
| `variables` | string | Key variables provided |
| `frequency` | string | Data update frequency |
| `auth` | string | Authentication method |

## Section 2 — Validation

| Check | Result |
|-------|--------|
| **Filename valid** | PASS — follows naming convention |
| **Model contract** | N/A — infrastructure reference metadata |
| **Type verification** | PASS — all columns are string (URLs, names, descriptions) |
| **Null audit** | 0% nulls across all 8 rows |
| **Data leakage** | PASS — metadata, no temporal ordering |
| **Quality Score** | **82/100** — Completeness: 100/100, Type accuracy: 100/100, Record count: 70/100 (8 rows, reference data), No leakage: 100/100, Filename: 100/100 |
| **Status** | **ML-READY** |
| **Required fixes** | None |
| **Warnings** | Only 8 records (infrastructure reference); `variables` and `frequency` contain comma-separated values; endpoints are URLs subject to change |

## Section 3 — How to Use

### Preprocessing Code (Python)

```python
import pandas as pd
df = pd.read_csv('DVH-MX-APIs-Fuentes-Datos-2026-macro.csv')

# This is a reference dataset for building the ETL pipeline
# Use endpoint column to configure data ingestion
# Use frequency column to schedule API calls
# Use variables column to map to model features
```

### JOIN Strategy

- **All models**: This dataset is infrastructure metadata, not directly JOINable with model features. Use as reference for configuring the ETL pipeline (`etlService.ts`).
- **property-valuation**: INEGI (PIB, INPC) → `macroInflation`, `macroGDP`; Banxico → `macroInterestRate`; SHF → `zoneDensity` proxy.
- **investment-analysis**: CONAVI (subsidios) → `marketDemand`; INFONAVIT → `zoneAppreciation`; OEC → `populationGrowth`.

### Limitations

- Only 8 records — reference/infrastructure metadata.
- Endpoints are URLs that may change; no guarantee of current availability.
- `variables` and `frequency` columns contain comma-separated values.
- This dataset does not contain numeric features for ML training.