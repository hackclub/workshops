---
title: "Pixel art guide"
description: "Draw pixel art for games and projects with a small palette and simple tools."
topics: [Games]
category: "Game resources"
difficulty: beginner
time: "1 hour"
source: https://github.com/hackclub/pixl/blob/main/docs/290-pixel-art.md
license: MIT
ysws: pixl
credits:
  - { name: "Pixl", for: "original guide and MIT copyright holder (2026)", url: "https://github.com/hackclub/pixl" }
changed: improved
thumbnail: "https://cdn.hackclub.com/01a2c693-394e-7ea7-8052-fe7f680b6c95/heart-4-light.png"
---

Pixel art is mostly about constraint. Good sprites come from clear shapes and a tight palette, not from being able to draw.

## Recommended software

- **Aseprite:** what most people use. Paid, but cheap, and the animation tools are worth it.
- **Piskel:** free, open source, runs in the browser.
- **LibreSprite:** free, open source fork of Aseprite.

## Canvas sizing

Start small:

- **16×16:** inventory icons, runes, tiny sprites.
- **32×32:** character portraits, weapons, detailed tiles.

A small canvas forces you to work on the silhouette, which is the thing people actually read. Fine detail disappears in game anyway.

## Palettes and lighting

1. **Keep the palette small.** Eight to sixteen colours per sprite set. Reusing the same palette across items is what makes a set look like a set.
2. **Pick a light source and keep it.** Usually top-left. If it moves between sprites, the whole sheet looks wrong and it's hard to say why.
3. **Outline in something dark.** It keeps the sprite readable against whatever tile it's standing on.

## Draw your first sprite

Let's put all of that into one small heart, like the ones that show your lives in a game. It takes about ten minutes.

Open [Piskel](https://www.piskelapp.com/), choose **Create Sprite**, and set the size to 16 by 16 pixels under **Resize** on the right.

### 1. Draw the outline

Pick the pen and a dark colour, like `#331C36`. A dark purple looks softer than pure black. Copy this shape, square by square:

![The dark outline of a heart on a grid of 16 by 16 squares](https://cdn.hackclub.com/01a2c693-3750-743f-98f4-e4f0bd4617e4/heart-1-outline.png)

Tip: draw only the left half, and turn on the **vertical mirror pen**. It draws the right half for you.

### 2. Fill it with one colour

Use the paint bucket and a red, like `#E43B44`:

![The same heart, filled with red](https://cdn.hackclub.com/01a2c693-37db-7faf-b00f-2f8578c53f07/heart-2-colour.png)

It already reads as a heart, and you've used two colours.

### 3. Add the shadow

Our light comes from the top left, so the shadow goes on the right and at the bottom. Turn the mirror off, take a darker red, like `#9E2835`, and draw along the inside of the outline:

![The heart with a darker red along its right edge and at the bottom](https://cdn.hackclub.com/01a2c693-3850-713a-9dd1-402bae3493ef/heart-3-shadow.png)

### 4. Add the light

Now three pixels of a very light pink, like `#FFD6D0`, where the light hits the heart first:

![The finished heart with three light pixels at the top left](https://cdn.hackclub.com/01a2c693-394e-7ea7-8052-fe7f680b6c95/heart-4-light.png)

That's a finished sprite with only four colours. Zoom out until it's as small as it will be in your game. Can you still tell what it is? If not, change the outline first, because the shape matters more than the shading.

### 5. Change it

- Make an empty heart for a lost life: keep the outline and fill it with grey.
- Swap the reds for greens, and you have a poison heart.
- Try a potion, a key or a coin in the same steps: outline, colour, shadow, light.

## Exporting for projects

Export PNGs at 1x, their real size. Scale them up in CSS with `image-rendering: pixelated;` or in your engine's import settings, so they stay sharp instead of going blurry.

Adapted from the original guide by Pixl ([source](https://github.com/hackclub/pixl/blob/main/docs/290-pixel-art.md)), copyright (c) 2026 Pixl. The source [MIT License](/licenses/pixl-MIT.txt) is included here.
