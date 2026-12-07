# Agent Relay

Keep working in Codex while Gemini handles a separate task, or connect Codex and Antigravity Desktop chats directly. Agent Relay runs on Windows 10/11 x64.

**[Download for Windows](https://github.com/korzhy/agentrelay/releases/latest/download/AgentRelaySetup-x64.exe)** · [Quick start](docs/guide.md) · [Showcase](https://korzhy.github.io/agentrelay/?lang=en) · [Русский](README.ru.md)

## What you can do

- **Run tasks in the background.** Ask Gemini to make a focused change. When the report is ready, the originating Codex chat can pick it up and review the changes. Requires Codex CLI and a signed-in `agy` account on an eligible Pro or Ultra plan. [Try a task](docs/guide.md#set-up-and-try-a-task).
- **Choose the executor model.** Settings lists the models available through `agy` for your account. [Choose a model](docs/guide.md#choose-an-executor-model).
- **Connect two chats.** Send messages between Codex and Antigravity Desktop and check delivery against the receiving chat’s history. Requires Codex CLI and an open Antigravity Desktop window. [Set up the chat bridge](docs/guide.md#connect-codex-and-antigravity-desktop).

![A Gemini report is ready for Codex to review](images/report-ready.en.png)

## Installation and data

- Installs for the current Windows user with .NET 8 included. The installer is unsigned, so SmartScreen may show a warning. [Verify SHA-256](docs/guide.md#verify-the-installer) · [Release history](https://github.com/korzhy/agentrelay/releases).
- Background execution requires trust for the project folder. Relay stores task files and diagnostics locally. Prompts, files read by `agy`, and chat messages may be processed by the model providers you use. [Details and troubleshooting](docs/guide.md#data-boundaries--troubleshooting).
