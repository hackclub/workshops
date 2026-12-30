---
title: "JsonDB"
description: "Create your own persistent database with JavaScript!"
type: workshop
authors:
  - { name: "safinsingh", github: "safinsingh" }
source: "https://workshops.hackclub.com/json_db/"
license: "CC BY-SA 4.0"
topics: [Web]
languages: ["JavaScript"]
difficulty: intermediate
time: "1 hour"
thumbnail: "https://cdn.hackclub.com/01a28fec-506c-77df-b69d-1357fc2b3da2/0image.png"
imported: true
changed: improved
---

Databases are often used in projects to persist and store data associated with certain users. In this workshop, you'll be building your very own database with the power of JavaScript!

# Prerequisites

Before starting this workshop, you should ideally have knowledge of:

- Basic JavaScript syntax
- Asynchronous programming (explained in workshop, but it'd be nice to have been introduced to it before)
- Using the `npm` tool to manage dependencies
- Basic HTTP methods

# Getting Started

[Set up a Node.js project](/docs/place-to-code/#nodejs) on your own computer. Then we'll need to:

1. Initialize an `npm` project
2. Install the dependencies associated with it. In this case, we'll need `express`, a web server framework.

To do this, open a terminal in your project folder and run:

```shell
# Initialize an npm project in the current directory. The --yes "flag" accepts default values when prompted.
npm init --yes

npm install express
```

Next, let's write out a basic web server. Make a file called `index.js` in your project folder. Here's what that would look like with express:

```javascript title="index.js"
// Load Express
const express = require('express')

// Create our basic app
const app = express()

// Run the server either on the PORT environment variable or, if that's not present, port 3000!
const PORT = process.env.PORT || 3000

// When someone sends a GET request to `/`, respond with "Hello World"!
app.get('/', (req, res) => {
  res.send('hello world!')
})

// Start listening on the port we specified earlier
app.listen(PORT, '127.0.0.1', () => {
  console.log(`Listening on ${PORT}`)
})
```

Now, let's run this! In the terminal, type:

```sh
node index.js
```

Stop it with <kbd>Ctrl</kbd>+<kbd>C</kbd>, and start it again after every change.

Awesome! Open `http://127.0.0.1:3000` in your browser, and you should get a plain response.

Keep the server running. For our POST requests we’ll use the built-in `fetch` function in a second terminal. Run `node` there to start the Node.js prompt. Try this GET request and you should see `hello world!`.

```js
const base = 'http://127.0.0.1:3000'
await fetch(base).then(response => response.text())
```

Cool! Now, let's start working on the core of our database—the method with which we'll alter it. Before we get started, it's worth mentioning that we'll be working with a JSON file to serialize our data to. Effectively, we're using JSON as a format to translate between raw text stored in a file and our code because JavaScript has some really nice built-in abstractions for it. We're also going to be utilizing asynchronous functions from JavaScript's standard `fs` module. What does asynchronous mean? Let's take a look!

Node.js is a single-threaded event-loop JavaScript runtime. Essentially, this allows it to perform non-blocking I/O: it starts a slow operation, such as reading a file, carries on with other work, and comes back when the result is ready. One way to say what should happen then is to pass in a callback (a function). For example:

```javascript
const fs = require('fs')

fs.readFile('file', function (err, data) {
  if (err) console.error(err)
  console.log(data)
})
```

In this example, we're reading the file named `file` and executing the callback once the operation has completed. However, this syntax can become quite tedious and repetitive with multiple nested callbacks. This is where Promises and the `async` and `await` keywords shine! A Promise is an object that stands for a result that isn't ready yet. Let's see how we can write the aforementioned snippet in "promisified" syntax:

```javascript
const fs = require('fs').promises

async function doCoolStuff() {
  const data = await fs.readFile('file')
  return data
}

doCoolStuff().then(console.log).catch(console.error)
```

We're importing the `promises` module from within `fs` because it contains promisified methods for `fs`'s methods already coded for us! Here, the `await` keyword pauses the execution of its parent `async` function, `doCoolStuff`, until the promise has been fulfilled. Then, we return the `data` variable. Finally, when we execute the function, `console.log` its return value with `.then()` and catch and log any possible errors with `.catch()`.

Now... this is all super cool, but how can it be applied to our database? Let's write some basic functions!

First, make a file called `store.json` next to `index.js`. This is where the data lives. Give it one entry to start with:

```json title="store.json"
{
  "hello": "world"
}
```

Don't leave this file empty: an empty file isn't valid JSON, so reading it would give you an error. An empty database is written as `{}`.

Then create another new file, `db.js`. In this file, let's add some code to get all the entries in our JSON file:

```javascript title="db.js"
const fs = require('fs').promises

// The file we'll be using to store our data
const STORE = './store.json'

async function getAll(_req) {
  // Read the file into a variable (and pause this function until it's done)
  const data = await fs.readFile(STORE, 'utf8')

  // The file holds text. JSON.parse turns that text back into a JavaScript object
  return JSON.parse(data)
}
```

Here, we're importing `fs.promises` again and creating a new function called `getAll`. Because we don't actually care about the request body, we can prefix it with an underscore to signify that it's not being used. Let's test it out! First, we'll need to export it from `db.js`:

```javascript
module.exports = {
  getAll // shorthand for getAll: getAll
}
```

Now, we can import it from `index.js`:

```javascript
const db = require('./db')
```

We'll implement a little handler function to make adding more endpoints easier as well:

```javascript
// Handle any endpoint given a request, response handler, and a method to call (from `db`)
async function handle(req, res, method) {
  // Log any request
  console.log('Received connection!')
  try {
    // Try to call our async function (specified in `method`). If this fails, jump over to the `catch` block and send an error
    const onSuccess = await method(req)
    // If it works, send a successful response with our data!
    res.send({ status: 'success', response: onSuccess })
  } catch (e) {
    res.send({ status: 'fail', error: e.message })
  }
}
```

Finally, we can attach the `handle` to a route on our app:

```javascript
app.get('/getAll', async (req, res) => handle(req, res, db.getAll))
```

Awesome! Our `index.js` should now look like this:

```javascript
// Load Express
const express = require('express')
const db = require('./db')

// Create our basic app
const app = express()

// Run the server either on the PORT environment variable or, if that's not present, port 3000!

const PORT = process.env.PORT || 3000
// Handle any endpoint given a request, response handler, and a method to call (from `db`)
async function handle(req, res, method) {
  // Log any request
  console.log('Received connection!')
  try {
    // Try to call our async function (specified in `method`). If this fails, jump over to the `catch` block and send an error
    const onSuccess = await method(req)
    // If it works, send a successful response with our data!
    res.send({ status: 'success', response: onSuccess })
  } catch (e) {
    res.send({ status: 'fail', error: e.message })
  }
}

app.get('/getAll', (req, res) => handle(req, res, db.getAll))

// Start listening on the port we specified earlier
app.listen(PORT, '127.0.0.1', () => {
  console.log(`Listening on ${PORT}`)
})
```

Restart the server and open `http://127.0.0.1:3000/getAll` in your browser. You should get back whatever you put in your `store.json` file:

```json
{
  "status": "success",
  "response": {
    "hello": "world"
  }
}
```

Perfect! Now, let's try to add an endpoint for setting a key in your database:

Add this function to `db.js`, above `module.exports`, and add `set` to the exports:

```javascript
async function set(req) {
  // extract the `key` and `value` properties from our request. express takes care of parsing our JSON request body into a JavaScript object with its built-in JSON middleware
  const { key, value } = req.body

  // Read our STORE
  const file = await fs.readFile(STORE, 'utf8')
  // Parse our JSON into an object
  const object = JSON.parse(file)

  // Merge the new object with your specified key and value. The spread (...) notation essentially expands the object in place. Because objects cannot have duplicate keys, any pre-existing keys are overwritten
  const newObject = {
    ...object,
    // You must specify square brackets around [key] in order to actually use the variable "key" as a key rather than the string "key"
    [key]: value
  }

  // Write our new object to the store (serialize, or stringify it, before doing so)
  await fs.writeFile(STORE, JSON.stringify(newObject))

  // Return exactly what was given to us as a way of saying "it worked!"
  return { [key]: value }
}

// ...

module.exports = {
  getAll,
  set
}
```

In `index.js`, just below `const app = express()`, add a middleware function to parse JSON request bodies before the routes run. We’ll also reject POST requests that don’t send JSON.

```javascript
app.use(express.json())
app.use((req, res, next) => {
  if (req.method === 'POST' && !req.is('application/json')) return res.sendStatus(415)
  next()
})
```

And finally, add a handler for `/set`:

```javascript
app.post('/set', async (req, res) => handle(req, res, db.set))
```

Notice that we specified `/set` as a POST request with `app.post`. This is because we'll need to provide a JSON body to this request.

Restart your server. In the Node.js prompt where you defined `base`, make a helper to send JSON. Then call it with a test entry.

```js
async function post(path, data) {
  const response = await fetch(base + path, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  })
  return response.json()
}
await post('/set', { key: 'test', value: 'val' })
```

Refresh `/getAll` in your browser. You should see both `hello` and `test`. Restart the server and refresh again. Both entries survive because we wrote them to disk.

Now that we've got our GET and POST endpoints working, let's add one more to clear our database! All we need to do is serialize an empty object and write that to our `STORE`. Let's add another function for this in `db.js`:

```javascript
async function clear() {
  // Write an empty object to our file
  await fs.writeFile(STORE, JSON.stringify({}))

  // Return the new contents of the file, as an object
  return JSON.parse(await fs.readFile(STORE, 'utf8'))
}
```

You know the drill! Export it from the file:

```javascript
module.exports = {
  getAll,
  set,
  clear
}
```

Add a handler:

```javascript
app.post('/clear', async (req, res) => handle(req, res, db.clear))
```

Restart the server and run `await post('/clear', {})` in your Node.js prompt. This deletes all the practice entries, so make sure you’re using the sample file! Refresh `/getAll` and check that `response` is now `{}`.

## The finished files

Here are `db.js` and `index.js` in full, so you can compare them with yours.

```javascript title="db.js"
const fs = require('fs').promises

const STORE = './store.json'

async function getAll(_req) {
  const data = await fs.readFile(STORE, 'utf8')
  return JSON.parse(data)
}

async function set(req) {
  const { key, value } = req.body
  const file = await fs.readFile(STORE, 'utf8')
  const object = JSON.parse(file)
  const newObject = {
    ...object,
    [key]: value
  }
  await fs.writeFile(STORE, JSON.stringify(newObject))
  return { [key]: value }
}

async function clear() {
  await fs.writeFile(STORE, JSON.stringify({}))
  return JSON.parse(await fs.readFile(STORE, 'utf8'))
}

module.exports = {
  getAll,
  set,
  clear
}
```

```javascript title="index.js"
const express = require('express')
const db = require('./db')

const app = express()
app.use(express.json())
app.use((req, res, next) => {
  if (req.method === 'POST' && !req.is('application/json')) return res.sendStatus(415)
  next()
})

const PORT = process.env.PORT || 3000

async function handle(req, res, method) {
  console.log('Received connection!')
  try {
    const onSuccess = await method(req)
    res.send({ status: 'success', response: onSuccess })
  } catch (e) {
    res.send({ status: 'fail', error: e.message })
  }
}

app.get('/getAll', (req, res) => handle(req, res, db.getAll))
app.post('/set', (req, res) => handle(req, res, db.set))
app.post('/clear', (req, res) => handle(req, res, db.clear))

app.listen(PORT, '127.0.0.1', () => {
  console.log(`Listening on ${PORT}`)
})
```

This database has no password, so anyone who can reach the server can read or erase it. Keep the server local and use only practice data. Send one request at a time, as simultaneous writes can overwrite one another.

# Recap

Let's do a quick recap of what we just did!

1. Used the `express` module to create a web server to run our database's API on
2. Used Express middleware to read JSON bodies and reject the wrong content type
3. Created GET and POST endpoints on a server:

- `/getAll` (retrieve all entries from database)
- `/set` (set a key in the database)
- `/clear` (clear the database)

4. Learned about asynchronous JavaScript and Node.js's event loop!

Great job, you've made it to the end! 

Here's some things you could do to possibly go further with our database:

1. Implement an endpoint to get a certain key from our store
2. Store your data in YAML format rather than JSON
3. Write logging middleware for express to make it easier to see who sent requests

Here are some links to go further:

- [Example logging middleware for Express](https://expressjs.com/en/resources/middleware/morgan/) helps with number 3 (No need to reinvent the wheel!)
