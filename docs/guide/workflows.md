# CLI Workflows & Features

Swainiti provides a full suite of standard AI coding assistant workflows right from your terminal.

## Common CLI Commands

```sh
# Check installed version
uv run swainiti --version

# Start interactive REPL in the current workspace
uv run swainiti

# Run a single task
uv run swainiti "write a hello world script in output.py"

# Force 100% local execution
uv run swainiti --model local "implement a custom tokenizer"

# Target a specific Ollama model or family
uv run swainiti --model qwen4:35b-a3b "add pagination to /items"
uv run swainiti --model gemma "fix linting warnings"

# Override with a cloud model (requires API key)
uv run swainiti --model gemini "design a caching layer"

# Browse previous sessions (10 per page) and resume
uv run swainiti continue

# Resume a specific task directly by ID
uv run swainiti continue <task_id>
uv run swainiti --resume <task_id>
```

## Key Developer Workflows

### 1. Greenfield & Brownfield Discovery
- **New projects (Greenfield):** Clarifies requirements, recommends compatible languages/frameworks/build tools (cached 24h in `~/.swainiti/knowledge/`), and scaffolds full build wrappers (`gradlew`, `uv`, etc.).
- **Existing repos (Brownfield):** Runs static, sandboxed tech discovery (`.swainiti/repo-tech.md`) and read-only repo-wide symbol/caller/test exploration (`CodebaseExplorerAgent`) before proposing changes.

### 2. Human-in-the-Loop Plan & Spec Approval
For `MEDIUM` and higher complexity tasks, Swainiti generates:
- `.swainiti/<task>/plan.md` — architectural plan based on your repo map
- `.swainiti/<task>/spec.md` — detailed specification with `[COMPLEXITY: ...]`, `[DEPENDS: ...]`, `[FILES: ...]` sub-tasks and `Automated Testing Specification`

You can inspect, edit, and approve `plan.md` and `spec.md` before any code is written.

### 3. Mid-Task Interrupt (`Ctrl+C`) & Refinement
Press `Ctrl+C` while Swainiti is working to pause cleanly:
- **Refine:** Edit `plan.md`/`spec.md` or give new instructions—`TaskRefinerAgent` analyzes the unified diff and updates the workflow without starting over.
- **Stop & Save WIP:** Persist state in `.swainiti/adk_sessions.db` and `.swainiti/tasks.json` so you can resume later with `uv run swainiti continue <task_id>`.
- **Clean Stop:** Discard WIP cleanly.

### 4. Pre-Review Staging & Atomic Promotion
Generated source and test changes are staged in `.swainiti/<task>/staging/`, verified by `QAEngineerAgent` (`test_report.md`), and audited by `ReviewerAgent` before atomic promotion to your working tree.
