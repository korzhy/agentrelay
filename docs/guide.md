# Agent Relay Quick Start Guide

[Showcase](https://korzhy.github.io/agentrelay/) · [English README](../README.md) · [Русская версия](guide.ru.md) · [Latest release](https://github.com/korzhy/agentrelay/releases/latest)

> The Agent Relay 0.5.29 screenshots use demonstration accounts, chats, and tasks.

---

## Requirements

- **OS:** Windows 10 / 11 x64
- **Installer:** `AgentRelaySetup-x64.exe` (per-user install, `.NET 8` bundled, no administrator rights required)
- **By workflow:** `codex` CLI is used by both workflows; **Direct chat bridge** additionally connects to a running **Antigravity Desktop** instance, while **Background delegation** launches signed-in `agy` accounts with an eligible Google **PRO or ULTRA** plan
- **SmartScreen note:** The installer is currently unsigned, so Windows SmartScreen may ask for confirmation before running. Always verify the `.sha256` checksum below before running a downloaded installer.

---

## Verify the installer

1. Download both `AgentRelaySetup-x64.exe` and `AgentRelaySetup-x64.exe.sha256` from the [same release](https://github.com/korzhy/agentrelay/releases/latest).
2. In PowerShell inside the download folder, verify that the downloaded file matches the checksum published in the release:

```powershell
$expected = ((Get-Content -LiteralPath '.\AgentRelaySetup-x64.exe.sha256' -Raw).Trim() -split '\s+')[0]
$actual = (Get-FileHash -LiteralPath '.\AgentRelaySetup-x64.exe' -Algorithm SHA256).Hash
if ($expected -match '\A[0-9a-f]{64}\z' -and $actual -eq $expected) {
    'SHA-256 matches'
} else {
    'SHA-256 mismatch. Do not run the installer.'
}
```

3. Run `AgentRelaySetup-x64.exe` only after seeing `SHA-256 matches`. Setup supports all 8 built-in languages; built-in updates in **Settings → Updates** verify SHA-256 both upon download and again right before launching the update installer.

---

## First launch & accounts

On your first visit to **Overview**, choose the action for the workflow you want:

- **Set up link** opens **Chat bridge**, where **Connect Antigravity** starts setup.
- **Manage accounts** opens the account window, where **Add account** enables background tasks with Gemini.

![Agent Relay 0.5.29 first launch](../images/first-run.en.png)

Open **Add account** (or **Manage accounts**) to configure Google accounts with an eligible **PRO or ULTRA** plan for background `agy` runs:

- **Browser sign-in vs. code option:** **Add account** launches browser authentication through `agy` when supported by your installed `agy` CLI; **Add with code** is available as a separate fallback option.
- **Quota snapshots & live pre-launch check (`5h` / `7d`):** Each managed account displays its latest measured `5h` and `7d` quota snapshot with timestamp. Right before launching a delegated run, Relay refreshes quota data for the active account and checks eligible backups within the retry budget if needed.

![Managed Gemini accounts with 5h/7d quotas](../images/accounts.en.png)

---

## Set up and try a task

Once an account is added and Codex integration is ready, **Overview** shows tasks that need attention and tasks in progress. The side navigation opens **Tasks**, **Chat bridge**, **Settings**, and **Diagnostics**.

![Agent Relay 0.5.29 Overview in Dark theme](../images/overview.en.png)
![Agent Relay 0.5.29 Overview in Light theme](../images/overview-light.en.png)

1. In **Settings**, choose a delegation threshold: **Off**, **Selective**, **Balanced**, or **Active**.
2. Under **Executor model**, keep the Hydrogen default or [choose a model from your catalog](#choose-an-executor-model).
3. Grant folder trust when prompted (or allow an existing Auto-approve rule) before Relay launches `agy` in a workspace (Antigravity Desktop can stay closed during background delegation).
4. Create a fresh test folder, place two small text files inside a `samples/` subfolder, and run this practice prompt in Codex inside that test folder:

```text
Use Agent Relay for this practice task. Have the executor sort each text file in samples/ alphabetically, with edits limited to those files. Retrieve the report in this chat and independently verify that every list is sorted and contains exactly the same entries as before. If you cannot delegate, explain why.
```

5. Open **Tasks** to follow the task. **Report awaits Codex review** means Codex can inspect the diff and run independent checks. **Open originating Codex chat** is available when Relay knows the originating chat.

![Tasks and reports screen — ready for independent verification in Codex](../images/report-ready.en.png)

### Choose an executor model

Open **Settings → Executor model**. Relay lists the exact IDs returned by `agy models` for the current account. Select **Refresh models** after switching accounts. In Paired mode, the chosen model must be available to the Windows profile that runs the task.

Select an exact ID to pin that model for new delegated tasks and CLI consultations. Relay checks availability again at launch. If the ID is missing, choose an available model. The Hydrogen presets remain available. **Auto** lets Codex choose Low, Medium, or High for each delegated task. Choose XHigh explicitly if it appears for your account.

In the CLI, run `executor list` to see the IDs and `executor set --model <catalog-id>` to select one.

![The Executor model list open in Agent Relay 0.5.29](../images/model-selection.en.png)

---

## Connect Codex and Antigravity Desktop

To connect two live conversations, open **Chat bridge** in the side navigation or follow the link from **Overview**. The Antigravity conversation uses its own model selection.

1. Open **Antigravity Desktop** and connect it in Relay (**Connect Antigravity**).
2. Choose the target Antigravity chat (sufficient on its own for **Codex → Antigravity**).
3. If needed for **Antigravity → Codex** and returning replies, bind the Codex chat as well.
4. Send a short test message and wait for **Confirmed delivery**.

- **Both sides of the bridge:** Relay serves the Codex side locally via `codex app-server` (without opening a separate console window) and serves the Antigravity side through Relay’s component inside Antigravity Desktop.
- **Confirmed receipts & long replies:** **Confirmed delivery** verifies that the message appeared in target chat history. Starting in `0.5.26`, when a Codex reply exceeds the inline limit, Relay saves it to a local Markdown file and delivers that file path, which opens directly on the same PC.

![Chat bridge with connected conversations and confirmed delivery](../images/chat.en.png)

---

## Settings, zoom & languages

Open **Settings** from the side navigation to configure:

- **Mode:** switch between **Normal** and **Paired** workflow emphasis.
- **Theme:** instant **System**, **Light**, or **Dark** appearance without restarting.
- **Language:** 8 built-in UI & installer languages plus **Windows default**.
- **Persistent zoom (`0.5.27`):** Press `Ctrl +`, `Ctrl -`, or `Ctrl 0` anywhere in Relay to scale windows comfortably; your zoom level persists across launches.
- **Updates:** inspect the installed version and check for SHA-256 verified updates from `korzhy/agentrelay`.

![Agent Relay 0.5.29 Settings screen in Light theme](../images/settings.en.png)
![Language selector showing 8 built-in languages plus Windows default](../images/language.en.png)

---

## Data boundaries & troubleshooting

- **Local storage vs. model providers:** Agent Relay has no cloud backend or telemetry server. Local diagnostics and settings live under `%LOCALAPPDATA%\AgentRelay`, per-project task state lives in `.agent-relay`, and Google OAuth credentials stay in Windows Credential Manager. Prompts, files read by `agy`, and messages from linked chats may be processed by model providers as used.
- **When something blocks execution:** Open **Diagnostics** to inspect `agy` / `codex` availability and environment status. If the bridge stays disconnected after an update, restart Antigravity Desktop.
