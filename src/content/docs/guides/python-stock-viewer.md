---
title: "Stock Visualizer in Python"
description: "Make a stock visualizer in Python and learn how to use web requests."
type: workshop
authors:
  - { name: "sohamb117", github: "sohamb117" }
source: "https://workshops.hackclub.com/python_stock_viewer/"
license: "CC BY-SA 4.0"
topics: ["Software"]
category: "Data and charts"
languages: ["Python"]
difficulty: beginner
time: "45 minutes"
thumbnail: "https://cdn.hackclub.com/01a28fef-a6a7-716f-a816-a86acd14ce65/0545f63e3d1003e629450f6017d83582d.jpg"
imported: true
changed: improved
---

Everyone uses websites. Chances are, you're using a website right now. But how do websites get access to data that is constantly changing? The answer: HTTP requests. The [Requests](https://requests.readthedocs.io/en/latest/) library in Python is an easy way to integrate your program with resources online. It provides a simple way to work with HTTP requests, which are a vital part of most large applications.

In this workshop, we're going to use the Requests library to make a stock visualizer.

![DEMO](https://cdn.hackclub.com/01a28fef-950c-7f64-97ff-4fad4917ed1e/screen-recording-online-video-cu.gif)



## What are HTTP Requests?

HTTP requests are a type of request a program can send to a server to get data back. You might use requests to get weather information, or information from a database, or a video or audio file. There are many types of requests one can use, but the type we'll be covering here are GET requests, which send a request to the server or API with arguments in either the headers of the request or the URL, and expect some response data back. Google, Amazon, pretty much every site and app available uses requests to get data from the Internet.

## Setting Up

[Set up Python](/docs/place-to-code/#python) and make a file called `main.py`. You also need a few packages, so [turn on a place for them](/docs/place-to-code/#add-a-package) in a terminal in your project's folder.

And now we should have a workspace where we can code in Python. Let's move on to actually writing the code.

## Importing the Libraries

For this program, we'll be using two libraries, the [Requests](https://requests.readthedocs.io/en/latest/) library to handle our HTTP requests and the [JSON](https://docs.python.org/3/library/json.html) library to parse the values we get back from those requests into values that our code can understand.

The JSON library comes with Python, but Requests doesn't, so install it in the terminal where you turned on your place for packages:

```sh
python -m pip install requests
```

Then in your code, add these lines to the top of the file.

```python
import requests
import json
```
These lines allow your code to access external libraries, in this case JSON and Requests, and work with them. They essentially extend Python's functionality and allow us to do more things with our code. We import these libraries because we want the functionality that these libraries offer.`import [LIBRARY-NAME]` is the syntax used to import the library `[LIBRARY-NAME]` in Python.


## Setting up the API

The first thing we need to do is to set up the API we'll be requesting from. API stands for "Application Programming Interface" and they basically allow you to access data. In order to access stock data, we'll need an API that provides this data. For this demonstration, we'll use the [Finnhub](https://finnhub.io/) stock API to get values.

Of course, often times, APIs won't let you have the data for free. You typically need to have some method to prove your identity to the API to tell the API that you are allowed to make the request. This API requires an API key. This is a value that we pass to the API to prove that we are authenticated, or allowed to use the API. Luckily, Finnhub provides access to its API for free, so we'll need to go to their site and get one.

Once you're on the site, you'll see a screen something like this (the design may have changed since):

![Screen](https://cdn.hackclub.com/01a28fef-a113-7819-85cb-62f583698062/image.png)

Click on "Get free API key" and create an account. You should see this:

![Key](https://cdn.hackclub.com/01a28fef-a498-7255-af03-731dac1af926/image.png)

There should be a key (I've hidden mine for security purposes - yours should be where the purple box is). That's the key you'll need to use for authentication. Keep it to yourself: don't put it on GitHub or in a screenshot.

Now let's set up the key in Python. The Finnhub API wants the key passed in through the headers, which are ways to send additional information. The Requests library allows you pass headers into the web request, which is how we'll authenticate. Let's define the headers.

At the bottom of the `main.py` file, add:

```python
header = {'X-Finnhub-Token': input('Finnhub API key: ').strip()}
```
Paste your key at the prompt each time you run the program. The key is visible in the terminal, so keep your screen private.

The line creates a Python [dictionary](https://www.tutorialspoint.com/python/python_dictionary.htm) with an attribute `'X-Finnhub-Token'` and a value of your token. This dictionary is saved as a variable, and later, we'll pass the variable into the request. When the server sees that your request has a token, it *authenticates* you, or lets you use the API.

## Making our First Request

Under the `header` line, add:

```python
r = requests.get('https://finnhub.io/api/v1/quote?symbol=AAPL', headers=header, timeout=10)
```
Here we send our first request. Let's break down this line:
```python
r = requests.get('https://finnhub.io/api/v1/quote?symbol=AAPL', headers=header, timeout=10)
```
In this line, we are using `requests.get` to send a HTTP GET request to the API. We're passing an argument `symbol=AAPL` into the URL to tell the API what stock we want a value from. For this demo, we'll use `AAPL`. 
The part `headers = header` tells the program to set the request headers to the header variable we set earlier, the variable that has our token. The value we get back from the request is saved in a variable `r`. 


## Working with the Response

Now that we've made the request, how do we handle it? The `requests.get` method returns a `Response` object. This is a special object of a class that's defined in the Requests library. It has certain attributes we can use to get data. We can get the content of the request using `r.content`. So let's add this line:

```python
print(r.content)
```

So let's see if it works. Run `python main.py` in your terminal. If all goes well, you should see an output like this:

```json
b'{"c":112,"h":115.23,"l":110.03,"o":114.57,"pc":113.49,"t":1600032334}'
```

Your numbers will be different, and you may see extra attributes such as `d` and `dp`. The `b` before the quote tells us this is a sequence of bytes containing JSON. If you see an error message about the API key instead, check that you pasted your token correctly.

## Understanding the JSON

Let's take a look at that string so we can understand it. It has attributes `c`, `h`, `l`, `o`, `pc`, and `t`. These different values correspond to different data provided by the API. The following table breaks down the JSON into attributes and what the values they return mean.
| Attribute | Value                           |
|-----------|---------------------------------|
| c         | Current price                   |
| h         | Highest price of the day        |
| l         | Lowest price of the day         |
| o         | Price at opening                |
| pc        | Close price of the previous day |
| t         | Timestamp                       |

```json
{
  "c":112,
  "h":115.23,
  "l":110.03,
  "o":114.57,
  "pc":113.49,
  "t":1600032334
}
```

## Parsing the JSON

While this value is what we want, we can't do much with it in our code. In order to use it, we'll need to use `json.loads()` to parse these bytes into a Python dictionary, which we *can* use. Let's add this line to our code:
```python
rjson = json.loads(r.content)
```
This line uses the `json.loads()` method to parse the bytes from `r.content` into a Python dictionary. Now, let's display this value to the user.

## Displaying the Value

The value we want to display is the `c` value, or the current value of the stock. We can do that by printing `rjson['c']`. At the bottom of your code, add this line:
```python
print("AAPL -", rjson['c'])
```
Run your code now. It should look something like this:
```python
import requests
import json

header = {'X-Finnhub-Token': input('Finnhub API key: ').strip()}
r = requests.get('https://finnhub.io/api/v1/quote?symbol=AAPL', headers=header, timeout=10)
print(r.content)
rjson = json.loads(r.content)
print("AAPL -", rjson['c'])
```
You can delete the `print(r.content)` line now. The last line should print this:
```
AAPL - [VALUE (This will change)]
```
If all goes well, you should see the stock value printed to your terminal. Congratulations, you've made your first request! 

## Taking an Input

This is cool and all, but if you want to get a certain value, it's cumbersome to have to change the code. Let's add functionality to take an input from the user. In Python, we use the `input()` method to do this. Just below the second `import` statement at the top of your code, add this:

```python
line = input("Give me a stock symbol?").strip().upper()
```

This line asks the user for the input and prints out the string `Give me a stock symbol` to the terminal to tell the user what to do. It saves the value the user enters to the variable `line`, with any stray spaces removed and in capital letters, the way stock symbols are usually written.
But even if we ask the user for a value, it's useless unless we use it. Let's change the line 

```python
r = requests.get('https://finnhub.io/api/v1/quote?symbol=AAPL', headers=header, timeout=10)
``` 

to 

```python
r = requests.get(f'https://finnhub.io/api/v1/quote?symbol={line}', headers=header, timeout=10)
``` 

You'll notice that we have a tag `{line}` in the URL now, and an `f` before the opening quote. Python will format the URL string by passing in the value of the variable `line` into the corresponding tag, in this case, `{line}`. This means that the user's input is passed into the webrequest, and we get the value for the symbol the user inputs.

The last line still says `AAPL`, so change it to print the symbol the user typed:

```python
print(line, rjson['c'], sep = " - ")
```

## Calculating Percent Change
Let's add some more functionality now. I also want to show the change in stock price since the previous closing price. Let's calculate that now. 

Replace the line 
```python
print(line, rjson['c'], sep = " - ")
```

with

```python
value = rjson.get('c')
previousClose = rjson.get('pc')
if value is None or not previousClose:
    print("No data for", line)
    raise SystemExit
percentChange = ((value - previousClose)/previousClose) * 100
```
This will allow us to calculate how much the stock value has changed by. The code `value - previousClose` tells us how much our stock's price has changed by. We divide by `previousClose` to get a decimal representation of the change. We multiply by 100 to convert to a percent. For a mistyped symbol, `get()` returns `None` if a field is missing. We also check for a previous close of zero, since dividing by zero would crash the program. Finnhub also sends this percentage for you, as `dp`, but working it out yourself is good practice.

Now let's format our print statement. Add these lines to the bottom of your code.
```python
print(line + ':')
print("\t Current Value", "$" + str(value), sep = " - ")
print("\t Previous Close", "$" + str(previousClose), sep = " - ")
print("\t Percent Change", "{:.3f}".format(percentChange)+"%", sep = " - ")
```

The first line here prints the stock name. The second and third lines put in tabs with `\t` and then print the name and the value. The `sep` argument tells us how the strings we separate with `,` in the code will be separated when printing.
The fourth line here is most interesting. The code uses `"{:.3f}"` as a string placeholder for the `format()` method. I won't go into much depth on how it works here, but an article is linked at the bottom. We format the number `percentChange` using this method and add a `"%"` string to the end to make it look nice.

Your final code should look like this:
```python
import requests
import json

line = input("Give me a stock symbol?").strip().upper()
header = {'X-Finnhub-Token': input('Finnhub API key: ').strip()}
r = requests.get(f'https://finnhub.io/api/v1/quote?symbol={line}', headers=header, timeout=10)
rjson = json.loads(r.content)
value = rjson.get('c')
previousClose = rjson.get('pc')
if value is None or not previousClose:
    print("No data for", line)
    raise SystemExit
percentChange = ((value - previousClose)/previousClose) * 100
print(line + ':')
print("\t Current Value", "$" + str(value), sep = " - ")
print("\t Previous Close", "$" + str(previousClose), sep = " - ")
print("\t Percent Change", "{:.3f}".format(percentChange)+"%", sep = " - ")
```

Run your code and see what happens. It should prompt you for a symbol and give you the value of that stock.


# Why this Matters

Webrequests are a *vital* part of almost every large application or product. So often, you'll need to make requests to fetch data online. Now that you've learned how to make a webrequest with Python, you'll be prepared to use Requests when making any large-scale project. They can also be really helpful for automation. Imagine downloading large numbers of files from the internet. With requests, that's a possibility. Requests opens the door to many possibilities, a whole Internet full of data to access and utilize.


## Hacking and Further Reading

Now that we've figured out how to work with requests, how do we expand on this? There's a lot of potential ways to modify this to add functionality. In addition, the requests library is applicable to MANY other projects, so now that you know how it works, you can use it to get information from any API you want. Here are some ideas for mods you can make this project to add functionality:

Maybe write a program that will request these values for every stock symbol in a file?

Or let the user input the stock symbols into the file?

Or write a program to sort the stocks by value?

Or a modification to the code that uses a different API to get information about an anime from an ID? 

Here are some things to read to learn more about what we did here:

* https://requests.readthedocs.io/en/latest/user/quickstart/#make-a-request
* https://docs.python.org/3/library/json.html
* https://www.howtogeek.com/343877/what-is-an-api/
* https://realpython.com/python-f-strings/#option-2-strformat
