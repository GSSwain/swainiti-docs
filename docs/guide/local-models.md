# Local LLMs (Private & Free)

Swainiti's default mode keeps your code **100% on your machine** using **Ollama** and open-weight models. No external API calls are made for inference, and there are zero token costs.

## Automatic RAM-Aware Model Selection

The local setup scripts live in [`local/scripts/`](https://github.com/GSSwain/swainiti/tree/main/local/scripts) inside the cloned `swainiti` repository ([`setup_local_llm.sh`](https://github.com/GSSwain/swainiti/blob/main/local/scripts/setup_local_llm.sh) on macOS/Linux, [`setup_local_llm.ps1`](https://github.com/GSSwain/swainiti/blob/main/local/scripts/setup_local_llm.ps1) on Windows). Run them from the repository root: they inspect your host RAM, reserve OS headroom (default 10 GB), enable `OLLAMA_FLASH_ATTENTION=1` and `OLLAMA_KV_CACHE_TYPE=q8_0`, and write your configuration to `~/.swainiti/local_model.env`.

### Default Gemma 4 `Q4_K_M` Tiers

| System RAM | Selected Model | Context (`OLLAMA_NUM_CTX`) | Profile |
| :--- | :--- | :--- | :--- |
| `> 36 GB` | `gemma4:31b-it-q4_K_M` | `131072` (128K) | 31B dense |
| `> 24 GB` to `36 GB` | `gemma4:26b-a4b-it-q4_K_M` | `65536` (64K) | 26B-A4B MoE |
| `> 10 GB` to `24 GB` | `gemma4:12b-it-q4_K_M` | `32768` (32K) | 12B workstation |
| `8 GB` to `10 GB` | `gemma4:e4b-it-q4_K_M` | `16384` (16K) | E4B edge |
| `6 GB` to `< 8 GB` | `gemma4:e2b-it-q4_K_M` | `16384` (16K) | E2B edge |
| `< 6 GB` | *(not supported)* | — | Recommends >= 8 GB RAM |

## Supported Open-Weight Families

You can switch between **Gemma 4** ([`setup_gemma.sh`](https://github.com/GSSwain/swainiti/blob/main/local/scripts/setup_gemma.sh) / [`.ps1`](https://github.com/GSSwain/swainiti/blob/main/local/scripts/setup_gemma.ps1)), **Qwen** (`qwen4:35b-a3b`, `qwen3.8`, `qwen3.6`, `qwen3.5`, `qwen3-coder` — [`setup_qwen.sh`](https://github.com/GSSwain/swainiti/blob/main/local/scripts/setup_qwen.sh) / [`.ps1`](https://github.com/GSSwain/swainiti/blob/main/local/scripts/setup_qwen.ps1)), and **Microsoft Phi** (`phi4-reasoning`, `phi4`, `phi4-mini` — [`setup_phi.sh`](https://github.com/GSSwain/swainiti/blob/main/local/scripts/setup_phi.sh) / [`.ps1`](https://github.com/GSSwain/swainiti/blob/main/local/scripts/setup_phi.ps1)) from the [`local/scripts/`](https://github.com/GSSwain/swainiti/tree/main/local/scripts) directory:

::: code-group

```sh [macOS]
./local/scripts/setup_gemma.sh
./local/scripts/setup_qwen.sh
./local/scripts/setup_phi.sh

# Or customize headroom:
./local/scripts/setup_local_llm.sh --family qwen --headroom-gb 12
```

```sh [Linux]
./local/scripts/setup_gemma.sh
./local/scripts/setup_qwen.sh
./local/scripts/setup_phi.sh

# Or customize headroom:
./local/scripts/setup_local_llm.sh --family qwen --headroom-gb 12
```

```powershell [Windows (PowerShell)]
.\local\scripts\setup_gemma.ps1
.\local\scripts\setup_qwen.ps1
.\local\scripts\setup_phi.ps1

# Or customize headroom:
.\local\scripts\setup_local_llm.ps1 -Family phi -HeadroomGb 12
```

```sh [Python Selector (Any OS)]
uv run python -m swainiti.local_model_selector --family phi --write-config
uv run python -m swainiti.local_model_selector --probe-installed --write-config
```

:::

## Selecting a Local Model at Runtime

```sh
uv run swainiti --model local "refactor parser.py"
uv run swainiti --model gemma "add docstrings to utils.py"
uv run swainiti --model qwen4:35b-a3b "implement a custom tokenizer"
uv run swainiti --model phi "write unit tests for billing"
```

## Adaptive Thinking & Timeouts

- `SWAINITI_ADAPTIVE_THINKING="true"` enables per-call Ollama thinking (`false`/`low`/`medium`/`high`).
- `OLLAMA_THINK=""` overrides thinking globally (`false|true|low|medium|high`).
- `OLLAMA_TIMEOUT_SECONDS` and `OLLAMA_TIMEOUT_NO_THINK` control inference timeouts for slower hardware.

::: info Ollama Version Management
The local setup scripts reuse any working local Ollama installation and never overwrite it. To update Ollama manually, visit [ollama.com/download](https://ollama.com/download) and re-run `setup_local_llm`.
:::
