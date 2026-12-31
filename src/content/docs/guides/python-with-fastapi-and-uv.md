---
title: "Build an API in Python with FastAPI"
description: "Build a simple API using FastAPI and uv in Python."
type: guide
authors:
  - { name: "Sahil Deshmukh", github: "sadeshmukh" }
credits:
  - { name: "RaspAPI", for: "the program it was first written for (ended)", url: "https://github.com/hackclub/raspapi" }
source: "https://github.com/hackclub/raspapi/blob/main/src/content/guides/building/python-fastapi.md"
license: none
ysws: raspapi
topics: ["Web"]
category: "APIs and backends"
languages: ["Python", "Bash"]
difficulty: beginner
time: "30 minutes"
imported: true
changed: improved
thumbnail: "https://cdn.hackclub.com/01a2cd3c-ddec-7156-913e-9b780df2ef1d/python-with-fastapi-and-uv.png"
---

Let's build a simple API with **FastAPI** with Python! Before we get started, make sure you have `uv` [installed](https://docs.astral.sh/uv/getting-started/installation/). This lets us use **virtual environments**, which keeps each project in its own isolated space.

FastAPI automatically generates documentation for your API at `/docs` and `/redoc`, so you don't have to write it by hand!

To create a new project, create a new directory and navigate into it. Then, run `uv init --no-package` to set up a new uv project. The `--no-package` flag gives us a simple project with a `main.py` file at the top level.

```bash
mkdir myraspapi
cd myraspapi
uv init --no-package
```

Next in our terminal, let's install FastAPI and uvicorn (the server that will run our API) into our virtual environment:

```bash
uv add fastapi uvicorn
```

Open that folder in your editor of choice. You'll notice a few files here set up for you. Our code will sit in `main.py`, so let's open it up.

Next, let's replace everything in `main.py` with this to create our very first API endpoint!

```python
from fastapi import FastAPI

app = FastAPI()

@app.get("/hello")
def hello():
    return {"message": "Hello, RaspAPI!"}
```

`app` is your API, and `@app.get("/hello")` tells it to run the function underneath whenever someone sends a `GET` request to `/hello`. Whatever the function returns is sent back as JSON.

And let's run it:

```bash
uv run uvicorn main:app --reload
```

`main:app` means "the `app` object inside `main.py`". `uv run` runs uvicorn inside your project's virtual environment.

> **Note:** The `--reload` flag makes sure the server restarts whenever you make changes to the code. When you deploy your API later, you can remove this.

> **Note:** If you ever see `ModuleNotFoundError: No module named 'fastapi'`, you are probably running something outside the virtual environment. Start the command with `uv run`, as above.

You should see something like:

```
INFO:     Started server process [712345162]
INFO:     Waiting for application startup.
INFO:     Application startup complete.
INFO:     Uvicorn running on http://127.0.0.1:8000 (Press CTRL+C to quit)
```

Ctrl-click or open `http://localhost:8000/hello` in your browser, and you should see:

```json
{
  "message": "Hello, RaspAPI!"
}
```

Great! You've built your first API endpoint with FastAPI. Now, any Python code you write inside that function will run whenever someone accesses that endpoint.

Leave the server running. Add each of the following snippets to the bottom of `main.py` and save, and the server will reload on its own.

## CORS

Side note: CORS (Cross-Origin Resource Sharing) is a security feature in web browsers. By default, JavaScript on a website at a different address can't read your API's responses unless your API says that address is allowed. If you want to allow requests from any website through the browser, make sure to add the following code to your `main.py`:

```python
from fastapi.middleware.cors import CORSMiddleware

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], # customize this to only allow certain domains!
    allow_methods=["*"],
    allow_headers=["*"],
)
```

## Taking input

How do we take input from users? We can use query, path, and body parameters.

Query parameters are what you see after the "?" in a URL. For example, in Youtube, we have links in the form: `https://www.youtube.com/watch?v=dQw4w9WgXcQ&t=19s`. Here, `v` represents the video ID, and `t` represents the timestamp. To parse query parameters, we just add them as function parameters:

```python
@app.get("/double")
def double(x: int):
    return {"result": x * 2}
```

Open http://localhost:8000/double?x=21 and you'll get `{"result":42}`. Notice the type hint we added to `x`? FastAPI uses that to automatically validate the input and generate documentation. If you don't provide a value for `x` or if you provide a non-int, it'll error out. Leaving `x` out gives a message like this:

```json
{
  "detail": [
    {
      "type": "missing",
      "loc": ["query", "x"],
      "msg": "Field required",
      "input": null
    }
  ]
}
```

and `?x=abcdef` gives this:

```json
{
  "detail": [
    {
      "type": "int_parsing",
      "loc": ["query", "x"],
      "msg": "Input should be a valid integer, unable to parse string as an integer",
      "input": "abcdef"
    }
  ]
}
```

Path parameters are part of the URL itself, like this: `https://example.com/guides/{type}/{guide_id}`. To parse path parameters, we also add them as function parameters, and specify that in the route.

```python
@app.get("/hello/{name}")
def hello_name(name: str):
    return {"message": f"Hello, {name}!"}
```

Try http://localhost:8000/hello/Sam.

Body parameters are used when sending more data - you'll need this for your POST request. To parse it, we can use a library called Pydantic, which creates data models and lets us validate against them. Sounds complicated, but it's actually really easy!

```python
from pydantic import BaseModel

class JellyBeans(BaseModel):
    flavor: str
    color: str
    quantity: int

@app.post("/eatbeans")
def eat_jellybeans(jellybeans: JellyBeans):
    return {"message": f"You ate {jellybeans.quantity} {jellybeans.color} {jellybeans.flavor} jellybeans!"}
```

Typing a URL into the address bar only sends `GET` requests, so to test this one, open http://localhost:8000/docs, click `POST /eatbeans`, then **Try it out**, edit the example body and click **Execute**. You can also use a tool like Postman or Insomnia. My tool of choice is called Yaak.

Lastly, a few notes on documentation - it'll automatically generate docs at `/docs` and `/redoc`. You can add a docstring for each endpoint, and it'll show up in the docs! Replace your `eat_jellybeans` function (and the `@app.post` line above it) with this, so you don't end up with two copies:

```python
@app.post("/eatbeans")
def eat_jellybeans(jellybeans: JellyBeans):
    """Endpoint to eat jellybeans. Expects a JSON body with flavor, color, and quantity.""" # this is a docstring
    return {"message": f"You ate {jellybeans.quantity} {jellybeans.color} {jellybeans.flavor} jellybeans!"}
```

## The whole file

If something isn't working, compare your `main.py` with this:

```python
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], # customize this to only allow certain domains!
    allow_methods=["*"],
    allow_headers=["*"],
)

class JellyBeans(BaseModel):
    flavor: str
    color: str
    quantity: int

@app.get("/hello")
def hello():
    return {"message": "Hello, RaspAPI!"}

@app.get("/double")
def double(x: int):
    return {"result": x * 2}

@app.get("/hello/{name}")
def hello_name(name: str):
    return {"message": f"Hello, {name}!"}

@app.post("/eatbeans")
def eat_jellybeans(jellybeans: JellyBeans):
    """Endpoint to eat jellybeans. Expects a JSON body with flavor, color, and quantity."""
    return {"message": f"You ate {jellybeans.quantity} {jellybeans.color} {jellybeans.flavor} jellybeans!"}
```

When you're ready to put it online, see [Host your API on Nest](/guides/nest/).
