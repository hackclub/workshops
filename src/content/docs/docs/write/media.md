---
title: Pictures, videos and files
description: How to add pictures, galleries, clips, YouTube and Vimeo videos, PDFs, slides, 3D models and downloads to a guide.
---

You write pictures, clips, videos and files as ordinary Markdown, and the site turns each one into the right thing: a picture that opens full screen, a video that waits for a press of play, a 3D model you can turn. You never write HTML or components.

## Pictures

```md
![the finished board](./board.png)
```

The words in the square brackets are the alt text. Say what the picture shows, for someone who can't see it: "the LED glowing red on the breadboard". "Image" or "screenshot" tells them nothing. The picture check warns about any picture without alt text.

Readers can tap any picture to see it full screen, and move on to the other pictures in the guide from there. For a caption, put it in quotes after the path:

```md
![the finished board](./board.png "Mine took an hour to solder")
```

For pictures side by side, put them on lines right under each other, with no empty line between. Two or three show in a row, and four make a grid of two by two.

Each picture has to stay under 8 MB. That matters, because a phone photo is often several megabytes, so shrink it first. When you open a pull request, a check fails on a missing picture file, a file over 8 MB, or a `private-user-images.githubusercontent.com` link, which stops working after a few minutes. After the pull request is merged, the pictures move to the Hack Club CDN by themselves, so they load fast. That covers picture files next to the guide and links GitHub gave you for a dragged-in picture. You don't run anything, and the guide's links are changed to the CDN copies for you.

Put the picture next to the guide in `src/content/docs/guides/`, or in a folder named after it, like `src/content/docs/guides/blink/`, and link it as `./board.png` or `./blink/board.png`. And if you can't add files, drag the picture into your pull request's description and use the link GitHub gives you. It moves to the CDN after merge like a file does. [Update a guide](/docs/write/update/#add-pictures) has the steps. On your own computer, `npm run update-guide -- <guide> --image <file>` copies and shrinks a picture for you.

## Short clips

```md
![the LED blinking](./blink.mp4)
```

An `.mp4`, `.webm` or `.mov` written like a picture plays on a loop with no sound. It's like a GIF, but much smaller. Keep clips under 10 seconds, and make the alt text say what happens in them.

## Videos

A YouTube or Vimeo address on a line of its own becomes a video where the address was. It loads when someone presses play, so the page stays fast.

```md
https://www.youtube.com/watch?v=dQw4w9WgXcQ
```

You can also link a video inside a sentence. The sentence stays as you wrote it and the player appears under that paragraph. Link the same video twice and it still appears once.

```md
Watch [how the wiring goes together](https://youtu.be/dQw4w9WgXcQ) before you start.
```

YouTube links can be `watch?v=` addresses, `youtu.be` links, or `shorts`, `embed` and `live` addresses, and they can start partway through with `?t=90`.

A video for the whole guide belongs in the front matter as [`video:`](/docs/write/front-matter/), which shows it above the guide. There it has to be YouTube or a video file. A Vimeo link in `video:` shows nothing at all, so put Vimeo in the body.

A video file you host yourself, such as an `.mp4`, `.webm` or `.mov` address on its own line, gets a normal video player.

## PDFs and slides

All of these go on a line of their own.

A PDF shows its pages in the guide, with Open and Download buttons, and it works on phones too. A Google Slides link shows the slides in the page. Share the deck so anyone with the link can view it, or readers won't be able to open them.

A Figma link (`figma.com/proto`, `/file` or `/design`) shows the file in the page, with an "Open in Figma" link under it, and it needs the same sharing setting.

PowerPoint is a little different. A `.ppt`, `.pptx`, `.pps` or `.ppsx` file at a web address shows in Office's viewer. But one kept in this repo becomes a download card, because Office can't reach files that aren't online yet. Keynote (`.key`) files always get a download card.

## 3D models

A model on a line of its own becomes a 3D viewer you can turn with a finger or the mouse, with a download button under it:

```md
/files/case.stl
```

The viewer reads `.stl`, `.glb`, `.gltf`, `.obj` and `.3mf`.

## Other files

Other downloadable files on a line of their own become a download card with the file's name, type and size. These types get a proper label: `.zip`, `.step` and `.stp`, `.f3d`, KiCad files (`.kicad_pcb`, `.kicad_sch`, `.kicad_pro`), Gerbers (`.gbr`, `.gerber`), `.uf2`, `.hex`, `.bin`, `.gcode` and `.dxf`.

## Where files go

Pictures and clips go next to the guide, as above. Everything else (a PDF, a model, a zip) goes in `public/files/`, which you may need to create, and is linked as `/files/your-file.pdf`. Use letters, numbers, dashes and dots in the name, with no spaces, or the path won't turn into an embed.

What happens if the file isn't in either place? You get a broken link on the live page. So open the guide with `npm run dev` before you send the pull request. A link with words of its own, like `[the parts list](/files/parts.pdf)`, stays an ordinary link.
