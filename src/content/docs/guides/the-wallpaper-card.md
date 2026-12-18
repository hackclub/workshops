---
title: "The Wallpaper card"
description: "Use code to make your own next wallpaper! It could be art made out of pure maths, tonight\u2019s sky, a map of your town, real photos from space\u2026 as long as your..."
type: guide
authors:
  - { name: "Crescent" }
ysws: crescent
topics: [Web]
difficulty: intermediate
time: "1 hour"
source: "https://crescent.hackclub.com/guides/wallpaper"
---

:::caution[Crescent has ended]
Crescent has finished, so the shipping rules in this guide no longer apply to new submissions. The build steps are still a good way to learn the topic.
:::


Use code to make your own next wallpaper! It could be art made out of pure maths, tonight’s sky, a map of your town, real photos from space… as long as your code is the one making the picture.

## What counts

A program that **generates a nice image dynamically**. Run it twice and you can get two different wallpapers: a new seed, a new day, a different input, the weather outside.

Using an API is totally fine! Just do something with what you get back. Grabbing a photo from NASA and drawing the moon phase, your calendar or a colour palette made out of that photo on top of it is cool. Downloading it and calling it a day isn’t much of a project…

**AI image generators don’t count**, so leave Stable Diffusion, Midjourney and friends out of this one. Drawing the picture by hand doesn’t count either (sorry artists, we love you), though you can totally make the pieces by hand and let your code put them together.

Wallpapers that move are welcome too! So are phone ones, and weird ultrawide monitors.

## The easiest thing that counts

A script that picks a few colours, draws some shapes with them, and saves a PNG that’s as big as your screen. Let’s make one with mountains.

## Getting started, step by step

You’ll need Python and Pillow (`pip install pillow`).

**1. Start with a seed.** A seed is a number that decides everything random in your picture. Keep track of it, and you can always get your favourite one back!

```
import math
import random
import sys
from PIL import Image, ImageDraw

WIDTH, HEIGHT = 2560, 1440

seed = int(sys.argv[1]) if len(sys.argv) > 1 else random.randrange(1_000_000)
rng = random.Random(seed)
print("seed:", seed)
```

**2. Pick colours that go together.** Completely random colours nearly always look bad. Instead, pick one **hue** and build the rest around it. Pillow understands `hsl()` colours, which makes this really easy:

```
hue = rng.randrange(360)

def colour(hue_shift, saturation, lightness):
    return f"hsl({(hue + hue_shift) % 360}, {saturation}%, {lightness}%)"
```

**3. Paint the sky.** One line at a time, from light to a bit darker:

```
image = Image.new("RGB", (WIDTH, HEIGHT))
draw = ImageDraw.Draw(image)

for y in range(HEIGHT):
    t = y / HEIGHT
    draw.line([(0, y), (WIDTH, y)], fill=colour(40 * t, 70, 88 - 30 * t))
```

**4. Hang up a sun.**

```
sun_x = rng.randrange(WIDTH // 5, WIDTH * 4 // 5)
sun_y = rng.randrange(HEIGHT // 6, HEIGHT // 2)
r = rng.randrange(80, 200)
draw.ellipse([sun_x - r, sun_y - r, sun_x + r, sun_y + r], fill=colour(20, 90, 94))
```

**5. Add mountains.** A few sine waves of different sizes added together make a really convincing ridge. Draw the far ones first, pale and high up, and make them darker as they get closer:

```
LAYERS = 6

for layer in range(LAYERS):
    t = layer / (LAYERS - 1)
    base = HEIGHT * (0.5 + 0.4 * t)
    waves = [
        (rng.uniform(20, 90) / (i + 1), rng.uniform(1, 3) * (i + 1), rng.uniform(0, math.tau))
        for i in range(5)
    ]

    ridge = []
    for x in range(0, WIDTH + 8, 8):
        height = sum(size * math.sin(x / WIDTH * math.tau * speed + shift)
                     for size, speed, shift in waves)
        ridge.append((x, base + height))

    draw.polygon(ridge + [(WIDTH, HEIGHT), (0, HEIGHT)], fill=colour(40, 45, 62 - 48 * t))
```

Far away things looking paler is called **atmospheric perspective**, and painters have been using it for centuries.

**6. Save it.**

```
image.save(f"wallpaper-{seed}.png")
```

Run it a bunch of times and see which ones you like!

**7. Now throw my mountains away.** They were a warm-up, so please don’t ship them as they are! Keep the seed, the palette and the saving, and draw something that’s yours:

- What do you want to look at every single day?
- What could the picture know? The time, the weather, the song you’re listening to…
- Could someone type in their name and get a wallpaper nobody else has?

## Ideas to steal

- **Flow fields.** Thousands of little lines following an invisible wind. [Tyler Hobbs’ essay](https://www.tylerxhobbs.com/words/flow-fields) explains them beautifully.
- **Space.** [NASA’s APIs](https://api.nasa.gov) are free, and the Astronomy Picture of the Day is the easiest one to start with. Some days it’s a video, so check `media_type` before you try to open it!
- **The sky right now.** The stars above your house at this very minute. [Skyfield](https://rhodesmill.org/skyfield/) knows where all of them are.
- **Maps.** Draw your city’s streets from [OpenStreetMap](https://www.openstreetmap.org) data. Please credit them, and maybe don’t centre it on your own front door.
- **Weather.** [Open-Meteo](https://open-meteo.com) doesn’t need an API key, so your wallpaper can be rainy when it’s rainy.
- **Your own year.** Every commit you made, or every song you listened to, as one big picture.
- **Circle packing, Voronoi diagrams, Truchet tiles.** Look any of them up and lose an afternoon!
- **A shader.** The [Shader guide](https://crescent.hackclub.com/guides/shader) has you covered, just render one frame and save it.

## Making it nice

The requirement says *nice*, so spend some of your time on this bit!

- **Steal a palette.** [Lospec](https://lospec.com/palette-list) has thousands of them.
- **Leave some quiet space.** Icons and windows have to sit on top of it.
- **Draw it big, then shrink it.** Render at twice the size and use `image.resize((WIDTH, HEIGHT), Image.LANCZOS)`, and all the jagged edges go away.
- **Add a little grain.** A tiny bit of noise stops gradients from showing stripes.
- **Make fifty and look at them all.** Find the ugly ones, and fix whatever made them ugly.

## Going further

- **Set it for real.** On Windows, look up `SystemParametersInfoW`. On macOS, you can ask System Events through `osascript`. On GNOME, it’s `gsettings set org.gnome.desktop.background picture-uri`.
- **A new one every morning**, with Task Scheduler, launchd or cron.
- **Every screen.** Ask for the width and height, and make your picture work tall and wide instead of only stretching it.
- **A website.** Do it with `<canvas>`, with a big “another one!” button and a download link. Put the seed in the address so people can share the ones they love.

## Before you ship

There’s a few things every project needs before we can approve it:

- **It works.** It doesn’t have to be finished, but the main thing it does should actually work.
- **All of your code is public**, on GitHub or somewhere like it.
- **Anyone can try it**, even someone who doesn’t code, in under two minutes of setup.
- **Someone else could rebuild it** from your repo and README.

What that looks like depends on where your wallpaper lives:

- **On the web**: a public link that stays up, where we can press a button and get a wallpaper. GitHub Pages and Vercel are great. Please don’t use Streamlit, and don’t put it behind a login either!
- **As a command line tool**: publish it as a package (on PyPI, crates.io, npm…) or as a download people can run straight away.
- **As a desktop app**: a GitHub release with something people can download and run (an `.exe`, a `.dmg`, an `.AppImage`…). The source code on its own isn’t enough.

If you use an API that needs a key, keep yours out of the repo, and make sure we can try the project without signing up for anything.

## Shipping one

- **Demo**: somewhere we can make our own wallpaper. If we end up actually using it, you win.
- **Screenshot**: your favourite one! Full size, please.
- **README**: how the picture gets made, a few different results next to each other with their seeds, and credits for any data, photos or palettes you used.

## On this page

- [What counts](#what-counts)
- [The easiest thing that counts](#the-easiest-thing-that-counts)
- [Getting started, step by step](#getting-started-step-by-step)
- [Ideas to steal](#ideas-to-steal)
- [Making it nice](#making-it-nice)
- [Going further](#going-further)
- [Before you ship](#before-you-ship)
- [Shipping one](#shipping-one)

---

*First published on [crescent.hackclub.com](https://crescent.hackclub.com/guides/wallpaper). Moved here with small layout changes.*
