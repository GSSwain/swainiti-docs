# About & Motivation

::: warning Active Alpha Stage
**Swainiti is currently in active ALPHA development.** Expect breaking changes, evolving CLI flags, and unfinished features while the project transitions from MACA to Swainiti.
:::

## Why Swainiti?

**Swainiti** (pronounced like *Sanity*) brings together three ideas:

- **Sw** — **Software**
- **AI** — **Artificial Intelligence**
- **niti** — a Sanskrit/Indian root meaning *ethics, morals, and integrity*

It also happens to combine **Swain** (the creator's last name) with **niti**—reflecting a simple conviction: AI coding tools should be built with integrity toward the developer, respecting your **privacy**, your **wallet**, and your **code ownership**.

## The Goal: Private & Free Software Development

Most AI coding assistants default to sending your entire repository context to commercial cloud APIs, charging per token or monthly seat fees. Swainiti flips that model:

1. **Privacy by default:** Routine and medium coding tasks run locally on your machine using **Ollama** and open-weight models (**Gemma 4**, **Qwen**, **Phi**). Your proprietary source code, credentials, and business logic never leave your hardware.
2. **Free to run:** Running open-weight models locally eliminates recurring API bills. You can plan, write, test, and review code all day without meter anxiety.
3. **Ethical & transparent engineering:** Every task produces inspectable workspace artifacts (`plan.md`, `spec.md`, `test_report.md`, `research_trace.json`) and passes through a mandatory QA compile/build/test gate before changes are promoted to your repository.
4. **Optional cloud escalation:** When you *choose* to tackle a complex architectural problem with frontier cloud models (**Google Gemini** or **Anthropic Claude**), you bring your own API key and opt in explicitly.

## From MACA to Swainiti

Swainiti began as **MACA (Multi-Agent Coding Assistant)** and is now hosted at [GSSwain/swainiti](https://github.com/GSSwain/swainiti). As the project matured from an experiment into a full local-first coding assistant, it was renamed to **Swainiti** (`Sw` + **AI** + `niti`) to reflect its mission and identity.

::: info CLI Command Note
During the transition from MACA to Swainiti, the CLI binary and environment variables in the codebase still use `maca` (e.g., `uv run maca`, `~/.maca/`, `MACA_*`). These documentation pages note both where helpful so everything works out of the box today.
:::
