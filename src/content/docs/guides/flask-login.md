---
title: "Flask Login"
description: "Make a Flask API that allows you to register and log in users."
type: workshop
authors:
  - { name: "sohamb117", github: "sohamb117" }
source: "https://workshops.hackclub.com/flask_login/"
license: "CC BY-SA 4.0"
topics: [Web]
languages: ["Python"]
difficulty: intermediate
time: "1 hour"
thumbnail: "https://cdn.hackclub.com/01a29d47-d794-7d3d-b076-338b9ec0f3e2/0screen-capture.gif"
imported: true
last_checked: "2026-12-27"
---
Open a website, say [GitHub](https://github.com). Okay, now sign in. What just happened? What did the code do? How does "Logging In" work? To find out, let's build a login system ourselves!

We'll have to:
*  Create a Flask webserver
*  Make app routes that write to and read from a JSON file
*  Test our webserver with Insomnia

Here's a quick look at what we'll be making:

![final product gif](https://cdn.hackclub.com/01a29d47-d794-7d3d-b076-338b9ec0f3e2/0screen-capture.gif)

This is a simple backend demo, but you can hook this up to ANY frontend you want - and I've provided a demo on how to do that at the bottom.

This workshop does assume a very basic knowledge of Python and HTTP Requests but I hope I've broken things down so that beginners can understand too. I've also linked sources at the bottom so you can read up on these topics.

## What does Flask do?

The [Flask](https://pypi.org/project/flask/) library in Python is what we'll use to create a server for us to write (POST) and read (GET) data from. We'll test our Flask webserver with [Insomnia](https://insomnia.rest/), a free desktop program that allows us to test APIs by sending GET or POST requests. (If you don't know what GET or POST requests are, I've linked some helpful sources at the bottom). Flask works with routes, which allow us to define what the code does when a certain request is recieved. We'll be defining routes to write to and read from the JSON file we'll be creating.

## Downloading Insomnia

In order to test our Flask server, we'll need to send requests to the server. We can use Insomnia to do this. Download it from [insomnia.rest](https://insomnia.rest/download) and install it. It works without an account: pick the scratch pad when it asks you to sign in.

We'll work more with Insomnia after writing our code.

## Getting Started 

[Set up Python](/guides/place-to-code/#python) on your own computer and make a file called `main.py`. Then [add a package](/guides/place-to-code/#add-a-package): we need `flask`.

```sh
python -m pip install flask
```

## Starting the Code

Let's start with importing the libraries we'll be using. 
```python
from flask import Flask, request
from werkzeug.security import generate_password_hash, check_password_hash
import json
import os
```

This imports the `Flask` and `request` modules from the `flask` library, because they're the only ones we need from that library. `werkzeug` came along with Flask, and has two functions that keep passwords safe. `json` and `os` are part of Python: we'll use them to store our data in a file.

Here's how we do that. Add these two functions under the imports:

```python
FILE = "registered.json"

def load():
  if not os.path.exists(FILE):
    return {}
  with open(FILE) as file:
    return json.load(file)

def save(users):
  with open(FILE, "w") as file:
    json.dump(users, file, indent=2)
```

`load()` reads the users from `registered.json`, or gives us an empty dictionary if there's no such file yet. `save()` writes them back.

In order to create a webserver with Flask we'll need to define a Flask app. We do this with the following line:
```python
app = Flask("MyApp")
```
The parameter passed into `Flask()` can be any string, and it's the name of your app. You can set it to any valid string you want as it doesn't really make a difference in the project.
We've now defined our app, but it won't do anything unless we run it. Let's add a line at the bottom of our code to run this. 
```python
app.run()
```
This runs our newly created app on the default port, 5000. On a Mac, AirPlay may already be using that one. If it is, write `app.run(port=8000)` and use `8000` everywhere this workshop says `5000`.

## Adding Routes
Right now, our app is kind of useless. If you run it, it should start a new webserver, but it won't do anything. Let's start by creating our first route.

```python
@app.route("/", methods=['GET'])
def helloworld():
  return("Hello World!")
```
The first line adds a [decorator](https://pythonbasics.org/decorators/) that tells Flask to treat the function as a route. A route is essentially an path that we can send a request to. 
You can see routes being used in almost any website - they use the `/` character to specify a route. For example, you can see `https://www.iana.org/domains/reserved` uses `/` to indicate that from the main site, you want to go to `domains`, and from there you want to go to `reserved`.
In Flask, `/` without any text after it indicates that this is the route you'll see when first going to the URL. 
Flask handles routes by creating functions, the return values of which Flask displays to the user. In this function we see: 
```python
return("Hello World!")
```
This function has a return value of "Hello World!" so that's what Flask will display to the user.

See it for yourself: run `python main.py` in your terminal, and open `http://localhost:5000` in your browser. You should see "Hello World!" displayed. Congratulations, you've successfully finished creating your first route!

Now let's start on the routes we want to define for our webserver to handle logging in.

## Registration Route

We want our new route to be `/register`. This means that in order to register, we'll send a request to `yourURL/register` (yourURL is `http://localhost:5000`).

The way you specify the route is as simple as specifying the route in the decorator. It should look something like this:
```python
@app.route("/register", methods=['POST'])
```
The `POST` method tells Flask that we want to send a POST request here to write data instead of a GET request to receive data. 

Now let's write the code that will run when we send this request. 


Let's define our function now. Here's the code:
```python
@app.route("/register", methods=['POST'])
def register():
  username = request.args.get("username")
  password = request.args.get("password")
  data = request.args.get('data')
  users = load()
  if username in users:
    return("User already registered.")
  users[username] = {
    "password": generate_password_hash(password),
    "data": data
  }
  save(users)
  return("Success")
```

What does this code do? Let's break it down part by part.

```python
username = request.args.get("username")
password = request.args.get("password")
data = request.args.get('data')
```

`request.args.get(ARGUMENT)` is a method from the `request` module in Flask that allows you to get arguments from a webrequest. We're saving the value for the argument `"username"` in the variable `username`. This also applies for `"password"` and `"data"`. Arguments for this route will look something like this:

```
yourURL/register?username=USERNAME&password=PASSWORD&data=DATA
```

As you can see, the `?` character specifies that arguments will follow. We separate the arguments using `&`.

Now let's take a look at the rest of the route.  
```python
users = load()
if username in users:
  return("User already registered.")
users[username] = {
  "password": generate_password_hash(password),
  "data": data
}
save(users)
return("Success")
```

In this block, we first check if our username is already in the file, to check if the user is registered. If it is, we stop there. We don't want to register somebody twice.

If it isn't, we add the user to our dictionary, with their password and data, and save it. You'll notice that we don't store the password itself: `generate_password_hash(password)` turns it into a hash first.

<details>

<summary> Why are we hashing the password? </summary>

A rule of thumb for storing passwords is that you should never store passwords in plaintext. If you do, and then a hacker happens to get access to the database containing your passwords (which happens more often than you may think, even to major companies!), all of your users' passwords will be compromised. Hashing your passwords provides an extra layer of security against these kinds of attacks.

A hash turns data into a string of characters that can't be turned back. If you know the password you can make the hash, but if you only know the hash, all you can do is guess passwords and try them one by one. In computer science, this is known as a [one-way function](https://en.wikipedia.org/wiki/One-way_function).

So how do we check a password if we can't read it back? We hash what the user typed, and see if it matches the hash we saved. That's what `check_password_hash` does. This is how every good website verifies whether or not you've entered the correct password.

It's also why companies make such a big deal about setting secure passwords. One method of password cracking is called a [dictionary attack](https://en.wikipedia.org/wiki/Dictionary_attack), where attackers who got hold of the hashes try long lists of common passwords. That's why the kind of hash matters too. Fast ones such as md5 and SHA-256 let an attacker try billions of guesses a second. `generate_password_hash` is slow on purpose, and adds something random to every password, so two people with the same password still get different hashes.

Pretty interesting stuff! You can really dive into a rabbit hole with this stuff, so I'm going to stop now in the interest of not doing that.

Ok that concludes this side quest!

</details>

The code then returns `"Success"`. 

## Login Route

We've finished registration, but there's little point to that if the users cannot login. Let's create a GET request for logging in.
Let's start by creating the route. 
```python
@app.route("/login", methods=['GET'])
```
This route will be `/login` and we want to use a GET request, which tells the server that we just want to read data, not add it.

The code in this route is more simple than the code for the other route. 
```python
def login():
  username = request.args.get("username")
  password = request.args.get("password")
  user = load().get(username)
  if user and check_password_hash(user["password"], password):
    return(user["data"])
  return("Wrong username or password")
```

Once again, we are taking in arguments with `request.args.get` and saving them in variables. However, since we are trying to log in and GET the value of `data` we aren't passing that in. 

We look the user up in the file. If they're there, `check_password_hash` compares the password we got with the hash we saved. If those match, we reply with the data that belongs to that user. In every other case we say `"Wrong username or password"`. We don't say which of the two is wrong, because that would tell an attacker which usernames exist.

## Testing the Code

Finally, we'll be using Insomnia to test if our code works.

*Note: if you don't want to install Insomnia, you can find an online-only tester by googling "api tester online". The following steps will assume you have Insomnia installed, but the steps are pretty similar for most API testers.*

Let's launch Insomnia. It looked like this when this workshop was written. The buttons have moved since, but they're all still there:

![Insomnia](https://cdn.hackclub.com/01a29d47-de4c-79e9-8d86-0a83ca6ce4e4/0image.png)

Click "Create a Request" and enter any request name, it doesn't really matter.

You should see this:
![Request](https://cdn.hackclub.com/01a29d47-df69-7c8e-b078-e97217ac6af3/0image.png)

In the dropdown menu labeled "GET" by default, click it and set to POST. Insomnia will send a post request now.

Next to that, there's a text field. Since we're testing our POST route, or our `/register` route, we want to set that to `yourURL/register?username=USERNAME&password=PASSWORD&data=DATA`. Replace `yourURL` with `http://localhost:5000`, and replace `USERNAME`, `PASSWORD`, and `DATA` to be any values you want.
For example, I might put `http://localhost:5000/register?username=soham&password=insecure&data=testing`. 
Press the purple "Send" button, and then check your `registered.json` file. If everything worked, you should see a new entry in the file. 

Now that we've tested the POST request, we should test the GET request. Set the dropdown back to GET and replace the url with this:
`yourURL/login?username=USERNAME&password=PASSWORD`

Again, replace the necessary fields and hit "Send". If all goes well, you should see the value for `data` returned back to you. For me, that's `testing`. 

If everything works, your webserver is complete! 

## Final Look at the Code

We've finished the code! It should look like this:

```python
from flask import Flask, request
from werkzeug.security import generate_password_hash, check_password_hash
import json
import os

FILE = "registered.json"

def load():
  if not os.path.exists(FILE):
    return {}
  with open(FILE) as file:
    return json.load(file)

def save(users):
  with open(FILE, "w") as file:
    json.dump(users, file, indent=2)

app = Flask("MyApp")

@app.route("/", methods=['GET'])
def helloworld():
  return("Hello World!")

@app.route("/register", methods=['POST'])
def register():
  username = request.args.get("username")
  password = request.args.get("password")
  data = request.args.get('data')
  users = load()
  if username in users:
    return("User already registered.")
  users[username] = {
    "password": generate_password_hash(password),
    "data": data
  }
  save(users)
  return("Success")

@app.route("/login", methods=['GET'])
def login():
  username = request.args.get("username")
  password = request.args.get("password")
  user = load().get(username)
  if user and check_password_hash(user["password"], password):
    return(user["data"])
  return("Wrong username or password")

app.run()
```

To recap, this code
* Creates a Flask app
* Creates routes for the app
* Reads values from arguments
* Hashes passwords
* Stores the users in a JSON file
* Returns values as a response to a GET or POST request

What this does NOT have:
* Password requirements
* CAPTCHA or any anti-bot measures
* A safe way to send the password. Here it's part of the address, where it ends up in the browser's history and the server's logs. Real apps send it in the body of a POST request, over HTTPS


## Hacks and Further Reading

Here are some things to check out or read. 
* [Get and Post Requests](https://www.w3schools.com/tags/ref_httpmethods.asp)
* [Flask Documentation](https://flask.palletsprojects.com/en/1.1.x/)
* [How JSON Works](https://www.tutorialspoint.com/json/json_overview.htm)
* [Password Hashing and Security](https://thycotic.com/company/blog/2020/05/07/how-do-passwords-work/)
* [Article on How Login Works](https://iam.harvard.edu/resources/behind-login-screen)

Here are some hacks that show what you can do with this:
* Make a frontend with HTML and serve it with Flask too
* Ensure that passwords meet certain conditions
* Take in more data, and store timestamps
