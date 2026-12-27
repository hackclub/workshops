---
title: "Find unfocused moments in timelapses with machine learning"
description: "Use CLIP embeddings and scikit-learn to find the stretches of a coding timelapse where someone stopped working."
type: guide
authors:
  - { name: "Haggle" }
source: "https://haggle.hackclub.com/guides/slacking-start/"
ysws: haggle
topics: [AI]
languages: [Python]
difficulty: advanced
time: "6-10 hours"
imported: true
---

## Start Caught Slacking

Caught Slacking gives you timelapses of people coding and asks one question: when did they stop working? This guide gets you the data and a feel for it. Then [What's an embedding?](#whats-an-embedding) turns it into a table, and [Your first Week 2 ship](#your-first-week-2-ship) ships a model. Set up VS Code and Hackatime first ([setup guide](https://haggle.hackclub.com/guides/setup/)): hours it didn't track don't count.

### 1. Get the data

From the [Data tab](https://haggle.hackclub.com/competitions/caught-slacking/data/):

1. `train.json`, about 1 MB. You need to be signed in. It's the labels and a link to each video, not the videos.
2. The train embeddings, `embeddings.npz`, about 385 MB, no sign-in needed. Every train video is already turned into numbers, one set per second (step 3). You can start with no video download at all.
3. Make a project folder with a `train` folder inside, and put both files in it. The box lays your code's `train` folder out the same way.
4. Add a `.gitignore` with `train/` and `videos/`, so none of it reaches GitHub ([how](https://docs.github.com/en/get-started/git-basics/ignoring-files)).

### 2. Look before you build

Load it with pandas ([Kaggle: Pandas](https://www.kaggle.com/learn/pandas) if you haven't used it) and answer four questions before you write a model:

```python
import pandas as pd

videos = pd.read_json("train/train.json")
print((videos.segments.str.len() > 0).mean())  # the share of videos with any unfocused stretch
stretches = videos.segments.explode().dropna()
print(sum(end - start for start, end in stretches) / videos.duration.sum())  # the share of all time that's unfocused
print(videos.duration.describe())  # how long the videos are, in seconds
print(videos.person.value_counts().describe())  # how many videos each person has
```

- **How many timelapses have any unfocused time?** About 1 in 6.
- **How much of all the video is unfocused?** About 4 seconds in 100.
- **How long are the videos?** Half are under 45 seconds, most under 2 minutes, a few run past 20 minutes.
- **How many timelapses does each `person` have?** Half have 5 or fewer, some have over 100. There are 424 people.

The second answer is the whole challenge. A model that says "focused" for every second is right 96 times in 100 and scores 0.

### 3. Pick your route

Your `predict.py` will get every hidden timelapse as one picture per second, plus a CLIP embedding of each picture: 512 numbers that describe what's on screen ([what's in the box](https://haggle.hackclub.com/guides/slacking-ship/)). So build for 1 frame per second.

- **Embeddings: a laptop and an evening.** One array per video, row `k` is second `k`. The hidden videos are made the same way, so a model trained on these works on them. [What's an embedding?](#whats-an-embedding) shows how to use them.
- **Frames: bring your own vision model.** You make frames from the videos (step 5), train on your own machine, and ship the weights. [Find the unfocused seconds](#find-the-unfocused-seconds) starts you off.

Not sure? Start with embeddings: our best example score uses only those. Add frames later.

### 4. Watch a few

1. Download about 10 timelapses, half with segments. Do it one at a time with `requests`, streaming each one to a file ([how](https://requests.readthedocs.io/en/latest/user/quickstart/#raw-response-content)). Name each file after its `id` and skip files you already have, so you can stop and pick up later.
2. Open five that have segments in any video player and jump to each `start`. Then watch a few with none. Write down what changes on screen when someone drifts off: another app, a game or video filling the screen, nothing moving at all. Every item on that list is a feature to try later.

All 6,060 videos come to about 67 GB, served by Hack Club's own servers. They aren't a download site, so only get what you need.

Keep three things in mind:

- These are timelapses. Times are seconds of video, not real time, and many segments last only a few seconds.
- Hack Club projects aren't only code. CAD, circuit design, a design tool or docs in a browser can all be focused work.
- Each video was marked by one reviewer, so some labels are wrong. Don't chase every one.

These are real people's screens. Don't share clips or frames from them, keep them out of your ship's screenshot, and don't try to find out who they are.

### 5. Make frames (frames route only)

The box gives your code frames made with one exact command. Use it, so your frames match.

1. Download about 200 timelapses the same way as step 4: half with segments, from as many different people as you can. That's a few gigabytes.
2. Install FFmpeg ([download](https://ffmpeg.org/download.html)), make a folder per video, and run this on each video. The `fps` filter does the 1 a second ([docs](https://ffmpeg.org/ffmpeg-filters.html#fps)):

```text
ffmpeg -nostdin -loglevel error -i VIDEO -vf fps=1,scale=448:-2 -start_number 0 -q:v 3 OUT/%06d.jpg
```

1. `000000.jpg` is second 0, `000001.jpg` is second 1, and so on, each 448 pixels wide. A video FFmpeg can't read makes no frames, in the box too: skip it.
2. Save whatever your model computes from the frames with `numpy.save`, so you decode and embed each video once, not every time you rerun your notebook.

To match the embeddings in `embeddings.npz`, embed a saved JPEG with open_clip's `ViT-B-32` (`laion2b_s34b_b79k`), the model's own preprocessing, and L2-normalise the result.

### 6. Next

[What's an embedding?](#whats-an-embedding) loads the embeddings, labels every second, and builds the table a model learns from.

## What's an embedding?

An embedding is a list of numbers that describes a picture. For every second of every video, we saved one, so you can train a model without opening a single video. This guide shows what they are, how to load them, and how to label them. [Your first Week 2 ship](#your-first-week-2-ship) is next.

### What's in a row

For each second we took one frame, the picture on screen. We showed it to CLIP, an AI model that learned from millions of pictures with captions. CLIP answered with **512 numbers**.

- Pictures that look alike get numbers that are close.
- A code editor and another code editor: close. A code editor and a game: far.
- You never need to know what number 37 means. You compare rows with each other.

### Get the files

1. `train.json`, from the [Data tab](https://haggle.hackclub.com/competitions/caught-slacking/data/). You need to be signed in.
2. `embeddings.npz`, about 385 MB, no sign-in: [download it](https://github.com/ThisisShashwat/haggle-data/releases/download/caught-slacking/embeddings.npz). Or in a terminal (on Windows PowerShell, type `curl.exe`):

```text
curl -L -o train/embeddings.npz https://github.com/ThisisShashwat/haggle-data/releases/download/caught-slacking/embeddings.npz
```

1. Make a project folder with a `train` folder inside, and put both files in it. The box lays your code's `train` folder out the same way, so the code you write here runs there unchanged.
2. Add a `.gitignore` with one line, `train/`, so they never reach GitHub.
3. Install the libraries: `uv add numpy scikit-learn`, or `pip install numpy scikit-learn`.

### Open them

```python
import json
import numpy as np

videos = json.load(open("train/train.json"))
embeddings = np.load("train/embeddings.npz")

video = next(v for v in videos if v["segments"])  # the first one with an unfocused stretch
x = embeddings[video["id"]]
print(video["segments"], x.shape, x.dtype)
```

```text
[[19.466, 20.553]] (28, 512) float16
```

`embeddings.npz` has one array per video `id`. Each is `(seconds, 512)`: **row k is second k**. They are float16 to keep the file small, so turn them into `float32` before maths: `x = x.astype(np.float32)`.

A video FFmpeg couldn't read has `(0, 512)`. Skip it.

### Compare two seconds

Every row is scaled to length 1 (the box's are the same). That makes a dot product the **cosine similarity**: 1 means the same picture, lower means more different.

```python
x = x.astype(np.float32)
print(x[0] @ x[1])  # second 0 against second 1

same = (x[:-1] * x[1:]).sum(axis=1)  # every second against the next one
print(same.round(2))
print(same.argmin())
```

Most numbers sit between 0.5 and 1: near 1 when the screen hardly moves, lower when it changes. The lowest here is at `20`: seconds 20 and 21 look the least alike, right where the stretch ends. Not every drop is slacking, though: people switch windows to work too. That's why a model needs many examples.

### Label every second

`segments` gives stretches in seconds, like `[19.466, 20.553]`. A model wants one answer per second. Second `k` covers `k` to `k + 1`. Label it 1 if a stretch touches it, else 0:

```python
def labels(video, seconds):
    y = np.zeros(seconds, dtype=int)
    for start, end in video["segments"]:
        y[int(start):int(np.ceil(end))] = 1
    return y

y = labels(video, len(x))
print(np.flatnonzero(y))
```

```text
[19 20]
```

Use the number of rows in the array for `seconds`, not `duration`: they can differ by a second.

### One table for everything

Put this in a file called `data.py`. The next guides use it, and so can your `predict.py`.

```python
import json

import numpy as np


def labels(video, seconds):
    """0 or 1 for every second: 1 when an unfocused stretch touches it."""
    y = np.zeros(seconds, dtype=int)
    for start, end in video["segments"]:
        y[int(start):int(np.ceil(end))] = 1
    return y


def load_train(skip=()):
    """Every train video that has frames: its info, its embeddings and its 0/1 labels."""
    embeddings = np.load("train/embeddings.npz")
    videos, xs, ys = [], [], []
    for video in json.load(open("train/train.json")):
        x = embeddings[video["id"]]
        if len(x) and video["id"] not in skip:  # a video ffmpeg couldn't read has no rows
            videos.append(video)
            xs.append(x.astype(np.float32))
            ys.append(labels(video, len(x)))
    return videos, xs, ys
```

Try it:

```python
from data import load_train

videos, xs, ys = load_train()
x_all, y_all = np.concatenate(xs), np.concatenate(ys)
print(x_all.shape, y_all.mean().round(4))
```

```text
(375033, 512) 0.0478
```

That's a table: **375,033 rows** (seconds) and 512 columns, plus a 0 or 1 for each row. About 1 second in 20 is unfocused, so a model that always says "focused" is right 95% of the time and scores 0.

Next: [Your first Week 2 ship](#your-first-week-2-ship) trains a model on this table and ships it.

## Your first Week 2 ship

One small model, one file, one ship. You can have a scored ship today, then use the other guides to beat it. This one trains a logistic regression on the embeddings: it takes under a minute and needs no GPU and no video.

You need the `train/` folder and `data.py` from [What's an embedding?](#whats-an-embedding). The libraries are already in the box, so you need no `requirements.txt`.

### The repo

```text
my-ship/
  predict.py
  data.py
  README.md
  .gitignore
```

`.gitignore`:

```text
train/
test/
predictions.csv
```

### data.py: add shrink

About 1 second in 20 is unfocused. If the model sees them all, it learns to say "focused" every time. So `shrink` keeps every unfocused second and only three focused ones for each. Add it to the end of `data.py`:

```python
def shrink(x, y):
    """Every unfocused second plus three times as many focused ones, picked at random."""
    rng = np.random.default_rng(0)
    unfocused = np.flatnonzero(y == 1)
    focused = rng.choice(np.flatnonzero(y == 0), 3 * len(unfocused), replace=False)
    keep = np.concatenate([unfocused, focused])
    return x[keep], y[keep]
```

### predict.py

```python
import csv

import numpy as np
from sklearn.linear_model import LogisticRegression

from data import load_train, shrink

THRESHOLD = 0.4  # a second with a higher chance counts as unfocused
MIN_SECONDS = 3  # drop stretches shorter than this


def stretches(chance):
    """Runs of seconds above THRESHOLD, as (start, end) pairs."""
    found, start = [], None
    for k, c in enumerate(list(chance) + [0]):  # the extra 0 closes a run at the very end
        if c > THRESHOLD and start is None:
            start = k
        elif c <= THRESHOLD and start is not None:
            if k - start >= MIN_SECONDS:
                found.append((start, k))
            start = None
    return found


test = np.load("test/embeddings.npz")
videos = list(csv.DictReader(open("test/videos.csv")))

# The demo run's videos are also in train. Leave them out, so the demo score is honest.
_, xs, ys = load_train(skip={row["id"] for row in videos})
x, y = shrink(np.concatenate(xs), np.concatenate(ys))
model = LogisticRegression(max_iter=300).fit(x, y)

with open("predictions.csv", "w", newline="") as f:
    out = csv.writer(f)
    out.writerow(["id", "start", "end"])
    for row in videos:
        seconds = test[row["id"]].astype(np.float32)
        if len(seconds):  # a video without frames gets no rows
            for start, end in stretches(model.predict_proba(seconds)[:, 1]):
                out.writerow([row["id"], start, min(end, float(row["duration"]))])
```

How it works, top to bottom:

1. `load_train` gives one row per second, with its 0 or 1, and `shrink` evens them out.
2. The model gives each test second a **chance** of being unfocused.
3. `stretches` turns runs of high-chance seconds into `(start, end)`, which is what `predictions.csv` holds. The next guide, [From seconds to stretches](#from-seconds-to-stretches), explains why and how to tune it.

### Try it on your laptop

The box gives your code a `test/` folder. Make a small one from 100 train videos. Run this once as `make_test.py`, and don't commit it:

```python
import csv
import json
import os

import numpy as np

os.makedirs("test", exist_ok=True)
videos = json.load(open("train/train.json"))[:100]  # any 100 train videos will do
embeddings = np.load("train/embeddings.npz")

np.savez("test/embeddings.npz", **{v["id"]: embeddings[v["id"]] for v in videos})
with open("test/videos.csv", "w", newline="") as f:
    out = csv.writer(f)
    out.writerow(["id", "duration", "frames"])
    for v in videos:
        out.writerow([v["id"], v["duration"], len(embeddings[v["id"]])])
```

Run `python make_test.py`, then `python predict.py`. It takes about 15 seconds, and `predictions.csv` has rows like this:

```text
id,start,end
3ab3f9e1,8,11
580e0de5,25,28
```

Few rows are normal: unfocused time is rare. It's the same file the box reads. To see how good it is, score it: [From seconds to stretches](#from-seconds-to-stretches) shows how, and a fair score for this model is about 0.34. Flagging every second scores about 0.08.

### README.md

Say what it does and how to run it. Four lines are enough:

```text
# Caught Slacking: logistic regression

Predicts unfocused seconds from the CLIP embeddings with a logistic regression,
then joins runs of high-chance seconds into stretches.

Run: `python predict.py` (needs `train/` and `test/` next to it).
```

### Ship

1. Make a **public** GitHub repo and push ([how](https://code.visualstudio.com/docs/sourcecontrol/overview)). Commit every 30 minutes or so while you work.
2. Open the Ship tab. Connect Hackatime and pick your project: your first ship each week needs at least 30 minutes tracked. [Your first ship](https://haggle.hackclub.com/guides/first-ship/) explains all four things a ship needs.
3. Press the button. We install, then run `predict.py` twice: on 20 public videos (10 minutes), then on the hidden ones (60 minutes). The first run's score is only 20 videos, so it jumps around. Don't tune to it.
4. You get a Slack DM when it's scored.

What the box gives your code, and its time limits, is in [Ship Caught Slacking](https://haggle.hackclub.com/guides/slacking-ship/). Next, make it better: [Beat the baseline](#beat-the-baseline).

## From seconds to stretches

Your model gives every second a chance of being unfocused. The score wants stretches: `[start, end]` pairs. This guide covers the step in between, and how to score yourself fairly on your laptop before you ship. You need `data.py` from [Your first Week 2 ship](#your-first-week-2-ship).

### Seconds to stretches

1. **Smooth.** One second's chance jumps around. Average it with its neighbours.
2. **Threshold.** A second above the threshold is unfocused.
3. **Join.** A run of unfocused seconds is one stretch.
4. **Merge.** Two stretches with a tiny gap between them can become one.
5. **Drop.** Throw away stretches shorter than `min_seconds`.

Save this as `stretches.py`. Your `predict.py` can use it too:

```python
from scipy.ndimage import uniform_filter1d


def stretches(chance, threshold=0.4, width=1, min_seconds=3, max_gap=0):
    """Per-second chances in, (start, end) pairs out."""
    chance = uniform_filter1d(chance, width, mode="nearest")  # a width of 1 changes nothing
    found, start = [], None
    for k, c in enumerate(list(chance) + [0]):  # the extra 0 closes a run at the very end
        if c > threshold and start is None:
            start = k
        elif c <= threshold and start is not None:
            found.append([start, k])
            start = None
    merged = []
    for start, end in found:
        if merged and start - merged[-1][1] <= max_gap:  # close to the one before: join them
            merged[-1][1] = end
        else:
            merged.append([start, end])
    return [(start, end) for start, end in merged if end - start >= min_seconds]
```

A stretch from second 8 to second 11 is seconds 8, 9 and 10. In `predict.py`, replace your `stretches` function with `from stretches import stretches` and call `stretches(chance, threshold=0.4, min_seconds=3)`.

### Score yourself

You can't see the hidden score, so build one. Three rules:

1. **Use the real score.** Copy the code block from the [Overview](https://haggle.hackclub.com/competitions/caught-slacking/) into `scoring.py`. It has `f1`, and it's exactly how you're ranked.
2. **Hold out whole people.** The hidden videos come from 120 people who aren't in `train.json`. If one person's videos are on both sides of your split, your model learns their screen, not slacking, and your score lies. `GroupKFold` with `groups` set to `person` keeps each person on one side ([how](https://scikit-learn.org/stable/modules/cross_validation.html#group-k-fold)). Never split random seconds.
3. **Score stretches, not seconds.** Turn each video's chances into stretches first, then call `f1`.

Save this as `cv.py`:

```python
import numpy as np
from sklearn.linear_model import LogisticRegression
from sklearn.model_selection import GroupKFold

from data import load_train, shrink
from scoring import f1
from stretches import stretches

videos, xs, ys = load_train()
people = np.array([v["person"] for v in videos])


def out_of_fold_chances():
    """A chance for every second of every video, from a model that never saw that video's person."""
    chances = [None] * len(videos)
    for train, valid in GroupKFold(5).split(np.arange(len(videos)), groups=people):
        x, y = shrink(np.concatenate([xs[i] for i in train]), np.concatenate([ys[i] for i in train]))
        model = LogisticRegression(max_iter=300).fit(x, y)
        for i in valid:
            chances[i] = model.predict_proba(xs[i])[:, 1]
    return chances


def score(chances, which=None, **settings):
    """F1 over the videos in `which` (all of them by default)."""
    which = range(len(videos)) if which is None else which
    actual = [videos[i]["segments"] for i in which]
    predicted = [stretches(chances[i], **settings) for i in which]
    return f1(actual, predicted, [videos[i]["duration"] for i in which])
```

Try it in a notebook or a new file. It takes under a minute:

```python
from cv import *

chances = out_of_fold_chances()
print("default", round(score(chances), 3))
print("everything", round(score([np.ones(len(x)) for x in xs], threshold=0.5, min_seconds=1), 3))
```

```text
default 0.337
everything 0.082
```

Every number you try is compared with the first: flagging every second scores 0.08, and flagging nothing scores 0. The logistic regression from the first ship scores about 0.34.

### Tune one setting at a time

```python
for min_seconds in (1, 2, 3, 5, 8):
    print("min_seconds", min_seconds, round(score(chances, min_seconds=min_seconds), 3))
for threshold in (0.3, 0.4, 0.5, 0.6):
    print("threshold", threshold, round(score(chances, threshold=threshold), 3))
```

```text
min_seconds 1 0.252
min_seconds 2 0.311
min_seconds 3 0.337
min_seconds 5 0.359
min_seconds 8 0.363
threshold 0.3 0.287
threshold 0.4 0.337
threshold 0.5 0.347
threshold 0.6 0.309
```

What this says about this model:

- **A minimum length helps a lot.** One-second blips are almost always wrong. Going from 1 to 3 gains 0.08.
- **0.5 is not special.** The best threshold depends on your model, and it's rarely exactly 0.5. A model that saw 3 focused seconds for each unfocused one is more eager to say "unfocused" than one that saw them all.
- **Smoothing and merging gain nothing here.** Try `width=5` and `max_gap=2` yourself: both score lower for this weak model. A better model has cleaner chances, and they may start to help.

### Don't tune to noise

You try many settings on the same videos, so the best one looks better than it is. Check it on people you didn't tune on:

```python
half = set(sorted(set(people))[::2])  # every second person
tune = [i for i, p in enumerate(people) if p in half]
check = [i for i, p in enumerate(people) if p not in half]

grid = [(t, m) for t in (0.3, 0.4, 0.5, 0.6) for m in (3, 5, 8, 12)]
best = max(grid, key=lambda g: score(chances, tune, threshold=g[0], min_seconds=g[1]))
print("best", best, round(score(chances, tune, threshold=best[0], min_seconds=best[1]), 3))
print("same settings, other people", round(score(chances, check, threshold=best[0], min_seconds=best[1]), 3))
print("default settings, other people", round(score(chances, check), 3))
```

```text
best (0.4, 12) 0.432
same settings, other people 0.266
default settings, other people 0.281
```

The settings that looked best (0.43) did worse on other people (0.27) than the plain defaults (0.28). People differ a lot and a few long stretches decide the score, so any one number is noisy. Trust a setting only if it helps on both halves. Don't expect your hidden score to match your local one: expect it to be close.

Next: [Beat the baseline](#beat-the-baseline).

## Beat the baseline

The first ship scores about 0.34. This guide has the ideas that moved the score, in order of payoff, and the ones that didn't. Every score here is from the person-grouped test in [From seconds to stretches](#from-seconds-to-stretches), so you can run each one and get the same number.

| Idea | Score |
| --- | --- |
| Flag every second | 0.08 |
| Logistic regression on the embeddings (first ship) | 0.34 |
| Gradient boosting on the embeddings | 0.35 |
| CLIP captions, no training at all | 0.21 |
| **How much the screen changes, gradient boosting** | **0.59** |
| ...plus 16 numbers of what's on screen | 0.59 |

### Set up

LightGBM is already in the box; on your laptop, install it with `pip install lightgbm`. Save the helper as `better.py`. It reuses `cv.py`, and it trains on any table with one row per second:

```python
import numpy as np
from lightgbm import LGBMClassifier
from sklearn.model_selection import GroupKFold

from cv import people, score, videos, xs, ys
from data import shrink


def out_of_fold(tables, make_model):
    """Like cv.py's out_of_fold_chances, for any features: one table per video, one row per second."""
    chances = [None] * len(videos)
    for train, valid in GroupKFold(5).split(np.arange(len(videos)), groups=people):
        x, y = shrink(np.concatenate([tables[i] for i in train]), np.concatenate([ys[i] for i in train]))
        model = make_model().fit(x, y)
        for i in valid:
            chances[i] = model.predict_proba(tables[i])[:, 1]
    return chances


def boost():
    return LGBMClassifier(n_estimators=200, learning_rate=0.05, verbose=-1)  # LightGBM is already in the box
```

### 1. How much does the screen change?

Idle screens barely move. Busy ones change every second. The embeddings can tell you: compare each second with the ones around it ([What's an embedding?](#whats-an-embedding) shows the cosine). Save this as `features.py`:

```python
import numpy as np


def change(x, lags=(1, 2, 3, 5, 10)):
    """How much the screen changes: each second against the one `lag` seconds before and after it (1 at the edges)."""
    columns = []
    for lag in lags:
        before_after = np.ones((len(x), 2), dtype=np.float32)
        if lag < len(x):
            same = (x[:-lag] * x[lag:]).sum(axis=1)  # second k against second k + lag
            before_after[lag:, 0] = same
            before_after[:-lag, 1] = same
        columns.append(before_after)
    return np.hstack(columns)
```

That's 10 numbers per second instead of 512. Train gradient boosting on them:

```python
from better import *
from features import change

chances = out_of_fold([change(x) for x in xs], boost)
for threshold in (0.5, 0.6, 0.7):
    print(threshold, round(score(chances, threshold=threshold, width=5), 3))
```

```text
0.5 0.573
0.6 0.588
0.7 0.588
```

**0.34 to 0.59 from 10 columns.** It takes about 20 seconds, and the score holds on both halves of the people (about 0.55 and 0.6), unlike the baseline's.

Two things to know:

- Boosting matters. A logistic regression on the same 10 columns scores about 0.2: "very still" is a pattern a straight line can't draw, and trees can.
- Pasting the neighbours' 512 numbers next to each second instead (1,536 columns) scores 0.33, a little *worse* than the first ship. More columns isn't more information.

The best threshold is higher than before (0.6, not 0.4): a stronger model needs less coaxing. Smoothing with `width=5` helps a little now, as the last guide hinted.

### 2. What's on screen

`change` says how much the screen moves, not what it shows. Add a few numbers for that. `PCA` squeezes the 512 into 16 that keep most of what differs between seconds:

```python
from sklearn.decomposition import PCA

pca = PCA(16, random_state=0).fit(np.concatenate(xs)[::10])  # every 10th second is plenty
tables = [np.hstack([change(x), pca.transform(x)]) for x in xs]
chances = out_of_fold(tables, boost)
print(round(score(chances, threshold=0.6, width=5), 3))
```

```text
0.593
```

A small gain: 0.593 against 0.588, so don't count on it. In `predict.py` you would fit the PCA on the train embeddings each run.

### 3. Ask CLIP in words

The embeddings come from CLIP, a model that matches pictures to captions ([how it works](https://openai.com/index/clip/)). So you can embed captions with its **text** side, and compare them with every second. Run this once on your laptop (`pip install open_clip_torch`) and save the result. The box has the same model, but you don't need it there:

```python
import numpy as np
import open_clip
import torch

FOCUSED = ["a screenshot of a code editor", "a terminal window with text", "a screenshot of a programming tutorial",
           "a circuit board design", "a 3D model in CAD software"]
UNFOCUSED = ["a person looking at their phone", "a screenshot of a video game", "a video playing in a browser",
             "a social media feed", "an empty desktop with no windows"]


def text_embeddings(prompts):
    """One L2-normalised CLIP text embedding per prompt, from the same model as the video embeddings."""
    model, _, _ = open_clip.create_model_and_transforms("ViT-B-32", pretrained="laion2b_s34b_b79k")
    tokens = open_clip.get_tokenizer("ViT-B-32")(prompts)
    with torch.no_grad():
        return torch.nn.functional.normalize(model.encode_text(tokens), dim=-1).numpy()


np.save("prompts.npy", text_embeddings(FOCUSED + UNFOCUSED))  # 10 rows of 512, about 20 KB: commit it
```

Now every second has 10 similarities, one per caption. Use them with no training, as a rough guess, or as features:

```python
from better import *
from features import change

texts = np.load("prompts.npy")


def zero_shot(x):
    """The chance that the closest captions are the unfocused ones. No training."""
    logits = 100 * x @ texts.T  # CLIP's own scale
    p = np.exp(logits - logits.max(axis=1, keepdims=True))
    return (p / p.sum(axis=1, keepdims=True))[:, 5:].sum(axis=1)


print(round(score([zero_shot(x) for x in xs], threshold=0.6), 3))
print(round(score(out_of_fold([x @ texts.T for x in xs], boost), threshold=0.4), 3))
print(round(score(out_of_fold([np.hstack([change(x), x @ texts.T]) for x in xs], boost), threshold=0.6), 3))
```

```text
0.213
0.345
0.583
```

- **No training at all scores 0.21.** That beats flagging everything, with ten captions and no train data.
- **10 caption columns score as well as 512 raw ones** (0.345 against 0.337), so captions are a good way to say what's on screen.
- Next to `change` they add almost nothing (0.583 against 0.578). Write better captions, and try more of them: people don't only slack on phones.

### 4. Look at the frames yourself

The embeddings are CLIP's view. A different model sees different things. The box gives you the frames of every test video (`test/frames/<id>/000000.jpg`...) and these models with no download: MobileNet V3 Small, ResNet-50, EfficientNet-B0 and DINOv2-small ([what's installed](https://haggle.hackclub.com/guides/slacking-ship/)):

```python
from pathlib import Path

import numpy as np
import torch
from PIL import Image
from torchvision.models import MobileNet_V3_Small_Weights, mobilenet_v3_small

weights = MobileNet_V3_Small_Weights.DEFAULT
model = mobilenet_v3_small(weights=weights).eval()
model.classifier = torch.nn.Identity()  # drop the 1000-way head: keep the 576 numbers describing the frame
preprocess = weights.transforms()


def embed_frames(folder, batch=64):
    """One row of 576 numbers per frame, in frame order."""
    paths = sorted(Path(folder).glob("*.jpg"))
    rows = []
    with torch.no_grad():
        for i in range(0, len(paths), batch):
            images = torch.stack([preprocess(Image.open(p).convert("RGB")) for p in paths[i:i + batch]])
            rows.append(model(images).numpy())
    return np.concatenate(rows) if rows else np.zeros((0, 576), dtype=np.float32)
```

The catch: train videos don't come with frames. To train on these numbers, make frames for the train videos you want ([Start Caught Slacking](#start-caught-slacking), step 5), run `embed_frames` on them once, and `np.save` the results. Then `predict.py` runs the same function on `test/frames`. Gains here are unproven: our best score so far uses only the given embeddings. Try it when you've run out of cheaper ideas.

### 5. The 60-minute budget

The hidden run is 60 minutes on 8 CPUs, with no GPU, for about 1,555 videos and 90,000 frames. Divide: 3,600 seconds over 90,000 frames is **40 milliseconds a frame** for everything, with all 8 CPUs. Plan around that:

- **The given embeddings cost nothing.** `change` and LightGBM on them take seconds. That's the whole of this guide's best score.
- **A model on every frame costs what it costs.** MobileNet V3 Small took 21 ms a frame on 2 laptop threads. CLIP-sized models are about 20 minutes for the hidden set, DINOv2-small about 35. Time yours on 20 videos before you build on it.
- **Training runs inside your `predict.py`, every time.** The demo run gets only 10 minutes. If training takes more than a few minutes, train on your laptop, save the model, and load it in `predict.py`:

```python
import joblib

joblib.dump(model, "model.joblib")  # on your laptop, then commit it (GitHub's limit is 100 MB)
model = joblib.load("model.joblib")  # in predict.py
```

Use the same LightGBM and scikit-learn versions as the box: the Ship tab lists them, and you pin yours in `requirements.txt` if they differ.

### Things that didn't work

Each of these looked clever and lost. We saved you the time:

- **Subtracting each video's average embedding**, so the model sees "what's different from this person's usual screen": 0.18. A game is a game whoever is playing it.
- **Stacking the neighbours' 512 numbers**: 0.33 (see above).
- **Merging stretches that are close**, `max_gap=2`: it joined real stretches into false ones, and scored lower.

### Your new predict.py

Save `features.py` and `stretches.py` as above, and this is the whole program. The first ship's `data.py` is unchanged.

```python
import csv

import numpy as np
from lightgbm import LGBMClassifier

from data import load_train, shrink
from features import change
from stretches import stretches

test = np.load("test/embeddings.npz")
videos = list(csv.DictReader(open("test/videos.csv")))

# The demo run's videos are also in train. Leave them out, so the demo score is honest.
_, xs, ys = load_train(skip={row["id"] for row in videos})
x, y = shrink(np.concatenate([change(x) for x in xs]), np.concatenate(ys))
model = LGBMClassifier(n_estimators=200, learning_rate=0.05, verbose=-1).fit(x, y)

with open("predictions.csv", "w", newline="") as f:
    out = csv.writer(f)
    out.writerow(["id", "start", "end"])
    for row in videos:
        seconds = test[row["id"]].astype(np.float32)
        if len(seconds):  # a video without frames gets no rows
            chance = model.predict_proba(change(seconds))[:, 1]
            for start, end in stretches(chance, threshold=0.6, width=5, min_seconds=3):
                out.writerow([row["id"], start, min(end, float(row["duration"]))])
```

Run it the same way as the first ship: `make_test.py`, then `python predict.py`. Training takes about 10 seconds. Commit, push and ship again.

What the box gives your code is in [Ship Caught Slacking](https://haggle.hackclub.com/guides/slacking-ship/). To go past the given embeddings, [Find the unfocused seconds](#find-the-unfocused-seconds) covers your own model on the frames, and how to learn from your mistakes.

## Find the unfocused seconds

This guide is for going past the given embeddings: your own numbers from the frames, and learning from where your model is wrong. Do these first, because they have the model, the scoring and the settings:

1. [Your first Week 2 ship](#your-first-week-2-ship)
2. [From seconds to stretches](#from-seconds-to-stretches)
3. [Beat the baseline](#beat-the-baseline)

### 1. Learn from your mistakes

A score tells you how good you are. The mistakes tell you what to build next. This works with any model. It uses the `out_of_fold` helper from [Beat the baseline](#beat-the-baseline) and its best features:

```python
from better import *
from features import change
from stretches import stretches

SETTINGS = dict(threshold=0.6, width=5, min_seconds=3)
chances = out_of_fold([change(x) for x in xs], boost)

has_stretch = [i for i, v in enumerate(videos) if v["segments"]]
missed = [i for i in has_stretch if score(chances, [i], **SETTINGS) == 0]  # slacking we found none of
false_alarms = [i for i, v in enumerate(videos) if not v["segments"] and stretches(chances[i], **SETTINGS)]
print(len(has_stretch), "videos with a stretch;", len(missed), "missed completely;", len(false_alarms), "false alarms")

for i in missed[:5]:
    print(videos[i]["id"], "marked", videos[i]["segments"], "we said", stretches(chances[i], **SETTINGS))
```

```text
1073 videos with a stretch; 803 missed completely; 192 false alarms
```

That's 3 in 4 videos with slacking, and the score is still 0.59. The reason: the score counts **time**. The missed stretches have a median of 1.5 seconds. The ones we caught have a median of 7 seconds, and they hold 2 in 3 of all the unfocused time. So:

- Find what the model gets wrong in the **long** stretches first: they're worth the most.
- Then open some missed videos, jump to the marked time and look. Is it slacking that looks like work, or work that looks like play? Each pattern is a feature to try.
- Some mistakes are the reviewer's: each video was marked by one person. Don't chase every one.

### 2. Plain numbers from the frames

The box gives every test video as frames ([what's in the box](https://haggle.hackclub.com/guides/slacking-ship/)). Here are three cheap numbers per frame: how bright it is, how varied, and how much it changed since the frame before. It's the same idea as `change`, from the pixels. Install OpenCV with `pip install opencv-python-headless`.

```python
from pathlib import Path

import cv2
import numpy as np


def frame_numbers(folder):
    """Three numbers per frame: how bright, how varied, and how much it changed since the frame before."""
    rows, before = [], None
    for path in sorted(Path(folder).glob("*.jpg")):
        gray = cv2.imread(str(path), cv2.IMREAD_GRAYSCALE).astype(np.int16)
        changed = 0.0 if before is None else np.abs(gray - before).mean()
        rows.append([gray.mean(), gray.std(), changed])
        before = gray
    return np.array(rows)
```

`frame_numbers("test/frames/<id>")` gives one row per second. Train videos don't come with frames. Make them for the videos you want, with the FFmpeg command in [Start Caught Slacking](#start-caught-slacking) (step 5), run `frame_numbers` once on each, and `np.save` the results so you never redo it. Then stack them next to the `change` columns and train as in [Beat the baseline](#beat-the-baseline). It's cheap in the box too: about 8 milliseconds a frame on my laptop.

Try other things a frame can tell you: how much of it is dark (a dark-theme editor against a bright game), how many sharp edges it has (text), the color histogram.

### 3. A bigger model on the frames

A pretrained vision model turns each frame into hundreds of numbers, like CLIP did. [Beat the baseline](#beat-the-baseline), step 4, has the code, and the 60-minute math that decides what's affordable. Use it only after you've used up the cheaper ideas: a bigger model is slower, and it needs frames for your training videos.

### What to read

The [Guides page](https://haggle.hackclub.com/guides/) lists a short course or doc for each step: pandas, scikit-learn, CLIP, timm and more. They are the links at the bottom, picked for what this week uses.

When you're ready, [Ship Caught Slacking](https://haggle.hackclub.com/guides/slacking-ship/) has what the box gives `predict.py` and its time limits.
