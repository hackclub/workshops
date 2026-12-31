---
title: "Basic music theory for game makers"
description: "The basic music theory you need before you make the music for a rhythm game."
type: guide
authors:
  - { name: "Kibb" }
source: "https://shredder.hackclub.com/guides/music/theory"
license: none
ysws: shredder
topics: [Games]
category: "Music and sound"
difficulty: beginner
time: "30 minutes"
imported: true
thumbnail: "https://cdn.hackclub.com/01a2b487-566f-7667-ac30-65939f7ffdbe/chords.webp"
---

To make music, you need a basic understanding of how it works! If you already know how music works or don't want to learn, you can skip to the [BeepBox guide](/guides/shredder-beepbox-guide/).

## Scales

Almost every song is written within a **scale**.

  * **Scale:** a set of notes that usually sound good together.



Almost every song also uses one of two kinds of scale: major or minor.

  * **Major:** usually sounds cheerful, but can vary.
  * **Minor:** usually sounds sad or angry, but can vary.



You can shift a whole scale up by a certain amount and it stays the same scale, just with every pitch higher. To keep this guide simple, we'll ignore that.

The basic scales the piano is built around are **C major** and **A minor**. Both are made of the white keys on the piano.

![A piano keyboard: C major and A minor use all the white keys, between the black ones](https://cdn.hackclub.com/01a2b487-4c42-7f9e-8cd1-32a1439fddd1/white-keys.png)

So what's the difference between the two? The answer is the **root note**.

  * **Root note:** the "home" pitch of a scale or chord.



For C major, the root note is C, and for A minor, the root note is A.

## Chord progressions

  * **Chord:** a group of notes that sound good when played on top of each other (with exceptions).
  * **Chord progression:** a series of chords that play one after another in a song, usually looping.



Chord progressions tend to stay within a scale. Like scales, there are major and minor chords, and each chord has a root. Again, to keep things simple, this guide only covers the chords in C major and A minor.

The chords in **C major** , in order:

> CM - Dm - Em - FM - GM - Am - B dim

The chords in **A minor** , in order:

> Am - B dim - CM - Dm - Em - FM - GM

![The chords on a piano, with each chord's notes highlighted: C major, D minor, E minor, F major, G major, A minor, B dim and C major](https://cdn.hackclub.com/01a2b487-566f-7667-ac30-65939f7ffdbe/chords.webp)

(M means major and m means minor. If you want to learn what a "dim" chord is, look it up; it isn't important for this guide.)

See how the chords are the same, just in a different order? That's because the two scales share the same notes, so they have the same chords. They're ordered differently because each scale starts from its own root.

When making a chord progression, the root chord usually plays first, because it sounds _resolved_. The next chords create tension. Then the progression loops back to the root chord, which resolves the tension.

In short: **start with the root chord of a scale, move away from it, then come back.** It looks something like this:

**C major:** CM > Am > FM > GM > CM. See how it comes back to CM? Now we can loop the CM > Am > FM > GM part.

/guides/basic-music-theory-for-game-makers/c-major-loop.mp3

**A minor:** Am > GM > CM > Dm > Am. See how it comes back to Am? Now we can loop the Am > GM > CM > Dm part.

/guides/basic-music-theory-for-game-makers/a-minor-loop.mp3

Chord progressions usually have 4 chord changes (with many exceptions). You can try a different number in your song! Here's one with 6:

/guides/basic-music-theory-for-game-makers/six-chords.mp3

A chord progression usually repeats every 2, 4 or 8 measures. Changing this isn't recommended.

  * **Measure:** a group of beats. In these examples we're using 4/4 time, so there are 4 beats in each measure.



In the 6-chord example above, one loop is 8 measures long, with a new chord on the 1st, 2nd, 3rd, 5th, 6th and 7th measures. It loops twice, so chords also play on the 9th, 10th, 11th, 13th, 14th and 15th measures.

All you really need to know about measures is that they're intervals that repeat over and over. How long they last depends on the BPM.

  * **BPM:** "beats per minute". This sets how fast your song goes.



## Putting it together

Now that you know the basics, let's put them together into something that sounds good. Here's a set of steps. Real musicians don't follow them exactly, but they give beginners some direction. Each step has a short loop so you can hear it.

### 1\. Choose a chord progression

Chords are usually the base of a song. Start with the root chord, add a few more chords after it, then loop that!

/guides/basic-music-theory-for-game-makers/chords.mp3

### 2\. Bass

Bass is a really important part of music. It's rhythmic, low in pitch, and usually just the bottom note of the chord that's playing. For a simple bass loop, use the bottom note of each chord with a simple, steady rhythm.

/guides/basic-music-theory-for-game-makers/bass.mp3

Try playing with the rhythm, and adding different notes right before the chord changes!

### 3\. Melody

The melody is the most noticeable part of a song. In most popular music it's a singing voice, but recording your voice as a beginner is hard, so this guide uses a piano. It does the same job with a different sound.

Melodies don't have many rules, but here are two things that help:

**The pentatonic scale is a great guide for melodies.** The C major pentatonic scale is the notes C, D, E, G, A and C. They're great for making melodies, and the rest of the examples in this section use them.

![The C major pentatonic scale on a piano keyboard: C, D, E, G and A highlighted](https://cdn.hackclub.com/01a2b487-62b9-7844-9945-f723d1eebb84/pentatonic.png)

**Repetition with a little variation sounds good.** There are many exceptions, but it's a great thing to keep in mind for simple melodies. Here's a melody that follows this idea and one that doesn't follow it at all:

**Repeating melody:**

/guides/basic-music-theory-for-game-makers/repeating-melody.mp3

**Complex melody:**

/guides/basic-music-theory-for-game-makers/complex-melody.mp3

### 4\. How they sound together

Here's what all of these parts sound like together:

/guides/basic-music-theory-for-game-makers/all-together.mp3

Now you know the basics of songs! There's a lot to experiment with, so try new things. One thing this guide doesn't cover is drums. If you try them, make something that follows the bass or has an intentional rhythm, to drive the song forward.

With a few instrument changes and some drums, the loop above turned into this:

/guides/basic-music-theory-for-game-makers/finished-song.mp3

Next up: making your own song in the [BeepBox guide](/guides/shredder-beepbox-guide/).
