---
title: "Publishing a Command Line Tool"
description: "Publish a CLI to npm, PyPI, Crates.io or Go, or ship standalone binaries."
type: guide
authors:
  - { name: "ObayM" }
  - { name: "Eric Zilvytis" }
source: "https://github.com/hackclub/ship/blob/main/content/docs/cli/cli.mdx"
topics: [Terminal, Software]
languages: ["JavaScript", "Python", "Rust", "Go"]
difficulty: intermediate
time: "1 hour"
finish: false
imported: true
---

Command Line Interfaces (CLIs) are powerful tools that run entirely in the terminal. The goal is that people can download, install and try your CLI as easily as possible without manual compilation.

:::note[Building a Desktop App instead?]
If your application has a graphical user interface (GUI) and isn't meant to be used primarily from the terminal, please refer to our desktop app guides for [Windows](https://github.com/hackclub/ship/blob/main/content/docs/desktop-apps/windows.mdx), [macOS](https://github.com/hackclub/ship/blob/main/content/docs/desktop-apps/macos.mdx), or [Linux](/guides/ship-docs-desktop-apps-linux/).
:::

## Publishing via Package Managers

The best way to distribute a CLI is through the native package registry of your programming language. Here is how to publish for the most popular ones:

### Node.js / TypeScript (npm)

If you are building a CLI with Node.js, you can publish it to the npm registry. For a comprehensive guide, read the [npm documentation on publishing packages](https://docs.npmjs.com/cli/v10/commands/npm-publish).

**Create your entry file**

Create a `bin/index.js` file and make sure the very first line is the Node shebang:
```javascript
#!/usr/bin/env node

console.log("Hello from my awesome CLI!");
```

**Configure your `package.json`**

Add a `bin` field to tell npm which file to execute when the command is run:
```json
{
  "name": "my-awesome-cli",
  "version": "1.0.0",
  "description": "My first CLI tool!",
  "bin": {
    "my-cli": "./bin/index.js"
  }
}
```

**Login and Publish**
```bash
npm login
npm publish
```
People can then install your app using: `npm install -g my-awesome-cli`.

### Python (PyPI)

Python CLIs can be distributed via the Python Package Index (PyPI) so they can be installed with `pip`. Read the [Python Packaging Authority (PyPA) tutorial](https://packaging.python.org/en/latest/tutorials/packaging-projects/) for detailed steps.

**Create your entry point logic**

Create your python package directory and logic (e.g., `my_package/main.py`):
```python
def run():
    print("Hello from Python CLI!")
```

**Configure `pyproject.toml`**

Use `pyproject.toml` to define your project dependencies and where your CLI command starts:
```toml
[build-system]
requires = ["setuptools>=61.0"]
build-backend = "setuptools.build_meta"

[project]
name = "my-awesome-cli"
version = "1.0.0"

[project.scripts]
my-cli = "my_package.main:run"
```

**Build and Upload**

Install the build tools and upload via Twine:
```bash
pip install build twine
python -m build
twine upload dist/*
```
People can then install it using: `pip install my-awesome-cli`.

### Rust (Crates.io)

Rust is incredibly popular for building fast CLIs. You can publish your crate directly to crates.io. Check out the [Cargo Publishing Guide](https://doc.rust-lang.org/cargo/reference/publishing.html) for full details.

**Write your CLI**

Inside your `src/main.rs`:
```rust
fn main() {
    println!("Hello from Cargo CLI!");
}
```

**Configure `Cargo.toml`**

Ensure your manifest has all the required metadata (description and license are mandatory for crates.io):
```toml
[package]
name = "my-awesome-cli"
version = "1.0.0"
edition = "2021"
description = "A simple CLI tool"
license = "MIT"
```

**Login and Publish**

Get your API token from crates.io and run:
```bash
cargo login
cargo publish
```
People can then install it using: `cargo install my-awesome-cli`.

### Go (pkg.go.dev / GitHub)

Go has a unique module system where your GitHub repository acts as the package itself. Read the [Go Modules Publishing Guide](https://go.dev/doc/modules/publishing) for more information.

**Initialize your module and write code**

Initialize your module matching your GitHub URL, and write your `main.go`:
```bash
go mod init github.com/yourusername/my-awesome-cli
```
```go
package main

func main() {
    fmt.Println("Hello from Go CLI!")
}
```

**Tag your release**

Push your code to GitHub and create a semantic version tag:
```bash
git tag v1.0.0
git push origin v1.0.0
```

**Installation Command**

There is no central registry you need to publish to! People can install your CLI directly from your GitHub repo using:
```bash
go install github.com/yourusername/my-awesome-cli@latest
```

---

## Publishing Standalone Binaries

If you wrote your CLI in a compiled language (Go, Rust, C++) and don't want to use a package manager registry, you can compile your code into executable binaries and attach them to a GitHub Release. See the [GitHub Documentation on managing releases](https://docs.github.com/en/repositories/releasing-projects-on-github/managing-releases-in-a-repository) for more info.

### GitHub Releases

1. Compile your binary for the major operating systems (Windows `.exe`, macOS, and Linux).
2. Zip them up or create `.tar.gz` archives.
3. Create a new Release on your GitHub repository and upload these files as "Assets".

:::caution[Permissions & Gatekeeper]
If you provide a direct download link for a binary, you should remind users of necessary post-download steps in your README:

**Linux & macOS:**
Downloaded binaries usually need to be made executable before they can be run:
```bash
chmod +x my-cli
./my-cli
```

**macOS Gatekeeper:**
Apple's Gatekeeper may block the execution of downloaded binaries. Users might need to remove the quarantine attribute to run it:
```bash
xattr -dr com.apple.quarantine my-cli
```
:::
