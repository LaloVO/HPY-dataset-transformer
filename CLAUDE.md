# HPY Dataset Transformer

## What This Project Is
A **multi-agent system (MAS)** that converts unstructured business intelligence artifacts (HTML dashboards, JSON reports, PDF tables, JS const blocks, Markdown docs, or any data-bearing file) into **ML-ready datasets** for **Homepty Brain v1**.

## What This Project Is NOT
- NOT a Python application with CLI commands.
- NOT a collection of runnable scripts.
- NOT a traditional ETL pipeline.

This is an **agent-driven system**. All work is performed by specialized Claude agents using their native tools (Read, Grep, Bash, Write). There are **NO external scripts to invoke**. The `scripts/` directory does not exist. `orchestrator.py` does not exist. Any reference to them in old documentation is a ghost — ignore it.

---

## How to Process an Artifact

### For Users
Provide an artifact file and say: *"Transform this artifact into ML-ready datasets for Homepty Brain."*

The system handles the rest. No commands. No flags.

### Internally (Agent Coordination)
Three specialized agents execute in sequence. Each agent is triggered by its dedicated `.md` agent file in `agents/`.

```
Data Archaeologist → Feature Architect → Data Validator
```

| Agent | Responsibility |
|-------|--------------|
| **Data Archaeologist** | Reads the artifact. Extracts every data point, label, and series regardless of format. Writes `agent-memory/data_archaeology_output.json` and a handoff note to `/data/incoming/README.md`. |
| **Feature Architect** | Reads the extraction report. Designs schema. Consults `agent-memory/homepty_brain_model_requirements.md` to determine target model(s). Creates dataset folder in `/data/shared/` or `/data/ml_<model>/`. Writes CSV/JSON, generates `report.md` (Sections 1+3), registers in `agent-memory/data_index.json`. |
| **Data Validator** | Reads the dataset. Validates filename, model contract, types, data leakage, consistency. Updates `report.md` Section 2. If rejected, moves to `/data/incoming/rejected/`. Updates `data_index.json` with final status and quality score. |

---

## Output Directory Structure

```
/data/
├── /shared/                            ← Multi-model enrichment datasets
│   └── /<dataset-name>/
│       ├── <filename>.csv
│       └── report.md
│
├── /ml_property-valuation/               ← Single-model datasets
├── /ml_investment-analysis/
├── /ml_rental-analysis/
├── /ml_recommendation/
├── /ml_semantic-search/
│   └── /<dataset-name>/
│       ├── <filename>.csv
│       └── report.md
│
├── /incoming/                            ← Temporary handoff from Data Archaeologist
│   └── README.md
│
└── /incoming/rejected/                   ← Failed validations
    └── REJECTION_REPORT.md
```

### report.md Contents
1. **Metadata** — artifact source, records, features, target models, storage path.
2. **Validation** — filename check, model contract compliance, type verification, quality score.
3. **How to Use** — preprocessing code, JOIN strategy, model-specific usage, limitations.

---

## Project Architecture

| Path | Purpose |
|------|---------|
| `agents/` | Agent definitions (Data Archaeologist, Feature Architect, Data Validator) |
| `agent-memory/` | Working memory: extraction reports, specs, validation reports, `data_index.json` |
| `data/` | **The only output directory**. Structured datasets organized by model or shared. |
| `.claude/skills/artifact-to-dataset/SKILL.md` | Skill definition for Claude: trigger conditions, naming rules, domain philosophy |

### Agent Reference
| File | Role |
|------|------|
| `agents/data-archaeologist.md` | Zero-loss extraction of any format |
| `agents/feature-architect.md` | Schema design, model mapping, filesystem organization |
| `agents/data-validator.md` | QA, contract validation, quality score, rejection handling |

---

## Naming Conventions

### Dataset Filenames (Enforced)
**Formula:** `[Content-Words]-[Temporal]-[Domain].csv`

**Forbidden anywhere in name:**
`hpy_ml`, `dataset`, `output`, `data`, `result`, `final`, `ml_ready`

**Examples:**
- `Brecha-Vivienda-Ingreso-Mexico-Q1-2026-macro.csv` ✅
- `EDER-Estatales-Demografia-Vivienda-2025-demographic.csv` ✅
- `hpy_ml_dataset.csv` ❌ REJECTED

---

## Core Conventions

- **Wide Format** preferred for time-series data to capture inter-sectorial correlations.
- **is_real** flag required in all datasets to distinguish real vs projected/synthetic data.
- **above_50** thresholds and monthly deltas (`delta_m`) applied adaptively.
- **IRCI** calculated as 60% Construction + 40% Services **only** when both sectors present.
- **No hardcoded domains**. Any data type is accepted, detected, and ingested.

---

## Version
- **Current**: 3.1 - Agent-Driven, Filesystem-Organized, Ghosts Purged
- **Previous**: 3.0 - Agent-Driven, No External Scripts
- **Older**: 2.0 - Generic Multi-Domain (limited to 17 domains, used scripts)
- **Oldest**: 1.0 - Macroeconomic Only (hardcoded)
