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
---

CodeBlockTab,
    CodeBlockTabs,
    CodeBlockTabsList,
    CodeBlockTabsTrigger
} from "fumadocs-ui/components/codeblock";

### Installing Python [step]

**uv**

1. Install `uv`

**Linux**

```shell
curl -LsSf https://astral.sh/uv/install.sh | sh
```

**macOS**

```shell
curl -LsSf https://astral.sh/uv/install.sh | sh
```

**Windows**

```shell
powershell -ExecutionPolicy ByPass -c "irm https://astral.sh/uv/install.ps1 | iex"
```

2. Install a preferred version of python (could be skipped on macOS/Linux)

```shell
uv python install 3.13 --preview --default # Install 3.13 to the default version of Python
```

If you choose this path, you will be taking an opinionated approach by using uv as both your Python version
manager and your package manager. If you prefer not to use it for both, you should select the alternative path.

**python.org**

1. Download the installer from https://www.python.org/downloads/
:::caution[If you are on windows]
Do not install Python from Microsoft Store, and if you have already done so, it is recommended to remove
it as it is known to cause issue sometimes. For example, when installing dependency that use C library.
:::

2. Run the installer

Note that for following this, command would frequently be platform dependent, it might be more recommended
to use `uv` path instead, if possible.

### Creating a project [step]

**uv**

Run
```shell
uv init project_name
```

**python.org**

1. Create your project directory and `cd` to the directory
2. Initialize the virtual environment

**Linux**

```shell
python3 -m venv .venv
source .venv/bin/activate # This include all the necessary environment variable, you need to run this in each terminal session
```

**macOS**

```shell
python3 -m venv .venv
source .venv/bin/activate # This include all the necessary environment variable, you need to run this in each terminal session
```

**Windows**

python -m venv .venv
.\venv\Scripts\activate # This include all the necessary environment variable, you need to run this in each terminal session

3. Create `pyproject.toml`
```toml title="pyproject.toml"
[build-system]
requires = ["setuptools>=61.0"]
build-backend = "setuptools.build_meta"

[project]
name = "project_name"
version = "0.1.0"
description = "project_desc"
readme = "README.md"
requires-python = ">=3.9"
dependencies = []
```
4. Create `README.md`
5. Create `.gitignore` with https://github.com/github/gitignore/blob/main/Python.gitignore as its content

If you are making an application (CLI/GUI), add the following to your `pyproject.toml`
```toml
[project.scripts]
project_name = "project_name.module:entry_function"
```

(Please replace `project_name`, `module` and `entry_function` as appropriate)

### Add dependency [step]

**uv**

Run
```shell
uv add requests # Replace requests to the thing you want to install
```

**python.org**

1. Add the dependency to the `project.dependencies` section in the `pyproject.toml`
For example:
```toml
dependencies = ["request"]
```
2. Run
```shell
pip install .
```

### Distributing to pypi [step] [#pypi]
You should first create an account on [pypi](https://pypi.org/) and generate an API token.

**uv**

Use `uv version` to bump your project version

Use `uv build` to build the package

Use `uv publish --token your_secret_token` to publish it to pypi!

You might alternatively want to set `UV_PUBLISH_TOKEN` environment variable to omit `--token your_secret_token`
from the argument

**python.org**

On this stage, you would need 2 dependency: `build` and `twine`

You would be asked for your username and password on `twine upload` stage, you should put

Username: `__token__`

Password: your API token

You might have to update the version first before publishing, you can do so by editing the version
on `pyproject.toml`

**Linux**

```shell
pip install build twine
python3 -m build
python3 -m twine upload dist/*
```

**macOS**

```shell
pip install build twine
python3 -m build
python3 -m twine upload dist/*
```

**Windows**

pip install build twine
python -m build
python -m twine upload dist/*

:::caution
Do not share the API token to anyone else, as they might able to upload any crates under your user, and can
potentially upload malicious software.
:::

### Distribute to GitHub Release with pyinstaller (Application only) [step]
1. Install `pyinstaller` and build the application

**uv**

```shell
uv add --dev pyinstaller
uv run pyinstaller --onefile main.py
```

**python.org**

```shell
pip install pyinstaller
pyinstaller --onefile main.py
```

2. Find the executable under `dist/`
3. Test locally if the executable run correctly (very important!!! Please test the executable you built!!!)
4. Upload your executable to GitHub Release, with note on what OS and architecture it built for
