---
title: Design a Playful Interface
description: Give an interface a clear visual hierarchy, consistent controls and accessible feedback.
type: guide
author: Hack Club
credits:
  - { name: "The Hack Foundation", for: "Adapted from Save Point's MIT-licensed design system", url: "https://github.com/hackclub/savepoint/blob/main/design/system/README.md" }
source: "https://github.com/hackclub/savepoint/blob/main/design/system/README.md"
license: MIT
ysws: savepoint
topics: [Web]
category: "Websites and CSS"
languages: [HTML, CSS, JavaScript]
tags: [UI, visual design, accessibility, responsive design]
difficulty: beginner
time: "45 minutes"
finish: false
changed: improved
thumbnail: "https://cdn.hackclub.com/01a2cd3c-c980-763d-8d93-e765e1d6cd19/design-a-playful-interface.png"
---

A playful interface can feel friendly and lively without making every part compete for attention. Start with a clear task, then use a small set of consistent visual rules to make the page easy to understand. After the six steps, you'll build a small page that puts them all to work. It helps to know a little HTML and CSS first.

## 1. Decide what the page is for

Write down the one thing someone should be able to do on this screen. Give that action the clearest button or link, and keep secondary actions quieter. A button label should say what will happen, such as **Save changes** or **Choose a goal**, rather than a vague label like **OK**.

Use the words people already know. Keep labels short and consistent across the site. When something goes wrong, explain the next step: “Add a title to continue” is more useful than “Invalid input.”

## 2. Set a clear hierarchy

Use size, weight and spacing to show what matters first. Give headings a consistent scale, keep paragraph lines a comfortable reading width, and group related controls together. A long page is easier to scan when each section answers one question.

Keep one main action visually prominent on a screen. If every button is bright, large and raised, none of them stands out.

## 3. Choose colors by their job

Name colors for what they do, not for one screen or brand: page background, surface, body text, muted text, main action, success, warning, error and focus. This makes a theme easier to change and helps each color stay consistent.

Check text contrast on every background, in both light and dark themes if you support them. Do not use color by itself to communicate a state. Pair a status color with an icon and a word, such as a checkmark and “Saved.”

## 4. Make controls feel consistent

Use the same corner style, spacing and visual treatment for controls that have the same job. A subtle border, shadow or raised edge can make a button feel pressable; show a clear pressed state when it is activated. Inputs should look and behave differently from buttons.

Choose one icon style and use it consistently. Give icon-only buttons an accessible name, and add visible text when an icon might not be familiar.

## 5. Start with the phone layout

Make the narrow layout work first, then use wider screens for extra columns or side panels. Give controls room to breathe and make touch targets at least 44 pixels tall. Avoid pinning navigation or actions where they cover the content or the device's safe area.

Keep the main text column narrow enough to read comfortably. On a larger screen, use the extra space for supporting information rather than stretching every paragraph edge to edge.

## 6. Check keyboard, focus and motion

Try the page without a mouse. You should be able to reach every control with the keyboard and see a strong focus indicator. Use buttons for actions and links for navigation so assistive technology can tell what each control does.

Keep animation short and tied to an action. Respect `prefers-reduced-motion` so people who ask for less motion can use the interface comfortably. Make sure success, warning and error messages remain understandable without animation or color.

## Try it: a weekly goal page

Here is the whole thing in one file. Make a file called `index.html`, paste this in and save it. To give the page a consistent address for saving your goal, run `python3 -m http.server 8000 --bind 127.0.0.1` in that folder (on Windows, use `py` in place of `python3`). Open `http://127.0.0.1:8000` in your browser.

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>This week's goal</title>
  <style>
    /* Colors are named for their job */
    :root {
      --page: #fdf8f0;
      --surface: #ffffff;
      --text: #231f1c;
      --muted: #5c5550;
      --action: #a8321c;
      --action-text: #ffffff;
      --action-edge: #6b1f11;
      --success: #1d6b35;
      --error: #a1121f;
      --focus: #1b5fcc;
      --border: #8a817a;
    }
    @media (prefers-color-scheme: dark) {
      :root {
        color-scheme: dark;
        --page: #1b1816;
        --surface: #26221f;
        --text: #f5efe8;
        --muted: #c4bab1;
        --action: #ffb59e;
        --action-text: #3a1208;
        --action-edge: #b0604a;
        --success: #7fd99a;
        --error: #ffa3a8;
        --focus: #8ab8ff;
        --border: #8f857c;
      }
    }

    /* Phone layout first: one narrow column */
    * { box-sizing: border-box; }
    body {
      margin: 0;
      padding: 1rem;
      background: var(--page);
      color: var(--text);
      font-family: system-ui, sans-serif;
      line-height: 1.5;
    }
    main { max-width: 32rem; margin: 0 auto; }
    h1 { font-size: 2rem; margin-bottom: 0.25rem; }
    .hint { color: var(--muted); margin-top: 0; }
    form { background: var(--surface); padding: 1rem; border-radius: 12px; }
    label { display: block; font-weight: 600; margin-bottom: 0.25rem; }

    /* Controls share a corner style and are at least 44px tall */
    input, button { font: inherit; min-height: 44px; border-radius: 12px; }
    input {
      width: 100%;
      padding: 0 0.75rem;
      background: var(--page);
      color: var(--text);
      border: 2px solid var(--border);
    }
    .buttons { display: flex; flex-wrap: wrap; gap: 0.75rem; margin-top: 1rem; }
    button {
      padding: 0 1rem;
      border: 2px solid transparent;
      cursor: pointer;
      transition: transform 0.1s, box-shadow 0.1s;
    }

    /* One main action, raised; the other stays quiet */
    .primary {
      background: var(--action);
      color: var(--action-text);
      font-weight: 700;
      box-shadow: 0 4px 0 var(--action-edge);
    }
    .primary:active { transform: translateY(4px); box-shadow: none; }
    .secondary { background: transparent; color: var(--text); border-color: var(--border); }
    .secondary:active { transform: translateY(2px); }

    /* Feedback you can see */
    :focus-visible { outline: 3px solid var(--focus); outline-offset: 3px; }
    .status { font-weight: 600; min-height: 1.5em; }
    .status.success { color: var(--success); }
    .status.error { color: var(--error); }

    @media (prefers-reduced-motion: reduce) {
      button { transition: none; }
      .primary:active, .secondary:active { transform: none; }
    }
  </style>
</head>
<body>
  <main>
    <h1>This week's goal</h1>
    <p class="hint">Pick one thing you want to finish by Sunday.</p>
    <form>
      <label for="goal">Your goal</label>
      <input id="goal" autocomplete="off">
      <div class="buttons">
        <button class="primary" type="submit">Save goal</button>
        <button class="secondary" type="reset">Clear goal</button>
      </div>
      <p class="status" role="status"></p>
    </form>
  </main>
  <script>
    const form = document.querySelector("form");
    const input = document.querySelector("#goal");
    const status = document.querySelector(".status");

    function show(kind, message) {
      status.className = "status " + kind;
      status.textContent = message;
    }

    // Bring back the goal saved last time
    input.value = localStorage.getItem("goal") || "";

    form.addEventListener("submit", (event) => {
      event.preventDefault(); // stay on the page
      const goal = input.value.trim();
      if (goal === "") {
        show("error", "⚠ Add a goal to continue.");
        input.focus();
      } else {
        localStorage.setItem("goal", goal);
        show("success", "✓ Saved.");
      }
    });

    form.addEventListener("reset", () => {
      localStorage.removeItem("goal");
      show("", "");
    });
  </script>
</body>
</html>
```

Here is where each step shows up:

1. **One task.** The page is for saving a goal, and the button says so: **Save goal**, not **OK**.
2. **Hierarchy.** The heading is biggest, the hint is muted, and the label and field sit together inside one card.
3. **Colors by job.** Every color is a named variable at the top, with a second set for dark mode. To change the theme, you only edit those.
4. **Consistent controls.** The buttons and field share a corner radius and height. Only the main button is filled and raised, and it sinks when you press it. The field has a border and no raised edge, so it doesn't look like a button.
5. **Phone first.** The layout is a single column that stops growing at `32rem` on wide screens. `min-height: 44px` keeps touch targets large enough.
6. **Keyboard and motion.** Real `<button>`, `<input>` and `<label>` elements work with the keyboard without extra code, `:focus-visible` draws a clear outline, and the press animation turns off for people who ask for less motion. The status message has a symbol and words, not only a color.

Now test it:

- Press **Save goal** with the field empty. You should see the warning, and the cursor should be back in the field.
- Type a goal, save it and reload the page. The goal should still be there, because `localStorage` keeps it in your browser. Press **Clear goal** and reload again to check that it stays gone.
- Put the mouse aside and use Tab, Shift+Tab, Enter and Space. You should always be able to see where you are.
- Make the window as narrow as a phone, then switch your computer to dark mode.

Then change it: rename it for your own task, pick your own colors (check their contrast again), and add one more control that follows the same rules.

## Before you share it

- Can someone tell what the page is for and find its main action?
- Do similar controls look and behave alike?
- Can you read every label in both themes and on a phone?
- Do status messages include text as well as color or an icon?
- Can you reach and operate every control by keyboard?
- Does the page remain usable with reduced motion enabled?

This guide adapts Save Point's [design system](https://github.com/hackclub/savepoint/blob/main/design/system/README.md) for general interface work. It removes Save Point's program language, brand tokens, colors and logo rules. The source repo's [MIT license](https://github.com/hackclub/savepoint/blob/main/LICENSE) is also included [here](/licenses/savepoint-MIT.txt).
