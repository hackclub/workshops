---
title: Hackatime Extension
description: "Build an editor extension that tracks your coding time for Hackatime."
topics: ["Tools"]
category: "Software"
languages: ["TypeScript"]
difficulty: advanced
time: "1.5 hours"
source: https://github.com/hackclub/ship/blob/main/content/docs/extenstions/hackatime.mdx
license: none
changed: improved
---

[Hackatime](https://hackatime.hackclub.com/) is a free, open-source, WakaTime-compatible coding time tracker built by the Hack Club community. It tracks how long you spend coding, which languages you use, and what projects you work on - all displayed on a clean dashboard. In this guide you will learn how to build an editor extension that sends time-tracking data ("heartbeats") to the Hackatime API.

We'll use a VS Code extension as our example. The same ideas apply to other editors.

## How Time Tracking Works

A time-tracking extension has two jobs:

1.  **Listen for editor events** - detect when a user opens a file, types, switches tabs, or saves.
2.  **Send heartbeats** - when an event fires, send a small JSON payload to the Hackatime API with metadata about what the user is working on.

The Hackatime server receives these heartbeats and aggregates them into durations. If heartbeats keep arriving within a timeout window (typically 2 minutes), Hackatime treats that entire period as active coding time. When heartbeats stop, the session ends.

### What is a Heartbeat?

A heartbeat is a small JSON object sent as a `POST` request to the Hackatime API. Here are the fields:

| Field | Type | Description |
|---|---|---|
| `entity` | string | Absolute path to the file being edited |
| `type` | string | Usually `"file"` |
| `time` | float | Unix epoch timestamp in seconds |
| `language` | string | Programming language of the file (e.g. `"typescript"`) |
| `project` | string | Name of the workspace/project |
| `is_write` | boolean | `true` if triggered by a file save, `false` otherwise |
| `category` | string | Activity type - `"coding"`, `"debugging"`, `"browsing"`, etc. |

**API endpoint:** `POST https://hackatime.hackclub.com/api/hackatime/v1/users/current/heartbeats`

**Authentication:** Basic auth with your API key base64-encoded: `Authorization: Basic <base64(api_key)>`

:::note[Privacy]
This example sends your full file path, project name, language, timestamp and activity type to Hackatime. Paths can reveal your username or client names. Use a practice folder and check [what Hackatime records](https://hackatime.hackclub.com/docs/configuration/privacy) before enabling it. The example never reads the contents of your files.
:::

## Building a Hackatime Extension in VS Code

### Prerequisites

- [Node.js](https://nodejs.org/) (LTS) and npm.
- [VS Code](https://code.visualstudio.com/).
- A [Hackatime account](https://hackatime.hackclub.com/) and your own Hackatime API key.

### Scaffold the project

Run the [VS Code extension generator](https://code.visualstudio.com/api/get-started/your-first-extension).

```bash
npx --package yo --package generator-code -- yo code
```

Choose **New Extension (TypeScript)**, name it `my-hackatime`, choose the unbundled option and npm. Open the generated folder in VS Code. Run `npm install` in **Terminal → New Terminal** if you skipped dependency installation.

### Configure `package.json`

In the generated manifest, replace only the `activationEvents` and `contributes` fields with the ones below. Keep the other fields, including `main`, `scripts` and `engines`. The command IDs here must exactly match the strings we register in TypeScript.

```json title="package.json (relevant sections)"
{
  "activationEvents": [
    "onStartupFinished"
  ],
  "contributes": {
    "commands": [
      {
        "command": "my-hackatime.setApiKey",
        "title": "Hackatime: Set API Key"
      },
      {
        "command": "my-hackatime.stop",
        "title": "Hackatime: Stop Tracking"
      },
      {
        "command": "my-hackatime.dashboard",
        "title": "Hackatime: Open Dashboard"
      }
    ]
  }
}
```

:::note[Why onStartupFinished?]
  Using `onStartupFinished` instead of `*` is a best practice. It means your extension loads *after* VS Code has finished starting up, so it doesn't slow down the editor's launch time.
:::

### Write the Extension Logic

Replace `src/extension.ts` with the code below. There are three pieces to follow.

1. `activate` registers the commands and listeners. The **Set API Key** command uses VS Code's [secret storage](https://code.visualstudio.com/api/references/vscode-api#SecretStorage). Until you run it, the listeners send nothing. **Stop Tracking** removes the saved key.
2. The listeners check for local files. `handleActivity` skips repeated edits to the same file for two minutes. A save or a switch to another file can send an update sooner.
3. `sendHeartbeat` converts the clock from milliseconds to seconds and posts metadata to the [Hackatime heartbeat endpoint](https://github.com/hackclub/hackatime/blob/main/app/controllers/api/hackatime/v1/hackatime_controller.rb). The URL is fixed so opening a project's settings can't redirect the key elsewhere.

```typescript title="src/extension.ts"
import * as vscode from 'vscode';

let apiKey: string | undefined;
let lastHeartbeatAt = 0;
let lastHeartbeatFile = '';
const HEARTBEAT_COOLDOWN_MS = 120_000; // 2 minutes
let statusBarItem: vscode.StatusBarItem;

export async function activate(context: vscode.ExtensionContext) {
    apiKey = await context.secrets.get("apiKey");
    console.log('Hackatime extension activated');

    statusBarItem = vscode.window.createStatusBarItem(
        vscode.StatusBarAlignment.Left, 1
    );
    statusBarItem.text = apiKey ? '$(clock) Hackatime' : 'Hackatime off';
    statusBarItem.command = 'my-hackatime.setApiKey';
    statusBarItem.show();
    context.subscriptions.push(statusBarItem);

    context.subscriptions.push(
        vscode.commands.registerCommand('my-hackatime.setApiKey', async () => {
            const key = await vscode.window.showInputBox({
                prompt: 'Enable Hackatime tracking with your API key',
                password: true,
                ignoreFocusOut: true,
            });
            if (!key?.trim()) { return; }
            await context.secrets.store('apiKey', key.trim());
            apiKey = key.trim();
            lastHeartbeatAt = 0;
            statusBarItem.text = '$(clock) Hackatime';
        }),
        vscode.commands.registerCommand('my-hackatime.stop', async () => {
            apiKey = undefined;
            statusBarItem.text = 'Hackatime off';
            await context.secrets.delete('apiKey');
        })
    );
    context.subscriptions.push(
        vscode.commands.registerCommand('my-hackatime.dashboard', () => {
            vscode.env.openExternal(
                vscode.Uri.parse('https://hackatime.hackclub.com')
            );
        })
    );

    context.subscriptions.push(
        vscode.workspace.onDidChangeTextDocument(event => {
            if (event.contentChanges.length && event.document.uri.scheme === 'file') {
                handleActivity(event.document, false);
            }
        })
    );

    context.subscriptions.push(
        vscode.workspace.onDidSaveTextDocument(document => {
            if (document.uri.scheme === 'file') {
                handleActivity(document, true);
            }
        })
    );

    context.subscriptions.push(
        vscode.window.onDidChangeActiveTextEditor(editor => {
            if (editor && editor.document.uri.scheme === 'file') {
                handleActivity(editor.document, false);
            }
        })
    );
}

function handleActivity(document: vscode.TextDocument, isWrite: boolean) {
    if (!apiKey) { return; }
    const now = Date.now();
    const filePath = document.uri.fsPath;

    const cooldownElapsed = (now - lastHeartbeatAt) > HEARTBEAT_COOLDOWN_MS;
    const fileChanged = filePath !== lastHeartbeatFile;

    if (isWrite || cooldownElapsed || fileChanged) {
        void sendHeartbeat(document, isWrite, apiKey);
        lastHeartbeatAt = now;
        lastHeartbeatFile = filePath;
    }
}

async function sendHeartbeat(
    document: vscode.TextDocument,
    isWrite: boolean,
    key: string
) {
    const endpoint = 'https://hackatime.hackclub.com/api/hackatime/v1/users/current/heartbeats';
    const heartbeat = {
        entity: document.uri.fsPath,
        type: 'file',
        time: Date.now() / 1000,
        language: document.languageId,
        is_write: isWrite,
        project: vscode.workspace.name || 'Unknown Project',
        category: 'coding',
    };

    try {
        const response = await fetch(endpoint, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Basic ${Buffer.from(key).toString('base64')}`,
            },
            body: JSON.stringify(heartbeat),
        });

        if (apiKey !== key) { return; }
        if (response.ok) {
            statusBarItem.text = '$(clock) Hackatime ✓';
        } else {
            console.error(
                `Hackatime heartbeat failed: ${response.status} ${response.statusText}`
            );
            statusBarItem.text = '$(clock) Hackatime ✗';
        }
    } catch (error) {
        if (apiKey === key) { statusBarItem.text = '$(clock) Hackatime ✗'; }
        console.error('Hackatime heartbeat error:', error);
    }
}
```

### Test It

1. Run `npm run compile` in the project terminal. Open `src/extension.ts` and press **F5** to launch the Extension Development Host.
2. Open a practice folder there. Check that you see **Hackatime off**. Use the Command Palette to run **Hackatime: Set API Key** and enter your Hackatime key.
3. Edit a real file on disk and save it. A tick means Hackatime accepted a request. Work on the file for a bit and check your [dashboard](https://hackatime.hackclub.com/) for the project. A single event alone doesn't give you a duration.
4. Run **Hackatime: Stop Tracking** in the test window. The status should return to **Hackatime off**. Close that window to end the debug session.

## Building for Other Editors

The same heartbeat architecture works for any editor. Here is what changes per editor:

| Editor | Event API | Plugin Format | Language |
|---|---|---|---|
| **VS Code** | `vscode.workspace.onDidChangeTextDocument` | `.vsix` | TypeScript/JavaScript |
| **JetBrains** (IntelliJ, PyCharm, etc.) | `DocumentListener`, `FileEditorManagerListener` | `.jar` / `.zip` | Java/Kotlin |
| **Vim** | `autocmd CursorMoved, BufWritePost` | Vimscript plugin | Vimscript |
| **Neovim** | `vim.api.nvim_create_autocmd` | Lua plugin | Lua |
| **Sublime Text** | `EventListener.on_modified`, `on_post_save` | `.sublime-package` | Python |
| **Emacs** | `after-change-functions`, `after-save-hook` | Elisp package | Emacs Lisp |

Regardless of the editor, the core loop is always the same:

1. **Hook into edit/save/focus events** using the editor's plugin API.
2. **Throttle** - don't send a heartbeat on every keystroke. Only send when the cooldown (usually 2 minutes) has elapsed, the file has changed, or the user saves.
3. **Send a `POST` request** with the heartbeat JSON to `https://hackatime.hackclub.com/api/hackatime/v1/users/current/heartbeats`.
4. **Authenticate** with `Authorization: Basic <base64(api_key)>`.

:::note[Study existing plugins]
  All official WakaTime plugins are open source. Studying them is the best way to learn how to build for a specific editor:
  
  - [vscode-wakatime](https://github.com/wakatime/vscode-wakatime) (TypeScript)
  - [jetbrains-wakatime](https://github.com/wakatime/jetbrains-wakatime) (Kotlin)
  - [vim-wakatime](https://github.com/wakatime/vim-wakatime) (Vimscript)
  - [wakatime.el](https://github.com/wakatime/wakatime-mode) (Emacs Lisp)
:::

---

## Going Further

Want to make your extension stand out? Here are some ideas:

- **Use `wakatime-cli`** - instead of sending heartbeats via HTTP directly, download and execute the official [`wakatime-cli`](https://github.com/wakatime/wakatime-cli) binary. It auto-detects Git branches, line counts, and project names much more accurately.
- **Status bar time display** - fetch the user's daily total from the Hackatime API and show it in the editor (e.g., `2h 34m today`).

## Troubleshooting

:::caution[Heartbeats not showing up on the dashboard?]
  Check the Debug Console in the original window. If you're still seeing “Hackatime off”, run **Hackatime: Set API Key** in the test window. Make sure the file is saved on disk.
:::

:::danger[Getting 401 Unauthorized?]
  Hackatime uses Basic Auth where the API key is base64-encoded by itself. Make sure you are encoding **just the API key** (not `username:key`). Example header: `Authorization: Basic <base64(your_api_key)>`.
:::

:::caution[Heartbeats sending but time seems wrong?]
  Make sure the `time` field is in **seconds** (Unix epoch), not milliseconds. Use `Date.now() / 1000` in JavaScript, `time.time()` in Python, `System.currentTimeMillis() / 1000.0` in Java/Kotlin.
:::
