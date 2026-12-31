---
title: Embeds and media code
description: How a plain link in a guide becomes a video, a slide deck or a download card, and how to teach the site a new kind.
---

A writer pastes a link on a line of its own and, in the page, it becomes a player. Nobody wrote a component. So where does the player come from? From a function that reads the page's HTML after Markdown has made it, finds the lone links, and swaps in something richer. This page is about that function, for people who want to change it or add a new kind of embed.

If you're writing a guide and want to know which links work, read [Pictures, videos and files](/docs/write/media/) instead. It has the list, and that list is the source of truth for writers. This page won't try to keep one.

## The pieces

Three files do nearly all of it.

`src/lib/embeds.ts` runs at build time. It takes the HTML of a page and returns new HTML. The comment at the top of the file lists every link it understands, so read that first.

`src/components/Article.tsx` calls it. It turns the guide's Markdown into HTML with `src/lib/markdown.ts`, hands that to `embed()`, and gives the page the result. A guide's page also calls `embedFor()` on a guide's `slides` field, which is why a host that works in the body works for `slides` in the front matter too.

`src/scripts/media.ts` runs in the browser. The markup from `embeds.ts` is mostly static, and this file brings it to life: it swaps a play button for the real player, draws PDF pages, turns 3D models and opens the picture viewer. The heavy parts load only when that kind of embed scrolls near the screen.

The player for a workshop's slides, above the guide, is a component of its own: `src/components/Presenter.tsx`. `src/components/GuideEnd.tsx` reads `slides`, `slides_pdf`, `notes`, `poster`, `video` and `parts` from the front matter and hands them to it.

The styles for all of it are in `src/styles/hackclub.css`, under the `embed` and `media` class names.

## What `embed()` does, in order

1. **Pictures.** A paragraph that holds nothing but pictures becomes a figure, or a gallery when there are two or more. A picture whose file ends in a video extension becomes a looping clip.
2. **Lone links.** A paragraph that holds only a link whose words are its own address goes to `embedFor()`. A link with its own words, like `[the parts list](/files/parts.pdf)`, is left alone on purpose.
3. **Lone paths.** A paragraph that holds only a path to a file in `public/`, such as `/files/case.stl`, goes to `embedFor()` too, since Markdown doesn't turn a bare path into a link.
4. **Videos inside sentences.** A YouTube or Vimeo link inside a sentence stays where it is, and its player is added under the paragraph. Each video appears once per page.

`embedFor(address)` is where the decisions are. It returns a string of HTML, or `undefined` when it doesn't know the link, and `undefined` means "leave it as a plain link". It checks the kinds one after another, and the first match wins. So the order of the checks matters, and a general rule placed too early swallows a specific one below it.

## Add a new kind of embed

Say a service gives out share links and you want them to play inside guides. Open `embeds.ts` and look at how a similar one is written. Then:

1. **Match the link.** Compare the host (the function has already stripped `www.`) and test the path with a regular expression. Keep the pattern tight, so it only matches links that really are that kind of thing.
2. **Build the HTML.** Return `figure(kind, inner, caption)`. For something that plays in a frame, `inner` is `iframe(src, title)`, and the caption is `link('Open on the service')`, so a reader without the embed still has a way in. `iframe()` escapes the address and title you give it, and `link()` escapes the address. The words you pass to `link()` and `figure()` go in as written, so keep those as fixed text.
3. **Place it.** Put the check before any general rule that would catch the same link, such as the one for downloads at the end of `embedFor()`.
4. **Style it, if needed.** A frame with an `iframe`, a `video` or a `.play-video` button gets a 16 by 9 box from the existing styles. Anything with a different shape needs its own rule in `hackclub.css`.
5. **Add behavior, if needed.** Only if the embed needs script, add it to `media.ts`, and make it wait until the element is near the screen, as the others do.
6. **Say so.** Update the list in the comment at the top of `embeds.ts` and the [media page](/docs/write/media/), or writers won't know it exists.

Then test it. Paste the link alone on a line in a guide, run `bun run dev` and look. A frame from a new site also needs nothing in `next.config.ts`. Also try it inside a sentence, and as a `slides` or `video` front matter value if it applies.

## Rules to keep

A remote link only embeds over `https`. The function returns `undefined` for anything else, and that's on purpose. Always run attribute values through `esc()`, since they come from whatever a writer pasted. Keep `loading="lazy"` on frames, so a guide with five videos doesn't load five players. And prefer a play button that swaps in the player (the YouTube one does this) over a bare iframe, when the service allows it. A reader who never presses play never contacts the service.

## What this doesn't cover

It doesn't make a link work that the other site refuses to show in a frame. Some services block it, and then the caption link is all the reader gets. And files in `public/` are looked up on disk at build time to show their size, so a path to a file that doesn't exist still renders, only without a size. Check that the file is there.
