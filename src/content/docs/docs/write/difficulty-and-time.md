---
title: Difficulty and time
description: What the difficulty and time of a guide mean, how to measure the time, and how to pick the difficulty level.
---

You finish a guide, run through it once in 25 minutes, and write `time: "25 minutes"`. But is that the time for you or for someone who's never opened the tool before? It's not the same number, and it's the question this page answers. Every guide has two ratings at the top, a `difficulty` and a `time`, and readers use them to decide whether a guide fits their skills and the hour they have free. A rating only helps if everyone means the same thing by it, so here's what each one means.

## The beginner reader

Both ratings are written for a beginner reader. That's someone who:

- uses a computer and a web browser every day,
- can follow written instructions to install a program,
- has never used this tool, language or hardware before,
- has not written code, or has written only a little.

A beginner doesn't know the words a guide uses until the guide explains them. So if a step needs a skill the guide doesn't teach, the guide isn't for beginners. That's the test to keep in mind for everything below.

## Difficulty

Difficulty is about skills, not length. A long guide with easy steps is still `beginner`, and a five-minute guide that needs soldering isn't.

| Level | What it means for a beginner reader |
| --- | --- |
| `beginner` | No skill beyond using a computer and a browser is needed. Every step is one action, or a short change to code with the result shown. Every new term is explained the first time it appears. Nothing needs debugging. |
| `intermediate` | One real skill is needed, and the guide assumes it: basic programming, basic CAD, basic electronics, or using a terminal. Some steps need a choice. Problems are likely, and the guide says what to check. |
| `advanced` | Several skills are needed at once, or one hard skill, such as surface-mount soldering, PCB design, firmware, or building a server. Steps often have no single answer. Debugging is expected and isn't walked through. |

If you can't decide between two levels, pick the harder one. Why? A reader who finds a guide easier than it said is pleased, and a reader who gets stuck gives up.

### What raises the difficulty

- A tool with a steep learning curve, such as a full CAD program or a PCB editor.
- A step that needs a skill the guide doesn't teach (soldering, wiring mains power, reading a datasheet).
- Several parts that must all work before anything runs, so an error can come from any of them.
- Debugging that the guide expects you to do on your own.
- Choices with no single correct answer.

### What lowers the difficulty

- Every step is one action with a visible result.
- A screenshot or the exact output is shown for each step.
- The tools are installed in the first step, and the guide shows how to check they work.
- Starter files or templates are provided.

## Time

Time is the active time a beginner reader needs to finish the guide once, from opening it to the last required step. It isn't how long you took, and it isn't how long an expert would take.

### What the time includes

- Reading the required parts of the guide. Count about 200 words a minute for prose. Leave out the optional parts.
- Setup: installing tools, making accounts, and signing up for services.
- Each step, at the rates below.
- Waiting the reader can't skip: a download, a build, a 3D print. Count it at its real length.

### What the time leaves out

- Optional extras. Mark them "optional" in the guide and don't count them.
- Waiting for shipping, or for a service to make a PCB or part. Say in the guide that this isn't included.
- Debugging a problem the guide doesn't mention.

### Rates for each step

| What the step asks for | Time |
| --- | --- |
| Click, copy or paste one thing, or follow one clear instruction | 1 minute |
| Type or change a few lines of code, with the result shown | 5 minutes |
| Install one tool using the guide's instructions | 10 minutes |
| Make an account or sign up for a service | 5 minutes |
| Make a choice or a design decision | 15 minutes |
| Build one part of the project from scratch (a model, a circuit, a function) | 30 to 60 minutes |
| Assemble hardware, per stage | 15 minutes |

Add the steps up, then add setup and any waiting. Then read the total as a beginner would, and ask whether it feels right. If a step is harder than its rate, raise it.

### Rounding

- Under 15 minutes: round to the nearest 5 minutes, such as `"5 minutes"` or `"10 minutes"`. There's no 30-minute minimum. A short guide is fine as a short guide, so don't pad it.
- 15 minutes to under 1 hour: round to the nearest 15 minutes, such as `"30 minutes"` or `"45 minutes"`.
- 1 to 4 hours: round to the nearest 30 minutes, such as `"2 hours"` or `"2.5 hours"`.
- Over 4 hours: round to the nearest hour, such as `"5 hours"`.

If the fastest and slowest paths differ by half or more, give a range, such as `"2-3 hours"`. The home page's Time filter and the "Shortest first" sort read a range as its lower end.

## Examples

These are five real kinds of guide, with the rating each would get and the reason.

| Guide | Difficulty | Time | Why |
| --- | --- | --- | --- |
| Change a colour in a web page | `beginner` | `"15 minutes"` | Two or three changes, one browser, and the result shows at once. |
| Add one button that shows a message | `beginner` | `"10 minutes"` | Copy one block of code, change one line, and see the result. |
| Print a cookie cutter from a model you have made | `beginner` | `"1 hour"` | The model is done. Most of the time is the 3D print, which is waiting. |
| Build a small JavaScript tool | `intermediate` | `"2 hours"` | Needs basic JavaScript and a terminal, plus setup and a publish step. |
| Design and solder a custom PCB | `advanced` | `"4-6 hours"` | Several skills at once, plus a review loop before fabrication. |

## Checking your rating

One last pass before you open the pull request. Check that:

- the difficulty matches the skills listed at the top of this page,
- the time comes from the step rates above, for a beginner reader, and not from how long you took,
- setup and waiting are counted,
- optional extras are marked as optional and left out,
- shipping and fabrication lead times are left out, and the guide says so.

## What this doesn't cover

The rates are a starting point, not a stopwatch. A guide with an odd step, like a long download or a fiddly part, can need more than they add up to, and then you should raise the time. They also say nothing about how good a guide is. A `beginner` guide isn't a lesser one.
