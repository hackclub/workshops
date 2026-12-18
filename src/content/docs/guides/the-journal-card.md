---
title: "The Journal card"
description: "Ship your own digital blog, in your own corner of the internet! Somewhere to write about what you\u2019re building, what you\u2019re reading, or the weird bug that ate..."
type: guide
authors:
  - { name: "Crescent" }
ysws: crescent
topics: [Web]
difficulty: intermediate
time: "1 hour"
source: "https://crescent.hackclub.com/guides/journal"
---

:::caution[Crescent has ended]
Crescent has finished, so the shipping rules in this guide no longer apply to new submissions. The build steps are still a good way to learn the topic.
:::


Ship your own digital blog, in your own corner of the internet! Somewhere to write about what you’re building, what you’re reading, or the weird bug that ate your whole weekend.

## What counts

A **blog you made**, with **posts you wrote**. Write in any language, about anything you like, as long as you’re fine with strangers reading it.

The big rule on this card: **don’t AI generate your posts!** We want to hear from you. Short, rambly and full of typos is completely fine, and honestly much more fun to read.

Hosted blogs like Medium, Substack, Tumblr, WordPress.com or Wix don’t count, since there’s nothing for you to build there. Static site generators (Eleventy, Astro, Hugo, Jekyll…) are fine, but make the design your own instead of shipping somebody else’s theme with your name on it.

Already have a personal site? A blog can live inside of it! Keep in mind that only the new work counts. The [Homepage guide](https://crescent.hackclub.com/guides/homepage) has lots of ideas for the rest of a site.

## The easiest thing that counts

A home page with a list of posts, a page for each post, and something real to read when we get there. You could write all of it in plain HTML! It gets annoying by about the third post though, so let’s build a tiny generator instead.

## Getting started, step by step

You’ll write posts in Markdown, and a little script will turn them into a website. You’ll need [Node](https://nodejs.org).

**1. Set it up.** In an empty folder:

```
npm init -y
npm install marked
mkdir posts
```

[marked](https://marked.js.org) turns Markdown into HTML. That’s the only library you need!

**2. Write a post.** Save this as `posts/hello.md`, but with your own words:

```
title: Hello, internet
date: 2026-11-24

I made a blog! It only has one post so far, and you're reading it.
```

The first two lines are about the post, then there’s an empty line, and everything after that is the post itself.

**3. Read the posts.** Make a file called `build.mjs`:

```
import fs from "node:fs";
import { marked } from "marked";

function readPost(file) {
  const text = fs.readFileSync(`posts/${file}`, "utf8").replaceAll("\r\n", "\n");
  const split = text.indexOf("\n\n");
  const post = { slug: file.replace(".md", ""), html: marked.parse(text.slice(split)) };

  for (const line of text.slice(0, split).split("\n")) {
    const colon = line.indexOf(":");
    post[line.slice(0, colon).trim()] = line.slice(colon + 1).trim();
  }
  return post;
}

const posts = fs.readdirSync("posts")
  .filter((file) => file.endsWith(".md"))
  .map(readPost)
  .sort((a, b) => b.date.localeCompare(a.date));
```

Writing dates as year-month-day means sorting them like words also sorts them by time. Neat, right?

**4. Give every page a shape.** This one function wraps every page on your site, so it’s where your design goes:

```
const page = (title, body) => `<!DOCTYPE html>
<html lang="en">
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title>
<link rel="stylesheet" href="style.css">
<main>${body}</main>
</html>`;
```

**5. Write the pages out.**

```
fs.mkdirSync("site", { recursive: true });

for (const post of posts) {
  const body = `<a href="index.html">back</a><h1>${post.title}</h1><time>${post.date}</time>${post.html}`;
  fs.writeFileSync(`site/${post.slug}.html`, page(post.title, body));
}

const list = posts
  .map((post) => `<li><time>${post.date}</time> <a href="${post.slug}.html">${post.title}</a></li>`)
  .join("");
fs.writeFileSync("site/index.html", page("My blog", `<h1>My blog</h1><ul>${list}</ul>`));

if (fs.existsSync("style.css")) fs.copyFileSync("style.css", "site/style.css");
```

**6. Build it!**

```
node build.mjs
```

Open `site/index.html`, and there’s your blog. Make a `style.css` next to `build.mjs`, build again, and it won’t look like 1993 anymore. (Unless you want it to.)

**7. Now make it somewhere people want to hang out.** You’ve just written your own static site generator, so it can do anything you like. This is where the project really starts!

- What would your blog look like as an actual notebook? A terminal? A train timetable?
- Could posts have moods, stickers, or a song that goes with them?
- Could readers leave something behind?

## What to write about

Staring at an empty page is the hardest part. Try one of these:

- How you built something, especially the parts that went wrong.
- Something you learned this week that you’d have loved to know last week.
- A tiny review of a game, a book, a snack or a bus route.
- A page for things you like, with no explanation needed.

You don’t need to sound clever! Write it like you’d tell it to a friend. A few real posts are much better than ten you rushed, so have a couple up before you ship.

## Going further

- **RSS.** A feed lets people follow your blog without any social media. It’s one XML file that your script can write along with everything else, and [the W3C validator](https://validator.w3.org/feed/) tells you if you got it right.
- **Tags, search and an archive.** For search, [Pagefind](https://pagefind.app) works on static sites, or you can write your own!
- **Comments or a guestbook.** A great excuse to make a small backend. Do think about spam before the spammers do…
- **Dark mode**, code highlighting, footnotes, reading times, little margin notes.
- **Friends.** Link to other people’s blogs, join a webring, make an [88x31 button](https://cyber.dabamos.de/88x31/). The [IndieWeb](https://indieweb.org) folks have been at this for years and are full of ideas.

## Staying safe

Anyone can read your blog, including people you’ve never met. You don’t need your full name, your school, your city or your face on there, and a nickname works great. Ask your friends before you write about them, too!

## Before you ship

There’s a few things every project needs before we can approve it:

- **It works.** It doesn’t have to be finished, but the main thing it does should actually work.
- **All of your code is public**, on GitHub or somewhere like it.
- **Anyone can try it**, even someone who doesn’t code, in under two minutes of setup.
- **Someone else could rebuild it** from your repo and README.

For a blog, that means **a public link that stays up**, with no login in front of it. GitHub Pages, Vercel, Netlify, Cloudflare Pages, Neocities and Nest are all great. Keep the code for your site in the repo, not just the pages it built.

## Shipping one

- **Demo**: the link to your live blog, with real posts on it.
- **Screenshot**: your home page or your favourite post.
- **README**: how your blog works, how you add a new post, and the bit of the design you’re proudest of. Write this one yourself too!

## On this page

- [What counts](#what-counts)
- [The easiest thing that counts](#the-easiest-thing-that-counts)
- [Getting started, step by step](#getting-started-step-by-step)
- [What to write about](#what-to-write-about)
- [Going further](#going-further)
- [Staying safe](#staying-safe)
- [Before you ship](#before-you-ship)
- [Shipping one](#shipping-one)

---

*First published on [crescent.hackclub.com](https://crescent.hackclub.com/guides/journal). Moved here with small layout changes.*
