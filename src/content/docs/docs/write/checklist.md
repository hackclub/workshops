---
title: Checklist before a pull request
description: What to check on your guide before you open a pull request, and what the build checks for you.
---

Go through this list before you open your pull request. The pull request form has the same boxes. You can tick them here too, and the ticks are remembered in your browser, so you can leave and come back.

- [ ] The guide looks right with `npm run dev`, at `http://localhost:4321/guides/your-guide-name/`.
- [ ] The front matter is complete. See [the fields](/docs/write/front-matter/).
- [ ] Every picture and clip has alt text, and every file link works.
- [ ] Topics come from the list with the main one first, and languages are spelled like other guides.
- [ ] The guide does one thing. You can say what the reader ends up with in one sentence, without the word "and".
- [ ] Every step has a numbered heading and says what the reader should see.
<<<<<<< HEAD
- [ ] The guide is a plain `.md` file, with no `import` lines or `<Component>` tags.
=======
- [ ] You read it out loud once. Anything that sounds like a brochure is rewritten the way you'd say it to a friend.
>>>>>>> 4ebb2327 (Make the templates and writing docs sound like a person, and push guides to stay small)
- [ ] The `<!-- ... -->` notes from the template are gone, and so are any sections you didn't use.
- [ ] Your callouts are few, and each one says something the reader mustn't miss.
- [ ] If you added a YSWS program, its page, icon and logo are in.
- [ ] If you edited an existing guide, `last_checked` is today's date. Updates have [their own short format](/docs/write/update/).

## What the build checks

You push your branch and the build turns red. What now? Open the log. It checks the front matter and names the file and the problem: a missing `time`, say, or a `ysws` that isn't a program. Fix that line, push again, and it runs again.

A second check looks at the pictures you added or changed. A missing file, one over 8 MB or a link that expires fails it, and a picture without alt text only gets a warning.

That's all it does. Nothing checks your writing or your code, and the build doesn't know whether a topic name is spelled right. A reviewer reads those parts. Before they do, ask a friend to follow your steps once, start to finish. Wherever they get stuck is where the next reader will get stuck too.
