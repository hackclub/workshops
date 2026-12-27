---
title: "Fetch a Hack Clubber"
description: "Learn data-fetching with Next.js and meet someone new!"
type: workshop
authors:
  - { name: "sampoder", github: "sampoder" }
source: "https://workshops.hackclub.com/fetch_a_hack_clubber/"
license: "CC BY-SA 4.0"
topics: [Web]
languages: ["JavaScript"]
difficulty: intermediate
time: "1 hour"
thumbnail: "https://cdn.hackclub.com/01a28fea-7a1a-7cc2-8597-b14166074bc7/ezgif-7-3455d319b9c1.gif"
imported: true
last_checked: "2026-12-27"
---

Hack Club is a global community full of amazing people, but how can we meet them? ~Like everything the solution is coding!~ We're going to be building a site that introduces you to a random Hack Clubber each time you visit the site. We're going to be using [Next.js](https://nextjs.org) and the [Hack Club Scrapbook API](https://scrapbook.hackclub.com/about/).

### Our data source

To get our data we'll need a massive database of Hack Clubbers. The most accessible and up to date of which is the [Hack Club Scrapbook API](https://scrapbook.hackclub.com/about/). We can query [`/api/users`](https://scrapbook.hackclub.com/api/users) to get all of the users of the platform (which includes a lot of Hack Clubbers). 

When we query that endpoint we get an array of JSON objects like this:

```json
{
  "id": "cldn0zy950000ll1kwgvhnqlm",
  "username": "sampoder",
  "slackID": "USNPNJXNX",
  "avatar": "https://scrapbook.hackclub.com/api/cachet/users/USNPNJXNX.png",
  "streakCount": 0,
  "maxStreaks": 6,
  "displayStreak": null,
  "customDomain": null,
  "cssURL": null,
  "website": "https://sampoder.com/",
  "github": "https://github.com/sampoder",
  "webring": [],
  "pronouns": "he/him/his",
  "customAudioURL": null
}
```

From this object, we can get my Scrapbook username (which we can use to identify them), my Slack user ID, my GitHub and my website. There is a lot more data which you can play around with later!

### Getting started

You need [Node.js](/guides/place-to-code/#nodejs) on your own computer. Open a terminal in an empty folder and run:

```sh
npm init -y
npm install next react react-dom
npm pkg set scripts.dev="next dev"
```

Then make two files, each in a folder of its own. This is the page, and how it looks:

```jsx title="pages/index.js"
import Head from 'next/head'
import styles from '../styles/Home.module.css'

export default function Home() {
  return (
    <div className={styles.container}>
      <Head>
        <title>Meet a Hack Clubber</title>
      </Head>
      <main className={styles.main}>
        <img
          src="https://scrapbook.hackclub.com/api/cachet/users/USNPNJXNX.png"
          className={styles.avatar}
        />
        <h1 className={styles.title}>
          Meet <span className={styles.accent}>@sampoder</span>
        </h1>
        <div className={styles.grid}>
          <a
            href={"https://hackclub.slack.com/team/USNPNJXNX"}
            className={styles.card}
          >
            <h3>Message them on Slack &rarr;</h3>
            <p>They're on the Hack Club Slack, just like you (I hope)!</p>
          </a>

          <a
            href={"https://scrapbook.hackclub.com/sampoder"}
            className={styles.card}
          >
            <h3>Visit their Scrapbook &rarr;</h3>
            <p>Where Hack Clubbers share what they get up to!</p>
          </a>
        </div>
      </main>
      <footer className={styles.footer}>Made by @yourname</footer>
    </div>
  )
}
```

```css title="styles/Home.module.css"
.container {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 32px 16px;
  font-family: system-ui, sans-serif;
  text-align: center;
}

.avatar {
  width: 128px;
  height: 128px;
  border-radius: 50%;
}

.title {
  font-size: 48px;
  margin: 24px 0;
  overflow-wrap: anywhere;
}

.accent {
  color: #ec3750;
}

.grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: 16px;
  max-width: 800px;
  text-align: left;
}

.card {
  padding: 24px;
  border: 1px solid #ddd;
  border-radius: 12px;
  color: inherit;
  text-decoration: none;
}

.card:hover {
  color: #ec3750;
  border-color: #ec3750;
}

.footer {
  margin-top: 48px;
}
```

Run `npm run dev`, open `http://localhost:3000`, and you'll see what our interface is going to look like. Right now, it's just introducing me ([@sampoder](https://github.com/sampoder))

<img src="https://cdn.hackclub.com/01a28fea-7781-7bb6-b961-f0c4c40e7989/screenshot_2020-09-24_at_10.49.25_pm.png" width="450" alt="Our starter project">

Next, you're going to want to open `pages/index.js`, this is where we're going to be writing all of our code for the project.

Take a look at the code, the basic explanation is:

* We import a few things at the top. We have `next/head` which allows us to add metadata to our head. We import our CSS from `../styles/Home.module.css` to style the web app.

* Then inside the function called `Home` (which is our default export), we return all the elements of our site.

  * These are very similar to HTML elements
  
  * To style elements we add a class by adding a code snippet like `className={styles.card}` to the element.
  
### Fetching that data

Let's get to the juicy stuff, fetching all that data! 

To do this we will use the `getServerSideProps` feature of Next.js. This means whenever a person visits the site, the server running the site will make a data request (which we'll put in a `getServerSideProps` function) and then render the site in preparation to be served to the user.

Let's add a basic `getServerSideProps()` function at the bottom of `pages/index.js`:

```javascript
export async function getServerSideProps() {
  return {
    props: { 'number': 1 },
  };
}
```

This isn't doing anything at the moment, but that will change soon! For now, just take note that we return an JSON object called `props` that we can use in our page.

Next up, let's try out fetching data! Using the following snippet we're going to fetch all of the users on Scrapbook, convert the result into JSON and then log it to the console. Make sure you are editing your function, not creating a new one.

```javascript
export async function getServerSideProps() {
  const users = await fetch(
    "https://scrapbook.hackclub.com/api/users/"
  ).then((r) => r.json());
  console.log(users)
  return {
    props: { 'number': 1 },
  };
}
```

Open the site in a new tab (or reload) and then check your terminal: this code runs on the server, so that's where its messages go. You should see a big array of JSON objects for users (that is sadly cut off). Those are our Hack Clubbers!!!

Now we got all our people, we need to pick one! We can use MATH in Javascript to do this, don't worry the computer does the math we just boss it around :D

Let's add a bit to our `getServerSideProps()` function:

```javascript
export async function getServerSideProps() {
  let users = await fetch(
    "https://scrapbook.hackclub.com/api/users/"
  ).then((r) => r.json());
  let user = users[Math.floor(Math.random() * users.length)];
  console.log(user)
  return {
    props: { 'number': 1 },
  };
}
```

Reload the site again, now should only see one user and it should change everytime you reload!

Last thing, we need to give our page access to this data, we can do this by replacing `'number': 1` with `user`. We also don't need to log to the console, so our  `getServerSideProps()` function should look like:

```javascript
export async function getServerSideProps(context) {
  let users = await fetch(
    "https://scrapbook.hackclub.com/api/users/"
  ).then((r) => r.json());
  let user = users[Math.floor(Math.random() * users.length)];
  return {
    props: { user }, // will be passed to the page component as props
  };
}
```
Let's pass the page the data, we can do this by editing:

```javascript
export default function Home() {
```

To be:

```javascript
export default function Home(props) {
```

We've got the data, now we need to get it onto the site!

### Displaying our data

In Next.js we can use any variable in our page by putting it in curly braces (`{}`). For example if we wanted to use the person's username we could use `{props.user.username}`. 

Let's get started by changing `sampoder` to `{props.user.username}` in our `h1` tag. Try reloading the site, you should now see a random username on every new load. Can you do the same by changing the source image for the avatar? The variable is `{props.user.avatar}`.

Now we need to change the links to use our variables. This is a bit more of a challenge, we're going to want to replace `{"https://hackclub.slack.com/team/USNPNJXNX"}` with `{"https://hackclub.slack.com/team/" + props.user.slackID}` to get the Slack link to work. Knowing that our Scrapbook username is `props.user.username`, can you do the same for the Scrapbook link?

At the moment your code inside `main` should look like:

```javascript
<img src={props.user.avatar} className={styles.avatar} />
<h1 className={styles.title}>
  Meet <span className={styles.accent}>@{props.user.username}</span>
</h1>
<div className={styles.grid}>
  <a
    href={"https://hackclub.slack.com/team/" + props.user.slackID}
    className={styles.card}
  >
    <h3>Message them on Slack &rarr;</h3>
    <p>They're on the Hack Club Slack, just like you (I hope)!</p>
  </a>

  <a
    href={"https://scrapbook.hackclub.com/" + props.user.username}
    className={styles.card}
  >
    <h3>Visit their Scrapbook &rarr;</h3>
    <p>Where Hack Clubbers share what they get up to!</p>
  </a>
</div>
```

You may notice that we're not displaying all the data we have :( The other two pieces of data we'll want to display are GitHub links and the person's website. The issue is these fields are optional so not everyone has them. To fix this we need to wrap the card with `{props.user.github && ( YOUR_CONTENT_HERE )}` to show it only when the GitHub link field is available. Let's add the following to the end of our grid after the `</a>`:

```javascript
{props.user.github && (
  <a
    href={props.user.github}
    className={styles.card}
  >
    <h3>Visit their GitHub &rarr;</h3>
    <p>I'm sure it's full of coding projects and a lot of green.</p>
  </a>
)}
```

Challenge! Can you do the same for the website link? The variable is: `{props.user.website}`.

No peeking, the solution is:

```javascript
{props.user.website && (
  <a
    href={props.user.website}
    className={styles.card}
  >
    <h3>Visit their website &rarr;</h3>
    <p>Their little corner of the internet, who knows what you'll find here!</p>
  </a>
)}
```

<img src="https://cdn.hackclub.com/01a28fea-7a1a-7cc2-8597-b14166074bc7/ezgif-7-3455d319b9c1.gif" width="450" alt="It's working!">

### Polishing off our site ✨

Hooray! You've made something awesome, let's make it epic!

You may have noticed that we sometimes get bot or inactive users, we want people we can meet! I mean we all love Orpheus, but they're not a real person and don't even get me started on `@wb_bot_a01a9mk4fqw`.

<img src="https://cdn.hackclub.com/01a29d47-d735-75b0-a2ff-039395455857/screenshot_2020-09-26_at_5.58.05_pm.png" width="450" alt="It's working!">

Let's change this by filtering out users.

How can we determine if someone is active? The easiest way is to check if they've posted on Scrapbook. Each user object has a field called `maxStreaks` that tells us their longest run of days with a post. It's `0` or `null` for people who have never posted.

To filter in Javascript we can use `.filter`, with it we give it an array, some criteria and it'll return an array only with items that meet that criteria.

In our case we want to add this (↓) code just below the line where we fetch our users

```javascript
users = users.filter(u => u.maxStreaks > 0)
```

Try reloading, we shouldn't get any more inactive people and bots!

Our site is basically there! I hope you're feeling proud because now it's time to take credit for the site :D

If you scroll down you'll find `@yourname` replace that with your name!

### Hacking time!

With great data, comes great oppourtinity! There's a lot we can do with this data, so play around with it!

Not sure where to go, here a few examples of next steps:

* Some people have their own style for their Scrapbook, in `cssURL`. Could you use it to make each profile more personal?
* Want to get a specific user? Let people choose one by adding a username to the URL. `https://scrapbook.hackclub.com/api/users/sampoder` gives you one person.
* What more data could we get? That last address has their posts in it too!

Make something cool? Awesomeeee!!!! Share it on [#ship](https://hackclub.slack.com/archives/C0M8PUPU6/) in the Slack and tag me with [@sampoder](https://hackclub.slack.com/archives/DT08DHJKF/)!
