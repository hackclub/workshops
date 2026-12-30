---
title: "Notes from Kovid Goyal"
description: "Reference notes on terminal design, with advice and project ideas from the author of kitty."
type: guide
authors:
  - { name: "Kovid Goyal" }
  - { name: "cloudglides", github: "cloudglides" }
source: "https://github.com/hackclub/tty/blob/main/guides/kovid.mdx"
license: MIT
ysws: tty
topics: [Terminal]
category: "Terminal apps"
tags: ["Advice", "Project ideas", "Reference"]
difficulty: intermediate
time: "15 minutes"
imported: true
finish: false
last_checked: 2026-12-19
---

These notes were written for tty participants by [Kovid Goyal](https://www.kovidgoyal.net), the author of the [kitty](https://sw.kovidgoyal.net/kitty/) terminal and [calibre](https://calibre-ebook.com). They are shared here with his permission and credited to him.

## General advice

- **Learn what the terminal really is.** It is a grid of cells driven by escape codes your program writes to stdout, and keyboard/mouse input arriving on stdin. Spend an evening writing a tiny TUI with no library at all: put the terminal in raw mode, switch to the alternate screen, move the cursor, draw, read keys, and restore everything on exit. After that, every TUI library will make sense to you.
- **Always clean up.** Restore the terminal state when your program exits, even when it crashes or gets Ctrl+C. Nothing annoys users more than a terminal left in raw mode or the alternate screen.
- **Detect features, don't guess them.** Query the terminal to find out what it supports, rather than checking `$TERM` or the terminal name, and fall back gracefully when something isn't supported. Your app should still work in a plain old terminal, and just be nicer in a modern one.
- **Handle resizing.** Handle `SIGWINCH` properly and redraw efficiently. Only output what changed, and wrap each frame in synchronized updates (mode 2026) so the screen never flickers or tears.
- **Make it pipe friendly.** A CLI should do something sensible when its output is not a terminal: no colors, no progress bars, machine readable output.
- **Keep it fast.** A terminal app that starts instantly gets used. One that takes a second to start gets replaced.
- **Read the specs.** All of kitty's protocols are documented in detail at [sw.kovidgoyal.net/kitty/protocol-extensions](https://sw.kovidgoyal.net/kitty/protocol-extensions/) and most are supported by several other terminals too.

## Project ideas using modern terminal features

### Graphics protocol

- An image/PDF/comic viewer, or a file manager with image previews.
- Charts and graphs for system monitors, stock tickers or weather apps, rendered as real pixels rather than block characters.
- A small game that uses graphics for sprites. Bonus: use the animation support so the terminal does the frame playback for you.
- A map viewer that renders tiles in the terminal.

Spec: [graphics protocol](https://sw.kovidgoyal.net/kitty/graphics-protocol/)

### Keyboard protocol

Classic terminal input can't tell Ctrl+I from Tab, or report key releases. The kitty keyboard protocol can. Use it to build a game with real "hold key to move" controls, or an editor with rich keybindings.

Spec: [keyboard protocol](https://sw.kovidgoyal.net/kitty/keyboard-protocol/)

### Text sizing protocol

- A Markdown or slides viewer with real big headings, superscripts and subscripts, all in plain text.
- A big clock or dashboard that doesn't need ASCII-art fonts.

Spec: [text sizing protocol](https://sw.kovidgoyal.net/kitty/text-sizing-protocol/)

### Hyperlinks (OSC 8)

Make file names, URLs, issue numbers, etc. in your tool's output clickable. Tiny effort, big usability win.

### Desktop notifications (OSC 99)

A pomodoro timer, a "tell me when this long command finishes" wrapper, or a CI/build watcher that sends notifications from the terminal, even over SSH.

Spec: [desktop notifications](https://sw.kovidgoyal.net/kitty/desktop-notifications/)

### Drag and drop, multiple cursors, pointer shapes, clipboard

Newer protocols let terminal programs accept dropped files, show multiple real cursors (great for an editor), change the mouse pointer shape on hover, and read/write the clipboard. Few apps use these yet, so there's room to be the first.

Specs: [drag and drop](https://sw.kovidgoyal.net/kitty/dnd-protocol/), [multiple cursors](https://sw.kovidgoyal.net/kitty/multiple-cursors-protocol/)

### Kittens and remote control (kitty specific)

- Write a custom kitten: a small Python program that runs inside kitty, with access to the terminal's state, e.g. a window switcher, a scrollback searcher or a snippet picker.
- Use remote control (`kitten @`) to script kitty: a tool that sets up your whole dev workspace of tabs and windows, or that changes the theme by time of day.
- Use the panel kitten to put a terminal program on your desktop as a status bar, dock or live wallpaper.

Docs: [custom kittens](https://sw.kovidgoyal.net/kitty/kittens/custom/), [remote control](https://sw.kovidgoyal.net/kitty/remote-control/), [panel kitten](https://sw.kovidgoyal.net/kitty/kittens/panel/)

### Shell integration

Shells can mark prompts and command output with escape codes (OSC 133). Build tools around that: a command history browser, a "copy the output of the last command" helper, or a prompt that shows how long each command took.

Docs: [shell integration](https://sw.kovidgoyal.net/kitty/shell-integration/)

## Finally

Ship something small and polished rather than something big and half finished. Write a good README with a screenshot or recording. And have fun!

Kovid Goyal, author of kitty
