---
title: "3D Mountain"
description: "Create a 3D mountain with Python data viz tools."
type: workshop
authors:
  - { name: "shivesh01", github: "shivesh01" }
source: "https://workshops.hackclub.com/3d_mountain/"
license: "CC BY-SA 4.0"
topics: ["Software"]
category: "Data and charts"
languages: ["Python"]
difficulty: beginner
time: "30 minutes"
thumbnail: "https://cdn.hackclub.com/01a29d45-cb57-78a8-87b7-59b81d1d8faf/0workshop1.gif"
imported: true
last_checked: "2026-12-27"
changed: improved
---
Mountains are fun! Here, check out this mountain on Google Maps:

![Mount san bruno](https://cdn.hackclub.com/01a29d45-c437-7eda-8eeb-3c7b30a7b233/0ezgif.com-gif-maker.gif)    

The reason I'm showing you this is because you're going to make your own mountain with Python! 🐍🚀

![amaze g.i.f](https://cdn.hackclub.com/01a2b487-4833-705c-9d87-8d48d12ec689/giphy.gif)

## Getting started

1. [Set up Python](/docs/place-to-code/#python) on your own computer and make a file called `main.py`.
2. Download the [mountain's data](https://raw.githubusercontent.com/plotly/datasets/master/api_docs/mt_bruno_elevation.csv) (right-click the page, then **Save As**) and save it as `mountain.csv`, in the same folder.
3. Add the packages we'll use. [Add a package](/docs/place-to-code/#add-a-package) shows how to open a terminal in your folder, then run:

```sh
python -m pip install pandas matplotlib
```

Run your code with `python main.py` in that terminal. If you have both files and the packages, you're ready to move on to the next step!

---

We're going to use two libraries for this workshop, `pandas` and `matplotlib`.

Start by importing these libraries at the top of the `main.py` file:

```python
import pandas as pd
import matplotlib.pyplot as plt
```

- `pandas` allows importing and working with data from datasets. We're going to use it to manage our CSV file.
- `matplotlib` is a library for data visualization—histograms, scatter plots and bar graphs, etc. We're going to use it to make our mountain.

Once you've imported these libraries, add a blank line, then add:

```python
DataFrame = pd.read_csv('mountain.csv', index_col=0)
```

Here, we're creating a variable called `DataFrame`, which will use `pandas` to read the `mountain.csv` file. The first column only numbers the rows, so `index_col=0` tells `pandas` it isn't part of the mountain.

What's in the file is a grid: 25 rows and 24 columns of heights. To plot it, we need a list of points instead, where each point says which column, which row and how high.

Under that line, add:

```python
DataFrame = DataFrame.unstack()
```

The `unstack()` function turns the grid into one long list of heights, one column of the grid after another. Each height keeps a label saying which column and row it came from. This label is called the **index**. With a tiny 2 by 2 grid, it looks like this:

```text
     0   1            0  0    10
0   10  20     ->        1    30
1   30  40            1  0    20
                         1    40
```

Under that, add:

```python
DataFrame = DataFrame.reset_index()
```

The column and row numbers are still paired up in the index. `reset_index()` moves them out of the index into two ordinary columns, next to the heights.

Under that, add:

```python
DataFrame.columns = ['X', 'Y', 'Z']
```

Your three columns don't have useful names yet, so we give them some. `X` is the column of the grid, `Y` is the row, and `Z` is the height. `X` and `Y` say where a point is on the map, and `Z` says how tall the mountain is there.

Fun fact: we have exactly 600 points.

Under that, add:

```python
DataFrame['X'] = DataFrame['X'].astype(int)
```

The `X` values came from the column names at the top of the file, and `pandas` reads column names as text, not numbers. Text is sorted letter by letter, so `"10"` comes before `"2"`, and your mountain could come out scrambled. `astype(int)` turns the text into whole numbers. `Y` is already made of numbers.

Under this line, add:

```python
fig = plt.figure(figsize=(6, 8))
```

Here, we're using `plt.figure()` to create a figure window and assigning it to a variable called `fig`.

Next, add:

```python
ax = fig.add_subplot(projection='3d')
```

`fig.add_subplot()` with the argument `projection='3d'` adds three-dimensional axes to the figure window. This is stored in a variable called `ax`.

Next, add:

```python
ax.plot_trisurf(DataFrame['X'], DataFrame['Y'], DataFrame['Z'], cmap=plt.cm.jet, linewidth=0.2)
```

This creates a three-dimensional plot. `plot_trisurf` joins neighbouring points into small triangles, which together make the surface.

- `cmap` defines the colormap of the plot. We're using the `jet` colormap, which colours the surface by height. Learn more about the different types of colormaps [here](https://matplotlib.org/stable/users/explain/colors/colormaps.html).
- `linewidth=0.2` sets how thick the lines along the triangle edges are.

![colormap list](https://cdn.hackclub.com/01a29d45-c457-7788-b435-34cdf29a0933/0colormap.gif)

Next, add:

```python
plt.title("Mount Bruno")
plt.xlabel("x axis")
plt.ylabel("y axis")
```

- `plt.title` adds a title to the plot
- `plt.xlabel` and `plt.ylabel` add labels to the x and y-axis of the plot.

Next, let's display the plot!

```python
plt.show()
```

Run `python main.py`. `plt.show()` opens an interactive window. Drag the mountain to turn it around and look at the ridges from the side.

---

<details>

<summary>Final Code</summary>

```python
import pandas as pd


import matplotlib.pyplot as plt


DataFrame = pd.read_csv('mountain.csv', index_col=0)

DataFrame = DataFrame.unstack()

DataFrame = DataFrame.reset_index()

DataFrame.columns = ['X', 'Y', 'Z']

DataFrame['X'] = DataFrame['X'].astype(int)

fig = plt.figure(figsize=(6, 8))

ax = fig.add_subplot(projection='3d')

ax.plot_trisurf(DataFrame['X'], DataFrame['Y'], DataFrame['Z'], cmap=plt.cm.jet, linewidth=0.2)

plt.title("Mount Bruno")
plt.xlabel("x axis")
plt.ylabel("y axis")


plt.show()
```

</details>

![Demo](https://cdn.hackclub.com/01a29d45-cdae-73bb-a979-0f5e82a65847/0ezgif.com-gif-maker__1_.gif)

Congrats!!! You've completed the workshop! Pretty simple, right?

## Hacking

![congratulations g.i.f](https://cdn.hackclub.com/01a2b487-581d-7a4d-b97b-70623ca0bf9c/2workshop_happy.gif)

Now that you've explored how to make a basic 3D mountain, the possibilities are endless. Real data scientists use Python, along with the tools you used in this workshop, to make complex data visualizations. Here are a few examples I came up with that you can try—but try finding some interesting things you can do in addition to these!

- Example 1, using a CSV from Kaggle to make a 3D Volcano.
  - [See how it looks](https://cdn.hackclub.com/019c258d-ef6f-72d4-ab9a-b95e3ffc462c/0volcano.gif)
- Example 2, using Array, and Cos function to make a Surface plot.
  - [See how it looks](https://cdn.hackclub.com/019c258c-64fb-75a2-b87a-12bc7cf63b83/0screenshot_2021-01-10_at_15.24.00.png)
- Example 3, using Loops, List, and Sin function to make the contour plot.
  - [See how it looks](https://cdn.hackclub.com/01a2b5be-4cd6-7e83-b57d-47d5a928047f/1screenshot_2021-01-10_at_15.25.30.png)

Happy hacking!
