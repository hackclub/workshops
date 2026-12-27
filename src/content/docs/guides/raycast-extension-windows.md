---
title: "Build a Raycast extension (Windows)"
description: "Build a weather extension for Raycast on Windows and learn how extensions work."
type: guide
authors:
  - { name: "Sam Liu", github: "samdev-7" }
source: "https://github.com/hackclub/cmd-k/blob/main/src/routes/guide/windows/+page.svx"
topics: ["Software"]
category: "Programs to build"
languages: ["TypeScript", "React"]
difficulty: beginner
time: "1 hour"
finish: false
imported: true
---

Extensions allow you to add extra features to Raycast. Let's build your first Raycast extension to check the weather!

## Setup

Before you can start building extensions, you need to have the following installed:
- Raycast 0.27.1.0 or higher
- [Node.js](https://nodejs.org) 22.14 or higher. ([nvm](https://github.com/nvm-sh/nvm) is a helpful tool to switch between versions)
- [npm](https://npmjs.com) 7 or higher (should come installed with Node.js)

## Extension setup

Developer support on Windows isn't fully complete, but it already works pretty well!

First off, create a repository with the template:

[https://github.com/samdev-7/raycast-hello-world](https://github.com/samdev-7/raycast-hello-world)

![fork from template](https://cdn.hackclub.com/01a2b4aa-e972-77a5-b461-8eb63519abd8/fork.png)

In your favorite editor, edit the package.json file to your liking. I'm making a weather extension, so I'll update mine accordingly. 

You'll want edit the `name`, `title`, `description`, and `commands`. Here's what I ended with:
```json
{
  "$schema": "https://www.raycast.com/schemas/extension.json",
  "name": "weather",
  "title": "Weather",
  "description": "Get information about the weather",
  "icon": "extension-icon.png",
  "author": "samliu",
  "license": "MIT",
  "commands": [
    {
      "name": "weather",
      "title": "weather",
      "description": "Get the current weather conditions in Berlin",
      "mode": "view"
    }
  ],
  "dependencies": {
    "@raycast/api": "^1.101.1",
    "@raycast/utils": "^1.17.0"
  },
  "devDependencies": {
    "@raycast/eslint-config": "^2.0.4",
    "@types/node": "22.13.10",
    "@types/react": "19.0.10",
    "eslint": "^9.22.0",
    "prettier": "^3.5.3",
    "typescript": "^5.8.2"
  },
  "scripts": {
    "build": "ray build",
    "dev": "ray develop",
    "fix-lint": "ray lint --fix",
    "lint": "ray lint",
    "prepublishOnly": "echo \\\"\\\\n\\\\nIt seems like you are trying to publish the Raycast extension to npm.\\\\n\\\\nIf you did intend to publish it to npm, remove the \\\\`prepublishOnly\\\\` script and rerun \\\\`npm publish\\\\` again.\\\\nIf you wanted to publish it to the Raycast Store instead, use \\\\`npm run publish\\\\` instead.\\\\n\\\\n\\\" && exit 1",
    "publish": "npx @raycast/api@latest publish"
  }
}
```

Since we edited the extension name, we need to update our command file in `src/`, rename it to `weather.tsx`.

Here's what's currently our file:

```js
import { Detail } from "@raycast/api";

export default function Command() {
  return <Detail markdown="# Hello World" />;
}
```

If you've used React before, this might look familiar, because it is React. Essentially, Raycast extensions use pre-made React components. You can still make a Raycast extension if you've never used React, though!

We still need to run a few terminal commands before we can run our extension.

First, in the terminal install the required packages
```bash
npm install
```
And actually run it
```bash
npm run dev
```
Your extension will automatically reload and update as you change your code!

You can actually stop this script with `control + c`, and the extension will still be available on Raycast.

Let's go back to Raycast, if you search up run your command, it should appear and say "Hello World"!

![your command in Raycast](https://cdn.hackclub.com/01a2b4aa-f2af-7508-9119-d312cf9a715e/command.png)
![your command running](https://cdn.hackclub.com/01a2b4aa-fc03-77ad-8f5b-3bd39de12b7d/hello-world.png)
The green drive icon means that `npm run dev` is active.

## Write the code

If you've used React before, you can probably skip this step.

Here's some basic code to fetch the weather in Berlin.

```js
import { Detail } from "@raycast/api"; 
import { useEffect, useState } from "react";

type WeatherData = {
  temperature: string;
  wind: string;
  description: string;
};

type WttrResponse = {
  current_condition: {
    temp_C: string;
    windspeedKmph: string;
    weatherDesc: { value: string }[];
  }[];
};

export default function Command() {
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch("https://wttr.in/berlin?format=j1")
      .then((res) => {
        if (!res.ok) throw new Error("Network response was not ok");
        return res.json();
      })
      .then((data) => {
        const now = (data as WttrResponse).current_condition[0];
        setWeather({
          temperature: `${now.temp_C} °C`,
          wind: `${now.windspeedKmph} km/h`,
          description: now.weatherDesc[0].value,
        });
      })
      .catch((e) => setError(e.message));
  }, []);

  if (error) {
    return <Detail markdown={`# Error\n${error}`} />;
  }

  if (!weather) {
    return <Detail markdown="Loading weather..." />;
  }

  return (
    <Detail
      markdown={`# Berlin Weather\n\n**${weather.description}**\n\n- Temperature: ${weather.temperature}\n- Wind: ${weather.wind}`}
    />
  );
}
```

We're using TypeScript, so we first define the data we want to show (`WeatherData`) and the part of the reply from [wttr.in](https://wttr.in), a free weather service, that we use (`WttrResponse`).

`useState` allows us to save values that allow other elements to respond to its changes. Notice how we put `{weather.description}` or `if (weather)` but never explicitly write code to update it after we get the weather data? React handles that for us because `weather` is a state.

`useEffect` is used to run code as a result of another action. In our case, we want our code to run when our command is loaded. Notice at the end, we put `}, []);`. The empty array tells React to run it on load.

The rest is pretty standard JavaScript, we're just using `fetch` to get data from an API.

Finally, we use Raycast's `<Detail>` component to show stuff to the screen.

![the weather extension showing up in Raycast](https://cdn.hackclub.com/01a2b4ab-039e-7add-a5b6-df86b069dc6f/weather.png)

## Check out the Raycast examples and documentation

Raycast has a few awesome examples of how to implement things, you should check them out here: [https://developers.raycast.com/examples/hacker-news](https://developers.raycast.com/examples/hacker-news)

Do note that Windows support is not fully complete. Some of the stuff with the system might not work, but most UI elements should still function.

There are so many other possibilities. Raycast provides a ton of UI elements, and because it's React, you can write your own!

## (Optional) Publish your extension to the store!

First, if you want your extension to support macOS, grab a macOS friend/laptop and test it on there.

Then, add this to your `package.json`
```json
"platforms": [
  "macOS",
  "Windows"
]
```

If your extension only works on Windows, you won't be able to publish it to the store, but other people can still install your extension manually with `npm install && npm run dev`.

Raycast makes it super easy to publish, run the following command and follow the instructions:
```bash
npm run publish
```
