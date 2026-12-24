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
languages: [HTML, CSS]
tags: [UI, visual design, accessibility, responsive design]
difficulty: beginner
time: "1 hour"
finish: false
---

A playful interface can feel friendly and lively without making every part compete for attention. Start with a clear task, then use a small set of consistent visual rules to make the page easy to understand.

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

## Before you share it

- Can someone tell what the page is for and find its main action?
- Do similar controls look and behave alike?
- Can you read every label in both themes and on a phone?
- Do status messages include text as well as color or an icon?
- Can you reach and operate every control by keyboard?
- Does the page remain usable with reduced motion enabled?

This guide adapts Save Point's [design system](https://github.com/hackclub/savepoint/blob/main/design/system/README.md) for general interface work. It removes Save Point's program language, brand tokens, colors and logo rules. The source repo's [MIT license](https://github.com/hackclub/savepoint/blob/main/LICENSE) is also included [here](/licenses/savepoint-MIT.txt).
