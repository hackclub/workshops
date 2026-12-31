---
title: Build an MCP Tool in JavaScript
description: Follow Toolsmith's JavaScript tutorial for creating a Model Context Protocol tool.
type: guide
source: "https://toolsmith.hackclub.com/guide-js.html"
license: none
ysws: toolsmith
topics: ["AI", "Web"]
category: "Use AI in your apps"
languages: [JavaScript]
difficulty: intermediate
time: "1 hour"
changed: improved
thumbnail: "https://cdn.hackclub.com/01a2cd3c-e81c-7e57-9ce1-042e46229b68/toolsmith-javascript-mcp.png"
---

Want to teach an AI how to check the weather? You're in the right place. This guide walks you through building a simple tool using the Model Context Protocol (MCP), which lets your code talk directly to AI assistants.

We'll test our tool with a free inspector that runs in your browser, so you don't need an account with any AI company. At the end, you can connect the tool to an AI app that supports MCP. This guide shows it with Claude Desktop. Prefer Python? There's the [same guide for Python](/guides/toolsmith-python-mcp/).

---

## What is MCP?

In short, MCP (Model Context Protocol) servers allow AI to connect to real tools. Think of it as USB ports for AI apps.

Here's how it works:

- You define what inputs your tool needs
- You write a function that does something useful with those inputs
- MCP acts as the bridge so the AI can understand how to use it

---

## Setting Up Your Project

We'll be writing this in JavaScript with NodeJS. You can install NodeJS from [https://nodejs.org/](https://nodejs.org/). Get the newest LTS version, because the inspector we use later refuses to work with older ones.

I'm going to call my project `mcp-weather-server`.

In a new folder called your project name, let's initialize a project.

```bash
npm init -y
npm pkg set type=module
```

The second line adds `"type": "module"` to your `package.json`. Without it, Node.js doesn't understand the `import` lines we'll write, and your tool won't start.

Install the MCP SDK:

```bash
npm install @modelcontextprotocol/sdk zod
```

---

## Writing Your Tool

Create a file called `index.js`. We'll build this step-by-step.

### 1. Add the shebang

At the very top of your `index.js` file, add this line:

```js
#!/usr/bin/env node
```

This tells the system how to run your script and makes it executable on all platforms.

### 2. Import the libraries

```js
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";
```

### 3. Create the MCP server

```js
const server = new McpServer({
  name: "mcp-weather-server",
  version: "1.0.0"
});
```

### 4. Define what input the tool expects

The input schema defines what the AI should input to your tool.

In this case: a city name.

```js
const inputSchema = {
  city: z.string().describe("The city to get the weather for. Needs to be a big city.")
};
```

> **Side note:** You can make fields optional in the schema by using `.optional()` in Zod. For example: `z.string().optional()` would make that input not required. This can be useful if your tool supports multiple input paths or you want to provide fallback behavior.

### 5. Write the function that does the work

```js
async function getWeather({ city }) {
  const response = await fetch(`https://wttr.in/${encodeURIComponent(city)}?format=j1`);
  if (!response.ok) {
    throw new Error(`Couldn't get weather for ${city}`);
  }

  const data = await response.json();

  return {
    content: [{ type: "text", text: JSON.stringify(data.current_condition[0]) }]
  };
}
```

> If you need to add additional fields, just expand the parameters of the function. For example: `getWeather({ city, isMetric })`.

### 6. Register the tool

Now connect the schema and the function together and register it to our server so it can be accessed.

```js
server.registerTool("weather", {
  title: "Weather Tool",
  description: "Get the weather for a city",
  inputSchema,
}, getWeather);
```

### 7. Start the MCP server

There are multiple transport methods for MCP servers (how your AI connects to the MCP server).

We'll be using StdioServerTransport, which works great locally.

```js
const transport = new StdioServerTransport();
await server.connect(transport);
```

---

## Test it in the inspector

MCP comes with a really cool inspector. It's free and needs no account. To run it, enter the following command:

```bash
npx @modelcontextprotocol/inspector node index.js
```

It opens in your browser, or shows you an address to open. Then:

1. Turn on the switch on your server's card to connect.
2. Open the **Tools** tab. Your `weather` tool shows up.
3. Click it, type a city like Berlin and click **Execute Tool**.

- [ ] You see the weather for your city as text, with things like `temp_C` in it.
- [ ] If you get an error about `import`, check that your `package.json` has `"type": "module"`.

---

## Use it in Claude Desktop (or another AI Client)

You can skip this part if the inspector showed you the weather. Your tool works. Claude accounts are only for people who are 18 or older, so use another app that supports MCP if you're younger.

For local development testing, if you're using Claude Desktop:

1. Open settings found in the top left (not by clicking your user name)
2. In the Developer tab, click "Edit Config" — a file should pop up!
3. Open the config file in VS Code or the editor of your choice
4. We need to build a config file that tells Claude how to access our MCP server for local testing

   ```json
   {
     "mcpServers": {
       "weather": {
         "command": "node",
         "args": [
           "/full/path/to/mcp-weather-server/index.js"
         ]
       }
     }
   }
   ```

   Replace `/full/path/to/mcp-weather-server/` with the actual path to your project folder

> If you need environment variables (for API keys, configs, etc.), you can define them in the config [like this](https://modelcontextprotocol.io/docs/tools/debugging#environment-variables)

5. Quit and re-open Claude Desktop
6. If you go back to the Developer tab, your MCP server should show up
7. Try it out! Ask Claude something like: "What's the weather in Berlin?"

If all goes well, Claude should show the result returned by your tool. Other AI clients that support MCP may offer similar functionality.

---

## Packaging and Publishing Your Tool

We need to package and publish our MCP server to make it easy for others to use.

### 1. Create a `bin` entry point

In your `package.json`, add this line:

```json
"bin": {
  "mcp-weather-server": "index.js"
},
```

This tells npm to treat `index.js` as a command-line app called `mcp-weather-server`.

> **Note:** We already added the shebang `#!/usr/bin/env node` at the beginning of our file in step 1, so our script is ready to run on all systems!

### 2. Publish to npm

**This is just a tutorial, so don't actually run the publish command unless you're shipping your own version.** But if you were building your own app, you would run these to publish to npm.

First, make sure you're logged in:

```bash
npm login
```

And then publish it:

```bash
npm publish
```

Anyone can now run your server with your config file!

### 3. Config for Published Package

Once your package is published to npm, others (and you) can use it with a simpler config:

```json
{
  "mcpServers": {
    "weather": {
      "command": "npx",
      "args": [
        "mcp-weather-server"
      ]
    }
  }
}
```

This approach uses `npx` to automatically download and run your published package, making it much easier for others to use your tool!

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
