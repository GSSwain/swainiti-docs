# Swainiti Documentation (`swainiti-docs`)

> **Status: Active Alpha** — Swainiti (formerly MACA) is currently in active alpha development. Expect breaking changes and evolving features.

User documentation and product website for **Swainiti** (`Sw` + **AI** + `niti`), a private, free, local-first AI coding assistant powered by local LLMs.

- **Live Site:** [https://gsswain.com/swainiti-docs/](https://gsswain.com/swainiti-docs/)
- **Source Repository:** [GSSwain/multi-agent-coding-assistant](https://github.com/GSSwain/multi-agent-coding-assistant)

## About Swainiti

**Swainiti** (pronounced like *Sanity*) combines **Swain** (the author's last name) with **niti** (ethics, morals, and integrity). The goal of Swainiti is to keep software development tasks **completely private and free** using local open-weight LLMs via Ollama, with optional cloud escalation only when you choose.

## Local Development

Built with [VitePress](https://vitepress.dev/).

```sh
# Install dependencies
npm install

# Start local dev server with hot reload
npm run docs:dev

# Build production static site (output: docs/.vitepress/dist)
npm run docs:build

# Preview production build locally
npm run docs:preview
```

## Deployment

Pushes to `main` automatically build and deploy to GitHub Pages via [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml).
