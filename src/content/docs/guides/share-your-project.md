---
title: "Share Your Project So People Notice"
description: "Polish your repository, write a technical post and launch on Reddit and Hacker News."
type: guide
authors:
  - { name: "Kai Pereira" }
source: "https://share.hackclub.com/docs"
topics: ["Tools"]
category: "Other"
languages: []
difficulty: beginner
time: "20 minutes"
finish: false
imported: true
changed: improved
---

Sharing your projects on platforms like Reddit, Hacker News, and creating a refined GitHub repository is a really hard skill. Your first ship might not be perfect, but you'll learn a TON from doing it.

There are lots of reasons that we ship projects. You feel motivated when your project picks up traction, you get lots of really valuable feedback, you get cool opportunities, and so much more.

First let's look at some examples of well shipped projects on various platforms:

- [Cyao's Icepi Zero (HN)](https://news.ycombinator.com/item?id=44115853)
- [My 3D printer motherboard (Reddit)](https://www.reddit.com/r/3Dprinting/comments/1p9ubtu/i_designed_my_own_3d_printer_motherboard/)
- [Alex's biblically accurate keyboard (Reddit)](https://www.reddit.com/r/MechanicalKeyboards/comments/1mf0fmm/the_biblically_accurate_keyboard/)

These shipped projects all share a couple things in common:

- They have a refined GitHub repository that includes everything people want to know about your project and how to build it
- They shared a brief/moderate technical writeup of how they designed and built their projects
- They're high quality with lots of thought put in and have many really important small details

## Part 1 - Making a high quality GitHub repository

Open your repository as if you've never seen it before. Can you tell what the project does and how to try it?

The first thing is to start off your README with a big photo of your actual, real life project. You don't need a professional camera or anything like that, but just take it in some decent lighting with a phone and a decent backdrop.

You'll also want to make sure that your README and folder structure is well organized and professional looking. I personally like to organize my READMEs like this.

- Project name with a nice and large photo with a short summary
- Key features and how to try them
- PCB/CAD design from your editor (for example KiCad or Fusion), renders work well too
- Bill of materials if you want, keep it short though
- Licenses/contact/credits at the bottom

Try to keep all your images to the same aspect ratio/size so that they fill your README nicely. Keep the README short enough to skim. Here's some nice community made GitHub repositories:

- [Nathan's custom hotplate](https://github.com/notaroomba/ember) try to keep it a bit shorter, but the format is lovely!
- [DoNotDelta RAHHH](https://github.com/programmerturtle/donotdelta)
- [stm32pe midi controller](https://github.com/udu3324/stm32pe-midi)

At the end of the day, my biggest tips are to keep it moderately short, explain the technical choices, have nice images with the same aspect ratio and keep your repo structure clean :D

## Part 2 - Creating a High Quality/Technical Writeup

Nearly any project you're going to share with the world should have a writeup that details the creation of your project.

Depending on the complexity and where you post your project, your writeup can be short like [the biblically accurate keyboard](https://www.reddit.com/r/MechanicalKeyboards/comments/1mf0fmm/the_biblically_accurate_keyboard/) or longer for more technical projects, especially in more technical communities like Hacker News!

So let's look at the key details of what makes a good technical writeup. Like I said, writeups should change depending on what community you post in. Try not to overthink it, but just keep that in mind!

On Hacker News, or more technical communities, you should go in-depth about the technicalities but on less-technical/more casual places like Reddit, you want to tailor your writeup more to the community you're posting in.

So if you're posting in r/embedded, you can write more technically about a project, while in r/mechanicalkeyboards, you can write less about say the PCB, and more about the specific switches, keycaps, etc.

So how should we lay out a simple writeup? Here's one way to do it.

- Start with why you decided to create it
- Then do a short summary of the project you actually created, I prefer to talk about my projects pretty technically
- Talk a little bit about what you learned making it
- Next, talk about what you're using it or are going to use it for
- Finally make sure you link your GitHub repository and maybe talk about something you want to make next or future plans

I find my favorite writeups on Hacker News, so if you want any inspiration, feel free to look at [other projects](https://news.ycombinator.com/show) on there, or a couple of the writeups that the communities made:

- [My 3D printer motherboard HN post](https://news.ycombinator.com/item?id=46174949)
- [Max's Tiny4fsk HN writeup](https://news.ycombinator.com/item?id=44734983)
- [Cyao's Icepi SBC writeup](https://news.ycombinator.com/item?id=46376006)

My biggest tip is to constantly re-read what you've written until you think you're done. It'll help you catch mistakes, improve clarity, and will give your post a higher chance of succeeding.

## Part 3 - Time to ship >:)

Now you finally have a high quality project ready to ship. Here's a couple tips I've learned while shipping that you'll probably appreciate!

My two favorite places are Reddit and Hacker News. Pick a community that’s interested in what you built. For [Show HN](https://news.ycombinator.com/showhn.html), link to something people can try. If it's hardware, a video or a detailed build log can show how it works.

For Reddit, check the community rules on project posts and self-promotion. Here are a few places I'd look.

- r/embedded and r/electronics for electronics and PCB technical projects
- r/3Dprinting for strongly 3D printer related projects
- r/MechanicalKeyboards for macropads and keyboards
- Niche subreddits if you have a project related to something really specific like aviation

Before you post, open the link in a private window. Can a stranger see the project, find the instructions and try it without access to your account? Check that screenshots don't show private messages or keys.

Post when you have time to reply. Some of my favorite conversations have been with engineers and other makers who noticed a detail I’d been working on for ages! End your writeup with one specific question you’d love feedback on. If a couple people get stuck on the same step, that's a great thing to fix in the README.
