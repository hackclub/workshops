---
title: "Make Your Own Music Visualizer"
description: "Learn how to make a reactive music visualizer."
type: guide
authors:
  - { name: "Hack Club", github: "hackclub" }
source: "https://waveform.hackclub.com/tutorial"
license: none
topics: [Web]
languages: ["HTML", "JavaScript"]
ysws: waveform
difficulty: intermediate
time: "1 hour"
last_checked: "2026-12-19"
thumbnail: "https://cdn.hackclub.com/01a29051-cb1c-7024-95bb-02a4541f37ee/rescue"
changed: improved
---

*This takes about an hour. You should know some JavaScript first.*

if you're like me, you're probably not a musical genius, nor an artistic one. but...you also want to play around with music and art and build something swanky n' cool... like these things!

![Vissonance: colorful rings that move with the music](https://cdn.hackclub.com/01a2b494-eaec-7693-890a-1d582d8fd4cf/1vissonance.png) [vissonance](https://tariqksoliman.github.io/Vissonance/)

![The Waveform website, with its name over a colorful swirl](https://cdn.hackclub.com/01a2b494-f46c-761b-a399-afa3faf56dab/3waveform.png) [waveform (is it bad if i plug my own visualizer? :p)](https://waveform.hackclub.com/)

![Thin white lines that draw a waveform on a black background](https://cdn.hackclub.com/01a2b494-fe07-75f2-85c1-4f917f35ebd2/2lines.png) [joy division lines](https://labs.fluuu.id/lines/)

when I started looking into building my own visualizer, I realized that I was super confused on figuring out how the webaudio API worked. the API is intended for special use audio applications, so piecing the API to visualizations can be a little confusing at first. this tutorial is intended for you to get a quickstart on the API and get a general idea of how it works. You'll write the visualizer in JavaScript, and use a small piece of HTML for the start button. I won't be spoonfeeding you details on specifics on audio and visualizations, that is for you to figure out and experiment on!

the web audio API works in a graph formation. you have an input node (which can be your microphone, or a playing piece of audio), some nodes in the middle (analyser/filters/gain/other effects), and the destination node. this entire graph operates in the audio context.

![The audio context: input, then effects, then destination](https://cdn.hackclub.com/01a2b495-0823-72f6-9a81-c69eb560709f/4webaudiograph.png)

## set up the page

you need two files next to each other, plus a song. put an mp3 in the same folder and call it `song.mp3`. [Set up a web page](/docs/place-to-code/#a-web-page) shows where to write the files. use its preview, because a browser won't load a song into a page that you opened by double-clicking the file.

this is the whole `index.html`. the button stays disabled until the song has loaded, and the canvas is where we draw:

```html title="index.html"
<!DOCTYPE html>
<html>
  <head>
    <meta charset="utf-8" />
    <title>my visualizer</title>
  </head>
  <body>
    <button id="start-audio" disabled>Loading audio…</button>
    <canvas id="visualizer" width="1024" height="400"></canvas>
    <script src="script.js"></script>
  </body>
</html>
```

everything else goes into `script.js`, one piece after the other. start with the canvas. `ctx` is what we draw with:

```js title="script.js"
const canvas = document.querySelector('#visualizer');
const ctx = canvas.getContext('2d');
```

## get the audio going

it's easy to set up an audio context like so...

```js title="script.js"
const AudioContextClass = window.AudioContext || window.webkitAudioContext;
const audioContext = new AudioContextClass();
```

and using the audio context, we'll be able to create our input buffer and our analyser. the audio analyser will allow us to get data from the input channel or filter (depending on how you connect it)

```js title="script.js"
const source = audioContext.createBufferSource();

const analyser = audioContext.createAnalyser();
analyser.fftSize = 2048;
const data = new Uint8Array(analyser.frequencyBinCount);
```

hmm...our source buffer is currently empty! we'll fetch an mp3 from somewhere, decode it into an audio buffer, and throw it into our source.

```js title="script.js"
const decodeAudio = async (url) => {
    const response = await fetch(url);
    if (!response.ok) throw new Error(`Could not load audio: ${response.status}`);
    const arrayBuffer = await response.arrayBuffer();
    return audioContext.decodeAudioData(arrayBuffer);
};

const startButton = document.querySelector('#start-audio');
decodeAudio('song.mp3')
    .then((buffer) => {
        source.buffer = buffer;
        startButton.disabled = false;
        startButton.textContent = 'Start audio';
    })
    .catch(console.error);
```

let's connect it all together!

```js title="script.js"
source.connect(analyser);
analyser.connect(audioContext.destination);
```

source ---> analyser ---> destination

## draw it

one thing to note about the audio context is that it is _real time_. this means we'll get data about our song live, rather than get the entirety of our song processed. one way to think about this is that the input is like a microphone. a microphone won't be able to hear before or after a piece of audio, rather it'll only capture what it's hearing right now. 

our analyser will give us the frequency of the song at the moment it's playing. this might feel confusing (at least it was confusing for me) when trying to piece this to drawing art on a screen. but it's surprisingly simple! for example, look at my html canvas `draw` function below:

```js title="script.js"
function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // our analyser will put frequency info into our data array
  analyser.getByteFrequencyData(data);

  ctx.strokeStyle = 'black';
  ctx.beginPath();
  ctx.moveTo(0, canvas.height);

  for (let i = 0; i < data.length; i++) {
    // data[i] is how loud this frequency is, from 0 to 255
    // we turn it into a number from 0 to 1
    const value = data[i] / 255;
    const y = canvas.height - canvas.height * value;

    ctx.lineTo(i, y);
  }

  ctx.stroke();

  requestAnimationFrame(draw);
}

// Start playback only after a user action; browsers may suspend audio until then.
startButton.addEventListener('click', async () => {
  await audioContext.resume();
  source.start();
  startButton.disabled = true;
  draw();
}, { once: true });
```

a constantly running draw function + an analyser that gets frequency data of our currently playing song will result in... a line that jumps with your song. the left side is the bass, and the right side is the high notes.

tada!!!!!!!

## when it doesn't work

- **the button keeps saying "Loading audio…"**: the page can't find the song. check that it's called `song.mp3`, that it's next to `index.html`, and that you opened the page through a preview.
- **you hear nothing**: check that the tab isn't muted.
- **the line is flat**: open the console with F12 and look for a red error.

## next steps

  * [Beat Detection using Web Audio](http://joesul.li/van/beat-detection-using-web-audio/) is a pretty great article on how you can put beat detection in your project. his use case is vastly different from ours, so you'll need to figure out how to modify his algorithm to fit your project
  * MDN has plenty of articles that'll show you the intricacies of the web audio API. 
    * [Basic concepts behind Web Audio API](https://developer.mozilla.org/en-US/docs/Web/API/Web_Audio_API/Basic_concepts_behind_Web_Audio_API) goes into detail on digital audio as a whole. it also might be a better teacher than me :pf:
    * [Using Web Audio API](https://developer.mozilla.org/en-US/docs/Web/API/Web_Audio_API/Using_Web_Audio_API)
    * [Advanced techniques](https://developer.mozilla.org/en-US/docs/Web/API/Web_Audio_API/Advanced_techniques) if you're looking for more advanced stuff
  * my own visualizer uses filters to help separate beats 
    * look for biquad filters! I used a lowpass and peaking filter to make beats more clear and measurable
    * look at time domains! this will give you the waveform on the...uh...time domain (it's a little hard to explain, but it'll look like this)   
![A thin line that wobbles like a sound wave](https://cdn.hackclub.com/01a2b495-11fc-76f7-91d2-baef47911fbd/5timedomain.png)   
since it's the waveform over time, you could probably get the average energy of the wave. this might be useful in detecting beats. [RMS](https://en.wikipedia.org/wiki/Root_mean_square) may also be helpful 
  * there are PLENTY of wonderful examples over at [Awesome Audio Viz](https://github.com/willianjusten/awesome-audio-visualization)



this tutorial was first made for waveform, a hack club event in summer 2025, which has ended.
