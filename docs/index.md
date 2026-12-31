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
    details: Run coding tasks locally on open-weight models (Gemma 4, Qwen, Phi) via Ollama—zero API bills, zero code leaving your machine.
  - icon: 🧠
    title: Complexity-Based Hybrid Routing
    details: Routes Simple, Medium, and Complex sub-tasks in a dependency DAG so routine steps stay local even inside large specs.
  - icon: 🤝
    title: 9-Agent Autonomous Pipeline
    details: Clarifier, Tech Discovery, Researcher, Planner, Spec, Coder, Completion Verifier, QA Engineer, and Reviewer with HITL approval gates.
  - icon: 🧪
    title: Mandatory QA & Staging Gate
    details: Every change is built and tested in isolated staging (.swainiti/<task>/staging/) before Reviewer approval and atomic workspace promotion.
  - icon: 🔎
    title: Brownfield & Stack Aware
    details: Discovers languages, frameworks, and pinned versions statically without executing repo scripts, injecting version-accurate docs when needed.
  - icon: ⏯️
    title: Resumable & Interrupt-Safe
    details: SQLite session checkpointing lets you pause, resume (continue), or interrupt mid-task (Ctrl+C) to refine plans without losing progress.
---

<div class="sw-section">
  <div class="sw-banner">
    <div>
      <span class="sw-eyebrow">About &amp; Motivation</span>
      <h2>Sw + AI + niti = Sanity</h2>
      <p><strong>Swainiti</strong> (pronounced like <em>Sanity</em>) stands for <strong>Sw</strong> (Software), <strong>AI</strong> (Artificial Intelligence), and <strong>niti</strong> (ethics, morals, and integrity)—and also happens to combine <strong>Swain</strong> (the author's family name) with <strong>niti</strong>.</p>
      <p>Built to keep software development <strong>completely private and free</strong> using local LLMs on your own hardware. <a href="/swainiti-docs/about">Read more →</a></p>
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

<div class="sw-section" style="padding-bottom: 2rem;">
  <span class="sw-eyebrow">Quickstart</span>
</div>

::: code-group

```sh [macOS]
curl -LsSf https://astral.sh/uv/install.sh | sh   # Prerequisite: install uv
git clone https://github.com/GSSwain/swainiti.git && cd swainiti
./local/scripts/install.sh
uv run swainiti
```

```sh [Linux]
curl -LsSf https://astral.sh/uv/install.sh | sh   # Prerequisite: install uv
git clone https://github.com/GSSwain/swainiti.git && cd swainiti
./local/scripts/install.sh
uv run swainiti
```

```powershell [Windows (PowerShell)]
powershell -ExecutionPolicy ByPass -c "irm https://astral.sh/uv/install.ps1 | iex"  # Prerequisite: install uv
git clone https://github.com/GSSwain/swainiti.git; cd swainiti
.\local\scripts\install.ps1
uv run swainiti
```

:::
