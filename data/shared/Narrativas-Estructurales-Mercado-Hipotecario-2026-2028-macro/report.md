# Dataset Report: Narrativas-Estructurales-Mercado-Hipotecario-2026-2028-macro

## Section 1 — Metadata

| Field | Value |
|-------|-------|
| **Artifact Source** | Escenarios-2026-2028-Mercado-Hipotecario-Mexicano.html |
| **Records** | 20 |
| **Features** | 6 |
| **Domain** | macro-narratives |
| **Target Models** | investment-analysis, rental-analysis |
| **Primary Model** | null (multi-model enrichment) |
| **Storage Path** | `/data/shared/Narrativas-Estructurales-Mercado-Hipotecario-2026-2028-macro/` |
| **Filename** | `Narrativas-Estructurales-Mercado-Hipotecario-2026-2028-macro.csv` |

### Feature Inventory

| Column | Type | Description |
|--------|------|-------------|
| `narrativa_id` | string | Narrative ID (01–20) |
| `narrativa_nombre` | string | Short title |
| `impacto` | string | Impact level: Crítico, Alto, Medio, Estratégico |
| `escenarios` | string | Applicable scenarios (comma-separated) |
| `ranking` | number | Priority ranking (1=highest impact) |
| `mecanismo` | string | Transmission mechanism description |
| `is_real` | number | Always 1 (qualitative observation from real data) |

## Section 2 — Validation

| Check | Result |
|-------|--------|
| **Filename valid** | PASS — follows naming convention |
| **Model contract** | N/A — enrichment panel with qualitative data |
| **Type verification** | PASS — `narrativa_id` int64, `ranking` int64, `is_real` int64, categorical columns are string |
| **Null audit** | 0% nulls across all 20 rows |
| **Data leakage** | PASS — qualitative narrative data, no temporal ordering concerns |
| **Quality Score** | **85/100** — Completeness: 100/100, Type accuracy: 85/100 (categorical columns need encoding for ML), Record count: 90/100 (20 rows), No leakage: 100/100, Filename: 100/100 |
| **Status** | **ML-READY** |
| **Required fixes** | None |
| **Warnings** | `impacto` and `escenarios` are categorical; `mecanismo` is free text; consider ordinal encoding (Critico=4, Alto=3, Medio=2, Estrategico=1) and one-hot encoding for scenarios |

## Section 3 — How to Use

### Preprocessing Code (Python)

```python
import pandas as pd

df = pd.read_csv('Narrativas-Estructurales-Mercado-Hipotecario-2026-2028-macro.csv')

# Encode impacto as ordinal
impacto_map = {'Crítico': 4, 'Alto': 3, 'Medio': 2, 'Estratégico': 1}
df['impacto_score'] = df['impacto'].map(impacto_map)

# One-hot encode scenario membership
for scenario in ['Inercia', 'Reactivacion', 'Contraccion']:
    df[f'escenario_{scenario.lower()}'] = df['escenarios'].apply(
        lambda x: 1 if scenario in x else 0
    )

# For investment-analysis: use impacto_score as proxy for marketDemand weight
# Combine with scenario weights (55/25/20) for expected impact
df['weighted_impact'] = (
    df['impacto_score'] * (
        df['escenario_inercia'] * 0.55 +
        df['escenario_reactivacion'] * 0.25 +
        df['escenario_contraccion'] * 0.20
    )
)
```

### JOIN Strategy

- **investment-analysis**: Use `weighted_impact` as a scenario-weighted market risk index. Map `impacto_score` to `marketDemand` adjustments.
- **rental-analysis**: Use narrative categories to annotate demand/occupancy projections per scenario.

### Limitations

- Qualitative data — `impacto` and `escenarios` are categorical, not numeric.
- `mecanismo` is free text — useful for NLP/semantic enrichment but not directly ingestible by numeric models.
- 20 records only — enrichment layer, not standalone training data.