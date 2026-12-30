---
title: "Custom Link Shortener"
description: "Build your own custom link shortener to save time remembering links."
type: workshop
authors:
  - { name: "shreyfirst", github: "shreyfirst" }
source: "https://workshops.hackclub.com/custom_link_shortener/"
license: "CC BY-SA 4.0"
topics: [Web]
languages: ["JavaScript"]
difficulty: intermediate
time: "45 minutes"
thumbnail: "https://cdn.hackclub.com/01a29d47-d01d-7fa5-a7a5-0b7392b6a3ea/0image.png"
imported: true
last_checked: 2026-12-30
changed: improved
---
In this workshop, you will learn how to use:

- [Express JS servers](https://expressjs.com/)
- [Files that keep your data](https://nodejs.org/api/fs.html)
- [HTML forms](https://www.w3schools.com/html/html_forms.asp)

You will be making an [API](https://en.wikipedia.org/wiki/API) that allows someone to submit a form with a link and in return, get a personalized custom short link to use in replacement of that initial long link.

It helps if you know a bit of [HTML](https://www.w3schools.com/html/) and [JavaScript](https://www.w3schools.com/js/). You do not need to buy a [domain](https://en.wikipedia.org/wiki/Domain_name) for this: it works on your own computer first.

You will need the following tools:

- [Node.js](/docs/place-to-code/#nodejs) on your own computer
- A custom domain (optional)

**What we'll make:** Enter the short path you want and the long link it should lead to. Click submit, and it gives you your shortened link!

![Demo of what the website will look like](https://cdn.hackclub.com/01a29d47-c9e6-7c7d-8331-1bcae814cc9d/0image.png)



## First steps

1. [Set up a Node.js project](/docs/place-to-code/#nodejs) on your own computer. NodeJS is essentially Javascript for servers. It will allow us to keep our links and serve our web pages.

2. Add Express, the package that runs our server, by typing this in the terminal:

   ```sh
   npm install express
   ```

3. Start with an empty `index.js`. We'll build everything from scratch.

## Down to business

Let's start planning our code! My favorite quote from a mentor is "Programming is 80% hacking and 20% planning. Good code is always preceded by great planning." We should figure out how this link shortener is going to work.

**Creating new links:**

1. User makes a form submission to our server
2. We save it in a file

**Accessing the short links:**

1. User goes to the link they want on our domain
2. We check our saved links for the "[path](https://en.wikipedia.org/wiki/URL)" they're on. 
   * A "path" is whatever comes after the [`.com` or `.org`](https://en.wikipedia.org/wiki/Top-level_domain), etc
3. Based on what we find, we should redirect them to their long link

**What kind of modules do we need to import?**

1. [Express](https://www.npmjs.com/package/express), of course
2. [`fs`](https://nodejs.org/api/fs.html), which reads and writes files. We'll keep our links in one
3. [`path`](https://nodejs.org/api/path.html), so we can tell the server where our web page is

## Server-side code

Inside of your `index.js`, let's start importing the modules you need! Add this to the file:

```javascript
const express = require('express');
const fs = require('fs');
const path = require('path');
```

These are the same modules mentioned above. You installed Express a moment ago, and the other two come with NodeJS.

Now, let's add the initial starting code that lets us access the module data.

```javascript
const FILE = 'links.json';
const links = new Map(
  fs.existsSync(FILE) ? JSON.parse(fs.readFileSync(FILE, 'utf8')) : []
);

const app = express();
app.use(express.urlencoded({ extended: true })); 

app.listen(3000, 'localhost', () => {
  console.log('Open http://localhost:3000/new');
});
```

**Things to learn from this:**

* `links` is a [Map](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Map), which remembers every short path and the long link it leads to. If there's a `links.json` from last time, we start with what's in it
* `app` will initialize our Express app
  * `app.use()` is function that will let our server understand what kind of data we're accepting. In our case, we will take URL-encoded data.
  * `app.listen()` will start the Express server on the port 3000 (a common choice while you're building something)

Let's start making our first function. This is going to be a "create new link" function, one that our frontend will send data to. A Map stores things in pairs: a `key` is like the name of a file and a `value` is the contents of that file. Here, the key is the short path and the value is the long link.

Add this code, this is the first function. Try analyzing how the data is aligned and moving through:

```javascript
app.post('/link', (req, res) => {

  const { key, value } = req.body ?? {};
  if (typeof key !== 'string' || !/^[a-z0-9_-]+$/i.test(key) || key.toLowerCase() === 'new') {
    return res.status(400).send('Use letters, numbers, dashes or underscores. The path new is taken.');
  }

  if (typeof value !== 'string' || !/^https?:\/\//i.test(value) || !URL.canParse(value)) {
    return res.status(400).send('The long link has to start with http:// or https://');
  }

  links.set(key, value);
  fs.writeFileSync(FILE, JSON.stringify([...links]));

  res.type('text').send('Done! Your short link is http://' + req.headers.host + '/' + key);

});
```

**Let's go through this code**, after all, you should always know what you're coding!

1. `app.post()` answers POST requests, the kind a form sends when it has data for the server. People will send theirs to `/link` (the path for this function).
2. We read the short path and the long URL from the form. The path has to be a single name, and `/new` is reserved for the form.
3. We check that the long link really is a web address, and stop there if it isn't.
4. `links.set()` adds the pair, or replaces it if the short path was already taken.
5. `fs.writeFileSync()` saves every link to `links.json`, so they're still there after you restart the server.
6. `res.send()` returns the text that the user sees, with their new short link in it.

## Frontend code

Let's create the form where people can submit now. HTML is a web interface language that can be used to make up web pages. So far, everything we've created is on the server, it's time for the user to be able to input new things for our app.

![A new file called new.html, made next to index.js](https://cdn.hackclub.com/01a29d47-cdb8-7225-9a9f-e128e41a7260/0screenshot_taken_by_shrey_on_11-11-2020_at_22.11__28_.gif)

1. As outlined by the GIF above, create a new file called: `new.html`. This will let us create a *new* link for our app.
2. HTML is written in [tags](https://www.w3schools.com/tags/default.asp). There are three tags needed for forms: `<form>`, `<input>`, and `<label>.` You can add your own paragraph or heading tag to be descriptive, but that is all up to you.
3. Each tag in HTML has different [attributes](https://www.w3schools.com/tags/ref_attributes.asp). `<input>` tags have a specific attribute called `type` which allows you to set what kind of input you'll accept. Notice how this changes in the code below.

Here is the code for `new.html`. It's important to analyze exactly what's going on with clear details on how the data is obtained and moving.

```html title="new.html"
<form action="/link" method="POST">
  <label for="key">Short URL</label><br>
  <input type="text" id="key" name="key" value="google"> <br>
  <label for="value">Long URL</label> <br>
  <input type="url" id="value" name="value" value="https://google.com"> <br> <br>
  <input type="submit" value="Submit">
</form> 
```

I always prefer to add my own descriptive tags and HTML/body initialization tags to ensure the least amount of long term errors.

Note that we are POSTing data to /link (line 1 of `new.html`). This means we are using an [HTTP POST request](https://www.w3schools.com/tags/ref_httpmethods.asp) to send data to our Express server function.

## Back to the backend!

Let's finish up our frontend code. Even though we have a `new.html` file, the user still needs to be able to access it. Our server works in functions and each function corresponds to a website path. Let's make a path for our frontend form. Add this to your `index.js` file, after everything you've added so far:

```javascript
app.get('/new', (req, res) => {
  res.sendFile(path.join(__dirname, 'new.html'));
});
```

**Try interpreting this code. Here's some tips:**

1. Based on what we know about the formatting of the functions we've coded in the past, GET and /new allow us to access /new on the web.
2. What's going to show up on the webpage? We're going to send a file (the HTML one we just created) to the user. This will let them access the form on the same site.

Lastly, we need to handle what happens when a user opens a new page. This would be a page that isn't already defined (for example: both /link and /new have already been hard coded). We need to dynamically check the path requested and redirect accordingly. This is very similar to sending a new form because the two functions that we've created in the past all directly relate to this one. Add this at the bottom of everything you've coded so far:

```javascript
app.use((req, res) => {

  const key = req.path.substring(1);
  const link = links.get(key);

  if (link) {
    res.redirect(link)
  }
  else {
    res.sendStatus(404)
  }

});
```

**Things to note:** 

* `app.use()` without a path answers everything that the functions above it didn't. That's why it has to come last.
* We're removing the first character from the path. This is because `req.path` has a `/` in front of what we need, and our keys are not stored that way.
* We look the key up, and this can go two ways:
  * If there is a valid link returned, let's go and redirect to it.
  * [If there isn't a valid link, let's return a `404` error](https://developer.mozilla.org/en-US/docs/Web/HTTP/Status). This error is standard among all web interfaces to mean: "Sorry, this information is missing/cannot be found."

Start your server with `node index.js` and open `http://localhost:3000`. You should get a `404` error, because we haven't made a page for the root path.

![Window of the code saying 404 error](https://cdn.hackclub.com/01a29d47-cf55-78d1-9505-fd847abb665c/0image.png)

## Finishing touches

1. Open `http://localhost:3000/new` and you should see your link creation form! Make a link, then try it.
2. After you change your code, stop the server with <kbd>Ctrl</kbd>+<kbd>C</kbd> and start it again.
3. Try your short link again after restarting. `links.json` keeps it around! Before sharing this app online, protect the form and the POST route so strangers can't create or overwrite links, and use your site's public HTTPS address in the result.
4. Anytime you enter a link that has already been used, it will override it!

Something doesn't work? Compare your file with this one.

<details>
<summary>The whole index.js</summary>

```javascript
const express = require('express');
const fs = require('fs');
const path = require('path');

const FILE = 'links.json';
const links = new Map(
  fs.existsSync(FILE) ? JSON.parse(fs.readFileSync(FILE, 'utf8')) : []
);

const app = express();
app.use(express.urlencoded({ extended: true }));

app.listen(3000, 'localhost', () => {
  console.log('Open http://localhost:3000/new');
});

app.post('/link', (req, res) => {

  const { key, value } = req.body ?? {};
  if (typeof key !== 'string' || !/^[a-z0-9_-]+$/i.test(key) || key.toLowerCase() === 'new') {
    return res.status(400).send('Use letters, numbers, dashes or underscores. The path new is taken.');
  }

  if (typeof value !== 'string' || !/^https?:\/\//i.test(value) || !URL.canParse(value)) {
    return res.status(400).send('The long link has to start with http:// or https://');
  }

  links.set(key, value);
  fs.writeFileSync(FILE, JSON.stringify([...links]));

  res.type('text').send('Done! Your short link is http://' + req.headers.host + '/' + key);

});

app.get('/new', (req, res) => {
  res.sendFile(path.join(__dirname, 'new.html'));
});

app.use((req, res) => {

  const key = req.path.substring(1);
  const link = links.get(key);

  if (link) {
    res.redirect(link)
  }
  else {
    res.sendStatus(404)
  }

});
```

</details>

## Extending the shortener

The point of having these workshops is for you to be able to extend this project. You learned how to do this now how are you going to hack this and make it your own. We want you to learn from this and build something ten, fifteen... a THOUSAND times bigger and better! Here are some ideas for you to get started:

1. Making the form (or even 404 page) look a little nicer, so it's more appealing to you and other users

   <img src="https://cdn.hackclub.com/01a29d47-d01d-7fa5-a7a5-0b7392b6a3ea/0image.png" alt="Updated styling for the form" style="zoom: 33%;" />

2. Creating authentication for people to sign in using Firebase Authentication! People can have their own customized dashboards to view their links for your domain

3. Restrict people from creating new links on an existing path
