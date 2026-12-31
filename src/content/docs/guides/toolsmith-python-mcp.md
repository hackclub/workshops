---
title: Build an MCP Tool in Python
description: Follow Toolsmith's Python tutorial for creating a Model Context Protocol tool.
type: guide
source: "https://toolsmith.hackclub.com/guide-python.html"
license: none
ysws: toolsmith
topics: ["AI", "Web"]
category: "Use AI in your apps"
languages: [Python]
difficulty: intermediate
time: "1 hour"
changed: improved
thumbnail: "https://cdn.hackclub.com/01a2cd3c-e8c5-7e96-b1de-5df1f606c920/toolsmith-python-mcp.png"
---

Want to teach an AI how to check the weather? You're in the right place. This guide walks you through building a simple tool using FastMCP, which makes it incredibly easy to create MCP (Model Context Protocol) servers that let your code talk directly to AI assistants.

We'll test our tool with a free inspector that runs in your browser, so you don't need an account with any AI company. At the end, you can connect the tool to an AI app that supports MCP. This guide shows it with Claude Desktop. Prefer JavaScript? There's the [same guide for JavaScript](/guides/toolsmith-javascript-mcp/).

---

## What is MCP?

In short, MCP (Model Context Protocol) servers allow AI to connect to real tools. Think of it as USB ports for AI apps.

Here's how it works:

- You define what inputs your tool needs
- You write a function that does something useful with those inputs
- MCP acts as the bridge so the AI can understand how to use it

---

## Setting Up Your Project

We'll be writing this in Python. You can install Python from [https://python.org/](https://python.org/) (make sure to get Python 3.11 or higher).

Install FastMCP, which makes building MCP servers much easier, and `requests`, which fetches the weather:

```bash
pip install fastmcp requests
```

If `pip` isn't found or says the environment is externally managed, [make a virtual environment](/docs/place-to-code/#add-a-package) and run the command in there.

I'm going to call my project `mcp-weather-server`.

> If `python3` doesn't work on your system, try `python`. On some systems, both commands point to the same Python installation.

---

## Writing Your Tool

Create a file called `mcp_weather_server.py` (note the underscores - this avoids import conflicts). We'll build this step-by-step.

### 1. Add the shebang

At the very top of your `mcp_weather_server.py` file, add this line:

```python
#!/usr/bin/env python3
```

This tells the system how to run your script and makes it executable on all platforms.

### 2. Import the libraries

```python
import requests
from fastmcp import FastMCP
from pydantic import Field
```

### 3. Create the FastMCP server

```python
mcp = FastMCP("My Weather Server")
```

### 4. Write and register your tool

With FastMCP, you can define your tool function and register it in one step using the `@mcp.tool` decorator:

```python
@mcp.tool
def get_weather(city: str = Field(description="The city to get the weather for. Needs to be a big city.")) -> str:
    """Get the weather for a city."""
    response = requests.get(f"https://wttr.in/{city}?format=j1")
    if not response.ok:
        raise Exception(f"Couldn't get weather for {city}")

    data = response.json()
    return str(data["current_condition"][0])
```

> If you need to add additional fields, just expand the parameters of the function using `Field()`. For example:
>
> ```python
> def get_weather(
>     city: str = Field(description="The city to get weather for"),
>     units: str = Field("metric", description="Temperature units (metric/imperial)")
> ) -> str:
> ```

### 5. Start the server

Add a main function and entry point to run your server:

```python
def main():
    mcp.run()

if __name__ == "__main__":
    main()
```

That's it! Your complete FastMCP server is ready. Here's the full code:

```python
#!/usr/bin/env python3

import requests
from fastmcp import FastMCP
from pydantic import Field

mcp = FastMCP("My Weather Server")

@mcp.tool
def get_weather(city: str = Field(description="The city to get the weather for. Needs to be a big city.")) -> str:
    """Get the weather for a city."""
    response = requests.get(f"https://wttr.in/{city}?format=j1")
    if not response.ok:
        raise Exception(f"Couldn't get weather for {city}")

    data = response.json()
    return str(data["current_condition"][0])

def main():
    mcp.run()

if __name__ == "__main__":
    main()
```

---

## Test it in the inspector

MCP comes with a really cool inspector. It's free and needs no account, but it needs the newest LTS version of [Node.js](https://nodejs.org/). To run it, enter the following command:

```bash
npx @modelcontextprotocol/inspector python3 mcp_weather_server.py
```

It opens in your browser, or shows you an address to open. Then:

1. Turn on the switch on your server's card to connect.
2. Open the **Tools** tab. Your `get_weather` tool shows up.
3. Click it, type a city like Berlin and click **Execute Tool**.

- [ ] You see the weather for your city as text, with things like `temp_C` in it.

---

## Use it in Claude Desktop

You can skip this part if the inspector showed you the weather. Your tool works. Claude accounts are only for people who are 18 or older, so use another app that supports MCP if you're younger.

FastMCP makes it incredibly easy to install your server in Claude Desktop. First [install uv](https://docs.astral.sh/uv/getting-started/installation/), which Claude Desktop uses to run your server (on a Mac, use `brew install uv` so Claude Desktop can find it). Then run this single command:

```bash
fastmcp install claude-desktop mcp_weather_server.py --with requests
```

This command:

- Automatically configures Claude Desktop
- Installs your server and its dependencies

> **About the --with flag:** This tells FastMCP to install the `requests` library that your weather server needs. You can add multiple dependencies: `--with requests --with pandas`

> **Need environment variables?** Add them with the `--env` flag: `--env API_KEY=your-key`

Now restart Claude Desktop completely and try it out!

1. Quit and re-open Claude Desktop
2. Try asking: "What's the weather in Berlin?"

If all goes well, Claude should show the result returned by your tool. The FastMCP CLI handled all the configuration automatically!

---

## Publishing Your Tool

To share your MCP server with the world, you'll need to publish it to PyPI (Python Package Index). Create a `pyproject.toml` file:

```toml
[build-system]
requires = ["hatchling"]
build-backend = "hatchling.build"

[project]
name = "mcp-weather-server"
version = "1.0.0"
description = "A weather MCP server built with FastMCP"
authors = [{name = "Your Name"}]
dependencies = ["fastmcp", "requests"]
requires-python = ">=3.11"

[project.scripts]
mcp-weather-server = "mcp_weather_server:main"
```

Then publish it:

```bash
pip install build twine
python3 -m build
twine upload dist/*
```

Once it's published, others can use it without downloading your code. They install [uv](https://docs.astral.sh/uv/) and add this to the config file of their AI app:

```json
{
  "mcpServers": {
    "weather": {
      "command": "uvx",
      "args": ["mcp-weather-server"]
    }
  }
}
```

`uvx` downloads your package from PyPI and runs it.

---

## What's Next?

Now that you've got the basics, try branching out. Your AI client can use any tool — as long as you define inputs and return something usable.

Here is some inspiration, but you should come up with something else!

- Pull info from other APIs (Wikipedia, Crypto prices, NASA, anything)
- Automate stuff locally (play a sound, take a screenshot, launch apps)
- Build utilities (unit converter, joke fetcher, motivational quote machine)
- Fetch a random XKCD comic
- Turn on your smart lights
- Log thoughts to a text file
- Update you on the most recent news stories
