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
difficulty: intermediate
time: "1 hour"
thumbnail: "https://cdn.hackclub.com/01a29d45-cb57-78a8-87b7-59b81d1d8faf/0workshop1.gif"
imported: true
last_checked: "2026-12-27"
---
Mountains are fun! Here, check out this mountain on Google Maps:

![Mount san bruno](https://cdn.hackclub.com/01a29d45-c437-7eda-8eeb-3c7b30a7b233/0ezgif.com-gif-maker.gif)    

The reason I'm showing you this is because you're going to make your own mountain with Python! 🐍🚀

![amaze g.i.f](https://cdn.hackclub.com/01a2b487-4833-705c-9d87-8d48d12ec689/giphy.gif)

## Getting started

1. [Set up Python](/guides/place-to-code/#python) on your own computer and make a file called `main.py`.
2. Download the [mountain's data](https://raw.githubusercontent.com/plotly/datasets/master/api_docs/mt_bruno_elevation.csv) (right-click the page, then **Save As**) and save it as `mountain.csv`, in the same folder.
3. Add the packages we'll use. [Add a package](/guides/place-to-code/#add-a-package) shows how to open a terminal in your folder, then run:

```sh
python -m pip install pandas numpy matplotlib
```

Run your code with `python main.py` in that terminal. If you have both files and the packages, you're ready to move on to the next step!

---

We're going to use 3 libraries for this workshop: `pandas`, `numpy`, `matplotlib`, and `mpl_toolkits`.

Start by importing these libraries at the top of the `main.py` file:

```python
import pandas as pd
import numpy as np
import matplotlib.pyplot as plt
from mpl_toolkits.mplot3d import Axes3D
```

- `pandas` allows importing and working with data from datasets. We're going to use it to manage our CSV file.
- `numpy` is a library that allows for easy scientific computing. We're going to use it to manage arrays in this workshop.
- `matplotlib` is a library for data visualization—histograms, scatter plots and bar graphs, etc. We're going to use it to make our mountain.
- The `mpl_toolkits` are collections of functions that extend the `matplotlib` application. This will enable us to plot in a 3D plane, rather than 2D.

Once you've imported these libraries, add a blank line, then add:

```python
DataFrame = pd.read_csv('mountain.csv', index_col=0)
```

Here, we're creating a variable called `DataFrame`, which will use `pandas` to read the `mountain.csv` file. The first column only numbers the rows, so `index_col=0` tells `pandas` it isn't part of the mountain.

Under that line, add:

```python
DataFrame = DataFrame.unstack()
```

The `unstack()` function unstacks the row to columns. Here's a diagram that shows how it works:

![unstack img](https://cdn.hackclub.com/01a29d45-c715-7091-b03b-3f5d92505d32/0reshaping_unstack.png)

Under that, add:

```python
DataFrame = DataFrame.reset_index()
```

When you concatenate, sort, join or do some rearrangements with your `DataFrame`, the index gets shuffled or out of order. To reset the index of a `DataFrame`, we use `reset_index()` to resort the indexes.

![reset index](https://cdn.hackclub.com/01a29d45-c456-7221-a672-7f5eb0b55f3d/0reshaping_unstack_.png)

Under that, add:

```python
DataFrame.columns = ['X', 'Y', 'Z']
```

Your `DataFrame` contains three columns without labels, so we need to assign labels to the columns. `DataFrame.columns` assigns the first column to `X`, the second to `Y`, the third to `Z`. In our 3D graph, this will correspond to latitude, longitude, and altitude.

Fun fact: we have exactly 600 coordinates.

Under that, add:

```python
DataFrame['X'] = pd.Categorical(DataFrame['X'])
```

`Categorical` is a `pandas` data type which is used to save memory space and speed up computation. you can convert using syntax `pd.Categorical()` with parameter `DataFrame['X']`.

Next, add:

```python
DataFrame['X'] = DataFrame['X'].cat.codes
```

By using `cat.codes`, we get unique integer values for each value of `X` in an array in the position if the actual values, even if the value is none. Then, it returns a unique numeric value.

Suppose your data contains a column named "Birds" with 100 rows, which has only two types of values—parrot and owl—repeated in rows. Even though we only have two types of data, we have 100 rows of them so the computer will treat every value as unique. To save memory, we specify the similar set of values as a category, so that the computer doesn't allocate memory every time it encounters that value. Instead, it will just assign a reference to the value. If this sounds like gibberish to you, don't worry—all you need to know is that we're doing some fancy computer memory saving things.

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

This creates a three-dimensional plot.

- `cmap` defines the colormap of the plot. We're using the `jet` colormap. Learn more about the different types of colormaps [here](https://matplotlib.org/tutorials/colors/colormaps.html).
- `linewidth=0.2` makes the curves smoother.

![colormap list](https://cdn.hackclub.com/01a29d45-c457-7788-b435-34cdf29a0933/0colormap.gif)

Next, add:

```python
plt.title("Mount San Bruno")
plt.xlabel("x axis")
plt.ylabel("y axis")
```

- `plt.title` adds a title to the plot
- `plot.xlabel` and `plot.ylabel` add labels to the x and y-axis of the plot.

Next, let's display the plot!

```python
plt.show()
```

`plt.show` opens an interactive window that displays your figure.

---

<details>

<summary>Final Code</summary>

```python
import pandas as pd

import numpy as np

import matplotlib.pyplot as plt

from mpl_toolkits.mplot3d import Axes3D

DataFrame = pd.read_csv('mountain.csv', index_col=0)

DataFrame = DataFrame.unstack()

DataFrame = DataFrame.reset_index()

DataFrame.columns = ['X', 'Y', 'Z']

DataFrame['X'] = pd.Categorical(DataFrame['X'])

DataFrame['X'] = DataFrame['X'].cat.codes

fig = plt.figure()

ax = fig.add_subplot(projection='3d')

ax.plot_trisurf(DataFrame['X'], DataFrame['Y'], DataFrame['Z'], cmap=plt.cm.jet, linewidth=0.2)

plt.title("Mount San Bruno")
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
