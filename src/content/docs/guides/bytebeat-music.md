---
title: "Make Music with One Line of Code"
description: "Learn bytebeat and build a short song with drums, melody and chords."
type: guide
authors:
  - { name: "Hack Club" }
source: "https://bytebeat.hackclub.com/guide"
topics: [Software]
languages: ["JavaScript"]
ysws: bytebeat
difficulty: beginner
time: "1 hour"
finish: false
imported: true
thumbnail: "https://cdn.hackclub.com/01a2cd3c-c7fa-7e57-a745-668938e462b9/bytebeat-music.png"
---

bytebeat started in september 2011, when a programmer viznut posted a video called
"experimental music from very short c programs" and wrote about it in a blog post, [algorithmic symphonies from one line of code](https://countercomplex.blogspot.com/2011/10/algorithmic-symphonies-from-one-line-of.html).
the idea was that a single line of code, run 8000 times a second, could make actual music.
people online started sharing their own one-liners, and that's how bytebeat became a thing.

this guide will explain how bytebeat works one concept at a time, and walk you through
making a short song with drums, a melody and chords! this guide should
only take about an hour. if you don't understand anything, try searching it up.

the code blocks are small snippets you can paste into the editor to hear them; make sure you're continuing to make your own version with the [editor](https://bytebeat.hackclub.com/editor) as you go along the guide.

You can hear what the finished song might sound like on the [original guide page](https://bytebeat.hackclub.com/guide).

## 01 sound

to play sounds, a speaker moves back and forth, and digital audio tells it how to move through a
list of numbers called samples.

in bytebeat, you'll write a formula that makes those samples. the computer counts a number `t` that starts at 0 and goes up by one 8,000 times a second. each
time your formula runs, that answer the computer gets is what the speaker will play. the simplest formula is just `t`:

```js
t
```

however, that doesn't sound that good...

computers store numbers as **bits**, which are just 0s and 1s. 8 bits together make a **byte**, and a byte can only hold the numbers 0 to 255. bytebeat keeps just one byte of
your answer (hence the name), so anything past 255 wraps back around to 0,
like a clock going from 12 back to 1.

so as `t` counts up, the output climbs from 0 to 255, drops back to 0 and climbs
again:

every 256th sample, the output will wrap back to 0!

this type of shape is called a **sawtooth wave**, because it looks like the teeth of a saw. you just
heard it as a low buzz.

math is scary! bytebeat uses a bit of it, but we'll keep it simple and go through it slowly,
one step at a time.

so how low is that buzz? let's work it out:

1. the computer plays **8,000 samples every second**. that's how fast `t` counts
   up.
2. one climb of the wave goes from 0 up to 255, then wraps. counting the 0, that's **256 samples** for one climb.
3. how many climbs fit in one second? split the 8,000 samples into groups of 256:
   8000 ÷ 256 = **31.25**. so the wave repeats 31.25 times every second.
4. **hertz (hz)** just means "times per second". the wave repeats 31.25 times a second, so
   the note is **31.25 hz**.
5. more hz means a higher note. 31.25 hz is really low, close to the lowest notes people can
   hear, which is why it sounds like a buzz.

8,000 samples a second ÷ 256 samples a climb = **31.25 hz**

go to the [editor](https://bytebeat.hackclub.com/editor) and see how `t` sounds.

## 02 pitch

**pitch** is how high or low a sound is. the faster the speaker moves back and forth, the
higher it sounds.

to raise the pitch, make the wave repeat faster. `t * 2` climbs twice as fast as `t`, so it wraps around twice as often and will play a higher note. same steps as
before: `t * 2` reaches 256 in only 128 samples, so one climb is 128 samples, and
8000 ÷ 128 = 62.5 climbs a second:

8000 samples a second × 2 ÷ 256 = **62.5 hz** ≈ the note **B1**

```js
t * 2
```

as the frequency is 31.25 hz times the number, every time you double the number, the note will go
up one octave. try changing the 2 to a 4, then 8, then 16 while it plays.

values in between will accordingly give notes that are higher. `t * 3` plays a fifth above `t * 2`.

the sawtooth is one example waveform. the short sequence `& 128` keeps a single bit of the result, so the
output jumps between 0 and 128 with nothing in between. this is what's called a square wave. it plays the
same note with a hollower sound, like an old game console.

```js
t * 4 & 128
```

multiplication has higher precedence than `&`, so `t * 4 & 128` means `(t * 4) & 128`. `& 64` makes a smaller jump, so it's quieter.
you'll need that later, when several sounds play at once.

change your project to a quiet square wave. the bit picked out by `& 64` repeats every 128 counts. at 8,000 samples per second, that gives us 8,000 × 6 ÷ 128 = 375 hz.

```js
t * 6 & 64
```

## 03 rhythm

rhythm needs something that changes much slower than the sound. `>>` will shift
the bits of a number to the right, which divides by a power of two and drops the
remainder. `t >> 11` is `t` divided by 2048, so it goes up by one
every 2048 samples (which is about a quarter of a second). that's what's called a beat counter.

`& 1` keeps the lowest bit, so `t >> 11 & 1` goes 0, 1, 0,
1, one step per beat. multiply a sound by it and the sound turns off and on:

```js
(t * 8 & 128) * (t >> 11 & 1)
```

for a pattern, write the beats as a binary number. each 1 is a hit and each 0 is a rest,
read from right to left. `t >> 11 & 7` counts 0 to 7, and shifting the
pattern by that much picks out one bit:

```js
pattern = 0b10110101
hit = pattern >> (t >> 11 & 7) & 1

hit * (t * 8 & 128)
```

you can write more than one line. the lines above the last one set variables, and the last
line is the sound.

the last line starts with `hit` and not `(` on purpose. javascript
joins a line that starts with `(` or `[` onto the line above it, so `(t * 8 & 128) * hit` would break. if you need a bracket first, end the line
above with `;`.

since drums don't always need to be on, they'll hit once and fade out. `~t` flips every bit of `t`, so `~t >> 4 & 127` counts down from 127 to 0, once
per beat. multiply by it and each beat starts loud and fades:

```js
(t * 8 & 255) * (~t >> 4 & 127) >> 7
```

the `>> 7` at the end divides by 128 to bring the result back under 256.

a kick drum is the same idea with a very low note, fading over half a second. for a hi-hat,
use noise: `random()` gives a different number every sample, which sounds like
hiss. adding two sounds together plays both. replace your project with this:

[open in editor](https://bytebeat.hackclub.com/editor?title=my%20first%20song&code=kick%20%3D%20(t%20*%202%20%26%2064)%20*%20(~t%20%3E%3E%206%20%26%2063)%20%3E%3E%206%0Ahat%20%3D%20random()%20*%20(~t%20%3E%3E%207%20%26%2015)%0A%0Akick%20%2B%20hat)

```js
kick = (t * 2 & 64) * (~t >> 6 & 63) >> 6
hat = random() * (~t >> 7 & 15)

kick + hat
```

## 04 melody

a melody is a list of notes that changes over time. put the numbers in an [array](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array) and use a
counter to pick one:

```js
t * [4, 5, 6, 8][t >> 12 & 3] & 128
```

`t >> 12 & 3` goes 0, 1, 2, 3 and repeats, moving on every half second. `[4, 5, 6, 8][...]` picks the number at that position.

4, 5, 6 and 8 sound good together, but that's only four notes. for more, use a scale. these
numbers are the major scale (do re mi fa so la ti do) as whole-number ratios. do is 24 and
the do an octave up is 48:

```js
scale = [24, 27, 30, 32, 36, 40, 45, 48]
t * scale[t >> 12 & 7] >> 2 & 128
```

this plays the scale going up. `>> 2` divides by 4 so the notes aren't too
high.

now write a tune as positions in the scale, where 0 is the first note and 7 is the last.
add it to your project, and change the numbers in `tune` to make it yours:

[open in editor](https://bytebeat.hackclub.com/editor?title=my%20first%20song&code=scale%20%3D%20%5B24%2C%2027%2C%2030%2C%2032%2C%2036%2C%2040%2C%2045%2C%2048%5D%0Atune%20%3D%20%5B0%2C%202%2C%204%2C%207%2C%204%2C%202%2C%205%2C%204%5D%0Alead%20%3D%20t%20*%20scale%5Btune%5Bt%20%3E%3E%2012%20%26%207%5D%5D%20%3E%3E%202%20%26%2064%0A%0Akick%20%3D%20(t%20*%202%20%26%2064)%20*%20(~t%20%3E%3E%206%20%26%2063)%20%3E%3E%206%0Ahat%20%3D%20random()%20*%20(~t%20%3E%3E%207%20%26%2015)%0A%0Alead%20%2B%20kick%20%2B%20hat)

```js
scale = [24, 27, 30, 32, 36, 40, 45, 48]
tune = [0, 2, 4, 7, 4, 2, 5, 4]
lead = t * scale[tune[t >> 12 & 7]] >> 2 & 64

kick = (t * 2 & 64) * (~t >> 6 & 63) >> 6
hat = random() * (~t >> 7 & 15)

lead + kick + hat
```

## 05 chords

a chord is a few notes played at once. you already know how: add them. keep each one small
so the total stays under 256. if it goes over, it wraps around and crackles.

```js
(t * 4 & 64) + (t * 5 & 64) + (t * 6 & 64)
```

4, 5 and 6 make a major chord. try 10, 12 and 15 for a minor one, which sounds sadder.

songs move between chords. this picks a root note every two seconds and builds a chord on
it. the three parts are root ÷ 8, root × 5 ÷ 32 and root × 3 ÷ 16. that's the same 4 : 5 :
6 shape, an octave above the low note of the melody:

```js
root = [24, 32, 24, 36][t >> 14 & 3]
chord = (t * root >> 3 & 31) + (t * root * 5 >> 5 & 31) + (t * root * 3 >> 4 & 31)

chord
```

the roots are F♯, B, F♯ and C♯. add the chords to your project:

[open in editor](https://bytebeat.hackclub.com/editor?title=my%20first%20song&code=scale%20%3D%20%5B24%2C%2027%2C%2030%2C%2032%2C%2036%2C%2040%2C%2045%2C%2048%5D%0Atune%20%3D%20%5B0%2C%202%2C%204%2C%207%2C%204%2C%202%2C%205%2C%204%5D%0Alead%20%3D%20t%20*%20scale%5Btune%5Bt%20%3E%3E%2012%20%26%207%5D%5D%20%3E%3E%202%20%26%2064%0A%0Aroot%20%3D%20%5B24%2C%2032%2C%2024%2C%2036%5D%5Bt%20%3E%3E%2014%20%26%203%5D%0Achord%20%3D%20(t%20*%20root%20%3E%3E%203%20%26%2031)%20%2B%20(t%20*%20root%20*%205%20%3E%3E%205%20%26%2031)%20%2B%20(t%20*%20root%20*%203%20%3E%3E%204%20%26%2031)%0A%0Akick%20%3D%20(t%20*%202%20%26%2064)%20*%20(~t%20%3E%3E%206%20%26%2063)%20%3E%3E%206%0Ahat%20%3D%20random()%20*%20(~t%20%3E%3E%207%20%26%2015)%0A%0Alead%20%2B%20chord%20%2B%20kick%20%2B%20hat)

```js
scale = [24, 27, 30, 32, 36, 40, 45, 48]
tune = [0, 2, 4, 7, 4, 2, 5, 4]
lead = t * scale[tune[t >> 12 & 7]] >> 2 & 64

root = [24, 32, 24, 36][t >> 14 & 3]
chord = (t * root >> 3 & 31) + (t * root * 5 >> 5 & 31) + (t * root * 3 >> 4 & 31)

kick = (t * 2 & 64) * (~t >> 6 & 63) >> 6
hat = random() * (~t >> 7 & 15)

lead + chord + kick + hat
```

the parts add up to at most 64 + 93 + 63 + 15 = 235, which stays under 256.

## 06 combine

you have all the parts. now arrange them so the song changes over time. a comparison gives 0
when it's false and 1 when it's true. `t >> 16 > 0` is false for the
first 8 seconds and true after that, so multiplying the lead by it brings the melody in at
8 seconds:

[open in editor](https://bytebeat.hackclub.com/editor?title=my%20first%20song&code=scale%20%3D%20%5B24%2C%2027%2C%2030%2C%2032%2C%2036%2C%2040%2C%2045%2C%2048%5D%0Atune%20%3D%20%5B0%2C%202%2C%204%2C%207%2C%204%2C%202%2C%205%2C%204%5D%0Alead%20%3D%20t%20*%20scale%5Btune%5Bt%20%3E%3E%2012%20%26%207%5D%5D%20%3E%3E%202%20%26%2064%0A%0Aroot%20%3D%20%5B24%2C%2032%2C%2024%2C%2036%5D%5Bt%20%3E%3E%2014%20%26%203%5D%0Achord%20%3D%20(t%20*%20root%20%3E%3E%203%20%26%2031)%20%2B%20(t%20*%20root%20*%205%20%3E%3E%205%20%26%2031)%20%2B%20(t%20*%20root%20*%203%20%3E%3E%204%20%26%2031)%0A%0Akick%20%3D%20(t%20*%202%20%26%2064)%20*%20(~t%20%3E%3E%206%20%26%2063)%20%3E%3E%206%0Ahat%20%3D%20random()%20*%20(~t%20%3E%3E%207%20%26%2015)%0A%0Alead%20*%20(t%20%3E%3E%2016%20%3E%200)%20%2B%20chord%20%2B%20kick%20%2B%20hat)

```js
scale = [24, 27, 30, 32, 36, 40, 45, 48]
tune = [0, 2, 4, 7, 4, 2, 5, 4]
lead = t * scale[tune[t >> 12 & 7]] >> 2 & 64

root = [24, 32, 24, 36][t >> 14 & 3]
chord = (t * root >> 3 & 31) + (t * root * 5 >> 5 & 31) + (t * root * 3 >> 4 & 31)

kick = (t * 2 & 64) * (~t >> 6 & 63) >> 6
hat = random() * (~t >> 7 & 15)

lead * (t >> 16 > 0) + chord + kick + hat
```

that's the whole song. some ways to make it your own:

- change `tune` and `root` to write your own parts.
- use a binary pattern from step 3 so the hat only plays on some beats.
- use `t >> 17 & 1` to switch between two tunes every 16 seconds.
- change `>> 2` in the lead to `>> 1` to move it up an octave.

## 07 save and share

in the editor, press save (or `ctrl`+`s`). you'll get a link to your song
that anyone can open.

log in first, and your song is saved to your account. saving again updates the same link.
if you open someone else's link, saving makes your own copy.

### if something sounds wrong

- a line that starts with `(` or `[` joins onto the line above it. end
  the line above with `;`.
- crackling usually means the parts add up to more than 255. use smaller `&` numbers.
- math functions work without `Math.`, like `sin(t)` or `random()`.
- the editor also has a signed and floatbeat mode, which will treat the result as −128 to 127 or
  −1 to 1. this guide uses classic mode (0 to 255).

for a cheat sheet of operators, timings and more examples, check the [references](https://bytebeat.hackclub.com/references).

[open the editor](https://bytebeat.hackclub.com/editor)
