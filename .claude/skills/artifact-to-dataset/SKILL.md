# Skill: Artifact to Dataset Transformation

## Description
Converts unstructured intelligence artifacts (HTML dashboards, JSON reports, PDF tables, JS const blocks, Markdown docs, CSV dumps, React components, Laravel blades, Next.js pages, or any other data-bearing file) into structured, ML-ready datasets for Homepty Brain v1.

**AUTO-EXTENSIBLE**: No domain is pre-defined or hardcoded. The system discovers, registers, and creates new domains, tables, and columns dynamically from the artifact content itself.

**AGENT-DRIVEN**: All work is executed by specialized agents. No external scripts, no CLI tools, no `python3 orchestrator.py`. The agents themselves perform extraction, schema design, and validation using their native tools (Read, Grep, Bash, Write).

**Key Principle**: NO LIMITS. Cualquier tipo de dato — ya sea macroeconómico, psicométrico, biológico, astrológico, financiero, geoespacial, o inventado ahora mismo — será aceptado, detectado e ingestado.

## Trigger
Use this skill when the user provides a file containing data and asks to:
- "Convert this to a dataset"
- "Make this ML-ready"
- "Transform this artifact into a CSV/JSON for training"
- "Prepare this data for Homepty Brain"
- Any request implying extraction + structuring of non-tabular data

## Core Philosophy

```
NO HARD-CODING. NO LIMITS. NO EXCEPTIONS. NO EXTERNAL SCRIPTS.

If the artifact contains data, we transform it.
If the domain doesn't exist, we create it.
If the table doesn't exist, we build it.
If the column is new, we register it.
If the format is unknown, the agent parses it.
```

## Agent-Driven Workflow

The pipeline is executed entirely by three specialized agents. No external Python scripts are invoked.

```
┌─────────────────────┐     ┌─────────────────────┐     ┌─────────────────────┐
│  Data Archaeologist │ --> │   Feature Architect │ --> │   Data Validator    │
│     (Extraction)    │     │  (Schema Design)    │     │    (QA / Audit)     │
└─────────────────────┘     └─────────────────────┘     └─────────────────────┘
```

### Step 1: Data Archaeologist
- Reads the entire artifact using `Read`, `Grep`, `Bash`.
- Detects format automatically (HTML, JSON, CSV, MD, JS/TS const blocks, Python dicts, plain text).
- Extracts ALL data structures: tables, arrays, key-value pairs, nested objects, JS `const` declarations, embeddings, coordinates, or anything else.
- Aligns series by temporal index.
- Flags provenance: real / projected / synthetic / unknown.
- Writes structured extraction report to `agent-memory/data_archaeology_output.json`.

### Step 2: Feature Architect
- Reads the extraction report.
- Reads `agent-memory/homepty_brain_model_requirements.md` to know model contracts.
- Determines target model(s) for Homepty Brain v1:
  - If user specified → single model.
  - If user did NOT specify → auto-detect which model(s) can be trained with this data (property-valuation, investment-analysis, rental-analysis, recommendation, semantic-search).
- Designs schema: column names, types, derived features, target variable.
- Enforces filename convention.
- Writes dataset specification to `agent-memory/feature_architect_spec.json`.

### Step 3: Data Validator
- Reads the generated dataset file(s).
- Reads the spec and model requirements.
- Validates filename (HARD BLOCKING — rejects generic names).
- Validates model contract compliance (exact columns, types, target classes, min records).
- Checks for data leakage, consistency, missing values.
- Computes Quality Score 0-100.
- Writes validation report to `agent-memory/data_validator_report.json`.

## Output Naming Convention

**Rule: The filename MUST be descriptive. NEVER use generic names.**

### Forbidden Names
- `hpy_ml_dataset.csv`, `dataset.csv`, `output.csv`, `data.csv`, `result.csv`, `final.csv`, `ml_ready.csv`

### Naming Formula
```
[Content-Words]-[Temporal]-[Domain].csv
```

Where:
- **Content-Words**: Extracted from artifact title (first 5 significant words)
- **Temporal**: Period if available (Q1-2026, 2025, etc.)
- **Domain**: Auto-detected domain ID (e.g., psychometric, macro, property, etc.)

### Examples of Valid Names
- `Brecha-Vivienda-Ingreso-Mexico-Q1-2026-psychometric.csv`
- `BIg-Five-Personality-Scores-2026-property.csv`
- `SCIAN-Industrial-Classification-Q2-2026-taxonomic.csv`
- `ENVIPE-Crime-Perception-2026-criminal.csv`
- `ZIP-Code-Density-Map-2026-zip.csv`
- `Psicometrico-Personalidad-Preferencias-2026-psychometric.csv`

## Output Directory Structure

All datasets are organized under `/data/` with strict rules for folder placement. Agents — not users — are responsible for filesystem organization.

```
/data/
├── /shared/                                    ← Multi-model datasets (enrichment panels, macro series)
│   └── /<dataset-name>/
│       ├── <filename>.csv (or .json / .jsonl)
│       └── report.md
│
├── /ml_property-valuation/                     ← Single-model: property-valuation
│   └── /<dataset-name>/
│       ├── <filename>.csv
│       └── report.md
│
├── /ml_investment-analysis/                    ← Single-model: investment-analysis
│   └── /<dataset-name>/
│       ├── <filename>.csv
│       └── report.md
│
├── /ml_rental-analysis/                        ← Single-model: rental-analysis
│   └── /<dataset-name>/
│       ├── <filename>.csv
│       └── report.md
│
├── /ml_recommendation/                         ← Single-model: recommendation
│   └── /<dataset-name>/
│       ├── <filename>.csv
│       └── report.md
│
├── /ml_semantic-search/                        ← Single-model: semantic-search
│   └── /<dataset-name>/
│       ├── <filename>.csv
│       └── report.md
│
├── /incoming/                                  ← Temporary during processing
│   └── README.md (handoff from Data Archaeologist)
│
└── /incoming/rejected/                         ← Datasets that failed validation
    ├── <rejected-dataset>.csv
    └── REJECTION_REPORT.md
```

### Placement Rules
| Dataset Type | Target Models | Placement |
|-------------|---------------|-----------|
| **Single-model** | Exactly 1 model (e.g., `property-valuation`) | `/data/ml_<model-name>/<dataset-name>/` |
| **Multi-model / shared** | 2+ models or enrichment-only | `/data/shared/<dataset-name>/` |
| **Rejected** | Filename invalid or severe contract breach | `/data/incoming/rejected/` |

### report.md Contents
Every dataset folder contains a `report.md` with three sections:
1. **Metadata** — artifact source, records, features, target models, storage path.
2. **Validation** — filename check, model contract compliance, types, nulls, quality score.
3. **How to Use** — preprocessing code, JOIN strategy, model-specific usage, limitations.

### Master Index
`agent-memory/data_index.json` is the single source of truth. It tracks:
- All datasets with `dataset_id`, `storage_path`, `target_models`, `quality_score`, `status`.
- Arrays `by_model` and `by_status` for quick lookup.
- Agents MUST update this index after every dataset creation or validation.

## Auto-Extensible Domain System

### How It Works
1. **No pre-defined list**: There is NO closed list of acceptable domains.
2. **Keyword discovery**: The Data Archaeologist extracts keywords from artifact content using frequency analysis and structural cues.
3. **Similarity matching**: The Feature Architect checks against existing domains in the agent's working memory.
4. **Dynamic creation**: If no match >= threshold, the Feature Architect creates a NEW domain automatically.
5. **Registration**: New domain is recorded in the agent-memory log with its detected keywords and first artifact reference.

### Catalogo de Referencia (Ejemplos, No Limitaciones)

These are examples of domains that have been automatically discovered and registered.
The system will equally accept ANY new domain:

- **property** (propiedades, precios, superficies)
- **investment** (ROI, cap rate, rentabilidad)
- **rental** (rentas, alquileres, ocupación)
- **user** (usuarios, clicks, búsquedas)
- **semantic** (embeddings, vectores, similitud)
- **macro** (PIB, inflación, tasas)
- **demographic** (población, densidad, ingresos)
- **geospatial** (coordenadas, mapas, polígonos)
- **transactional** (créditos, hipotecas, pagos)
- **psychometric** (personalidad, extroversión, preferencias)
- **taxonomic** (SCIAN, clasificaciones, segmentos)
- **criminal** (delitos, ENVIPE, percepción)
- **supply** (oferta, construcción, permisos)
- **commercial** (locales, tiendas, retail)
- **zip** (códigos postales, colonias, delegaciones)
- **trends** (tendencias, forecast, proyecciones)
- **interest** (gustos, hobbies, preferencias)

**Want to add a new type? Just provide the artifact. The agents will auto-discover.**

## Supported Formats (Agent-Capable)

The Data Archaeologist can extract data from ANY of these without external scripts:

| Format | Method |
|--------|--------|
| HTML tables | `pd.read_html()` via Bash/python |
| `<script type="application/json">` | `json.loads()` |
| JS `const` blocks (`const X = [...]`) | Regex normalization + JSON parser |
| Markdown tables | Regex `\|` delimiters |
| JSON / JSONL | `json.load()` / line parser |
| CSV / TSV | `pd.read_csv()` |
| Plain text with labels + numbers | Regex `(label): (value)` |
| React / Next.js / Laravel components | Extract props and data bindings |
| PDF | `pdftotext` or `pdfplumber` via Bash if available |
| Any other text format | Fallback regex for numeric series |

## Best Practices
- **Causal Alignment**: Preserve temporal ordering.
- **Data Provenance**: Include `is_real` flag in derived datasets.
- **No Assumptions**: Never assume the data type. Infer from content.
- **Type Inference**: Let pandas detect types automatically via Bash/python commands.
- **Domain Agnostic**: The pipeline should work identically for:
  - Macroeconomic data (INEGI series)
  - Psychometric surveys (Big Five scores)
  - Geospatial boundaries (AGEB polygons)
  - Taxonomic classifications (SCIAN codes)
  - Any other data type

## Agent Reference

| Agent | File | Role |
|-------|------|------|
| Data Archaeologist | `agents/data-archaeologist.md` | Zero-loss extraction |
| Feature Architect | `agents/feature-architect.md` | Schema design + model mapping |
| Data Validator | `agents/data-validator.md` | QA, contract validation, quality score |

## Version
- **Current**: 3.0 - Agent-Driven, No External Scripts
- **Previous**: 2.0 - Generic Multi-Domain (limited to 17 domains, used scripts)
- **Original**: 1.0 - Macroeconomic Only (hardcoded)
