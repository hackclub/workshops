---
title: "The Quiz card"
description: "Make a quiz, a trivia game or a guessing game. If it asks somebody something and checks their answer, it counts!"
type: guide
authors:
  - { name: "Crescent" }
ysws: crescent
topics: [Games]
difficulty: intermediate
time: "1 hour"
source: "https://crescent.hackclub.com/guides/quiz"
---

:::caution[Crescent has ended]
Crescent has finished, so the shipping rules in this guide no longer apply to new submissions. The build steps are still a good way to learn the topic.
:::


Make a **quiz, a trivia game or a guessing game**. If it asks somebody something and checks their answer, it counts!

## What counts

The player answers, and your project tells them whether they got it right. That works for lots of things:

- A **trivia game** about something you know far too much about
- A **guessing game**: guess the country from its outline, the song from two seconds of it, the year a photo was taken
- A **daily puzzle** like Wordle, with a new one every day and a result you can share
- A **personality quiz** (“which kind of semicolon are you?”)
- A **trivia bot** for your Slack or Discord server (the [Bot guide](https://crescent.hackclub.com/guides/bot) explains how)

## The easiest thing that counts

Ten questions about something you love, one after another, with a score at the end. Here’s the skeleton:

```
<!DOCTYPE html>
<html lang="en">
<meta charset="utf-8">
<title>Quiz</title>

<h1 id="question"></h1>
<div id="answers"></div>
<p id="score"></p>

<script>
  const questions = [
    { q: "What does HTML stand for?", answers: ["HyperText Markup Language", "Hot Tamale Mild Lemonade", "How To Make Lasagna"], correct: 0 },
    { q: "Which planet has the most moons?", answers: ["Earth", "Saturn", "Mars"], correct: 1 },
  ];
  let current = 0;
  let score = 0;

  function show() {
    const { q, answers } = questions[current];
    document.getElementById("question").textContent = q;
    const box = document.getElementById("answers");
    box.replaceChildren();
    answers.forEach((text, i) => {
      const button = document.createElement("button");
      button.textContent = text;
      button.onclick = () => pick(i);
      box.append(button);
    });
  }

  function pick(i) {
    if (i === questions[current].correct) score++;
    current++;
    if (current < questions.length) show();
    else document.getElementById("score").textContent = `You got ${score} out of ${questions.length}!`;
  }

  show();
</script>
</html>
```

Then make it yours: your own questions, your own look, and a reason to play it twice.

## Write your own questions

Your questions are the best part of a quiz, so please write them yourself! A pile of questions an AI wrote and nobody checked is boring to play (and some of them will be wrong).

If you need lots of questions, use real data instead. The [Open Trivia Database](https://opentdb.com) has a free API with thousands of questions, and [REST Countries](https://restcountries.com) has every country’s flag, capital and population, which is plenty for a geography game.

## Going further

- **Add pressure.** A timer, a streak counter, or lives that run out.
- **Make it shareable.** A result like Wordle’s emoji grid, copied to the clipboard with one button.
- **Play it together.** Everybody answers on their own phone and sees the scores on a shared screen. The [Multiplayer guide](https://crescent.hackclub.com/guides/multiplayer) explains how.
- **Make it fair.** Shuffle the answers, so the right one isn’t always first.

## Before you ship

There’s a few things every project needs before we can approve it:

- **It works.** It doesn’t have to be finished, but the main thing it does should actually work.
- **All of your code is public**, on GitHub or somewhere like it.
- **Anyone can try it**, even someone who doesn’t code, in under two minutes of setup.
- **Someone else could rebuild it** from your repo and README.

## Shipping one

- **Demo**: a link where we can play it. If it’s a bot, an invite link to somewhere we can try it, and keep it running while we review!
- **Screenshot**: a question on the screen, mid-game.
- **README**: what it quizzes you on, where the questions come from, and your best score.

## On this page

- [What counts](#what-counts)
- [The easiest thing that counts](#the-easiest-thing-that-counts)
- [Write your own questions](#write-your-own-questions)
- [Going further](#going-further)
- [Before you ship](#before-you-ship)
- [Shipping one](#shipping-one)

---

*First published on [crescent.hackclub.com](https://crescent.hackclub.com/guides/quiz). Moved here with small layout changes.*
