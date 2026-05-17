# Crédito Hipotecario Trimestral Q1-2024 – Q1-2026

## Section 1 — Metadata

| Field | Value |
|-------|-------|
| **Source Artifact** | `IOCP-Consumo-Privado-Vivienda-Mexico-Ene-Feb-2026.html` |
| **Records** | 9 |
| **Features** | 3 |
| **Target Models** | investment-analysis, rental-analysis |
| **Dataset Type** | multi-model enrichment (time-series) |
| **Domain** | macro-mortgage |
| **Storage Path** | `/data/shared/Credito-Hipotecario-Trimestral-Q1-24-Q1-26-macro/` |
| **Filename** | `Credito-Hipotecario-Trimestral-Q1-24-Q1-26-macro.csv` |
| **Format** | CSV |
| **Generated At** | 2026-05-10 |
| **Quality Score** | PENDING_VALIDATION |

### Feature Description

| Feature | Type | Description |
|---------|------|-------------|
| `trimestre` | string | Quarter label (Q1-24 to Q1-26E) |
| `cartera_hipotecaria_var_anual_pct` | number | Mortgage portfolio (INFONAVIT+SHF) annual variation (%) |
| `is_real` | boolean | 1 for observed (Q1-24 to Q4-25), 0 for estimate (Q1-26E) |

## Section 2 — Validation

## Section 2 — Validation

| Check | Result |
|-------|--------|
| **Filename** | ✅ PASS — follows naming convention |
| **Model Contract** | ⚠️ N/A — Enrichment dataset |
| **Type Accuracy** | ✅ 100% — Numeric correctly typed |
| **Null Values** | ✅ 0% |
| **Data Leakage** | ✅ No leakage |
| **Spot-checks** | ✅ Q4-24=10.2, Q1-26E=6.5 — found in HTML |
| **Quality Score** | **90/100** |

| Component | Score | Weight |
|-----------|-------|--------|
| Completeness | 100 | 30% |
| Type Accuracy | 100 | 20% |
| Record Count | 60 (9/20) | 20% |
| No Leakage | 100 | 15% |
| Filename | 100 | 15% |

**Status**: ML-READY ✅

## Section 3 — How to Use

### Preprocessing
```python
import pandas as pd
df = pd.read_csv('Credito-Hipotecario-Trimestral-Q1-24-Q1-26-macro.csv')
# Q1-26E row has is_real=0 (estimated)
observed = df[df['is_real'] == 1]
```

### JOIN Strategy
- Maps to `macroInterestRate` proxy in investment-analysis model.
- Correlates with SHF housing price data for `zoneAppreciation` enrichment.

### Limitations
- Only 9 data points (8 observed + 1 estimated).
- Q1-26E is an estimate (is_real=0).
- Shows clear deceleration trend from 10.2% (Q4-24) to 6.5% (Q1-26E).