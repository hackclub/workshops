---
title: "Publishing a Package to PyPI"
description: "Set up a Python project, publish it to PyPI and build executables."
type: guide
authors:
  - { name: "i-am-unknown-81514525" }
  - { name: "Eric Zilvytis" }
source: "https://github.com/hackclub/ship/blob/main/content/docs/libraries/pypi.mdx"
topics: [Software]
languages: ["Python"]
difficulty: intermediate
time: "1 hour"
finish: false
imported: true
changed: rewritten
---

We'll build a small command line tool you can install with pip. Pick **one** of the two setups. The source files and the publishing steps are the same either way.

### Set up your project

Make a new folder called `guide-hello` and open a terminal inside it. Use Python 3.10 or newer.

**With [uv](https://docs.astral.sh/uv/)**, create the environment with `uv venv`. If you already have [Python](https://www.python.org/downloads/), you can use `python -m venv .venv` instead (`python3` on some systems).

Activate that environment in each new terminal.

- macOS or Linux – `source .venv/bin/activate`
- Windows PowerShell – `.venv\Scripts\Activate.ps1`

### Give the package a home

Create these files. Keep the virtual environment and build output out of version control by adding `.venv/`, `dist/`, `build/` and `*.egg-info/` to `.gitignore`.

```text
guide-hello/
├── pyproject.toml
├── README.md
└── src/
    └── guide_hello/
        └── __init__.py
```

Start with the function the command should call.

```python title="src/guide_hello/__init__.py"
def main():
    print("Hello from my package!")
```

Put a short description and instructions for running `guide-hello` in `README.md`. Then tell the build tools where the code lives.

```toml title="pyproject.toml"
[build-system]
requires = ["setuptools>=61"]
build-backend = "setuptools.build_meta"

[project]
name = "guide-hello-yourusername"
version = "0.1.0"
description = "A greeting from the terminal"
readme = "README.md"
requires-python = ">=3.10"
dependencies = []

[project.scripts]
guide-hello = "guide_hello:main"

[tool.setuptools.packages.find]
where = ["src"]
```

Change `name` to a unique distribution name for PyPI. The import name stays `guide_hello`, matching the folder. The line under `[project.scripts]` tells the installer to create a command named `guide-hello` that calls `main()` in that module.

### Build and test

The `[build-system]` section lets both tools use setuptools. Choose one of these routes in your activated environment.

**With uv**

```shell
uv build
uv pip install twine
```

**With pip**

```shell
python -m pip install build twine
python -m build
```

Both create a source archive (`.tar.gz`) and a wheel (`.whl`) in `dist/`. Check the files with `python -m twine check dist/*`. Use the exact wheel filename below, including your chosen package name.

```shell
python -m pip install dist/guide_hello_yourusername-0.1.0-py3-none-any.whl
guide-hello
```

If you chose uv, replace `python -m pip install` with `uv pip install`. You should see `Hello from my package!`. That's a working package, even if you stop here.

### Publishing to PyPI

1. When your own package is ready, create a [PyPI account](https://pypi.org/), verify your email, enable [two-factor authentication](https://blog.pypi.org/posts/2024-01-01-2fa-enforced/) and save your recovery codes.
2. In Account settings, create an API token. A new project needs an account-wide token for its first upload. Keep it private and replace it with a project-scoped token afterwards.
3. Check that `dist/` contains only this release’s wheel and source archive. Run `python -m twine upload --username __token__ dist/*`. Paste the entire token, including `pypi-`, at the password prompt.
4. Check the version and files on your PyPI project page. For an update, increase `version` in `pyproject.toml`, move the old builds out of `dist/` and build again.

### Optional executable

To share a standalone executable as well, create this launcher **beside** `pyproject.toml`.

```python title="main.py"
from guide_hello import main

main()
```

Install PyInstaller with `uv pip install pyinstaller` or `python -m pip install pyinstaller` in the environment where you tested the wheel. Run `python -m PyInstaller --onefile --distpath binaries main.py`. Test `binaries/main` (`binaries\main.exe` on Windows) before attaching it to a GitHub Release. Label it with the OS and CPU you built it for.
