---
title: "Stasis: Submission guidelines"
description: "Ready to submit your project? Right this way!"
type: guide
authors:
  - name: "Hack Club"
source: "https://github.com/hackclub/stasis/blob/main/app/dashboard/help/content/submission-guidelines.mdx"
license: "No license in the source repo"
ysws: stasis
topics: ["Hardware"]
difficulty: beginner
time: "1 hour"
finish: false
imported: true
---

Ready to submit your project? Right this way!

The main thing we check for is whether or not your project is shipped. The requirements below are a bare *minimum*, not the goal - you're encouraged to go above and beyond! Add a 3D render, custom logo, and more!

## Requirements

### 1. Your project is original

If you follow guides from online or even from the guides section, that's fine! However, you need to have an original touch to the project. This is something different for every project. For the split keyboard, maybe add lights that flash different colors based on the program, etc. We WILL verify that your project is original even if you create it from some obscure guide.

### 2. Your project is actually shipped & complete

The tl;dr of what this means is:

#### YOUR PROJECT IS ACTUALLY COMPLETE:

- It has a complete CAD assembly, with all components (including electronics)
- You have firmware present, even if it's untested
- You have sanity checked your design with someone else
- (optional) you have a 3D render of your project!

#### YOUR GITHUB REPOSITORY CONTAINS ALL OF YOUR PROJECT FILES:

- a BOM, in CSV format in the root directory, WITH LINKS
- the source files for your PCB, if you have one (.kicad_pro, .kicad_sch, gerbers.zip, etc)
- **A .STEP file of your project's 3D CAD model (and ideally the source design file format as well - .f3d, .FCStd, etc)**
- ANY other files that are part of your project (firmware, libraries, references, etc)
- You have everything easily readable and organized into folders.

*If you're missing a .STEP file with all of your electronics and CAD, your project will not be approved.*

#### YOUR README.md FILE CONTAINS THE FOLLOWING:

- A short description of what your project is
- A couple sentences on *why* you made the project
- **PICTURES OF YOUR PROJECT**
- A screenshot of a full 3D model with your project
- A screenshot of your PCB, if you have one
- A wiring diagram, if you're doing any wiring that isn't on a PCB
- A BOM in table format at the end of the README

#### YOU DO NOT HAVE:

- AI Generated READMEs or Journal entries
- Stolen work from other people
- Missing firmware/software

> **Any project that includes stolen content, AI-generated READMEs or journals, or other fraudulent/dishonest material may be permanently rejected and could result in a ban from Stasis and other Hack Club programs.**

### 3. You have a quality journal

Your journal is very important for Stasis! Not only does it allow us to verify the hours you spent, it also allows for other people to look back at your project and follow its journey. Here are some important things to keep in mind while journaling:

- Try to keep each entry under 5 hours, this is not a hard requirement but your project will be more likely to be rejected
- Take into account your thoughts while making a project
- Don't just log the steps that led to your final project! You should have all of your failures and rabbit holes that didn't end up making it to the final piece.

#### MEDIA REQUIREMENTS:

- **Images are required** for every journal entry submission
- **Sessions over 7 hours require a timelapse** recording of your work session

*There is no magic bullet, but as long as you put an honest effort forward you will almost certainly be approved.*

### 4. Your project is cost optimized!

Your project's tier determines its bit allocation (1 bit = $1). **You can spend at most 50% of your earned bits on parts** — the other 50% goes toward your qualification total. Keep your BOM within that limit!

- Always get the minimum quantity of your project. We are funding your project to learn not to mass-produce things like merch. On JLCPCB for example, this means only 5 PCBs, or 2 PCBAs.
- JLCPCB Specific: Always choose parts for your PCB which allow you to use economic assembly rather than standard. Try and keep your PCB under 100x100mm if possible and choose Global Standard Direct (or Air Registered Mail if it is cheaper) shipping when you can.

> If you have all of that, you should be good to go! Go ahead and submit your project :)

### Build submissions

For build submissions you need to make sure you journal the same as during the design phase, except take photos of the project as you build instead of screenshots.

- If you change something such as CAD or firmware, that also needs to be journalled and your repo needs to be updated with new files.
- If your PCB has problems that got fixed with something like jumpers or any other form of PCB debugging, that must also be fixed and updated in the repo.
- You must include a picture of the built project at the top of your README

#### Extra cool stuff!

This isn't required but you can also make a youtube video or reddit post that showcases your project to the rest of the world. They help get the word out that "Hey I built something awesome and you should all check it out".
