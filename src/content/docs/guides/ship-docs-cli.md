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
time: "30 minutes per language"
finish: false
imported: true
changed: improved
---

Command Line Interfaces (CLIs) are powerful tools that run entirely in the terminal. The goal is that people can download, install and try your CLI as easily as possible without manual compilation.

Choose the section for your language and start in a new project folder. Each example prints a greeting when you run it. Try it locally first. Before publishing your own tool, replace `my-awesome-cli` with a unique package name and include a README with an example command.

### Node.js / TypeScript (npm)

**Create your entry file**

Create a `bin/index.js` file and make sure the very first line is the Node shebang:
```javascript
#!/usr/bin/env node

console.log("Hello from my awesome CLI!");
```

**Configure your `package.json`**

Save this file in the root of the project. The `bin` field tells npm which file to execute.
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
node bin/index.js
npm pack --dry-run
```

Check the greeting and confirm the file list includes the script. Verify your npm email and enable [two-factor authentication](https://docs.npmjs.com/requiring-2fa-for-package-publishing-and-settings-modification/). When you’re ready, follow the browser prompts.

```bash
npm login
npm publish --access public
```
People can then install your app using: `npm install -g my-awesome-cli`. Run `my-cli` to check the installed command.

### Python (PyPI)

Python CLIs can be distributed via the Python Package Index (PyPI) so they can be installed with `pip`. Read the [Python Packaging Authority (PyPA) tutorial](https://packaging.python.org/en/latest/tutorials/packaging-projects/) for detailed steps.

**Create your entry point logic**

Make a `my_package` directory with an empty `__init__.py`. Save this as `my_package/main.py`.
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

In an activated virtual environment, install and test the command first.
```bash
python -m pip install . build twine
my-cli
python -m build
python -m twine check dist/*
```

For a public release, verify your PyPI email and [enable two-factor authentication](https://blog.pypi.org/posts/2024-01-01-2fa-enforced/). Create a PyPI API token with permission to upload the new project. Check `dist/` holds only this release, then paste the token at the password prompt.

```bash
python -m twine upload --username __token__ dist/*
```
People can then install it using: `pip install my-awesome-cli`.

### Rust (Crates.io)

Rust is incredibly popular for building fast CLIs. You can publish your crate directly to crates.io. Check out the [Cargo Publishing Guide](https://doc.rust-lang.org/cargo/reference/publishing.html) for full details.

**Write your CLI**

Run `cargo init --bin --name my-awesome-cli`. In `src/main.rs`, write the following.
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
edition = "2024"
description = "A simple CLI tool"
license = "MIT"
```

**Login and Publish**

Run `cargo run` and check the greeting. Commit the files you want to distribute and run `cargo publish --dry-run`. Before publishing, verify your email in crates.io Account Settings. Create a publishing token and paste it at the `cargo login` prompt.
```bash
cargo login
cargo publish
```
People can then install it using: `cargo install my-awesome-cli`.

### Go (pkg.go.dev / GitHub)

Go has a unique module system where your GitHub repository acts as the package itself. Read the [Go Modules Publishing Guide](https://go.dev/doc/modules/publishing) for more information.

**Initialize your module and write code**

Start with an empty public GitHub repository called `my-awesome-cli`. Clone it locally and open the cloned folder. Replace `yourusername` with your GitHub username in both commands that contain it. Initialize your module and save the Go code as `main.go`.
```bash
go mod init github.com/yourusername/my-awesome-cli
```
```go
package main

import "fmt"

func main() {
    fmt.Println("Hello from Go CLI!")
}
```

**Tag your release**

Check the greeting, then commit the module and push it with a version tag.
```bash
go run .
git add go.mod main.go
git commit -m "Add greeting command"
git push -u origin HEAD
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

For macOS distribution, [sign and notarize your app](https://developer.apple.com/documentation/security/notarizing-macos-software-before-distribution) so users can check its origin.
:::
