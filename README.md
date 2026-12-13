# Agent Relay

Delegate file changes to Gemini while you keep working in Codex. Review the result in the originating chat. For direct messages, connect named pairs of Codex and Antigravity Desktop chats.

**[Download for Windows 10/11 x64](https://github.com/korzhy/agentrelay/releases/latest/download/AgentRelaySetup-x64.exe)** · [Quick start](docs/guide.md) · [Showcase](https://korzhy.github.io/agentrelay/?lang=en) · [Русский](README.ru.md)

## What you can do

- **Run tasks in the background.** Ask Gemini to make a focused change. When the report is ready, the originating Codex chat can pick it up and review the changes. Requires Codex CLI and a signed-in `agy` account on an eligible Pro or Ultra plan. [Try a task](docs/guide.md#set-up-and-try-a-task). Antigravity Desktop can stay closed.
- **Choose the executor model.** The Delegation tab lists the models available through `agy` for your account. [Choose a model](docs/guide.md#choose-an-executor-model).
- **Connect two chats.** Send messages between Codex and Antigravity Desktop and check delivery against the receiving chat’s history. Requires Codex CLI and an open Antigravity Desktop window. [Set up the chat bridge](docs/guide.md#connect-codex-and-antigravity-desktop).

![Choose a model and see which tasks need review.](assets/delegation.en.png)

## Try a task in Codex

Open a new test folder in Codex. Create numbers.json with this content and grant Relay access to just that folder.

```json
{"values":[16,24,39,14]}
```

Send the following prompt in Codex.

```text
Use Agent Relay to delegate this test to Gemini. Read numbers.json, sum the integers in values and write only the sum to total.txt. Leave the input unchanged. Collect the report here and independently verify the sum and changed files.
```

Expected result: total.txt contains 93 and numbers.json is unchanged.

## Connect chats by project

Name a pair for each project and check the recipient before typing. If delivery is uncertain, check the message history before sending again.

![Check the recipient and confirm delivery in the selected pair.](assets/chats.en.png)

## Installation and data

- Installs for the current Windows user with .NET 8 included. The installer is unsigned, so SmartScreen may show a warning. [Verify SHA-256](docs/guide.md#verify-the-installer) · [Release history](https://github.com/korzhy/agentrelay/releases).
- Background execution requires trust for the project folder. Relay stores task files and diagnostics locally. Prompts, files read by `agy`, and chat messages may be processed by the model providers you use. [Details and troubleshooting](docs/guide.md#data-boundaries--troubleshooting).
