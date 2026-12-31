---
layout: home

hero:
  name: "Swainiti"
  text: "Private, Free & Local-First AI Coding Assistant"
  tagline: "Active Alpha — Keep your source code on your machine. Swainiti orchestrates planning, coding, QA verification, and code review using local LLMs, with optional cloud escalation only when you choose."
  image:
    light: /logo-light.svg
    dark: /logo-dark.svg
    alt: Swainiti logo highlighting AI
  actions:
    - theme: brand
      text: Get Started
      link: /guide/getting-started
    - theme: alt
      text: Why Swainiti?
      link: /about
    - theme: alt
      text: View on GitHub
      link: https://github.com/GSSwain/swainiti

features:
  - icon: 🔒
    title: 100% Private & Free by Default
    details: Run routine and medium coding tasks completely offline on local open-weight models (Gemma 4, Qwen, Phi) via Ollama—zero API bills, zero code leaving your machine.
  - icon: 🧠
    title: Complexity-Based Hybrid Routing
    details: Automatically classifies tasks (Simple, Medium, Complex) and routes each sub-task in a dependency DAG so simple steps stay local even inside large specs.
  - icon: 🤝
    title: 9-Agent Autonomous Pipeline
    details: Dedicated Clarifier, Tech Discovery, Researcher, Planner, Spec, Coder, Completion Verifier, QA Engineer, and Reviewer agents work together with human-in-the-loop approval gates.
  - icon: 🧪
    title: Mandatory QA & Staging Gate
    details: Every change is built, tested, and verified in isolated staging (.swainiti/<task>/staging/) with real test reports before Reviewer approval and atomic workspace promotion.
  - icon: 🔎
    title: Brownfield & Stack Aware
    details: Discovers existing languages, frameworks, and pinned versions statically without running repo scripts, and injects version-accurate official docs when needed.
  - icon: ⏯️
    title: Resumable & Interrupt-Safe
    details: SQLite session checkpointing lets you pause, resume (continue), or interrupt mid-task (Ctrl+C) to refine plans and specs without losing progress.
---

<div class="sw-section">
  <div class="sw-banner">
    <div>
      <span class="sw-eyebrow">About &amp; Motivation</span>
      <h2>Sw + AI + niti = Sanity</h2>
      <p><strong>Swainiti</strong> (pronounced like <em>Sanity</em>) stands for <strong>Sw</strong> (Software), <strong>AI</strong> (Artificial Intelligence), and <strong>niti</strong> (ethics, morals, and integrity)—and also happens to combine <strong>Swain</strong> (the author's family name) with <strong>niti</strong>.</p>
      <p>Modern AI coding tools often require sending proprietary code to remote servers and paying recurring per-token fees. Swainiti was built to return software development to sanity: <strong>complete privacy, zero mandatory cost, and ethical local-first engineering</strong> powered by open-weight LLMs on your own hardware.</p>
      <div class="sw-etymology">
        <span class="sw-pill">Sw — Software</span>
        <span class="sw-pill">AI — Artificial Intelligence</span>
        <span class="sw-pill">niti — Ethics &amp; Integrity</span>
      </div>
    </div>
    <div class="sw-wordmark-card">
      <div class="sw-wordmark-big" aria-label="Swainiti"><span>Sw</span><span class="sw-wordmark-ai">AI</span><span>niti</span></div>
      <div class="sw-wordmark-sub">Intelligent coding assistance anchored in privacy, ethics, and local control.</div>
    </div>
  </div>
</div>

<div class="sw-section">
  <span class="sw-eyebrow">Quickstart</span>
</div>

::: code-group

```sh [macOS]
# 1. Prerequisite: install uv
curl -LsSf https://astral.sh/uv/install.sh | sh
# (or: brew install uv)

# 2. Clone the repository
git clone https://github.com/GSSwain/swainiti.git
cd swainiti

# 3. Install dependencies & auto-configure local Ollama + Gemma 4 for your RAM
./local/scripts/install.sh

# 4. Start the interactive REPL (100% local & private)
uv run swainiti

# 5. Or run a single task directly
uv run swainiti --model local "add unit tests for the auth module"

# 6. Resume any previous session
uv run swainiti continue
```

```sh [Linux]
# 1. Prerequisite: install uv
curl -LsSf https://astral.sh/uv/install.sh | sh

# 2. Clone the repository
git clone https://github.com/GSSwain/swainiti.git
cd swainiti

# 3. Install dependencies & auto-configure local Ollama + Gemma 4 for your RAM
./local/scripts/install.sh

# 4. Start the interactive REPL (100% local & private)
uv run swainiti

# 5. Or run a single task directly
uv run swainiti --model local "add unit tests for the auth module"

# 6. Resume any previous session
uv run swainiti continue
```

```powershell [Windows (PowerShell)]
# 1. Prerequisite: install uv
powershell -ExecutionPolicy ByPass -c "irm https://astral.sh/uv/install.ps1 | iex"
# (or: winget install --id=astral-sh.uv -e)

# 2. Clone the repository
git clone https://github.com/GSSwain/swainiti.git
cd swainiti

# 3. Install dependencies & auto-configure local Ollama + Gemma 4 for your RAM
.\local\scripts\install.ps1

# 4. Start the interactive REPL (100% local & private)
uv run swainiti

# 5. Or run a single task directly
uv run swainiti --model local "add unit tests for the auth module"

# 6. Resume any previous session
uv run swainiti continue
```

:::

<div class="sw-section" style="padding-bottom: 3rem;">
  <span class="sw-eyebrow">Standard AI Coding Assistant Capabilities</span>
  <div class="sw-grid-3">
    <div class="sw-card">
      <h3>Interactive REPL &amp; Single-Shot CLI</h3>
      <p>Work conversationally in a terminal REPL or pass one-off tasks from scripts and CI.</p>
    </div>
    <div class="sw-card">
      <h3>Human-in-the-Loop Approval</h3>
      <p>Review and edit <code>plan.md</code> and <code>spec.md</code> before any source files are modified.</p>
    </div>
    <div class="sw-card">
      <h3>Sandboxed Workspace Safety</h3>
      <p>Strict read/write boundaries, pre-review staging, and dry-run fallback on read-only paths.</p>
    </div>
  </div>
</div>
