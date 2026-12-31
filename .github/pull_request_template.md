<!-- Thanks for helping! Say what you changed, then tick the boxes. Not adding a program or editing an old guide? Delete those boxes.
Updating a guide that's already here? Use the update template instead: add ?template=update-guide.md to this page's address, or see https://workshops.hackclub.com/docs/write/update/ -->

## What this changes

<!-- One or two lines: the guide you added or changed, and why. -->

## Pictures

<!--
Adding pictures? Either way works, and both move to the Hack Club CDN by themselves after merge:
- In your browser: drag the picture into this box. GitHub uploads it and writes a line like
  ![image](https://github.com/user-attachments/assets/...) here. Copy that line into the guide where the picture goes,
  and put what it shows inside the [ ]. Leave it here too, so reviewers can see it.
- On your computer: put the picture next to the guide, like src/content/docs/guides/<guide>/board.png,
  and link it as ![what it shows](./<guide>/board.png).
Keep each picture under 8 MB. No pictures? Delete this section.
-->

## Checklist

- [ ] The guide renders with `bun run dev` (open it at `http://localhost:4321/guides/<file-name>/`)
- [ ] The guide is a plain Markdown `.md` file, with no `import` lines or components
- [ ] The front matter is complete: `title`, `description`, `authors`, `topics`, `difficulty`, `time` and `last_checked` (a link guide also has `type: link` and `url`)
- [ ] The guide does one thing, and you can say what the reader ends up with in one sentence
- [ ] The setup, code, links and screenshots work together with tools the reader can still get
- [ ] Readers can finish without applying to a program, logging hours for credit or claiming a prize
- [ ] The explanation is my own or credited to its original author. I described any AI assistance in this pull request
- [ ] You read it out loud once, and it sounds like a person wrote it
- [ ] Every picture and clip has alt text that says what it shows
- [ ] Topics are from the list (Web, Games, Hardware, Software, CAD, PCB, Bots, Terminal, AI, Clubs, Tools) with the main one first, and languages are spelled like other guides (JavaScript, Python, C++)
- [ ] The template's notes (`<!-- ... -->`) and any empty sections are deleted
- [ ] New YSWS program: its page is in `src/content/docs/ysws/`, and its icon and logo are in `public/programs/<program>/`
- [ ] I only changed `last_checked` if I followed the whole guide and got the promised result
