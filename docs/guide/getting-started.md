# Getting Started

::: warning Active Alpha Stage
**Swainiti is in active ALPHA development.** Expect breaking changes and evolving features.
:::

Get Swainiti running locally on **Linux**, **macOS**, or **Windows** in a few minutes—100% private and free with local LLMs.

::: tip Note on Naming (MACA → Swainiti)
The repository (`GSSwain/swainiti`, formerly `multi-agent-coding-assistant`) has been renamed to **Swainiti**. Current CLI commands still use `uv run maca`, and configuration lives under `~/.maca/`.
:::

## Prerequisites

| Prerequisite | Requirement | Notes |
| :--- | :--- | :--- |
| **[`uv`](https://docs.astral.sh/uv/)** | **Required** | Manages `.venv` and `uv.lock`. |
| **Python** | **3.11+** | Installable via `uv python install 3.11`. |
| **Git** | **Required** | Repository cloning and `pre-commit` hooks. |
| **Ollama** | Recommended (local LLMs) | Auto-configured by [`local/scripts/install.sh`](https://github.com/GSSwain/swainiti/blob/main/local/scripts/install.sh) / [`setup_local_llm.sh`](https://github.com/GSSwain/swainiti/blob/main/local/scripts/setup_local_llm.sh). |
| **Cloud API Keys** | Optional | `GEMINI_API_KEY` / `CLAUDE_API_KEY` only if you want cloud escalation. |

## 1. Install `uv`

::: code-group

```sh [macOS]
curl -LsSf https://astral.sh/uv/install.sh | sh
# or using Homebrew:
brew install uv
```

```sh [Linux]
curl -LsSf https://astral.sh/uv/install.sh | sh
```

```powershell [Windows (PowerShell)]
powershell -ExecutionPolicy ByPass -c "irm https://astral.sh/uv/install.ps1 | iex"
# or using winget:
winget install --id=astral-sh.uv -e
```

:::

## 2. Clone & Install Swainiti

```sh
git clone https://github.com/GSSwain/swainiti.git
cd swainiti
```

From the root of the cloned `swainiti` repository, run the platform install script in [`local/scripts/`](https://github.com/GSSwain/swainiti/tree/main/local/scripts) ([`install.sh`](https://github.com/GSSwain/swainiti/blob/main/local/scripts/install.sh) on macOS/Linux or [`install.ps1`](https://github.com/GSSwain/swainiti/blob/main/local/scripts/install.ps1) on Windows) to provision `.venv`, install `pre-commit`, and auto-configure Ollama + Gemma 4 based on your system RAM:

::: code-group

```sh [macOS]
./local/scripts/install.sh
```

```sh [Linux]
./local/scripts/install.sh
```

```powershell [Windows (PowerShell)]
.\local\scripts\install.ps1
```

```sh [Manual (Any OS)]
uv sync --locked
uv run maca --help
```

:::

## 3. Run Your First Task

Start the interactive REPL inside any repository:

```sh
uv run maca
```

Or run a single task directly from the command line:

```sh
uv run maca --model local "write unit tests for the user service"
```

## Next Steps

- Configure [Local LLMs](/guide/local-models) to pick Gemma, Qwen, or Phi tiers for your RAM.
- Learn [CLI Workflows & Features](/guide/workflows) to approve specs, resume sessions, or interrupt and refine mid-task.
- Optionally set up [Cloud Routing & API Keys](/guide/cloud-and-keys).
