# Agent Relay Quick Start Guide

[Showcase](https://korzhy.github.io/agentrelay/) · [English README](../README.md) · [Русская версия](guide.ru.md) · [Latest release](https://github.com/korzhy/agentrelay/releases/latest)

> Screenshots use demonstration data.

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

Install Agent Relay under the Windows account you use for Codex. The installer configures the Codex integration by default. Start a new Codex chat after setup so it loads the Relay instructions. Open **Diagnostics** if Codex cannot find Relay or the CLI tools.

For background tasks, go to **Delegation → Accounts → Add account**. For direct messages, open **Chat bridge → Configure chats**.

- **Browser sign-in vs. code option:** **Add account** launches browser authentication through `agy` when supported by your installed `agy` CLI; **Add with code** is available as a separate fallback option.
- **Quota snapshots & live pre-launch check (`5h` / `7d`):** Each managed account displays its latest measured `5h` and `7d` quota snapshot with timestamp. Right before launching a delegated run, Relay refreshes quota data for the active account and checks eligible backups within the retry budget if needed.

![Managed Gemini accounts with 5h/7d quotas](../assets/accounts.en.png)

---

## Set up and try a task

Choose the mode and model for new tasks at the top of **Delegation**. New tasks use a single executor. Existing Paired tasks continue. The queue and remaining quota appear below.

![Delegation](../assets/delegation.en.png)

1. In **Delegation**, select **Balanced**. Selecting **Off** pauses new tasks.
2. Keep Hydrogen or [choose a model](#choose-an-executor-model). You can close Antigravity Desktop for this task.
3. Open a new test folder in Codex. Create numbers.json with this content and grant Relay access to just that folder.

```json
{"values":[16,24,39,14]}
```

Send the following prompt in Codex.

```text
Use Agent Relay to delegate this test to Gemini. Read numbers.json, sum the integers in values and write only the sum to total.txt. Leave the input unchanged. Collect the report here and independently verify the sum and changed files.
```

Expected result: total.txt contains 93 and numbers.json is unchanged.

In **History**, choose **Needs attention**, **In progress** or **Completed**. Filter by project and open a report. Select **Reset** to show the full group. The pair filter under **Chat events** only affects messages.

![Review queue](../assets/history.en.png)

### Choose an executor model

Open **Delegation → Executor model**. Relay lists the exact IDs returned by `agy models` for the current account. Select **Refresh models** after switching accounts.

Select an exact ID to pin that model for new delegated tasks and CLI consultations. Relay checks availability again at launch. If the ID is missing, choose an available model. The Hydrogen presets remain available. **Auto** lets Codex choose Low, Medium, or High for each delegated task. Choose XHigh explicitly if it appears for your account.

In the CLI, run `executor list` to see the IDs and `executor set --model <catalog-id>` to select one.

---

## Connect Codex and Antigravity Desktop

1. Open Antigravity Desktop. In **Chat bridge**, check the connection under **Integration settings**.
2. Select **Link chats** and choose the conversations. Alternatively, select **Suggest latest** with **Same project only** enabled. Verify the folder and both chat titles.
3. Send from Codex or Antigravity. For example, ask Codex to send “Which checks are still pending?” to the linked chat.
4. Select the connection and check **Last send**. Confirmation means the message appeared in the recipient’s history. If delivery is uncertain, check the history before resending.

**Auto-link on first send** lets a new Codex chat select the most recently active Antigravity chat in the same folder. A saved link takes priority. For a long message, Relay may deliver a file notice. Confirmation then covers the notice only. The recipient still needs to follow the instructions in the chat to read the file.

![Confirmed delivery](../assets/chats.en.png)

---

## Settings, zoom & languages

Use the gear icon in the top navigation to open **Settings**.

- **Theme:** instant **System**, **Light**, or **Dark** appearance without restarting.
- **Language:** 8 built-in UI & installer languages plus **Windows default**.
- **Persistent zoom:** Press `Ctrl +`, `Ctrl -`, or `Ctrl 0` anywhere in Relay to scale windows comfortably; your zoom level persists across launches.
- **Updates:** inspect the installed version and check for SHA-256 verified updates from `korzhy/agentrelay`.

Automatic trust allows new tasks to start without separate folder approval. Turning it off preserves existing approvals. Revoke them in the trusted folders list.

![Settings](../assets/preferences.en.png)

---

## Data boundaries & troubleshooting

- **Local storage vs. model providers:** Agent Relay has no cloud backend or telemetry server. Local diagnostics and settings live under `%LOCALAPPDATA%\AgentRelay`, per-project task state lives in `.agent-relay`, and Google OAuth credentials stay in Windows Credential Manager. Prompts, files read by `agy`, and messages from linked chats may be processed by model providers as used.
- **When something blocks execution:** Open **Diagnostics** to inspect `agy` / `codex` availability and environment status. If the bridge stays disconnected after an update, restart Antigravity Desktop.

If a source file changes while Gemini works in an isolated copy, check the candidate against your current file before applying changes. To share diagnostics, review the copy preview first.

![Diagnostics](../assets/diagnostics.en.png)
