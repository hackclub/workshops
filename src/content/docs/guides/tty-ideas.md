---
title: "Terminal App Ideas"
description: "A reference list of 30 terminal app project prompts, from a few hours to a bigger build."
type: guide
authors:
  - { name: "cloudglides", github: "cloudglides" }
source: "https://github.com/hackclub/tty/blob/main/guides/ideas.mdx"
license: "MIT"
ysws: tty
topics: [Terminal]
category: "Terminal apps"
tags: ["Project ideas", "Reference"]
difficulty: beginner
time: "30 minutes"
imported: true
finish: false
last_checked: 2026-12-19
---

Pick one, change it, make it yours. Copying an idea one for one with no changes of your own is not enough, so add a twist.

## A few hours

1. Pomodoro timer: big digits, a progress bar, and a bell when a session ends.
2. Habit tracker: a calendar grid of streaks stored in a plain text file.
3. Typing speed test: live words per minute and a list of your worst keys.
4. Wordle clone: colored tiles, with a custom word list or another language.
5. Snake: easy to start, then add walls, portals or two players.
6. Markdown viewer: render headings, lists and code blocks nicely with colors.
7. Weather in your terminal: fetch a free API and draw the forecast with unicode icons or ASCII art.
8. Flashcards: spaced repetition from a text file, so wrong answers come back sooner.
9. Matrix rain and other screensavers: tune the animation until it looks great.
10. Dice and coin roller for tabletop games, with expressions like `3d6+2`.

## A weekend

11. Todo manager with keyboard navigation, tags and filters.
12. Git log browser: a visual commit graph you scroll through and search.
13. Process and system monitor: CPU, memory and disk graphs updating live.
14. Hacker News or Lobsters reader: threaded comments you can collapse.
15. Roguelike: a procedurally generated dungeon, fog of sight and simple monsters.
16. Tetris: the hard parts are rotation rules and smooth input.
17. Music player: browse a folder, show a spectrum, control playback from the keyboard.
18. Pixel art editor: paint with half-block characters and export to PNG.
19. Image to ASCII converter: dithering and color modes make the difference.
20. Sudoku or minesweeper with a solver or hint mode.
21. Network scanner: show which devices are on your Wi-Fi, with ping times.
22. Spotify or Last.fm now-playing dashboard: album art drawn in color blocks.

## A big project

23. Terminal text editor: modal editing, syntax highlighting, undo.
24. Chat client for IRC, Matrix or Slack: the challenge is async input and a good layout.
25. Multiplayer game over SSH or WebSocket: two people, one board, real time.
26. File manager with preview panes: images, code and archives in the side panel.
27. Database browser: run queries on SQLite or Postgres and page through results as tables.
28. Terminal multiplexer: panes, tabs and detach, built on a pty library.
29. Your own shell: pipes, job control and tab completion.
30. Programming language with a REPL: a tokenizer, a parser, an interpreter and good error messages.

## Picking well

- Choose a language you want to learn: Rust with ratatui, Go with Bubble Tea, Python with Textual, TypeScript with Ink or OpenTUI, C with ncurses.
- Aim for something you can demo in one screenshot.
- Make it installable from a package manager or a release binary, so reviewers can run it. See [start here](https://tty.hackclub.com/guides/start).
