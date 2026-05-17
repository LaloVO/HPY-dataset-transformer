 # 🤖 Registry of Specialized Agents

This project utilizes a Multi-Agent System (MAS) to ensure data integrity and ML-readiness.

| Agent | Role | Trigger/Use Case | Primary Goal |
| :--- | :--- | :--- | :--- |
| **Data Archaeologist** | Extraction | Raw artifact provided → Structured Map | Zero-loss extraction of all numerical series and labels. |
| **Feature Architect** | Schema Design | Extracted Map → Dataset Specification | Optimal feature engineering (Wide Format, IRCI, Deltas). |
| **Data Validator** | QA/Audit | Generated CSV → Validation Report | Mathematical consistency and data leak prevention. |

## Coordination Flow
`Data Archaeologist` → `Feature Architect` → `Data Validator`

All steps are executed by the agents themselves using their native tools (Read, Grep, Bash, Write). No external scripts or CLI tools are invoked.

## Filesystem Responsibility
**Agents are responsible for filesystem organization. No manual moving of files.**

- **Data Archaeologist** creates extraction reports in `agent-memory/` and handoff notes in `/data/incoming/`.
- **Feature Architect** physically creates dataset folders in `/data/shared/` or `/data/ml_<model>/`, writes the dataset file, generates `report.md` (Sections 1 + 3), and registers the dataset in `agent-memory/data_index.json`.
- **Data Validator** updates `report.md` (Section 2 — Validation), moves rejected datasets to `/data/incoming/rejected/`, and updates `data_index.json` with final status, quality score, and required fixes.

Any manual file movement outside the agent workflow breaks the `data_index.json` integrity and is forbidden.