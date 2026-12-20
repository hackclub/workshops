---
title: Update a guide
description: How to fix or update a guide that's already here, in a pull request that's quick to review.
---

You're following a guide, and step 4 tells you to click a button that doesn't exist anymore. Tools change, and links die. Fixing it takes a few minutes, and every update pull request uses the same short format, so a reviewer can check it quickly.

## The format

One guide and one kind of change per pull request. A typo fix and a rewrite of step 5 are two pull requests.

Title it `Update <guide file name>: <what you changed>`, like `Update blink: use the new Arduino IDE screenshots`. For the body, use the [update template](https://github.com/fazin-ahamed/hackclub-guides/blob/main/.github/PULL_REQUEST_TEMPLATE/update-guide.md). It asks which guide, what changed, why, and how you checked.

In the front matter, set `last_checked` to today's date and add yourself to `credits` with what you did. Leave `authors` and `source` alone. They credit the people who wrote the guide first.

## Quick fix in your browser

This suits a typo, a broken link or one wrong line.

1. On the guide, press **Edit** under the title. GitHub opens the file and makes you a copy (a fork).
2. Make the change. Set `last_checked:` near the top to today's date, like `last_checked: 2026-12-20`. If the guide has no such line, add one right above the closing `---`.
3. Press **Commit changes**, then **Propose changes**.
4. On the next page, paste the [update template](https://github.com/fazin-ahamed/hackclub-guides/blob/main/.github/PULL_REQUEST_TEMPLATE/update-guide.md) into the description, fill it in, give the pull request a title in the format above and press **Create pull request**.

## Bigger change on your computer

Use this when you need to run the guide's code, add pictures or rewrite steps.

1. Fork [the repo](https://github.com/fazin-ahamed/hackclub-guides), clone your fork and run `npm install` once.
2. Make a branch, like `git switch -c update-blink`.
3. Run the update script with the guide's file name, without `.md`:

   ```sh
   npm run update-guide -- blink --name "Your Name" --for "updating it for Arduino IDE 2" --github your-username
   ```

   It sets `last_checked` to today, adds you to `credits` and prints a link for the pull request. Leave out `--name` and `--for` if you only want the date changed. To add pictures too, see [On your computer](#on-your-computer) below.
4. Make your change and check it with `npm run dev`, at `http://localhost:4321/guides/blink/`.
5. Commit and push, then open the link the script printed, filling in your username and branch name. It opens a pull request with the update template already in the description.

## Add pictures

Every picture needs alt text, which says what it shows for people who can't see it, and has to be under 8 MB. The build checks both for everything your pull request changes, and it tells you the line when something's wrong.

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
npm run update-guide -- blink --image ~/Desktop/wiring.jpg --alt "the LED wired to pin 13"
```

Repeat `--image` and `--alt` for more pictures. The files go in a folder named after the guide, `src/content/docs/guides/blink/`. After the pull request is merged, they move to the Hack Club CDN by themselves.

Run `npm run check-pictures` before you push to check every picture.

## Guides written for Replit

Some guides start with a note under the title:

```md
:::note[Replit]
This guide uses Replit, and we are looking for people who would like to redo it for another platform.
:::
```

It means the guide was built around Replit, which has changed a lot since, and nobody has redone it yet. Most of them also have a second note saying the steps work in any editor, such as [vscode.dev](https://vscode.dev) or [CodeSandbox](https://codesandbox.io), though some screens look different.

To redo one, pick a platform and follow the guide on it from the first step, rewriting each step and screenshot to match what you actually see. When it works, delete the Replit note (and the second note, if it's there) and send it as an update pull request in the format above. Say in the description which platform you used.

Writing a new guide that depends on Replit? Add the same note as the first thing under the front matter. On a phone, notes at the top of a guide fold into a single line the reader can open, so they won't push the guide off the first screen.

## What this doesn't cover

An update keeps the guide doing the same thing. If your change would make the reader end up with something different, it's a new guide, and [Write a guide](/docs/write/) is the path for it. A reviewer also can't check every step on every setup, so say in the description what you ran it on.

## Can't fix it?

You don't have to. [Tell us what's wrong](https://github.com/fazin-ahamed/hackclub-guides/issues/new?template=guide-update.yml), or press **Report a problem** on the guide, which fills in the guide's address for you. You can drag screenshots into its **Pictures** box, and someone else can pick it up.

:::tip[Adding a whole new guide?]
That's a different path, with its own template and script. Start at [Write a guide](/docs/write/).
:::
