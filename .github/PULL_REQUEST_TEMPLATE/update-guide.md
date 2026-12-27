<!--
Updating a guide that's already here? This is the template for you.
Title your pull request like this:  Update <guide file name>: <what you changed>
For example:                        Update blink: use the new Arduino IDE screenshots
One guide and one kind of change per pull request, so it's quick to review.
Full steps: https://workshops.hackclub.com/docs/write/update/
-->

## Guide

<!-- The guide's address, like https://workshops.hackclub.com/guides/blink/ -->

## What changed

<!-- Tick what applies and delete the rest. -->

- [ ] Fixed a step that no longer works
- [ ] Updated for a newer version of a tool, library or website
- [ ] Fixed a typo, a broken link or a broken picture
- [ ] Added a step, a tip or a picture
- [ ] Something else:

## Why

<!-- One or two lines. What was wrong or out of date, and how you know. A link to the release notes or an error message helps. -->

## Pictures

<!--
Adding or changing a picture? Either way works:
- In your browser: drag the picture into this box. GitHub uploads it and writes a line like
  ![image](https://github.com/user-attachments/assets/...) here. Copy that line into the guide where the picture goes,
  and put what it shows inside the [ ]. Leave it here too, so reviewers can see it.
- On your computer: bun run update-guide <guide> --image <file> --alt "what it shows"
  copies it next to the guide, makes it smaller and prints the line to paste.
Keep each picture under 8 MB. The build checks every picture in your change.
After merge, both kinds move to the Hack Club CDN by themselves.
No pictures? Delete this section.
-->

## How I checked it

<!-- What you did to make sure it works now, like "followed steps 3 to 6 on a fresh project with Node 24". -->

## Checklist

- [ ] The guide renders with `bun run dev` (open it at `http://localhost:4321/guides/<file-name>/`)
- [ ] `last_checked` is today's date (`bun run update-guide <file-name>` sets it for you)
- [ ] I added myself to `credits` with what I did, like `- { name: "Your Name", for: "updating it for Arduino IDE 2", url: "https://github.com/you" }`, and left the original `authors` and `source` as they were
- [ ] New or changed pictures have alt text that says what they show, and each is under 8 MB
- [ ] This pull request changes one guide
