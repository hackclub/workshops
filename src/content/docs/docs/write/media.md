---
title: Pictures, videos and files
description: How to add pictures, clips, videos, audio, slides, PDFs, 3D models, circuit boards, live code and downloads to a guide, and what each link turns into.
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

Put the picture next to the guide in `src/content/docs/guides/`, or in a folder named after it, like `src/content/docs/guides/blink/`, and link it as `./board.png` or `./blink/board.png`. And if you can't add files, drag the picture into your pull request's description and use the link GitHub gives you. It moves to the CDN after merge like a file does. [Update a guide](/docs/write/update/#add-pictures) has the steps. On your own computer, `bun run update-guide <guide> --image <file>` copies and shrinks a picture for you.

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

A video for the whole guide belongs in the front matter as [`video:`](/docs/write/front-matter/), which shows it above the guide. There it has to be YouTube or a video file. A Vimeo link in `video:` gets a plain link and no player, so put Vimeo in the body.

A video file you host yourself, such as an `.mp4`, `.webm` or `.mov` address on its own line, gets a normal video player.

## Audio

An audio file on a line of its own gets a player with the file's name, a Download link and, for files in `public/files/`, its size.

```md
/files/startup-sound.mp3
```

It plays `.mp3`, `.wav`, `.ogg`, `.oga`, `.m4a`, `.aac`, `.flac` and `.opus`, as far as the reader's browser can. Spotify links (a track, album, playlist, episode, show or artist) and SoundCloud track or set links become those sites' own players. MIDI files (`.mid`, `.midi`) can't play in a browser, so they get a download card that says so.

## PDFs and slides

All of these go on a line of their own.

A PDF shows its pages in the guide, with Open and Download buttons, and it works on phones too. Slides play in the page when they come from Google Slides, Canva, Pitch, Slides.com or Figma. For each, share the deck so anyone with the link can view it, or readers can't open it. For Canva, use "Share", then the view-only link. For Pitch, use the public link. For PowerPoint on OneDrive or SharePoint, use the address from "Embed" in PowerPoint for the web.

A `.ppt`, `.pptx`, `.pps` or `.ppsx` file at a web address shows in Office's viewer. One in `public/` shows there too, but only on the live site, because Office has to download it from the web, and only if it is under 10 MB. While you work on your own computer it is a download card. Keynote (`.key`) and OpenDocument (`.odp`) have no viewer that works on a web page, so they are always a download card.

### Slides for the whole guide

Is someone going to run your guide for their club? Put the deck in the front matter instead, as [`slides:`](/docs/write/front-matter/). It then gets a player above the guide with a **Present** button that fills the screen, and arrow keys to move through a PDF. The same player holds a PDF copy, a video, speaker notes and a poster when you add them:

```yaml
slides: "https://www.figma.com/proto/…"
slides_source: "https://www.figma.com/file/…"
slides_pdf: "https://cdn.hackclub.com/…/slides.pdf"
notes: "https://cdn.hackclub.com/…/notes.pdf"
```

For a workshop in parts, list each part's files under `parts:`. The number belongs to the heading `## Part 2: …`, which gets a "Slides for part 2" link to that part's deck.

```yaml
parts:
  - part: 1
    slides: "https://www.figma.com/proto/…"
  - part: 2
    slides: "https://www.figma.com/proto/…"
    notes: "https://cdn.hackclub.com/…/notes.pdf"
```

## Code, circuits and projects

A link to one of these on a line of its own runs in the page. The project has to be public.

- CodePen pens, CodeSandbox, StackBlitz projects and p5.js web editor sketches.
- Scratch projects (`scratch.mit.edu/projects/…`).
- Google Docs and Sheets, once you publish them with File, Share, Publish to web. A normal sharing link stays a link.
- Loom recordings (`loom.com/share/…`).

A KiCad schematic or board (`.kicad_sch` or `.kicad_pcb`) shows a button that says "Show the schematic" or "Show the board". Pressing it loads [KiCanvas](https://kicanvas.org), a free viewer from another site, and draws the file. Nothing from KiCanvas loads until someone presses it, and the file always has a download card under it. KiCanvas needs a public address for the file. A file in `public/files/` works. So does a GitHub link to the file (the site turns it into the raw address), but a file on a site that blocks other sites from reading it won't draw, and the reader gets the download card instead. KiCanvas is still in alpha, so some files may not draw perfectly.

## 3D models

A model on a line of its own becomes a 3D viewer you can turn with a finger or the mouse, with a download button under it:

```md
/files/case.stl
```

The viewer reads `.stl`, `.glb`, `.gltf`, `.obj`, `.3mf`, `.fbx`, `.dae` and `.ply`. A STEP, Fusion, FreeCAD, OpenSCAD, Blender or SketchUp file has no viewer, so it gets a download card with a label saying what opens it.

## Pictures on their own line

A link or path to a `.png`, `.jpg`, `.gif`, `.webp`, `.avif` or `.svg` on a line of its own is shown as a picture, the same as `![](…)`. Use the `![alt](…)` form when you want your own alt text and caption.

## Other files

Any other file on a line of its own becomes a download card with the file's name, what it is, and its size. A few examples:

| Kind | Files |
| --- | --- |
| Archives | `.zip`, `.7z`, `.rar`, `.tar`, `.gz` |
| CAD and 3D printing | `.step`, `.stp`, `.iges`, `.igs`, `.f3d`, `.fcstd`, `.scad`, `.blend`, `.skp`, `.dwg`, `.dxf`, `.gcode` |
| KiCad | `.kicad_sch`, `.kicad_pcb`, `.kicad_pro`, `.kicad_sym`, `.kicad_mod` |
| Other electronics | Gerbers (`.gbr`, `.gtl`, `.gbl`, `.gts`, `.gbs`, `.gto`, `.gbo`, `.gtp`, `.gbp`, `.gm1`), drill files (`.drl`), Eagle (`.sch`, `.brd`), `.net`, `.dsn` |
| Firmware | `.uf2`, `.hex`, `.bin`, `.elf` |
| Source files | `.ino`, `.py`, `.js`, `.ts`, `.c`, `.cpp`, `.h`, `.rs`, `.go`, `.json`, `.yaml`, `.toml`, `.md`, `.txt` |
| Documents and data | `.docx`, `.xlsx`, `.csv`, `.odt`, `.ods`, `.epub`, `.ipynb` |
| Design files | `.psd`, `.ai`, `.xcf`, `.kra`, `.afdesign` |
| Fonts | `.ttf`, `.otf`, `.woff`, `.woff2` |
| Games | Scratch `.sb3`, Minecraft `.mcworld`, `.mcpack`, `.mcaddon`, `.schematic`, `.litematic`, ROMs such as `.nes`, `.gb`, `.gba`, `.ch8` |
| Programs | `.apk`, `.exe`, `.msi`, `.dmg`, `.deb` |

A source file in `public/files/` under 40 KB also gets a folded "Show the code" section under its card, so a reader can look before they download. Bigger files are only a card, and for long code a normal code block in the guide reads better.

Programs get a reminder to only run files you trust. If you add a program, say where it came from.

## Paste this, readers get this

| Paste this on its own line | Readers get |
| --- | --- |
| A YouTube or Vimeo link | A video that loads when they press play |
| A Loom share link | The Loom player |
| `/files/clip.mp4` | A video player |
| `/files/song.mp3` | An audio player with a download link |
| A Spotify or SoundCloud link | That site's player |
| `/files/guide.pdf` | The PDF's pages, with Open and Download |
| A Google Slides, Canva, Pitch, Slides.com or Figma link | The slides or design, in the page |
| `/files/deck.pptx` or a PowerPoint link | Office's viewer (live site, under 10 MB), plus a download link |
| `/files/talk.key` | A download card |
| A CodePen, CodeSandbox, StackBlitz, p5.js or Scratch link | The project, running in the page |
| A published Google Doc or Sheet link | The document, in the page |
| `/files/board.kicad_pcb` | A "Show the board" button, and a download card |
| `/files/case.stl` or `.glb`, `.obj`, `.fbx`, `.ply` | A 3D model they can turn |
| `/files/photo.webp` | A picture |
| `/files/main.py` | A download card and a folded code view |
| `/files/board.step` or a Gerber | A download card that says what it is |

These need a public address. A private Google Doc, a CodePen set to private or a OneDrive link without "Embed" shows as a plain link, not an embed.

## Where files go

Pictures and clips go next to the guide, as above. Everything else (a PDF, a model, a zip, an audio file) goes in `public/files/`, which you may need to create, and is linked as `/files/your-file.pdf`. Use letters, numbers, dashes and dots in the name, with no spaces, or the path won't turn into an embed.

What happens if the file isn't in either place? You get a broken link on the live page. So open the guide with `bun run dev` before you send the pull request. A link with words of its own, like `[the parts list](/files/parts.pdf)`, stays an ordinary link.

Keep files small. Anyone who opens the guide pays for them, so a 50 MB audio file or model is a bad idea. Link to it on another site instead.

## Adding a new kind of link

The list of what the site understands is the comment at the top of `src/lib/embeds.ts`. To add a service, open that file and find `embedFor`. Each service is one short block: a pattern for the address, the embed address built from the id it captures, and the words for the link under it. Copy a block like the CodePen one, check the embed address against the service's own instructions, and try it in a draft guide. For a new file type, add one line to `FILE_KINDS` in the same file with a plain name for it. Please update the table above when you do.
