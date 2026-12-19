---
title: Checklist before a pull request
description: What to check on your guide before you open a pull request, and what the build checks for you.
---

Go through this list before you open your pull request. The pull request template asks you to tick the same boxes.

- [ ] The guide shows up and looks right with `npm run dev`, at `http://localhost:4321/guides/your-guide-name/`.
- [ ] The front matter is complete. See [the fields](/docs/write/front-matter/).
- [ ] Every picture and clip has alt text, and every file link works.
- [ ] Topics come from the list, with the main one first, and languages are spelled like other guides.
- [ ] Every step has a numbered heading and says what the reader should see.
- [ ] The `<!-- ... -->` notes from the template are gone, and so are any sections you didn't use.
- [ ] Your callouts are rare, and each one says something the reader must not miss.
- [ ] If you added a YSWS program, its page, icon and logo are in.
- [ ] If you edited an existing guide, `last_checked` is today's date. Updates have [their own short format](/docs/write/update/).

## What the build checks for you

When you open the pull request, the build runs and checks the front matter. If it fails, its log names the file and the problem, like a missing `time` or an unknown topic. Fix it, push again, and the build runs again.

The build doesn't check your writing or your code. A reviewer will read it, so ask a friend to follow your steps once, start to finish, before you open the pull request. Whatever they get stuck on is what the next reader will get stuck on too.
