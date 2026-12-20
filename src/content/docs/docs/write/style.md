---
title: Writing style
description: "How to write a guide that a beginner can follow: scope, steps, sentences, pictures and code."
---

Picture your reader. They're a beginner with a half-finished project in another window. They read one step, do it, and come back for the next. Everything below comes from writing for that person.

## Pick something small

Most guides that don't work are too big. "Build a website" can't be a guide. "Put your name on a page and make it red" can. If the reader can't finish it in one sitting, it's probably two guides, so split it and link them.

## Open with a reason

Start with the moment that made you want to build it, or the question a beginner is stuck on. "My plants kept dying, so I built a sensor that texts me" pulls people in. "This guide covers moisture sensing" doesn't. Two or three sentences is plenty, and then you get on with it.

Give each section one idea and a short, plain heading, like "The wiring" or "When it won't connect". Headings don't need to be clever. They need to tell someone skimming the page where to look.

End honestly. If the guide leaves something out, or only works on one setup, say so in a short "What this doesn't cover" section. A reader trusts a guide that admits its edges.

## Write it like you'd say it

Talk to the reader. Say "you", keep your sentences short, and use the words you'd use at the next desk. If it sounds like a textbook or a product page, read it out loud and rewrite whatever makes you wince.

A few things that help:

- Explain a new word the first time you use it, or link to a guide that does.
- Ask the question the reader is about to ask, then answer it. "Why does the page not change? Because the browser kept the old file. Hit refresh."
- Say why, not just what. "Save the file first, otherwise the preview shows the old version" beats "Save the file".
- Be honest about the rough bits. If a step is fiddly, say so. If something only works on one system, say that too.
- Skip the cheering. "Now we will unlock the full power of CSS!" tells the reader nothing. "Add this line and the heading turns red" tells them everything.

## Steps

- Use the template's sections: What you'll build, What you need, Steps, Test it and What's next. Sections get `##` headings and steps get `###`.
- Give every step its own numbered heading, like `### 1. Wire the LED` and then `### 2. Make it blink`. The numbers show in the table of contents, so readers can find their place again.
- Keep to one idea a step. If a step needs more than a screen, split it in two.
- Say what to do, then what the reader should see. Start with the action ("Open `index.html` and add this line"), show the code or a picture, and finish with the result: "Save and refresh. Your name shows in red." That's how readers know they're on track.
- Say what to do when it goes wrong. Under Test it, list the two or three mistakes people make most, and how to spot each one.

## Pictures and code

- Write alt text for every picture, describing what it shows: "the LED glowing red on the breadboard". "Image" tells nobody anything.
- Give every code block a language and, for a file, its name: ```` ```js title="script.js" ````.
- If you took code, art or a tutorial from someone, say so under Credits and link to it.

## Timing

Time the guide for a beginner, reading and mistakes included. Your own quick run will always be faster than theirs, and [Difficulty and time](/docs/write/difficulty-and-time/) has the rates.
