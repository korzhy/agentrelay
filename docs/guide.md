# Agent Relay Quick Start Guide

[Showcase](https://korzhy.github.io/agentrelay/) · [English README](../README.md) · [Русская версия](guide.ru.md) · [Latest release](https://github.com/korzhy/agent-relay-downloads/releases/latest)

> All screenshots below use a synthetic sample profile (`Primary PRO`, `primary@example.com`) — zero real accounts or emails are shown.

---

## Requirements

- **OS:** Windows 10 / 11 x64
- **Installer:** `AgentRelaySetup-x64.exe` (per-user install, `.NET 8` bundled, no administrator rights required)
- **By workflow:** `codex` CLI is used by both workflows; **Direct chat bridge** additionally connects to a running **Antigravity Desktop** instance, while **Background delegation** launches signed-in `agy` accounts with an eligible Google **PRO or ULTRA** plan
- **SmartScreen note:** The installer is currently unsigned, so Windows SmartScreen may ask for confirmation before running. Always verify the `.sha256` checksum below before running a downloaded installer.

---

## Verify the installer

1. Download both `AgentRelaySetup-x64.exe` and `AgentRelaySetup-x64.exe.sha256` from the [same release](https://github.com/korzhy/agent-relay-downloads/releases/latest).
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

On your first visit to **Home**, choose the action for the workflow you want:

- **Connect Antigravity** to exchange messages between Codex and Antigravity Desktop.
- **Add account** to run background tasks with Gemini.

![Agent Relay 0.5.28 first launch](../images/first-run.en.png)

Open **Add account** (or **Manage accounts**) to configure Google accounts with an eligible **PRO or ULTRA** plan for background `agy` runs:

- **Browser sign-in vs. code option:** **Add account** launches browser authentication through `agy` when supported by your installed `agy` CLI; **Add with code** is available as a separate fallback option.
- **Quota snapshots & live pre-launch check (`5h` / `7d`):** Each managed account displays its latest measured `5h` and `7d` quota snapshot with timestamp. Right before launching a delegated run, Relay refreshes quota data for the active account and checks eligible backups within the retry budget if needed.

![Managed Gemini accounts with 5h/7d quotas](../images/accounts.en.png)

---

## Set up and try a task

Once an account is added and Codex integration is ready, **Home** stays focused on **Chat bridge** and **Delegation**. Up top are three permanent nav items (**Tasks & reports**, **Diagnostics**, **Settings**, plus an update action when an update is available); on **Tasks & reports**, the dot shows confirmed active Hydrogen work and the number shows how many reports are waiting for review:

![Agent Relay 0.5.27 Home screen (Dark)](../images/overview.en.png)
![Agent Relay 0.5.27 Home screen (Light)](../images/overview-light.en.png)

1. Choose a delegation threshold on the **Delegation** segmented control: **Off**, **Selective**, **Balanced**, or **Active**.
2. Expand **Delegation options** to inspect the active account’s quota/readiness or adjust **Hydrogen effort**: **Auto** selects `Low`, `Medium`, or `High` per task, while **XHigh** is available as an explicit user choice.
3. Grant folder trust when prompted (or allow an existing Auto-approve rule) before Relay launches `agy` in a workspace (Antigravity Desktop can stay closed during background delegation).
4. Create a fresh test folder, place two small text files inside a `samples/` subfolder, and run this practice prompt in Codex inside that test folder:

```text
Use Agent Relay for this practice task. Have the executor sort each text file in samples/ alphabetically, with edits limited to those files. Retrieve the report in this chat and independently verify that every list is sorted and contains exactly the same entries as before. If you cannot delegate, explain why.
```

5. Follow 5-stage progress under **Tasks & reports**. **Report ready** means the report is available for review—Codex still inspects the diff and tests independently before accepting. **Open Codex chat** is available when the attempt’s source chat is known.

![Tasks and reports screen — ready for independent verification in Codex](../images/report-ready.en.png)

---

## Connect Codex and Antigravity Desktop

If you want two live interactive conversations linked directly—instead of or alongside background `agy` runs—use **Chat bridge** right on **Home** (`0.5.27` moved setup out of a separate modal into an adaptive inline editor):

1. Open **Antigravity Desktop** and connect it in Relay (**Connect Antigravity**).
2. Choose the target Antigravity chat (sufficient on its own for **Codex → Antigravity**).
3. If needed for **Antigravity → Codex** and returning replies, bind the Codex chat as well.
4. Send a short test message and wait for **Confirmed delivery**.

- **Both sides of the bridge:** Relay serves the Codex side locally via `codex app-server` (without opening a separate console window) and serves the Antigravity side through Relay’s component inside Antigravity Desktop.
- **Confirmed receipts & long replies:** **Confirmed delivery** verifies that the message appeared in target chat history. Starting in `0.5.26`, when a Codex reply exceeds the inline limit, Relay saves it to a local Markdown file and delivers that file path, which opens directly on the same PC.

![Inline Chat bridge editor and confirmed delivery on Home](../images/chat.en.png)

---

## Settings, zoom & languages

Open **Settings** from the header to configure:

- **Mode:** switch between **Normal** and **Paired** workflow emphasis.
- **Theme:** instant **System**, **Light**, or **Dark** appearance without restarting.
- **Language:** 8 built-in UI & installer languages plus **Windows default**.
- **Persistent zoom (`0.5.27`):** Press `Ctrl +`, `Ctrl -`, or `Ctrl 0` anywhere in Relay to scale windows comfortably; your zoom level persists across launches.
- **Updates:** inspect the installed version and check for SHA-256 verified updates from `korzhy/agent-relay-downloads`.

![Agent Relay 0.5.27 Settings screen in Light theme](../images/settings.en.png)
![Language selector showing 8 built-in languages plus Windows default](../images/language.en.png)

---

## Data boundaries & troubleshooting

- **Local storage vs. model providers:** Agent Relay has no cloud backend or telemetry server. Local diagnostics and settings live under `%LOCALAPPDATA%\AgentRelay`, per-project task state lives in `.agent-relay`, and Google OAuth credentials stay in Windows Credential Manager. Prompts, files read by `agy`, and messages from linked chats may be processed by model providers as used.
- **When something blocks execution:** Open **Diagnostics** from the header to inspect `agy` / `codex` availability and environment status; if a bridge connection does not wake up after updating, restart Antigravity Desktop.
