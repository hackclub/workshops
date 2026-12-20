---
title: Update a guide
description: How to fix or update a guide that's already here, in a pull request that's quick to review.
---

Tools change, links die and steps stop working. If you find one, you can fix it in a few minutes. Every update pull request uses the same short format, so reviewers can check it fast.

## The format

- **One guide, one kind of change.** A typo fix and a rewrite of step 5 are two pull requests.
- **Title:** `Update <guide file name>: <what you changed>`, like `Update blink: use the new Arduino IDE screenshots`.
- **Body:** the [update template](https://github.com/fazin-ahamed/hackclub-guides/blob/main/.github/PULL_REQUEST_TEMPLATE/update-guide.md). It asks which guide, what changed, why and how you checked it.
- **Front matter:** `last_checked` is today's date, and you're in `credits` with what you did. Leave `authors` and `source` as they are, because they credit the people who wrote it first.

## Quick fix in your browser

Best for a typo, a broken link or one wrong line.

1. On the guide, press **Edit** under the title. GitHub opens the file and makes a copy (a fork) for you.
2. Make the change. Set `last_checked:` near the top to today's date, like `last_checked: 2026-12-20`. If the guide has none, add that line just above the closing `---`.
3. Press **Commit changes**, then **Propose changes**.
4. On the next page, paste the [update template](https://github.com/fazin-ahamed/hackclub-guides/blob/main/.github/PULL_REQUEST_TEMPLATE/update-guide.md) into the description, fill it in, give it a title in the format above and press **Create pull request**.

## Bigger change on your computer

Best when you need to run the guide's code, add pictures or rewrite steps.

1. Fork [the repo](https://github.com/fazin-ahamed/hackclub-guides), clone your fork and run `npm install` once.
2. Make a branch, like `git switch -c update-blink`.
3. Run the update script with the guide's file name (without `.md`):

   ```sh
   npm run update-guide -- blink --name "Your Name" --for "updating it for Arduino IDE 2" --github your-username
   ```

   It sets `last_checked` to today, adds you to `credits` and prints the link for the pull request. Leave out `--name` and `--for` if you only want the date. To add pictures too, see [below](#on-your-computer).
4. Make your change, then check it with `npm run dev` at `http://localhost:4321/guides/blink/`.
5. Commit, push, and open the link the script printed (put in your username and branch name). It opens a pull request with the update template already in the description.

## Add pictures

Every picture needs alt text (what it shows, for people who can't see it) and has to be under 8 MB. The build checks both for everything your pull request changes, and says on which line if something's wrong.

### In your browser

GitHub hosts any picture you drag into a pull request, so you don't need to put files in the repo.

1. Open your pull request first (see [Quick fix](#quick-fix-in-your-browser)), even if the text change is small.
2. Drag the picture into the pull request's description, under **Pictures**. GitHub uploads it and writes a line like `![image](https://github.com/user-attachments/assets/...)`.
3. Copy that line. On the pull request, open **Files changed**, press **...** on the guide's file, then **Edit file**.
4. Paste the line where the picture goes and put what it shows inside the `[ ]`, like `![the LED wired to pin 13](https://github.com/user-attachments/assets/...)`.
5. Press **Commit changes**. It goes into the same pull request.

### On your computer

The update script copies the picture next to the guide, makes a big photo smaller and prints the line to paste:

```sh
npm run update-guide -- blink --image ~/Desktop/wiring.jpg --alt "the LED wired to pin 13"
```

Repeat `--image` and `--alt` for more pictures. The files go in a folder named after the guide (`src/content/docs/guides/blink/`). After the pull request is merged, they move to the Hack Club CDN by themselves.

Run `npm run check-pictures` to check every picture before you push.

## Can't fix it yourself?

[Tell us what's wrong](https://github.com/fazin-ahamed/hackclub-guides/issues/new?template=guide-update.yml) instead, or press **Report a problem** on the guide, which fills in the guide's address for you. You can drag screenshots into its **Pictures** box. Someone else can pick it up.

:::tip[Adding a whole new guide?]
That's a different path, with its own template and script. Start at [Write a guide](/docs/write/).
:::
