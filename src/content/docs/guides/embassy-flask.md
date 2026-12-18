---
title: "A web app with Flask"
description: "Build a small Python web app with Flask: one file that serves real pages you can show a reviewer."
topics: [Web]
difficulty: beginner
time: "2 hours"
source: https://github.com/hackclub/embassy/blob/main/content/guides/flask.md
license: "No license in the source repo"
---

# A web app with Flask

Flask is a small Python web framework: one file can serve real pages. Good for a first backend project.

## Setup

```sh
mkdir my-app && cd my-app
python -m venv .venv
source .venv/bin/activate
pip install flask
```

Windows: `.venv\Scripts\activate`.

## Routes

`app.py`:

```python
from flask import Flask

app = Flask(__name__)

@app.route("/")
def home():
    return "<h1>Hello</h1>"

@app.route("/about")
def about():
    return "<p>About this site</p>"

if __name__ == "__main__":
    app.run(debug=True)
```

Run it with `python app.py` and open `http://localhost:5000`. `debug=True` reloads when you save.

## Templates instead of strings

HTML in Python strings gets ugly by the third page. Put files in a `templates/` folder:

```python
from flask import Flask, render_template

app = Flask(__name__)

@app.route("/")
def home():
    return render_template("index.html", name="Sam", items=["one", "two"])
```

`templates/index.html`:

```html
<!doctype html>
<html lang="en">
	<head>
		<meta charset="utf-8" />
		<title>My app</title>
		<link rel="stylesheet" href="{{ url_for('static', filename='style.css') }}" />
	</head>
	<body>
		<h1>Hello {{ name }}</h1>
		<ul>
			{% for item in items %}
			<li>{{ item }}</li>
			{% endfor %}
		</ul>
	</body>
</html>
```

Put CSS in `static/style.css`. `url_for` keeps the path right when you deploy.

## Forms and data

```python
from flask import request

@app.route("/add", methods=["POST"])
def add():
    note = request.form.get("note", "").strip()
    if not note:
        return "note required", 400
    notes.append(note)
    return redirect("/")
```

Keep data in a JSON file or SQLite (`import sqlite3`) until you know what it should look like. A database schema you designed on day one is a database schema you will fight later.

## Deploy

- **Render** or **Fly.io**: connect the repo, they detect Flask, free tiers exist.
- **PythonAnywhere**: upload, no command line after setup.
- **A small VPS**: `gunicorn app:app`, then a reverse proxy. Only if you want to learn it.

Pin your dependencies before deploying:

```sh
pip freeze > requirements.txt
```

## Before submitting

- no secrets in the repo (`.env` in `.gitignore`, keys in environment variables)
- a `README` section that lists the install commands you actually ran
- the deployed link works in a private window
- the journal has what broke along the way, not just the finished result
