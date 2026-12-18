---
title: "Catch fraud with machine learning"
description: "Train a model to spot fraudulent sign-ups."
type: guide
authors:
  - { name: "Haggle" }
ysws: haggle
topics: [AI]
difficulty: intermediate
time: "2 hours"
source: "https://haggle.hackclub.com"
---

# Guides

Know some Python, new to ML? Start here.

## How haggle works

[Set up VS Code and Hackatime](https://haggle.hackclub.com/guides/setup/) [Your first ship](https://haggle.hackclub.com/guides/first-ship/)

## New to ML?

You need basic Python. Go top to bottom, or skip what you know.

1. 1Read the data [Kaggle: PandasLoad train.csv, pick columns, find what's missing](https://www.kaggle.com/learn/pandas) [10 minutes to pandasThe official tour, for looking things up](https://pandas.pydata.org/docs/user_guide/10min.html)
2. 2Your first model [Kaggle: Intro to Machine LearningPredict a number from a table and check your score: Week 1 in small](https://www.kaggle.com/learn/intro-to-machine-learning)
3. 3Get better [Kaggle: Intermediate Machine LearningEmpty cells, text columns and XGBoost, all in train.csv](https://www.kaggle.com/learn/intermediate-machine-learning) [Kaggle: Feature EngineeringMake new columns, like lines of code per active day](https://www.kaggle.com/learn/feature-engineering) [Training on the log of the targetTrain on log(hours): it's how RMSLE scores](https://scikit-learn.org/stable/auto_examples/compose/plot_transformed_target.html) [House Prices on KagglePractice on a twin task: a table, a number, a log-scale score](https://www.kaggle.com/competitions/house-prices-advanced-regression-techniques)
4. 4Ship it [Git in VS CodeCommit your repo and publish it to GitHub](https://code.visualstudio.com/docs/sourcecontrol/overview)

[![](https://assets.hackclub.com/icon-rounded.svg) haggle](https://haggle.hackclub.com/)

[Ship](https://haggle.hackclub.com/competitions/caught-slacking/submit/)

- [Home](https://haggle.hackclub.com/)
- [Competitions](https://haggle.hackclub.com/competitions/)
- [Leaderboard](https://haggle.hackclub.com/leaderboard/)
- [Prizes](https://haggle.hackclub.com/prizes/)
- [Shop](https://haggle.hackclub.com/shop/)
- [Guides](https://haggle.hackclub.com/guides/)
- Community
- [Hack Club Slack](https://hackclub.slack.com/channels/haggle)
- [Code of conduct](https://hackclub.com/conduct/)

[![](https://assets.hackclub.com/flag-standalone.svg) A program by **Hack Club**](https://hackclub.com)

[Guides](https://haggle.hackclub.com/guides/)

# Your first ship

A **ship** is your project, sent to us to score. It counts when it has all four, following Hack Club's [shipping rules](https://hackclub.gitbook.io/ysws-project-submission-guidelines/BLBRN8LIfoCZhFV6oMNR):

1. A **public GitHub repo** with a `predict.py` we can run, a README that says what your model does and how to run it (not the starter template), and a commit every 30 minutes or so. More than 60 minutes of coding without a commit gets the ship disqualified.
2. A **description**: what your model does now, what you tried, what worked.
3. A **screenshot** of your project running: your notebook, a chart or your results. A still image, no GIFs or videos. Ship pages are public, so keep anything private out of it.
4. Your **Hackatime projects**, with the hours tracked in VS Code ([how](https://haggle.hackclub.com/guides/setup/)). Connect Hackatime on the Ship tab, then pick your projects from the list. Hackatime is required: hours it didn't track don't count. Add your [Lapse](https://lapse.hackclub.com) timelapse links too, as a backup. Publish them on Lapse first: we check each link there.

**Hours.** Your first ship each week needs at least 30 minutes on Hackatime. Ships after it need none. A project (one GitHub repo) counts only with 2 hours across its ships that week.

You don't build a website. Once your ship is scored, it gets its own page where anyone can play detective against your model or try it on their own data, and that page is your **playable URL**.

### What predict.py does

When you ship, we put `train.csv` and `test.csv` next to your `predict.py`, run `python predict.py` with no internet, and read the `predictions.csv` it writes. We do this twice: first with 20 public projects as `test.csv` (those guesses go on your ship's page), then with the hidden projects (those become your score). Just read whatever `test.csv` you're given:

```
project_id,hours_spent
3f9a1c0b2e,12.5
```

One row for every project in `test.csv`, each run done within 10 minutes, on CPU only. `test.csv` has the same columns as `train.csv` minus `hours_spent`, `log_hours` and `hours_bucket`. pandas, scikit-learn, XGBoost, LightGBM and CatBoost are already installed (the Ship tab lists the exact versions); anything else goes in `requirements.txt`, which we install with internet before your code runs. If you save a model file, save it with the same scikit-learn version or pin yours in `requirements.txt`. Never upload `train.csv` to GitHub: add `*.csv` to your `.gitignore`.

### Step by step

1. Download `train.csv` from the Data tab and set up VS Code ([setup guide](https://haggle.hackclub.com/guides/setup/)).
2. Explore the data and train a model in a notebook. Check your score on part of `train.csv` you held back.
3. Put your best model in `predict.py`. To try it, save a few rows of `train.csv` without the answer columns as `test.csv` and run `python predict.py`.
4. Put the folder on GitHub as a **public** repo: [Git and GitHub in VS Code](https://code.visualstudio.com/docs/sourcecontrol/overview).
5. Write your README, take a screenshot, and fill in the **Ship** tab. We check your repo first and list anything to fix. Push a fix and press **Check again**, or press **Change the form**: everything you typed is still there.
6. Your ship is scored in a few minutes. You'll get a Slack DM when it's done, and its page tells you if anything went wrong.

### After your first ship

Ship as often as you like, up to 5 a day. From your second ship on, the form starts from your last one: say what you built or tried since, and what took the time. Once the week closes and every ship is in, a person reviews your projects, and you get coins for the hours they approve.

[![](https://assets.hackclub.com/icon-rounded.svg) haggle](https://haggle.hackclub.com/)

[Ship](https://haggle.hackclub.com/competitions/caught-slacking/submit/)

- [Home](https://haggle.hackclub.com/)
- [Competitions](https://haggle.hackclub.com/competitions/)
- [Leaderboard](https://haggle.hackclub.com/leaderboard/)
- [Prizes](https://haggle.hackclub.com/prizes/)
- [Shop](https://haggle.hackclub.com/shop/)
- [Guides](https://haggle.hackclub.com/guides/)
- Community
- [Hack Club Slack](https://hackclub.slack.com/channels/haggle)
- [Code of conduct](https://hackclub.com/conduct/)

[![](https://assets.hackclub.com/flag-standalone.svg) A program by **Hack Club**](https://hackclub.com)

[Guides](https://haggle.hackclub.com/guides/)

# Set up VS Code and Hackatime

**Hackatime is required.** If Hackatime didn't track your hours, we can't count them and your ship can be rejected, so set it up before you write any code. **Record with Lapse too**, as a backup in case Hackatime misses notebook time. **Hours in Google Colab, Kaggle or any other browser notebook don't count**, so work in VS Code. Each step links to the official guide.

1. **Install VS Code and Python.** [Getting started with Python in VS Code](https://code.visualstudio.com/docs/python/python-tutorial).
2. **Turn on Hackatime.** Follow [Hackatime's VS Code guide](https://hackatime.hackclub.com/docs/editors/vs-code). Its setup command does the work.
3. **Connect Hackatime to haggle.** On the [Ship tab](https://haggle.hackclub.com/competitions/hour-detective/submit/), press **Connect Hackatime**. Use the Hackatime account on the same Slack account as your Hack Club sign-in, or the link is refused.
4. **Record with Lapse too.** Start a timelapse at [lapse.hackclub.com](https://lapse.hackclub.com) whenever you code, and share your **entire screen**, not one tab. It's your backup if Hackatime misses notebook time. Lapse works best in Chrome. When you're done, publish it on Lapse and paste its link when you ship.
5. **Get notebooks working.** [Jupyter notebooks in VS Code](https://code.visualstudio.com/docs/datascience/jupyter-notebooks).
6. **Start your project.** Download `train.csv` from the [Data tab](https://haggle.hackclub.com/competitions/hour-detective/data/), put it in a new folder, open the folder in VS Code and create a notebook (a file ending in `.ipynb`). Install what you use, like `pip install pandas scikit-learn`.
7. **Save and commit as you go.** Save often (**Ctrl + S**, or Cmd + S on a Mac): Hackatime notices notebook work when you save. **Commit every 30 minutes** ([Git in VS Code](https://code.visualstudio.com/docs/sourcecontrol/overview)): more than 60 minutes of coding without a commit gets your ship disqualified.
8. **Check it's tracked.** After a few minutes of coding, open [hackatime.hackclub.com](https://hackatime.hackclub.com): it shows how much you've logged today. If it shows nothing, fix it before you keep going.

[![](https://assets.hackclub.com/icon-rounded.svg) haggle](https://haggle.hackclub.com/)

[Ship](https://haggle.hackclub.com/competitions/caught-slacking/submit/)

- [Home](https://haggle.hackclub.com/)
- [Competitions](https://haggle.hackclub.com/competitions/)
- [Leaderboard](https://haggle.hackclub.com/leaderboard/)
- [Prizes](https://haggle.hackclub.com/prizes/)
- [Shop](https://haggle.hackclub.com/shop/)
- [Guides](https://haggle.hackclub.com/guides/)
- Community
- [Hack Club Slack](https://hackclub.slack.com/channels/haggle)
- [Code of conduct](https://hackclub.com/conduct/)

[![](https://assets.hackclub.com/flag-standalone.svg) A program by **Hack Club**](https://hackclub.com)

---

*First published on [haggle.hackclub.com](https://haggle.hackclub.com). Moved here with small layout changes.*
