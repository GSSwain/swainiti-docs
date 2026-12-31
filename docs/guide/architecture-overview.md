# 9-Agent Pipeline Overview

Swainiti orchestrates a resumable, 4-stage pipeline backed by SQLite session checkpointing (`.maca/adk_sessions.db`) and local OpenTelemetry tracing (`.maca/traces.db`).

## Pipeline Stages

| Stage | Key Agents & Services | Purpose |
| :--- | :--- | :--- |
| **Stage 0: Intake, Resume & Routing** | Workspace Permission Gate, `IntentClassifier`, `TaskStore`, `TaskClassifierAgent`, `ModelRouter`, `LocalModelSelector` | Validates workspace boundaries, resumes or starts tasks, classifies complexity (`SIMPLE` → `VERY_COMPLEX`), and picks local/cloud models. |
| **Stage 1: Planning & Specification** | `TechDiscoveryAgent`, `CodebaseExplorerAgent`, `ClarifierAgent`, `ResearcherAgent`, `PlannerAgent`, `SpecAgent`, `QAEngineerAgent` | Discovers stack versions, asks clarifying questions, fetches official docs if post-cutoff, drafts `plan.md` + `spec.md`, and waits for HITL approval. |
| **Stage 2: Coding, Verification & QA Gate** | `TaskDAG`, `SimpleCoderAgent` / `SpecCoderAgent`, `CodeCompletionVerifierAgent`, `QAEngineerAgent`, `test_runner` | Executes sub-tasks in dependency order, verifies completion, writes tests, and runs isolated compile/build/test checks (`test_report.md`). |
| **Stage 3: Review & Promotion** | `ReviewerAgent`, Collaborative Rebuttal (`ResearcherAgent` tie-breaker), `WorkspaceManager` | Audits source and test code in `.maca/<task>/staging/`, loops on revisions if needed, and atomically promotes verified changes. |

## Workspace Artifacts

Every task stores its inspectable artifacts under `.maca/<task>/`:

- `plan.md` — implementation plan
- `spec.md` — sub-task DAG & testing spec
- `test_report.md` — isolated build/test execution report
- `research_trace.json` — official documentation lookups & cutoff checks
- `staging/` — pre-promotion workspace snapshot

For contributor-level C4 diagrams and internal invariants, see [docs/architecture.md](https://github.com/GSSwain/multi-agent-coding-assistant/blob/main/docs/architecture.md) in the main repository.
