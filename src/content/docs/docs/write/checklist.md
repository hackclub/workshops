---
title: Checklist before a pull request
description: What to check on your guide before you open a pull request, and what the build checks for you.
---

Go through this list before you open your pull request. The pull request form has the same boxes. You can tick them here too, and the ticks are remembered in your browser, so you can leave and come back.

- [ ] The guide looks right with `bun run dev`, at `http://localhost:4321/guides/your-guide-name/`.
- [ ] The front matter is complete. See [the fields](/docs/write/front-matter/).
- [ ] Every picture and clip has alt text, and every file link works.
- [ ] Topics come from the list with the main one first, and languages are spelled like other guides.
- [ ] The guide does one thing. You can say what the reader ends up with in one sentence, without the word "and".
- [ ] The setup, code and screenshots agree. A new reader can still get the tools and reach the promised result.
- [ ] A reader outside the program can finish. Keep signup forms, tracking requirements, submission rules and prizes on the program page.
- [ ] I wrote the explanation or credited the original author. I described any AI assistance in the pull request.
- [ ] Every step has a numbered heading and says what the reader should see.
- [ ] The guide is a plain `.md` file, with no `import` lines or `<Component>` tags.
- [ ] You read it out loud once. Anything that sounds like a brochure is rewritten the way you'd say it to a friend.
- [ ] The `<!-- ... -->` notes from the template are gone, and so are any sections you didn't use.
- [ ] Your callouts are few, and each one says something the reader mustn't miss.
- [ ] If you added a YSWS program, its page, icon and logo are in.
- [ ] Only update `last_checked` after you’ve finished the project by following the whole guide. Updates have [their own short format](/docs/write/update/).

## Reviewing an existing guide

Judge the steps by what works today. An older tutorial can still teach the right technique. Try the setup from a clean project, check the result at each step and follow the links a beginner would need. Record what you tested and anything you couldn’t check.

Fix a broken step where you can. If the project depends on an unavailable service or a missing part of a series, point readers to a working alternative and redirect the old address. Check the translations and any earlier lessons that link to it.

Keep the author’s own account of building the project. Check the source and edit history before excluding a fully AI-written tutorial. Writing style alone can’t establish who wrote it.

## What the build checks

You push your branch and the build turns red. What now? Open the log. It checks the front matter and names the file and the problem: a missing `time`, say, or a `ysws` that isn't a program. Fix that line, push again, and it runs again.

A second check looks at the pictures you added or changed. A missing file, one over 8 MB or a link that expires fails it, and a picture without alt text only gets a warning.

That's all it does. Nothing checks your writing or your code, and the build doesn't know whether a topic name is spelled right. A reviewer reads those parts. Before they do, ask a friend to follow your steps once, start to finish. Wherever they get stuck is where the next reader will get stuck too.
