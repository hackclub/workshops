---
title: Difficulty and time
description: What the difficulty and time of a guide mean, how to measure the time, and how to pick the difficulty level.
---

Every guide has two ratings at the top: a `difficulty` and a `time`. Readers use them to decide whether a guide fits their skills and the time they have. This page defines both, so every guide is rated the same way.

## The beginner reader

Both ratings are written for a **beginner reader**. That is someone who:

- uses a computer and a web browser every day,
- can follow written instructions to install a program,
- has never used this tool, language or hardware before,
- has not written code, or has written only a little.

A beginner reader does not know the words the guide uses until the guide explains them. If a step needs a skill that the guide does not teach, the guide is not for beginners.

## Difficulty

Difficulty is about **skills**, not length. A long guide with easy steps is still `beginner`.

| Level | What it means for a beginner reader |
| --- | --- |
| `beginner` | No skill beyond using a computer and a browser is needed. Every step is one action, or a short change to code with the result shown. Every new term is explained the first time it appears. Nothing needs debugging. |
| `intermediate` | One real skill is needed, and the guide assumes it: basic programming, basic CAD, basic electronics, or using a terminal. Some steps need a choice. Problems are likely, and the guide says what to check. |
| `advanced` | Several skills are needed at once, or one hard skill, such as surface-mount soldering, PCB design, firmware, or building a server. Steps often have no single answer. Debugging is expected and is not walked through. |

If you cannot decide between two levels, pick the harder one. A reader who finds a guide easier than it says is happy. A reader who is stuck gives up.

### What raises the difficulty

- A tool with a steep learning curve, such as a full CAD program or a PCB editor.
- A step that needs a skill the guide does not teach (soldering, wiring mains power, reading a datasheet).
- Several parts that must all work before anything runs, so an error can come from any of them.
- Debugging that the guide expects you to do on your own.
- Choices with no single correct answer.

### What lowers the difficulty

- Every step is one action with a visible result.
- A screenshot or the exact output is shown for each step.
- The tools are installed in the first step, and the guide shows how to check they work.
- Starter files or templates are provided.

## Time

Time is the **active time a beginner reader needs to finish the guide once**, from opening it to the last required step. It is not how long you took, and it is not how long an expert would take.

### What the time includes

- Reading the required parts of the guide. Count about 200 words a minute for prose. Do not count the optional parts.
- Setup: installing tools, making accounts, and signing up for services.
- Each step, at the rates below.
- Waiting that the reader cannot skip: a download, a build, a 3D print. Count it at its real length.

### What the time leaves out

- Optional extras. Put these in the guide as "optional" and do not count them.
- Waiting for shipping, or for a PCB or part to be made by a service. Say in the guide that this is not included.
- Debugging a problem the guide does not mention.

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

Add the steps up. Then add setup and any waiting. Then read the total as a beginner: if a step is harder than its rate, raise it.

### Rounding

- Under 1 hour: round to the nearest 15 minutes, such as `"30 minutes"` or `"45 minutes"`.
- 1 to 4 hours: round to the nearest 30 minutes, such as `"2 hours"` or `"2.5 hours"`.
- Over 4 hours: round to the nearest hour, such as `"5 hours"`.

If the fastest path and the slowest path differ by half or more, give a range, such as `"2-3 hours"`.

## Examples

| Guide | Difficulty | Time | Why |
| --- | --- | --- | --- |
| Change a colour in a web page | `beginner` | `"15 minutes"` | Two or three changes, one browser, and the result shows at once. |
| Print a cookie cutter from a model you have made | `beginner` | `"1 hour"` | The model is done. Most of the time is the 3D print, which is waiting. |
| Build a small JavaScript tool | `intermediate` | `"2 hours"` | Needs basic JavaScript and a terminal, plus setup and a publish step. |
| Design and solder a custom PCB | `advanced` | `"4-6 hours"` | Several skills at once, plus a review loop before fabrication. |

## Checking your rating

Before you open a pull request:

- The difficulty matches the skills listed in the introduction.
- The time is the time a beginner reader needs, from the step rates above, not the time you took.
- Setup and waiting are counted.
- Optional extras are marked as optional and not counted.
- Shipping and fabrication lead times are not counted, and the guide says so.
