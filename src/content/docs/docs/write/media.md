---
title: Pictures, videos and files
description: How to add pictures, galleries, clips, YouTube and Vimeo videos, PDFs, slides, 3D models and downloads to a guide.
---

Put pictures and clips next to your guide, in `src/content/docs/guides/`, and use normal Markdown. The site turns each one into the right thing: a picture you can open full screen, a video that waits for a press of play, a 3D model you can turn. You never write components or HTML.

## Pictures

```md
![the finished board](./board.png)
```

- **Alt text** goes in the square brackets. Describe what the picture shows for someone who can't see it: "the LED glowing red on the breadboard", not "image" or "screenshot".
- **Full screen:** readers tap any picture to see it big.
- **A caption:** add it in quotes after the path: `![the finished board](./board.png "Mine took an hour to solder")`.
- **Side by side:** put two to four picture lines right under each other, with no empty line between them. They show as a row, and swipe as a gallery when opened.

Keep pictures under 8 MB (a phone photo is often several megabytes; resize it first). The build checks every picture a pull request changes. After your pull request is merged, a script moves them to the Hack Club CDN, so they load fast.

No install? Drag the picture into your pull request's description and use the link GitHub gives you. [Update a guide](/docs/write/update/#add-pictures) shows the steps, and `npm run update-guide -- <guide> --image <file>` does the copying and resizing for you on your computer.

## Short clips

```md
![the LED blinking](./blink.mp4)
```

An `.mp4` or `.webm` written like a picture plays on a loop, quietly, like a GIF but much smaller. Keep clips under 10 seconds, and make the alt text say what happens in them.

## Videos

Put a YouTube or Vimeo link on a line by itself, and the video appears where the link is. It loads when someone presses play, so the page stays fast.

```md
https://www.youtube.com/watch?v=dQw4w9WgXcQ
```

Or put the link inside a sentence, and the sentence stays while the video appears under its paragraph:

```md
Watch [how the wiring goes together](https://youtu.be/dQw4w9WgXcQ) before you start.
```

A walkthrough for the whole guide goes in the front matter instead, as [`video:`](/docs/write/front-matter/). It shows above the guide.

A video file you host yourself, like an `.mp4` on its own line, gets a normal video player.

## PDFs and slides

- **A PDF** on a line by itself shows its pages, drawn in the guide, with Open and Download buttons. It works on phones too.
- **Google Slides** on a line by itself shows the slides in the page.
- **A PowerPoint or Keynote file** (`.ppt`, `.pptx`, `.key`) on a line by itself: if it's a link to a web copy, the slides show in Office's viewer. A file in the repo gets a download card.

## 3D models

A model on a line by itself shows as a 3D viewer you can turn with a finger or the mouse, with a download button:

```md
/files/case.stl
```

The viewer reads `.stl`, `.glb`, `.gltf`, `.obj` and `.3mf`. Export the model with its real size and in the same units you printed it in.

## Other files

Anything else on a line by itself becomes a download card with the file's name, type and size: `.zip`, `.3mf`, `.step`, `.f3d`, KiCad projects, Gerber, `.uf2`, `.hex`, `.gcode`, `.dxf`.

## Where to put files

- **Pictures and clips** go next to the guide, in `src/content/docs/guides/`. Link them as `./name.png`.
- **Other files** (a PDF, a model, a zip) go in `public/files/`. Link them as `/files/your-file.pdf`.

A file that's not in either place shows a broken link on the site, so check it with `npm run dev` before you open a pull request.
