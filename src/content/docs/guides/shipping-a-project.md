---
title: "Shipping a project"
description: "Explore Treasure Island and find prizes!"
type: guide
authors:
  - { name: "Voyage" }
ysws: voyage
topics: [Programs]
difficulty: beginner
time: "15 minutes"
source: "https://voyage.hackclub.com/guides/shipping-a-project"
---

[Skip to content](#main)

![](https://voyage.hackclub-assets.com/9gwi2xg1yaj1feal0snjxmeu0d7p)

[Guides](https://voyage.hackclub.com/guides) · [Building](https://voyage.hackclub.com/guides#building) · updated 17 Dec 2026

Finished with your project? It's time to ship it! A shipped project is a public project that's ready to be experienced by anybody online (such as a website, Youtube video, or itch.io link). This guide will walk you through the required fields so your project doesn't get prematurely rejected for minor fixes!

## What makes a good ship?

A good shipped project is one you're proud to show the world! They're original (have their own twist), easy/fun to experience, and are technical (effort was put into making the project).

All projects shipped to Voyage are required to have...

- A playable URL
- A repository link
- A linked Hackatime project (Lapse recordings can't replace it)
- At least 3 hours of time recorded

If you're excited to show your project to your friends and family, it's probably a good shipped project!

## Playable URL

The playable (demo) URL is the link where people can interact with your project online! The project demo link depends on what kind of project you've built:

- **Websites** should have a public, live URL hosted on a free hosting service (Vercel, Github pages, Cloudflare..) or your own domain. Please don't use Streamlit or Render!
- **Extensions** can link to either a Google or Firefox web store link or a Github release with a .zip and installation instructions in the README.
- **Desktop apps** should link to an itch.io page or a Github release with an executable binary (like an exe file or AppImage).
- **Mobile apps** should link to an Apple Store or Play Store page or a Github release containing a signed APK.
- **Terminal apps** should link to a package manager page (like PyPI, crates, or npm) or a Github release with an executable binary.
- A **Hardware project's** demo URL can either be a public Youtube/Vimeo video or and Onshape link. In your README.md, include photos, a video walkthrough. Only hardware projects can submit a Youtube/Vimeo videos as their playable URL! ### Making a Github Pages website First, go to your project's Github repository and click the "Settings" button in the top panel. ![](https://voyage.hackclub-assets.com/l9u525d67p2gwftl87p50o31iobf) Navigate to the "Pages" tab and select your branch (usually, this is the 'main', 'origin', or 'master' branch).![](https://voyage.hackclub-assets.com/m1gfgxo3pg8le4ca0po9wcga7w9n) Click the save button to enable Github pages on your website! ![](https://voyage.hackclub-assets.com/utgm6obp2dv8b1wbtk8ndvuwqsdh) Github Pages has been enabled! Github will automatically create live 'deployments' of your website each time you update the 'main' branch. Your first deployment can be found in the "Deployments" tab. ![](https://voyage.hackclub-assets.com/prrwuz1pmgqi4p1atvhj79ijvxd5) Congrats on making your first Github Pages deployment! ![](https://voyage.hackclub-assets.com/owxjpyn1p3xaeueab8cv04eoay03) ### Making a Github release First, go to your project's Github repository and click the "Releases" button to make a new release. ![](https://voyage.hackclub-assets.com/as8q58563j2c81xs1gda4a9stdvw)

![](https://voyage.hackclub-assets.com/avo26gvtje5hau2ltzu5dwf0fk7j)There are a few fields you'll need to fill out before you can publish your Github release:

The first requirement is the tag- it's like the 'version' number of your release. Create a tag by clicking the "Tag: Select tag" button, then the "Create new tag" button.![](https://voyage.hackclub-assets.com/buij61zlohdds7yqzsutx7tg89yk) By convention, the first public shipped release is usually 1.0.0. Major updates increment the first number by one (ie. 2.0.0), semi-major updates increment the second number (ie. 1.1.0), and small changes like bug fixes increment the third number (ie. 1.0.1). ![](https://voyage.hackclub-assets.com/cts8gqqy2gn8jypqdqxpccwoq8ad)

The second and third requirement is the release title (which usually has the same name as the tag) and the release description. In the release description, add instructions on how to install your software, and (if applicable) any changes from previous releases.

The final requirement are your release's executable files, so users can download and use your software. You need to provide isntall files for at least one of the major operating systems: Windows (.exe), MacOS (.pkg), Linux (.AppImage, .rpm, etc), Android (.apk), or iOS (.ipa).

Once you've filled out all the fields, click the green "Publish release" button. Congrats, you've just made your first Github release! ![](https://voyage.hackclub-assets.com/1bh7kfz6ry60dbohlu6vg495d3do)

## The repository URL

The repository (aka code) URL is a link to a public Github repository containing all of your project's working files, like code, CAD files, and assets. Your code URL should...

- be public/open-source (have all the files needed to recreate the project),
- have a well-written README file,
- be well-organized (so that reviewers know where to look),
- have many descriptive commits over time (please don't upload all your files in one commit!)

If you made a hardware project, click [here](https://voyage.hackclub.com/guides/hardware-projects) for an extended guide on how to ship it!

### The README file

The README file is an overview that describes what your project is, what it does, and, how to set it up! It's also the first impression of your project that reviewers and developers see. In your README, you should have:

- Your project's name and a short description of what it does, its features, etc
- A screenshot, gif, or video of your project working.
- A link to your playable URL
- Installation guide (How do I set it up on my computer?)
- (optional) Instructions for local development (How do I set up my computer to edit the code?)
- Credits (like links to tutorials you follow, assets you used, and any tools like AI!)

### What's not allowed

Here are some common examples of projects that have been submitted before that are not allowed:

- Exact clones of tutorials with none/minor changes
- Exact clones of templates with none/minor changes
- E-commerce sites that aren't actually hooked up to payment and 'sell' things that don't exist
- Sites for businesses that don't exist Your project should do what it says it does. ## Reshipping You don't have to ship your project only once! Reshipping allows you to incrementally update your project with new changes. To reship a project, open your project's page, click the "Reship" button, and fill out the "What's new since your last ship?" popup question. The popup also asks whether you used a tutorial, and you have to answer it. Reshipped projects have a lower priority in the review queue- check for any errors before you ship your project!

If your project was previously submitted to other Hack Club programs, include a note on your submission! We'll only count the time you tracked for Voyage.

![](https://voyage.hackclub.com/logo-480.webp)

---

*First published on [voyage.hackclub.com](https://voyage.hackclub.com/guides/shipping-a-project). Moved here with small layout changes.*
