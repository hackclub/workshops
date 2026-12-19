---
title: "Write a useful project devlog"
description: "Keep clear notes about what changed, what you tried, and what you learned while building."
type: guide
authors:
  - { name: "Hack Club", github: "hackclub" }
source: "https://github.com/hackclub/the-carnival/blob/main/src/app/devlog-guide/page.tsx"
license: "MIT"
credits:
  - { name: "Hack Club", for: "Original guide and examples", url: "https://github.com/hackclub/the-carnival" }
ysws: the-carnival
topics: [Tools]
difficulty: beginner
time: "20 minutes"
finish: false
---

A devlog is a short record of the work you did on a project. Write it for someone who was not there: a future teammate, a friend, or you in a few months. They should be able to tell what changed, how it works, and what you learned.

This is about documenting your process as you build. For a guide to building a blog to publish posts on, see [The Journal card](/guides/the-journal-card).

## What to include

For each work session or day, note:

- **What changed.** Name the feature, part, or problem you worked on.
- **How it works.** Explain a technical detail, tool, or design choice in your own words.
- **What got difficult.** Say what went wrong or took longer than expected, and how you investigated it.
- **What you learned or decided.** Record the result, including a test that failed or an approach you set aside.
- **What comes next.** Leave yourself a concrete next step.

Add a date or session label so entries stay in order. If knowing how long work took matters to you, include an estimate, but don't let a time total replace describing the work.

## Add the useful detail

“Worked on the extension and fixed bugs” could describe almost any session. Add enough detail to show what you actually changed:

> Today I added three levels of decay to a tab based on how long it has been since it was opened. The faded state uses a CSS filter; the cracked state redraws the favicon on a canvas. That redraw is slow on my older laptop, so next I’m going to cache the result and compare the two versions.

The detail gives a reader something to understand and gives future you a clue about what to try next. You do not need to use formal language. A specific, plain explanation is more useful than a polished paragraph that leaves out the work.

## Capture snags as they happen

Write a line when you finish a small milestone or solve a problem, instead of trying to reconstruct the whole week later. A quick note can include:

- the error message or unexpected result
- what you suspected
- what you changed or tested
- what happened afterward

If you are stuck, record that too. “Spent an hour testing two approaches; both fail when the file is larger than 10 MB” is a useful result. It prevents you from repeating the same checks and gives someone helping you a place to start.

## Use pictures when they explain the work

A screenshot, short clip, photo, or sketch can show a change faster than a long description. Add a sentence explaining what the reader should notice. For hardware, include the circuit or bench setup as well as the finished board; for software, show the feature running or the error you are investigating.

## A simple template

~~~text
Project:
Date or session:

What changed:
How it works / why I chose this approach:
What got tricky:
What I learned or tested:
Next step:
Tools or help used (if relevant):
~~~

Change the template to fit your project. A couple of clear entries are more useful than a long list of vague updates. If you got help from someone or used a tool that materially shaped the result, describe that plainly and follow any disclosure rules that apply to your project.

---

This guide is adapted from [The Carnival's devlog guide](https://github.com/hackclub/the-carnival/blob/main/src/app/devlog-guide/page.tsx), copyright (c) 2025 Hack Club, and is shared under the MIT License.

~~~text
MIT License

Copyright (c) 2025 Hack Club

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
~~~
