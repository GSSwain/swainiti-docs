# Optional Cloud Routing & API Keys

Swainiti runs **100% locally** when you use `--model local` (or `gemma`, `qwen`, `phi`). Cloud models are **strictly optional**—useful if you want to escalate `MEDIUM` or `COMPLEX` tasks to **Google Gemini** or **Anthropic Claude**.

## Complexity-Based Routing

| Task Complexity | Default Route | Fallback Chain |
| :--- | :--- | :--- |
| **Simple** | Local **Gemma 4** (Ollama) | — |
| **Medium** | Google **Gemini** (`gemini-4-hydrogen`) | Claude → Local Gemma |
| **Complex / Very Complex** | Anthropic **Claude** (`claude-opus-5-5`) | Gemini (`gemini-4-neon`) → Local Gemma |

Even inside `MEDIUM` or `COMPLEX` specs, Swainiti's **Per-Subtask DAG** keeps individual `SIMPLE` sub-tasks local on Ollama so you don't spend cloud tokens on routine steps.

## Setting API Keys

### Environment Variables

::: code-group

```sh [macOS]
# Optional: only needed if you want cloud routing
export GEMINI_API_KEY="your-gemini-api-key"
export CLAUDE_API_KEY="your-claude-api-key"
```

```sh [Linux]
# Optional: only needed if you want cloud routing
export GEMINI_API_KEY="your-gemini-api-key"
export CLAUDE_API_KEY="your-claude-api-key"
```

```powershell [Windows (PowerShell)]
# Optional: only needed if you want cloud routing
$env:GEMINI_API_KEY="your-gemini-api-key"
$env:CLAUDE_API_KEY="your-claude-api-key"
```

:::

For OS keyring / Credential Manager / Keychain setup, see [docs/keys_setup.md](https://github.com/GSSwain/swainiti/blob/main/docs/keys_setup.md) in the main repository.

## Optional Runtime & Context Overrides

::: code-group

```sh [macOS]
export GEMINI_MODEL="gemini-4-hydrogen"
export GEMINI_COMPLEX_MODEL="gemini-4-neon"
export GEMINI_TIMEOUT_SECONDS="120"
export CLAUDE_MODEL="claude-opus-5-5"
export CLAUDE_TIMEOUT_SECONDS="120"

export SWAINITI_CONTEXT_TOKEN_BUDGET="16384"
export SWAINITI_GEMINI_CONTEXT_WINDOW="50000"
export SWAINITI_CLAUDE_CONTEXT_WINDOW="50000"
export SWAINITI_CONTEXT_OUTPUT_RESERVE_RATIO="0.30"
export SWAINITI_LLM_TEMPERATURE="0.1"
```

```sh [Linux]
export GEMINI_MODEL="gemini-4-hydrogen"
export GEMINI_COMPLEX_MODEL="gemini-4-neon"
export GEMINI_TIMEOUT_SECONDS="120"
export CLAUDE_MODEL="claude-opus-5-5"
export CLAUDE_TIMEOUT_SECONDS="120"

export SWAINITI_CONTEXT_TOKEN_BUDGET="16384"
export SWAINITI_GEMINI_CONTEXT_WINDOW="50000"
export SWAINITI_CLAUDE_CONTEXT_WINDOW="50000"
export SWAINITI_CONTEXT_OUTPUT_RESERVE_RATIO="0.30"
export SWAINITI_LLM_TEMPERATURE="0.1"
```

```powershell [Windows (PowerShell)]
$env:GEMINI_MODEL="gemini-4-hydrogen"
$env:GEMINI_COMPLEX_MODEL="gemini-4-neon"
$env:GEMINI_TIMEOUT_SECONDS="120"
$env:CLAUDE_MODEL="claude-opus-5-5"
$env:CLAUDE_TIMEOUT_SECONDS="120"

$env:SWAINITI_CONTEXT_TOKEN_BUDGET="16384"
$env:SWAINITI_GEMINI_CONTEXT_WINDOW="50000"
$env:SWAINITI_CLAUDE_CONTEXT_WINDOW="50000"
$env:SWAINITI_CONTEXT_OUTPUT_RESERVE_RATIO="0.30"
$env:SWAINITI_LLM_TEMPERATURE="0.1"
```

:::

## Official Docs Research & Cutoff Awareness

Swainiti includes a **ResearcherAgent** that fetches official documentation from allowlisted registries/docs (PyPI, npm, Maven, `endoflife.date`, etc.) when detected project versions post-date a model's training cutoff:

- `SWAINITI_RESEARCHER_MODE="auto"` (`auto` | `always` | `off`) — mandatory on local LLMs in `auto` mode.
- `SWAINITI_KNOWLEDGE_DIR="$HOME/.swainiti/knowledge"` — 24-hour local knowledge cache.
- `SWAINITI_RESEARCHER_GOOGLE_SEARCH_ENABLED="true"` — optional Google Programmable Search / Gemini grounding (`GOOGLE_SEARCH_API_KEY`, `GOOGLE_SEARCH_CX`).
