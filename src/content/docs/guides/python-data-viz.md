---
title: "Python Data Viz"
description: "Use Python to make graphs from real data."
type: workshop
authors:
  - { name: "maddieWillett-boop", github: "maddieWillett-boop" }
source: "https://workshops.hackclub.com/python_data_viz/"
license: "CC BY-SA 4.0"
topics: ["Software"]
category: "Data and charts"
languages: ["Python"]
difficulty: beginner
time: "1 hour"
thumbnail: "https://cdn.hackclub.com/01a28fef-6677-7230-9019-2a53a379bd33/0image_from_ios.jpg"
changed: improved
---

![Stonks](https://cdn.hackclub.com/01a28fef-2da4-7f90-bca8-66aa1bb2db1d/0image_from_ios.jpg)

You after you make your first data visualization^

In this workshop you will use python to create basic graphs and visualizations with real data.  First we start off with simpler graph visualizations, and learn how to make them more personalized and complicated! You can hand draw a graph anytime you want, but why not learn how to code one! You will learn and use matplotlib, pandas, and numpy, so you can create any graph or visualization you dream of!

Here is an example of something you will have coded after the workshop:

**![Example of Workshop Product](https://cdn.hackclub.com/01a28fef-304a-7511-a7db-88d10af6e152/0image_from_ios.jpg)**

Source Code of Example: 
``` python
import pandas as pd
import matplotlib.pyplot as plt
import numpy as np

x=np.linspace(0,2,100)
fig,ax=plt.subplots()
ax.plot(x,x,label='Sleep')
ax.plot(x,x**2,label='Worry if sky is falling...')
ax.plot(x,x**3,label='Be a icon')
ax.set_xlabel('Time') #adds X axis label
ax.set_ylabel('Years') #adds Y axis label
ax.set_title("Chicken Little's Plot") #adds a title
ax.legend() #adds a key of the graph
plt.show()
```
   
# Getting started!

Get started by going to [Jupyter](https://jupyter.org/try). When you get to the website you will see something like this...

**![Showing Homepage of Jupyter](https://cdn.hackclub.com/01a28fef-3279-7b34-bdfc-8f518ccc4502/0image_from_ios.jpg)**

Click the middle one (Try JupyterLab)!

Jupyter will spin up a coding environment right in your browser! After a few seconds, you should see this:

![A Jupyter notebook](https://cdn.hackclub.com/01a28fef-352b-7c47-90d3-baf985e4b774/0image_from_ios.jpg)

Click the `+` button at the top left, then select Notebook –> Python 3.

![Screenshot of a Jupyter notebook showing what steps to take](https://cdn.hackclub.com/01a28fef-37c3-7c4e-889d-25480ae67cf6/0image_from_ios.jpg)

You should see a new untitled Juypter notebook.

![An untitled Juypter notebook](https://cdn.hackclub.com/01a28fef-3a64-7cab-86f4-c855c97ef72a/0image_from_ios.jpg)

**Never used Jupyter? Here's all you need to know:**

- A notebook is made of boxes called **cells**. You write code in a cell.
- Press **Shift + Enter** to run the cell you're in, or click the play button at the top. The result shows up right under it.
- Click the **+** button at the top of the notebook to add a new cell.
- Cells remember each other. If you import something in the first cell and run it, the cells below can use it too.
- If something is stuck, choose **Kernel > Restart Kernel** in the menu, then run your cells again from the top.

# Importing Libraries!

First, we need to import the [libraries](https://docs.python.org/3/library/) we will be using for this project. Every programming language has different “classes” that you need to use to access specific variables. The same thing occurs in Python, but instead they are known as libraries.

![Princess Belle in her wonderful library](https://cdn.hackclub.com/01a28fef-3ec2-79df-a392-52d8688fdc6d/0file_from_ios.gif)

In this workshop we will be using [pandas](https://pandas.pydata.org/), [numpy](https://numpy.org/), and [matplotlib](https://matplotlib.org/).

**Pandas**: This is not the furry animal you are thinking of, pandas is a efficient and easy way to use open source data analysis.
![gif of cute pandas](https://cdn.hackclub.com/01a28fef-4260-7fc4-bd03-484c2640dfa7/0file_from_ios.gif)

**Matplotlib**: This is a plotting library using a numerical mathematics extension Numpy.

**Numpy**: This is a python library that is very good with hard mathematical functions and arrays.

# Simple Line Plot!

**Note: Customize your plots and graphs! (Labels, Values, etc.)**

On the first line of your new untitled Jupyter notebook, add the following code:

```python
import pandas as pd 
import matplotlib.pyplot as plt 
```
The above code imports Pandas and Matplotlib into this project so we can have access to certain variables and methods available in these libraries!

Under those two lines, add:

```python
x=[x*2 for x in range (100)]
y=[y*2 for y in range (100)]

plt.plot(x,y)

```
This code segment will create the ranges on our x and y axis and `plt.plot` will plot the points we want! In this example there are no specific points being plot though, we are just making a basic linear function.

Finally, add:

```python
#showing graph
plt.show() 
```
This line will show the graph and points we plotted, basically giving the user an output. 

* *`plt.show()` –> shows the graph output.*
* *`plt.plot(x,y)` —> plots your points.*

Click the play button near the top of your window.

**You should get something that looks like this...**

**![basic linear graph trending upwards](https://cdn.hackclub.com/01a28fef-44bb-7396-b9ff-6ca8d6175b5e/0image_from_ios.jpg)**

![Jupyter notebook with code and example](https://cdn.hackclub.com/01a28fef-46f7-7765-a13f-1b002784590d/0image_from_ios.jpg)


# Simple Bar Graph!
In a new section of your Jupyter notebook, add:

```python 
import pandas as pd
import matplotlib.pyplot as plt
import random
```
This code above imports the libraries again. Notice that we import another library called `random`. This will allow for a random number to be chosen each time we have a `y` value. You'll be able to see this later in our code!

Next, add:

```python
x=['Tacos','Burritos','Churros']
y=[random.randint(0,30), random.randint(0,90),random.randint(0,10)]
plt.bar(x,y)
plt.show()
``` 

The code above names each of the bars (defines x and y lines), creates random values of Y using ```random.randint()```, plots our points, and shows the graph!

When you click the play button again, you should see something like this:

**![bar graph](https://cdn.hackclub.com/01a28fef-4983-7a8f-93a5-525814790ffd/0image_from_ios.jpg)**

![jupyter notebook with code and bar graph](https://cdn.hackclub.com/01a28fef-4c0f-794c-934a-804563141c5e/0image_from_ios.jpg)

# Let's Make It A Little More Complicated!

We are going to make a more personalized graph using three different functions.

## Step One! 

I am sure you all have already guessed it hehe, import your libraries!!!!!!!!!!

![Kermit the Frog Dancing!](https://cdn.hackclub.com/01a28fe8-635d-7538-801d-ba66c46e2c38/0file_from_ios.gif)

 ```python
import matplotlib.pyplot as plt 
import numpy as np
```
*Notice that we will be using numpy this time! :)*

### Hold up...what does matplotlib even do?

I am sooooo glad you asked! 

To create the graph we want to make we will be using the matplotlib library! It will...

- Create an outline

- Create axes

- Create axes ranges

- Allow us to plot points

![Amazed Monkey Meme](https://cdn.hackclub.com/01a28fef-500c-7dd0-af74-1d6c0ede4799/0file_from_ios.gif)

### Okay now lets get back to it...

*Make sure your libraries are imported!*

## Step Two!

The code below creates the skeleton of a graph, plots points, and shows output!
```python
#creates figure (graph skeleton)
fig,ax=plt.subplots()
#plots points
ax.plot([1,2,3,4],[1,4,2,3])
plt.show()
```
     
*Something new you may have noticed is the use of fig, or aka [figure](https://matplotlib.org/api/_as_gen/matplotlib.pyplot.figure.html)*.

In the code above, and anytime you want to create a graph you will be using fig. For example, in our code so far we have used…

```python
fig,ax=plt.subplots()
```
...which creates a figure with a single axis.

Here are a few different ways you can use fig:
```python
fig=plt.figure() #creates empty graph returns with num. figues
fig,ax=plt.subplots(2,2) #creates 1 figure with 4 graphs
```
Check it out in your Jupyter Editor!

*Can you tell I have a strange fascination with random things dancing hehe!*

## Step Three!

*Make sure libraries are imported, look back @ Step One if needed*.

Put the code from Step Three to Step Six together in one cell. Jupyter shows a graph when its cell finishes, so lines you add from a later cell won't show up on it.

Set up spacing of your x and y axis...
 ```python
 x=np.linspace(0,2,100)
 ```

\*Make sure your libraries are imported!

## Step Four!

Create a figure! Scroll back up to see how to write that code...
Here's a hint:

`fig,ax=plt._____()`

*Still stuck? Replace the underscores with `subplots`, so the line reads `fig,ax=plt.subplots()`.*

Your graph should look something like this...

**![After Step Two Example ](https://cdn.hackclub.com/01a28fef-52ad-7614-b4ab-3755879261d9/0image_from_ios.jpg)**

## Step Five!

Now we can plot some lines, in this part customize it however you want!

This example is going to have 3 basic functions (linear, squared, and cubed) but you can fancy yours up any way you want!

```python 
ax.plot(x,x,label='Sleep')
ax.plot(x,x**2,label='Worry if sky is falling...')
ax.plot(x,x**3,label='Be a icon')
```

*`label=` will be the name of your line*

*`ax.plot` will plot your points/lines*

Your graph should look something like this...

**![After Step 5 Example](https://cdn.hackclub.com/01a28fef-550a-758d-888b-f2bc2192ed22/0image_from_ios.jpg)**

## Step Six!

Finishing touches!

![Bibitty Bobittiy Boo!](https://cdn.hackclub.com/01a28fef-5926-7e54-91a3-b7b7909ce6f7/0file_from_ios.gif)

   ```python 
   ax.set_xlabel('Time') #adds X axis label
   ax.set_ylabel('Years') #adds Y axis label
   ax.set_title("Chicken Little's Plot") #adds a title
   ax.legend() #adds a key of the graph
   plt.show()
   ```

You could possibly get something that looks like this...

**![Workshop Product Example](https://cdn.hackclub.com/01a28fef-5b87-759b-861d-780fe17e794b/0image_from_ios.jpg)**


*If you are having any issues make sure to check your top right corner to check if the "kernel" is on and is set to Python 3*
**![No Kernel Error](https://cdn.hackclub.com/01a28fef-5dd5-7c23-8af8-796d495ac820/0image_from_ios.jpg)**

**All Example Code:**

   ```python 
   import pandas as pd
   import matplotlib.pyplot as plt
   import numpy as np
   
   x=np.linspace(0,2,100)
   fig,ax= plt.subplots()
   ax.plot(x,x,label='Sleep')
   ax.plot(x,x**2,label='Worry if sky is falling...')
   ax.plot(x,x**3,label='Be a icon')
   ax.set_xlabel('Time') #adds X axis label
   ax.set_ylabel('Years')#add Y axis lable
   ax.set_title("Chicken Little's Plot") #adds a title
   ax.legend() #adds a key of the graph
   plt.show()
```
PS. If you have never watched [Chicken Little](https://youtu.be/PPuk2JQgMkU), you must do that asap, you are missing out on an animated masterpiece.

![Chicken Little!](https://cdn.hackclub.com/01a28fef-6170-7bcd-837f-af9127ea2ed2/0file_from_ios.gif)

# Now With Real Data!

So far we made up our numbers. Now let's draw something real: how much CO2 is in the air. Scientists have measured it on a volcano in Hawaii since 1958. These are the yearly averages from [NOAA](https://gml.noaa.gov/ccgg/trends/data.html), the US agency that looks after the weather and the oceans. The unit is ppm, so 316.91 means that out of a million bits of air, about 317 are CO2.

In a new cell, add:

```python
import matplotlib.pyplot as plt

years = [1960, 1965, 1970, 1975, 1980, 1985, 1990, 1995, 2000, 2005, 2010, 2015, 2020]
co2 = [316.91, 320.04, 325.68, 331.13, 338.76, 346.35, 354.45, 360.97, 369.71, 379.98, 390.10, 401.01, 414.21]

fig, ax = plt.subplots()
ax.plot(years, co2, marker='o', label='CO2 at Mauna Loa')
ax.set_xlabel('Year')
ax.set_ylabel('CO2 (ppm)')
ax.set_title('CO2 in the air keeps going up')
ax.legend()
plt.show()
```

Run it. You should see a line that climbs from 317 to 414, and it gets steeper towards the end.

Two things to try:

- Add `ax.set_ylim(0, 450)` before `plt.show()`. The line looks a lot flatter now, though the data is the same! Always check where an axis starts when someone shows you a graph.
- Swap `ax.plot(...)` for `ax.bar(years, co2, width=3)`. Which one shows the change better?

# Save Your Project!

Jupyter runs in your browser, so save a copy on your computer:

1. Choose **File > Save Notebook**.
2. Find your notebook in the list of files on the left. Its name ends in `.ipynb`.
3. Right-click it and choose **Download**.

To go on later, open Jupyter again and drag the `.ipynb` file into the list of files.

To save only a graph as a picture, add `plt.savefig('my-graph.png')` right before `plt.show()`. The picture shows up in the list of files, and you can download it the same way.

# Hacking!

**Heavily personalize your graph (like I did with Chicken Little)!
    \-Google code for different kinds of graphs (dot plot, pie charts, etc.)**
    
---

**[Make multiple different kinds of graphs/visualizations](https://matplotlib.org/devdocs/gallery/subplots_axes_and_figures/subplots_demo.html).**

```python 
import matplotlib.pyplot as plt
import numpy as np
from matplotlib.patches import Ellipse

np.random.seed(19680801)

NUM = 250

ells = [Ellipse(xy=np.random.rand(2) * 10,
                width=np.random.rand(), height=np.random.rand(),
                angle=np.random.rand() * 360)
        for i in range(NUM)]

fig, ax = plt.subplots(subplot_kw={'aspect': 'equal'})
for e in ells:
    ax.add_artist(e)
    e.set_clip_box(ax.bbox)
    e.set_alpha(np.random.rand())
    e.set_facecolor(np.random.rand(3))

ax.set_xlim(0, 10)
ax.set_ylim(0, 10)

plt.show()

#Source: https://matplotlib.org/gallery/shapes_and_collections/ellipse_demo.html
```
**![A graph with random colored ellipses](https://cdn.hackclub.com/01a28fef-6409-7bd6-ae16-3ce4449bc307/0image_from_ios.jpg)**

---

**Graph what people search for with [Google Trends](https://trends.google.com/trends/?geo=US)!**

1. Search for a word on Google Trends, like TikTok.
2. Above the graph "Interest over time", click the download arrow. You get a file called `multiTimeline.csv`.
3. Drag that file into the list of files on the left in Jupyter.
4. Run this in a new cell:

```python
import pandas as pd
import matplotlib.pyplot as plt

# The first lines of the file only describe it, so the table starts at header=1
data = pd.read_csv('multiTimeline.csv', header=1, index_col=0, parse_dates=True)

# Google writes "<1" for very small values, so we count those as 0
data = data.replace('<1', 0).astype(float)

data.plot(figsize=(14, 6))
plt.title('Interest in TikTok over time')
plt.show()
```

If Python says it can't find the file, check that the name matches. A second download is often called `multiTimeline (1).csv`.

**![A line graph of the interest in TikTok over a year](https://cdn.hackclub.com/01a28fef-6677-7230-9019-2a53a379bd33/0image_from_ios.jpg)**
