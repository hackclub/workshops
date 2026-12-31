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
time: "6 hours"
imported: true
changed: improved
---

## Start Caught Slacking

Caught Slacking asks a slippery question. Given a coding timelapse, which stretches did a reviewer label as unfocused? An editor, a browser and a game might all be part of the same project. We're predicting labels, not measuring anyone's work ethic.

You'll turn one row of numbers per second into a CSV of stretches and measure the overlap with the labels. You can do the whole exercise locally, without a competition account or a GPU.

### 1. Get the data

Make a new project folder. Use a Python 3 virtual environment, and run `python -m pip install numpy pandas scipy scikit-learn`. Run the examples from the project folder. Pick **one** of these datasets.

**Practice data.** Save this as `practice.py` and run `python practice.py` once. It creates a new `train` folder. It deliberately stops if that folder already exists.

```python
import json
from pathlib import Path
import numpy as np

folder = Path("train")
folder.mkdir()
rng = np.random.default_rng(42)
videos, arrays = [], {}
for i in range(160):
    name = f"clip{i:03d}"
    x = rng.normal(size=(48, 512))
    segments = []
    if i % 4 == 0:
        start = int(rng.integers(5, 34))
        end = start + int(rng.integers(4, 11))
        segments = [[start, end]]
        x[start:end] *= 0.4
        x[start:end, 0] += 3.5
        x[start:end] += rng.normal(size=512)
    x /= np.linalg.norm(x, axis=1, keepdims=True)
    arrays[name] = x.astype(np.float16)
    videos.append(dict(id=name, person=f"p{i // 8:02d}", duration=len(x), segments=segments))

(folder / "train.json").write_text(json.dumps(videos))
np.savez(folder / "embeddings.npz", **arrays)
```

These are made-up unit vectors with the same shape as the real embeddings. Each marked stretch shares a random pattern, a bit like a screen standing still. Column zero gets an extra nudge so even our first model has a clue. There are 20 fictional people and 160 clips. Your scores here test your code. They say nothing about how it works on real videos.

**Original data, if you have access.** Get `train.json` and `embeddings.npz` from the [Haggle data page](https://haggle.hackclub.com/competitions/caught-slacking/data/) and put both inside `train/`. The labels require sign-in. Keep the two files from the same dataset together. Add `train/`, `test/`, `videos/` and `predictions.csv` to `.gitignore`. Leave real people's data private.

The example outputs and scores below are from the original data. With the practice data you'll get different numbers. You can skip the optional video and caption experiments.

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

On the original data, the authors found the following.

- **How many timelapses have any unfocused time?** About 1 in 6.
- **How much of all the video is unfocused?** About 4 seconds in 100.
- **How long are the videos?** Half are under 45 seconds, most under 2 minutes, a few run past 20 minutes.
- **How many timelapses does each `person` have?** Half have 5 or fewer, some have over 100. There are 424 people.

The second answer is the whole challenge on these original clips. A model that says "focused" for every second is right 96 times in 100 and scores 0.

### 3. Pick your route

Both datasets have a row of 512 numbers per second, so you can go straight to [What's an embedding?](#whats-an-embedding). With practice data there's no actual video. Use the rows to test the model and the scoring code.

### 4. Optional video inspection

Only use videos you have permission to inspect. For the original data, compare a few videos with labels to some without. Jump to the marked times and note changes on screen. Keep clips and frames private. Times are seconds of the timelapse, and the reviewer's labels may be wrong.

### 5. Optional frame extraction

If you want to try your own vision model, install [FFmpeg](https://ffmpeg.org/download.html). Make a separate output folder for each video. Replace `VIDEO` with the file path and `OUT` with that folder in this terminal command.

```text
ffmpeg -nostdin -loglevel error -i VIDEO -vf fps=1,scale=448:-2 -start_number 0 -q:v 3 OUT/%06d.jpg
```

`000000.jpg` is second 0 and `000001.jpg` is second 1. Use the same settings for train and test. To compare with the original embeddings, use OpenCLIP's `ViT-B-32` with `laion2b_s34b_b79k` weights, its preprocessing and L2 normalization.

## What's an embedding?

An embedding is a list of numbers that describes a picture. For every second of every video, we saved one, so you can train a model without opening a single video. This part shows what they are, how to load them, and how to label them. [Train a first model](#train-a-first-model) is next.

### What's in a row

For each second we took one frame, the picture on screen. We showed it to CLIP, an AI model that learned from millions of pictures with captions. CLIP answered with **512 numbers**.

- Pictures that look alike get numbers that are close.
- A code editor and another code editor: close. A code editor and a game: far.
- You never need to know what number 37 means. You compare rows with each other.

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

Every row is scaled to length 1. That makes a dot product the **cosine similarity**. A value near 1 means the vectors are very similar.

```python
x = x.astype(np.float32)
print(x[0] @ x[1])  # second 0 against second 1

same = (x[:-1] * x[1:]).sum(axis=1)  # every second against the next one
print(same.round(2))
print(same.argmin())
```

On the original example, the lowest value is at `20`. Seconds 20 and 21 look the least alike, right where the stretch ends. With practice data, the first marked interval is `[29, 35]`. Look for the **high** values within the marked stretch. People switch windows to work too, so a change alone isn't a reliable label.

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

With the practice data, you should get `[29 30 31 32 33 34]`. Use the number of rows in the array for `seconds`. The clip duration can differ by a second.

### One table for everything

Put this in a file called `data.py`. Everything below uses it.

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
import numpy as np
from data import load_train

videos, xs, ys = load_train()
x_all, y_all = np.concatenate(xs), np.concatenate(ys)
print(x_all.shape, y_all.mean().round(4))
```

```text
(375033, 512) 0.0478
```

The original data has **375,033 rows** (seconds) and 512 columns, plus a 0 or 1 for each row. The practice data prints `(7680, 512) 0.0371`. About 1 second in 20 is unfocused, so a model that always says "focused" is right 95% of the time and scores 0.

## Train a first model

One small model, one CSV. We'll train a logistic regression using the rows in `train/` and the helper in `data.py`. Save each named Python file beside that folder. Use a notebook or a separate scratch script for the short experiments.

### data.py: add shrink

About 1 second in 20 is unfocused. If the model sees them all, it learns to say "focused" every time. So `shrink` keeps every unfocused second and only three focused ones for each. Add it to the end of `data.py`:

```python
def shrink(x, y):
    """Every unfocused second plus three times as many focused ones, picked at random."""
    rng = np.random.default_rng(0)
    unfocused = np.flatnonzero(y == 1)
    pool = np.flatnonzero(y == 0)
    focused = rng.choice(pool, min(len(pool), 3 * len(unfocused)), replace=False)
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

# Leave out every video from the people in our local test set.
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
3. `stretches` turns runs of high-chance seconds into `(start, end)`, which is what `predictions.csv` holds. The part [From seconds to stretches](#from-seconds-to-stretches), explains why and how to tune it.

### Try it on your laptop

Make a small `test/` set from entire people so no screen appears on both sides of the split. Save this as `make_test.py`.

```python
import csv
import json
import os

import numpy as np

os.makedirs("test", exist_ok=True)
all_videos = json.load(open("train/train.json"))
held_out = set(sorted({v["person"] for v in all_videos})[::5])
videos = [v for v in all_videos if v["person"] in held_out]
embeddings = np.load("train/embeddings.npz")

np.savez("test/embeddings.npz", **{v["id"]: embeddings[v["id"]] for v in videos})
with open("test/videos.csv", "w", newline="") as f:
    out = csv.writer(f)
    out.writerow(["id", "duration", "frames"])
    for v in videos:
        out.writerow([v["id"], v["duration"], len(embeddings[v["id"]])])
```

Run `python make_test.py`, then `python predict.py`. Open `predictions.csv`. Each row after the header gives a clip ID, a start second and an exclusive end. The original data gives rows like these.

```text
id,start,end
3ab3f9e1,8,11
580e0de5,25,28
```

A header with no rows means no run cleared both thresholds. Print a few chances or lower `MIN_SECONDS` and try again. Next you'll compare predictions with the labels across five sets of people.

### README.md

Say what it does and how to run it. Four lines are enough:

```text
# Caught Slacking: logistic regression

Predicts unfocused seconds from the CLIP embeddings with a logistic regression,
then joins runs of high-chance seconds into stretches.

Run: `python predict.py` (needs `train/` and `test/` next to it).
```

## From seconds to stretches

Your model gives each second a score. Now we'll turn those scores into stretches and evaluate them on your laptop.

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

A stretch from second 8 to second 11 is seconds 8, 9 and 10. In `predict.py`, replace your `stretches` function with `from stretches import stretches` and call `stretches(model.predict_proba(seconds)[:, 1], threshold=0.4, min_seconds=3)`.

### Score yourself

Save this local version of the [time-overlap F1 score](https://haggle.hackclub.com/competitions/caught-slacking/) as `scoring.py`. The numerator is twice the seconds predicted correctly as unfocused. Divide by the total labeled time plus the total predicted time. Clip predictions to the video's duration and join overlaps so a second can't count twice.

```python
def f1(actual, predicted, durations):
    matched = labeled = flagged = 0.0
    for truth, guesses, duration in zip(actual, predicted, durations):
        labeled += sum(stop - start for start, stop in truth)
        cursor = 0
        for left, right in sorted(guesses):
            start, stop = max(cursor, left), min(duration, right)
            if stop <= start:
                continue
            flagged += stop - start
            for a, b in truth:
                matched += max(0, min(stop, b) - max(start, a))
            cursor = stop
    total = labeled + flagged
    return 2 * matched / total if total else 1.0


assert f1([[[1, 3]]], [[(2, 4)]], [5]) == 0.5
```

In the check above we predicted two seconds and got one of the two labeled seconds right. Now **hold out whole people**. If one person's videos appear on both sides, the model might learn their screen. [GroupKFold](https://scikit-learn.org/stable/modules/cross_validation.html#group-k-fold) with `groups=people` keeps each person on one side per fold.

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

Try it in a notebook or a new file. Keep using the same session for the tuning examples.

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

On the original dataset, flagging every second scores 0.08, and flagging nothing scores 0. The logistic regression from the first model scores about 0.34.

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

On the original clips, the settings that looked best (0.43) did worse on other people (0.27) than the plain defaults (0.28). People differ a lot and a few long stretches decide the score, so any one number is noisy. Trust a setting only if it helps on both halves. For a final estimate, reserve a separate group of people before any tuning. The folds here reuse the full dataset, including the local CSV test clips.

Next: [Beat the baseline](#beat-the-baseline).

## Beat the baseline

On the real timelapses the first model scored about 0.34. This part has the ideas that moved the score, in order of payoff, and the ones that didn't. Every score here is from the person-grouped test in [From seconds to stretches](#from-seconds-to-stretches). Expect different results with the practice data.

| Idea | Score |
| --- | --- |
| Flag every second | 0.08 |
| Logistic regression on the embeddings (first model) | 0.34 |
| Gradient boosting on the embeddings | 0.35 |
| CLIP captions, no training at all | 0.21 |
| **How much the screen changes, gradient boosting** | **0.59** |
| ...plus 16 numbers of what's on screen | 0.59 |

### Set up

Install LightGBM with `python -m pip install lightgbm`. On a Mac, also run `brew install libomp`, which LightGBM needs. Save the helper as `better.py`. It reuses `cv.py`, and it trains on any table with one row per second:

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
    return LGBMClassifier(n_estimators=200, learning_rate=0.05, verbose=-1)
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
- Pasting the neighbours' 512 numbers next to each second instead (1,536 columns) scores 0.33, a little *worse* than the first model. More columns isn't more information.

The best threshold is higher than before (0.6, not 0.4): a stronger model needs less coaxing. Smoothing with `width=5` helps a little now, as [From seconds to stretches](#from-seconds-to-stretches) hinted.

### 2. What's on screen

`change` describes how much the screen moves. If you want extra information about what's on screen, try fitting a PCA model on the **training rows inside each fold** and transforming both sets with that model. Fitting PCA on all the videos before splitting would let validation data influence the features.

### 3. Ask CLIP in words (real embeddings only)

The embeddings come from CLIP, a model that matches pictures to captions ([how it works](https://openai.com/index/clip/)). So you can embed captions with its **text** side, and compare them with every second. Run this once on your laptop (`pip install open_clip_torch`) and save the result. Skip this step for practice data because random vectors have no relationship to the captions.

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


np.save("prompts.npy", text_embeddings(FOCUSED + UNFOCUSED))  # 10 rows of 512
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

### 4. Look at the frames yourself (optional)

For videos you can inspect, use the FFmpeg command in step 5 above to make frames. Install `torch`, `torchvision` and `pillow` using pip. The first run downloads pretrained weights.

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

Pass the folder for one video to `embed_frames`, then save the results with `np.save`. Use the same preprocessing for each clip. Make sure the frame counts match before combining features.

### Things that didn't work

Each of these looked clever and lost. We saved you the time:

- **Subtracting each video's average embedding**, so the model sees "what's different from this person's usual screen": 0.18. A game is a game whoever is playing it.
- **Stacking the neighbours' 512 numbers**: 0.33 (see above).
- **Merging stretches that are close**, `max_gap=2`: it joined real stretches into false ones, and scored lower.

### Your new predict.py

Save `features.py` and `stretches.py` as above, and this is the whole program. The first model's `data.py` is unchanged.

```python
import csv

import numpy as np
from lightgbm import LGBMClassifier

from data import load_train, shrink
from features import change
from stretches import stretches

test = np.load("test/embeddings.npz")
videos = list(csv.DictReader(open("test/videos.csv")))

# Leave out every video from the people in our local test set.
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

Run `python make_test.py` and `python predict.py` again. Check the new CSV for stretches that end at or before each clip's duration. Use the grouped scores to decide whether these features help.

## Find the unfocused seconds

This part is for going past the given embeddings: your own numbers from the frames, and learning from where your model is wrong. Do these first, because they have the model, the scoring and the settings:

1. [Train a first model](#train-a-first-model)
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

If you have real frames, try a simpler model too. Here are three cheap numbers per frame: how bright it is, how varied, and how much it changed since the frame before. It's the same idea as `change`, from the pixels. Install OpenCV with `pip install opencv-python-headless`.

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

Pass it a folder of frames, like `frame_numbers("frames/<id>")`, and you get one row per second. The `train/` and `test/` folders from this guide don't hold any frames. Make them for the videos you want, with the FFmpeg command in [Start Caught Slacking](#start-caught-slacking) (step 5), run `frame_numbers` once on each, and `np.save` the results so you never redo it. Then stack them next to the `change` columns and train as in [Beat the baseline](#beat-the-baseline). Check that each table has the same number of rows as the corresponding labels.

Try other things a frame can tell you: how much of it is dark (a dark-theme editor against a bright game), how many sharp edges it has (text), the color histogram.

## Finish your experiment

Keep your `predictions.csv` and write the grouped F1 for the first model, the always-flag baseline and the new model in your README. Say which dataset you used. Find one prediction that missed a labeled stretch or flagged a clean clip and describe what you would try next. If your practice model got them all, shorten the fake stretches and see when it starts making mistakes.
