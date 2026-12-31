---
title: "BeepBox guide"
description: "Use BeepBox to set up a song, edit patterns and notes, choose instruments and export audio for a game."
type: guide
authors:
  - name: "Kibb"
source: "https://shredder.hackclub.com/guides/music/beepbox"
license: none
ysws: shredder
topics: ["Games", "Tools"]
category: "Music and sound"
languages: []
difficulty: beginner
time: "45 minutes"
finish: false
imported: true
changed: improved
thumbnail: "https://cdn.hackclub.com/01a2b495-7ec5-7edc-ba65-a3840c97408f/beepbox-editor.png"
---

## BeepBox guide

Written by Kibb.

[BeepBox](https://www.beepbox.co) is a free music-making website with nothing to download. It's very beginner-friendly, but it can also get quite complex.

BeepBox looks something like this:

![The BeepBox editor: the note grid on the left, the settings on the right and the pattern boxes along the bottom](https://cdn.hackclub.com/01a2b495-7ec5-7edc-ba65-a3840c97408f/beepbox-editor.png)

## Set it up

A few settings make BeepBox easier to use. On the right, click **Preferences** and turn on:

- Hear Preview of Added Notes
- Show Piano Keys
- Show Octave Scrollbar
- Show Notes From All Channels

You can also change the layout and theme to your liking.

Above Preferences are the song settings:

- **Scale:** the "easy :)" scale is the pentatonic scale from the [music theory guide](/guides/basic-music-theory-for-game-makers/). With the key set to C, the "normal :)" scale uses the notes of C major.
- **Tempo:** how fast the song is, in BPM. Change the number to change the speed. When you use the song in your rhythm game, keep the BPM in mind: it tells you how many beats happen each minute, which helps you line notes up with the song.

To keep things simple, ignore the key and rhythm settings for now.

## Make your song

BeepBox stores notes in **patterns**: the boxes at the bottom. Each row is a channel and each column is a bar. Boxes with the same number in one row share a pattern, so editing one changes all of its repeats. To change which pattern is in a box, type a number or use the arrows that show up when you hover over it. To edit a pattern, click a box that has it and start adding notes.

![The pattern boxes: each row is an instrument, the numbers say which pattern plays, and the purple bar below sets the loop](https://cdn.hackclub.com/01a2b495-8953-701a-a03d-7e92901af14b/beepbox-patterns.png)

- The **purple bar** at the bottom sets which part of the song loops. Drag either end to change it.
- To change the **song length**, go to **Edit > Change Song Length** in the top right.
- New notes are short. Drag the end of a note to make it longer or shorter. Drag the end up or down to make a **slide** note.

  ![A slide note that holds on A, then slides down to C](https://cdn.hackclub.com/01a2b495-95d2-7e92-96db-3602b4efffe5/beepbox-slide-note.png)

- The bar between the note editor and the settings on the right is the **octave bar**. It sets how high or low new notes are. Try moving it up and down to hear the difference!

## Instruments

Each new BeepBox song starts with three rows of pitched instruments and one row of drums at the bottom. To change this, go to **Edit > Channel Settings** (or press Q) and change how many channels each kind has.

Under **Instrument Settings** on the right, you can change the instrument of the selected channel. As a beginner, just change the **Type**. Once you're more comfortable, try the effects below it.

## Listen to it

When your song is done, go to **File > View in Song Player** in the top right to hear it all together. When you’re done listening, go back to the editor to save and export.

## Save your song

BeepBox keeps your whole song inside the page address, so there is no account and no save button. To keep an editable copy, choose **File > Copy Song URL** and paste the link somewhere safe, such as a notes file. Opening that link brings the song back. Copy it again after you make changes, because the old link still holds the old version. If you lose a song, try **File > Recover Recent Song**.

## Export it for your game

A link is not something a game can play. For that you need an audio file:

1. Choose **File > Export Song** (or press Ctrl+S, Cmd+S on a Mac).
2. Type a file name.
3. Set **Loop Count** to how many times the looped part should play. **Intro** and **Outro** choose whether to include the bars before and after the loop.
4. Under **File Type**, pick **.wav** (best quality, bigger file) or **.mp3** (much smaller).
5. Click **Export**, wait for it to finish, then click **Save File** if the button appears.

The **.mid** option saves the notes rather than the sound, which is useful if your game reads note timings. The **.json** option saves the song so you can load it back with **File > Import Song**.

To use the audio in [Godot](https://godotengine.org/), drag the `.wav` or `.mp3` file into the **FileSystem** panel, then pick it as the **Stream** of an `AudioStreamPlayer` node. Turn on [Autoplay](https://docs.godotengine.org/en/stable/classes/class_audiostreamplayer.html#class-audiostreamplayer-property-autoplay) and run the scene. Listen through the end to check that you exported the right bars. Write down the tempo so you can line up your game’s notes with the beat.

## That's it!

The internet has much more detailed music theory explanations (some taught by actual teachers!), and there are lots of BeepBox tutorials and communities you can ask too. Good luck, and have fun making music!
