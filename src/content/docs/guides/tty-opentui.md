---
title: "Making your first TUI with OpenTUI"
description: "A todo app in your terminal using React, Bun and OpenTUI."
type: guide
authors:
  - { name: "cloudglides", github: "cloudglides" }
source: "https://github.com/hackclub/tty/blob/main/guides/opentui.mdx"
license: MIT
ysws: tty
topics: [Terminal, Web]
category: "Terminal apps"
languages: ["TypeScript", "Bash"]
difficulty: intermediate
time: "45 minutes"
imported: true
changed: improved
thumbnail: "https://cdn.hackclub.com/01a2b5bd-e3af-76e3-a78b-e6ad35c815b0/05-todo.png"
---

I first came across OpenTUI while looking at how OpenCode builds its terminal interface. If you know a little React, you can use the same ideas to build a todo list right in your terminal!

## Start the project

[Install Bun](https://bun.sh/docs/installation) for your operating system. Open a fresh terminal and run `bun --version` to check it works. Then create a React project.

```sh
bun create tui todo-tui --template react
cd todo-tui
bun run dev
```

![the create tui wizard installing everything](https://cdn.hackclub.com/01a2b5bd-e122-7540-8f0e-bc9ca26277f9/01-create.png)

The starter app should look something like this.

![the default opentui boilerplate running](https://cdn.hackclub.com/01a2b5bd-e1b7-72f6-97f3-bec09dd1e7aa/02-boilerplate.png)

Open `src/index.tsx` in your editor. Keep the imports at the top and the two lines that create the renderer and mount `<App />` at the bottom. Inside `App`, replace the inner `<box>` with this. We've given the input a box of its own so it gets a border.

```tsx
<box justifyContent="center" alignItems="center" gap={1}>
  <ascii-font font="tiny" text="OpenTUI" />
  <text attributes={TextAttributes.DIM}>What will you build?</text>
  <box width={40} borderStyle="rounded" padding={1}>
    <input placeholder="Type something..." />
  </box>
</box>
```

![a textbox under the opentui logo](https://cdn.hackclub.com/01a2b5bd-e292-70df-8d2a-e952d8aea53b/03-textbox.png)

## Making the input work

If you try typing into the textbox now, nothing happens. OpenTUI only sends keyboard input to the focused component, and nothing is focused yet. Add the `focused` prop to the input:

```tsx
<input placeholder="Type something..." focused />
```

The template does not include React's type definitions, so your editor will show type errors once you start using hooks. In a second terminal in `todo-tui`, install them as a dev dependency.

```sh
bun add -d @types/react
```

## Reading the value

Add the `useState` import and replace the `App` function below your imports. To use what the user types, store it in state. `onInput` is called on every keystroke with the current value:

```tsx
import { useState } from "react";

function App() {
  const [value, setValue] = useState("");

  return (
    <box alignItems="center" justifyContent="center" flexGrow={1}>
      <box justifyContent="center" alignItems="center" gap={1}>
        <ascii-font font="tiny" text="OpenTUI" />
        <text attributes={TextAttributes.DIM}>What will you build?</text>
        <box width={40} borderStyle="rounded" padding={1}>
          <input placeholder="Type something..." onInput={setValue} focused />
        </box>
        <text>you typed: {value}</text>
      </box>
    </box>
  );
}
```

The text below the input updates as you type.

![text under the textbox updating as you type](https://cdn.hackclub.com/01a2b5bd-e329-70e3-879e-02bcc68508ab/04-live.png)

## Building a todo list

Replace `App` again, keeping the imports. Use `onSubmit` to handle the Enter key. Each submitted value is added to a list, and the input is cleared:

```tsx
function App() {
  const [value, setValue] = useState("");
  const [todos, setTodos] = useState<string[]>([]);

  return (
    <box alignItems="center" justifyContent="center" flexGrow={1}>
      <box justifyContent="center" alignItems="center" gap={1}>
        <ascii-font font="tiny" text="OpenTUI" />
        <box width={40} borderStyle="rounded" padding={1}>
          <input
            placeholder="add a todo..."
            value={value}
            onInput={setValue}
            onSubmit={() => {
              if (!value.trim()) return;
              setTodos([...todos, value]);
              setValue("");
            }}
            focused
          />
        </box>
        <box width={40}>
          {todos.map((todo, i) => (
            <text key={i}>- {todo}</text>
          ))}
        </box>
      </box>
    </box>
  );
}
```

A few details:

- `value={value}` makes the input controlled, which is what allows `setValue("")` to clear it after submitting.
- The handler reads the latest text from React state when you press Enter.

- Empty or whitespace-only entries are ignored.

![a todo list with three items](https://cdn.hackclub.com/01a2b5bd-e3af-76e3-a78b-e6ad35c815b0/05-todo.png)

## Exiting with Escape

Replace the `@opentui/react` import and insert these two hooks at the start of `App`. Keep both `useState` calls and the `return` from the previous step where the comment is.

```tsx
import { createRoot, useKeyboard, useRenderer } from "@opentui/react";

function App() {
  const renderer = useRenderer();

  useKeyboard((key) => {
    if (key.name === "escape") {
      renderer.destroy();
    }
  });

  // Keep the state and return from the todo list here.
}
```

`useKeyboard` receives every key press, and `renderer.destroy()` shuts the renderer down and restores the terminal. The same pattern works for any shortcut, for example checking `key.name === "d"` to delete an item.

Note that pressing Escape under `bun run dev` will appear to hang. The `dev` script runs `bun run --watch`, which keeps the process alive after the app exits so it can restart on the next file change. Press Ctrl+C to leave watch mode, or run the file directly to see the app exit normally:

```sh
bun src/index.tsx
```

![the terminal prompt back after pressing esc](https://cdn.hackclub.com/01a2b5bd-e454-7170-a7f5-006a30c2434d/06-esc.png)

Here's the whole file to compare with yours. The first and last lines come from the starter project, so if yours look a little different there, keep your own.

<details>
<summary>The whole src/index.tsx</summary>

```tsx
import { createCliRenderer } from "@opentui/core";
import { createRoot, useKeyboard, useRenderer } from "@opentui/react";
import { useState } from "react";

function App() {
  const renderer = useRenderer();

  useKeyboard((key) => {
    if (key.name === "escape") {
      renderer.destroy();
    }
  });

  const [value, setValue] = useState("");
  const [todos, setTodos] = useState<string[]>([]);

  return (
    <box alignItems="center" justifyContent="center" flexGrow={1}>
      <box justifyContent="center" alignItems="center" gap={1}>
        <ascii-font font="tiny" text="OpenTUI" />
        <box width={40} borderStyle="rounded" padding={1}>
          <input
            placeholder="add a todo..."
            value={value}
            onInput={setValue}
            onSubmit={() => {
              if (!value.trim()) return;
              setTodos([...todos, value]);
              setValue("");
            }}
            focused
          />
        </box>
        <box width={40}>
          {todos.map((todo, i) => (
            <text key={i}>- {todo}</text>
          ))}
        </box>
      </box>
    </box>
  );
}

const renderer = await createCliRenderer();
createRoot(renderer).render(<App />);
```

</details>

## Next steps

You now have a TUI that accepts input, renders a list and exits cleanly. From here, some components and hooks worth looking at in the [React bindings docs](https://opentui.com/docs/bindings/react/):

- `<select>` for a menu navigated with the arrow keys
- `<scrollbox>` for content taller than the terminal
- `useTerminalDimensions()` for layouts that respond to the window size

Try adding two tasks, then submitting an empty one. Only the two tasks should show up. Press Escape to exit. The list lives in memory, so it starts fresh next time.
