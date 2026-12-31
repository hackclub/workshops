---
title: Update a guide
description: How to fix or update a guide that's already here, in a pull request that's quick to review.
---

You're following a guide, and step 4 tells you to click a button that doesn't exist anymore. Tools change, and links die. Fixing it takes a few minutes, and every update pull request uses the same short format, so a reviewer can check it quickly.

## The format

One guide and one kind of change per pull request. A typo fix and a rewrite of step 5 are two pull requests.

Title it `Update <guide file name>: <what you changed>`, like `Update blink: use the new Arduino IDE screenshots`. For the body, use the [update template](https://github.com/hackclub/workshops/blob/main/.github/PULL_REQUEST_TEMPLATE/update-guide.md). It asks which guide, what changed, why, and how you checked.

In the front matter, add yourself to `credits` with what you did. Set `last_checked` to today only if you followed the entire guide and got the promised result. If you fixed or added steps in someone else's guide, set `changed: improved`, or `changed: rewritten` when most of the text is new. Leave `authors` and `source` alone. They credit the people who wrote the guide first.

## Quick fix in your browser

This suits a typo, a broken link or one wrong line.

1. On the guide, press **Edit** under the title. GitHub opens the file and makes you a copy (a fork).
2. Make the change. For a partial check, leave the date alone and describe the steps you tested in the pull request.
3. Press **Commit changes**, then **Propose changes**.
4. On the next page, paste the [update template](https://github.com/hackclub/workshops/blob/main/.github/PULL_REQUEST_TEMPLATE/update-guide.md) into the description, fill it in, give the pull request a title in the format above and press **Create pull request**.

## Bigger change on your computer

Use this when you need to run the guide's code, add pictures or rewrite steps.

1. Fork [the repo](https://github.com/hackclub/workshops), clone your fork and run `bun install` once.
2. Make a branch, like `git switch -c update-blink`.
3. Run the update script with the guide's file name, without `.md`:

   ```sh
   bun run update-guide blink --name "Your Name" --for "updating it for Arduino IDE 2" --github your-username
   ```

   This adds you to `credits` and prints a link for the pull request. After a full check, include `--checked` to record today’s date, or run `bun run update-guide blink` to update just the date. To add pictures too, see [On your computer](#on-your-computer) below.
4. Make your change and check it with `bun run dev`, at `http://localhost:4321/guides/blink/`.
5. Commit and push, then open the link the script printed, filling in your username and branch name. It opens a pull request with the update template already in the description.

## Add pictures

Every picture needs alt text, which says what it shows for people who can't see it, and has to be under 8 MB. A check on your pull request looks at every picture you change and names the line when something's wrong: a file that's too big fails it, and missing alt text gets a warning.

### In your browser

GitHub hosts any picture you drag into a pull request, so nothing has to go in the repo.

1. Open your pull request first (see [Quick fix](#quick-fix-in-your-browser)), even if the text change is small.
2. Drag the picture into the pull request description, under **Pictures**. GitHub uploads it and writes a line like `![image](https://github.com/user-attachments/assets/...)`.
3. Copy that line. On the pull request, open **Files changed**, press **...** on the guide's file, then **Edit file**.
4. Paste the line where the picture goes, and put what it shows inside the `[ ]`, like `![the LED wired to pin 13](https://github.com/user-attachments/assets/...)`.
5. Press **Commit changes**. It goes into the same pull request.

That's all. Once the pull request is merged, the picture is copied to the Hack Club CDN and the link in the guide is changed to the CDN copy, with nothing for you to do.

### On your computer

The update script copies the picture next to the guide, shrinks a big photo and prints the line to paste:

```sh
bun run update-guide blink --image ~/Desktop/wiring.jpg --alt "the LED wired to pin 13"
```

Repeat `--image` and `--alt` for more pictures. The files go in a folder named after the guide, `src/content/docs/guides/blink/`. After the pull request is merged, they move to the Hack Club CDN by themselves.

Run `bun run check-pictures` before you push to check every picture.

## Guides that depend on a service

A guide stops working when the website it depends on closes or changes. It happened to every workshop written for Replit and Glitch, and all of them had to be redone.

So when you update a guide, check each service it names. Can the reader still sign up for free, and do the screens still match? If not, move the guide to something that lasts: files on the reader's own computer, or an editor that runs in the browser, such as [vscode.dev](https://vscode.dev). Follow your version from the first step before you send it, and say in the description what you ran it on.

If a service has closed and nothing can replace it, say so at the top of the guide:

```md
:::caution[This service has closed]
The last part of this guide used Example Host, which closed in 2026. Everything up to "Put it online" still works.
:::
```

## What this doesn't cover

An update keeps the guide doing the same thing. If your change would make the reader end up with something different, it's a new guide, and [Write a guide](/docs/write/) is the path for it. A reviewer also can't check every step on every setup, so say in the description what you ran it on.

## Can't fix it?

You don't have to. [Tell us what's wrong](https://github.com/hackclub/workshops/issues/new?template=guide-update.yml), or press **Report a problem** on the guide, which fills in the guide's address for you. You can drag screenshots into its **Pictures** box, and someone else can pick it up.

:::tip[Adding a whole new guide?]
That's a different path, with its own template and script. Start at [Write a guide](/docs/write/).
:::
