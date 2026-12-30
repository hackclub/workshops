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

This is a local backend demo. Use made-up credentials and keep `registered.json` out of Git. We'll check a password and return the user's data. Keeping someone signed in between requests would also need a session.

This workshop does assume a very basic knowledge of Python and HTTP Requests but I hope I've broken things down so that beginners can understand too. I've also linked sources at the bottom so you can read up on these topics.

## What does Flask do?

The [Flask](https://pypi.org/project/flask/) library in Python is what we'll use to create a server for us to write (POST) and read (GET) data from. We'll test our Flask webserver with [Insomnia](https://insomnia.rest/), a free desktop program that allows us to test APIs by sending GET or POST requests. (If you don't know what GET or POST requests are, I've linked some helpful sources at the bottom). Flask works with routes, which allow us to define what the code does when a certain request is recieved. We'll be defining routes to write to and read from the JSON file we'll be creating.

## Downloading Insomnia

In order to test our Flask server, we'll need to send requests to the server. We can use Insomnia to do this. Download it from [insomnia.rest](https://insomnia.rest/download) and install it. It works without an account: pick the scratch pad when it asks you to sign in.

We'll work more with Insomnia after writing our code.

## Getting Started 

[Set up Python](/docs/place-to-code/#python) on your own computer and make a file called `main.py`. Then [add a package](/docs/place-to-code/#add-a-package): we need `flask`.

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
Right now, our app is kind of useless. If you run it, it should start a new webserver, but it won't do anything. Let's start by creating our first route. Put every route **above** `app.run()` so Flask knows about it when the server starts.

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
  username = request.form.get("username")
  password = request.form.get("password")
  data = request.form.get('data')
  if not username or not password or not data:
    return 'Fill in all three fields.', 400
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
username = request.form.get("username")
password = request.form.get("password")
data = request.form.get('data')
```

`request.form.get()` reads a field from the body of a form submission. We use it to get `username`, `password` and `data`. Keep passwords out of URLs, which often end up in browser history or server logs.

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

After checking that the three fields are filled in, we check if our username is already in the file, to check if the user is registered. If it is, we stop there. We don't want to register somebody twice.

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

We've finished registration, but there's little point to that if the users cannot login. Let's create a POST request for logging in.
Let's start by creating the route. 
```python
@app.route("/login", methods=['POST'])
```
We'll send the username and password in the request body again.

The code in this route is more simple than the code for the other route. 
```python
def login():
  username = request.form.get("username")
  password = request.form.get("password")
  user = load().get(username)
  if user and password and check_password_hash(user["password"], password):
    return app.response_class(user["data"], mimetype="text/plain")
  return "Wrong username or password", 401
```

This time we leave out `data` because that's what we want to get back. `text/plain` tells the browser to display it as text, even if it looks like HTML.

We look the user up in the file. If they're there, `check_password_hash` compares the password we got with the hash we saved. If those match, we reply with the data that belongs to that user. In every other case we say `"Wrong username or password"`. We don't say which of the two is wrong, because that would tell an attacker which usernames exist.

## Testing the Code

Restart the server with Ctrl+C and `python main.py` so it picks up the new routes. Open Insomnia, create a request collection if needed, and add an HTTP request.

1. Choose **POST** and enter `http://localhost:5000/register`.
2. In **Body**, choose **Form URL Encoded**. Add three fields, `username` with `soham`, `password` with `demo-only`, and `data` with `testing`.
3. Hit **Send**. You should get `Success`. Check `registered.json` and you'll see a password hash there.
4. Keep **POST**, change the URL to `http://localhost:5000/login` and remove the `data` field. Hit **Send** again. You should get `testing` back!
5. Change the password and try again. You should get `401` and `Wrong username or password`.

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
  username = request.form.get("username")
  password = request.form.get("password")
  data = request.form.get('data')
  if not username or not password or not data:
    return 'Fill in all three fields.', 400
  users = load()
  if username in users:
    return("User already registered.")
  users[username] = {
    "password": generate_password_hash(password),
    "data": data
  }
  save(users)
  return("Success")

@app.route("/login", methods=['POST'])
def login():
  username = request.form.get("username")
  password = request.form.get("password")
  user = load().get(username)
  if user and password and check_password_hash(user["password"], password):
    return app.response_class(user["data"], mimetype="text/plain")
  return "Wrong username or password", 401

app.run()
```

To recap, this code
* Creates a Flask app
* Creates routes for the app
* Reads values from form fields
* Hashes passwords
* Stores the users in a JSON file
* Returns values as a response to a GET or POST request

What this does NOT have:
* Password requirements
* CAPTCHA or any anti-bot measures
* HTTPS. Keep this demo on localhost. A public login form needs HTTPS to protect credentials in transit.


## Hacks and Further Reading

Here are some things to check out or read. 
* [Get and Post Requests](https://www.w3schools.com/tags/ref_httpmethods.asp)
* [Flask Documentation](https://flask.palletsprojects.com/en/stable/)
* [How JSON Works](https://www.tutorialspoint.com/json/json_overview.htm)
* [Password Hashing and Security](https://werkzeug.palletsprojects.com/en/stable/utils/#werkzeug.security.generate_password_hash)
* [Article on How Login Works](https://iam.harvard.edu/resources/behind-login-screen)

Here are some hacks that show what you can do with this:
* Make a frontend with HTML and serve it with Flask too
* Ensure that passwords meet certain conditions
* Take in more data, and store timestamps
