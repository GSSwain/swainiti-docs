# Troubleshooting & FAQ

## Common Issues

### Ollama is not running or model not found
From the root of your cloned `swainiti` repository, run the local LLM setup script in [`local/scripts/`](https://github.com/GSSwain/swainiti/tree/main/local/scripts) ([`setup_local_llm.sh`](https://github.com/GSSwain/swainiti/blob/main/local/scripts/setup_local_llm.sh) or [`setup_local_llm.ps1`](https://github.com/GSSwain/swainiti/blob/main/local/scripts/setup_local_llm.ps1)) to verify Ollama health, configure flash attention/KV cache, and pull the right model for your RAM:

::: code-group

```sh [macOS]
./local/scripts/setup_local_llm.sh
```

```sh [Linux]
./local/scripts/setup_local_llm.sh
```

```powershell [Windows (PowerShell)]
.\local\scripts\setup_local_llm.ps1
```

:::

### Local inference times out on slower hardware
Increase the Ollama timeout environment variables (and optionally disable adaptive thinking for faster responses):

::: code-group

```sh [macOS]
export OLLAMA_TIMEOUT_SECONDS="300"
export OLLAMA_TIMEOUT_NO_THINK="300"
export OLLAMA_THINK="false"
```

```sh [Linux]
export OLLAMA_TIMEOUT_SECONDS="300"
export OLLAMA_TIMEOUT_NO_THINK="300"
export OLLAMA_THINK="false"
```

```powershell [Windows (PowerShell)]
$env:OLLAMA_TIMEOUT_SECONDS="300"
$env:OLLAMA_TIMEOUT_NO_THINK="300"
$env:OLLAMA_THINK="false"
```

:::

### "System RAM < 6 GB" error
Local Gemma 4 tiers require at least **6 GB** of system RAM (8 GB+ recommended). If you are on a constrained machine, you can either run a smaller custom Ollama tag via `--model <model>:<tag>` or configure an optional cloud API key in [Cloud Routing & Keys](/guide/cloud-and-keys).

---

## Frequently Asked Questions

### Is Swainiti really free and private?
**Yes.** When using local models (`--model local`, `gemma`, `qwen`, `phi`), all prompts, repository context, and generated code stay on your machine via Ollama—no API keys or subscriptions required.

### Why does the CLI say `maca` instead of `swainiti`?
Swainiti is the new name for **MACA (Multi-Agent Coding Assistant)**. While the codebase is transitioning, the CLI entrypoint remains `uv run maca` and local settings live in `~/.maca/`.

### How does Swainiti handle existing (brownfield) repositories?
`TechDiscoveryAgent` and `CodebaseExplorerAgent` perform **static, read-only** inspection inside your allowed workspace directory—never executing untrusted repository scripts during discovery—and preserve your pinned dependency versions instead of forcing newer defaults.
