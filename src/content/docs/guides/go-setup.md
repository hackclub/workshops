---
title: Set up Go
description: Install Go and verify your toolchain on macOS, Windows or Linux.
type: guide
authors:
  - { name: "BananaJeans", github: "BananaJeanss" }
source: "https://github.com/hackclub/go-ship/blob/main/public/guides/gosetup.md"
license: "MIT"
ysws: go-ship
topics: ["Software"]
category: "Learn to code"
order: 1
languages: [Go, Bash]
difficulty: beginner
time: "15 minutes"
finish: false
imported: true
---

# Setting up Go

Setting up Go is really easy for all platforms and should only take two minutes.

---

## Downloading

Go to the [Go download page](https://go.dev/dl/) and download the current installer for your OS. For more detailed, current instructions, use the [official Go installation guide](https://go.dev/doc/install).

- Linux: .tar.gz
- Windows: .msi
- Mac: .pkg

---

## OS-Specific installation

### Linux

1. If you already installed Go manually into `/usr/local/go`, follow the official guide to remove that old Go installation before replacing it. Do not remove that path if it contains files from anything else.

2. Extract the downloaded archive to `/usr/local`. Replace the example filename with the exact file you downloaded:

   ```bash
   sudo tar -C /usr/local -xzf goVERSION.linux-amd64.tar.gz
   ```

3. Add `/usr/local/go/bin` to your `PATH`. To keep the setting for future terminal sessions, add this line to your shell's startup file (such as `~/.profile`):

   ```bash
   export PATH="$PATH:/usr/local/go/bin"
   ```

   Open a new terminal or reload the file, for example with `source ~/.profile`.

4.  Verify the installation:

   ```bash
   go version
   ```
---

### Windows

1.  Run the downloaded .msi installer and follow the prompts.

2.  After installation, open Command Prompt and verify the installation:

   ```cmd
   go version
   ```

---

### Mac

1.  Open the package file you downloaded and follow the prompts to install Go
2.  After installation, open Terminal and verify the installation:

   ```bash
   go version
   ```


---

## Source and license

Adapted from the [Go Ship guide](https://github.com/hackclub/go-ship/blob/main/public/guides/gosetup.md) by [BananaJeanss](https://github.com/BananaJeanss). Reused under its MIT license.

```text
MIT License

Copyright 2026 BananaJeanss

Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files (the “Software”), to deal in the Software without restriction, including without limitation the rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software, and to permit persons to whom the Software is furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED “AS IS”, WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.
```
