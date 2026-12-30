---
title: "Automating your Slack Profile Picture"
description: "Make a program that changes your Slack profile picture based on the time of day."
type: workshop
authors:
  - { name: "sampoder", github: "sampoder" }
source: "https://workshops.hackclub.com/slack_pfp/"
license: "CC BY-SA 4.0"
topics: [Bots]
languages: ["JavaScript"]
difficulty: intermediate
time: "1.5 hours"
thumbnail: "https://cdn.hackclub.com/01a28ff1-0946-7098-bb75-e3cf773470e3/0screen_shot_2020-12-08_at_9.38.36_am.png"
imported: true
changed: rewritten
---

What if your Slack profile picture changed from a sunrise to a night sky as the day went on? We'll write a Node.js program, deploy it as a [Vercel](https://vercel.com) function and trigger it with [cron-job.org](https://cron-job.org/en/).

## Obtaining a Slack Token

Use a Slack workspace where you can install apps and change your own photo. Save your original photo so you can put it back later.

1. Open [Your Apps](https://api.slack.com/apps), choose **Create an App**, then **From scratch**. Give your app a name and select the workspace.
2. Under **OAuth & Permissions**, find **User Token Scopes**. Add `users.profile:write`. This lets the app change your own profile.
3. Install the app to your workspace and approve the permission. If your workspace requires an admin’s approval, wait for that before continuing.
4. Copy the **User OAuth Token**. Keep it private. Anyone who has it can change your profile.

## Building our program

To get started, [set up a Node.js project](/docs/place-to-code/#nodejs) on your own computer. Then add the two packages we'll use, by running this in the terminal:

```sh
npm install axios @slack/web-api
```

Add `.env` and `node_modules` on separate lines in `.gitignore` before you commit anything. Make a file called `.env` and paste your Slack user token into it:

```sh title=".env"
SLACK_TOKEN=paste-your-token-here
```


Now, let's import those two packages (`axios` & `@slack/web-api`) in our `index.js` file.

```javascript
const { WebClient } = require('@slack/web-api');
const axios = require('axios').default;
```

Axios will be used to fetch the images from URLs and the Slack Web API package will be used to interact with Slack.

Next, let's create a data object with each of our images. Replace each URL with your own to make this program your own.

```javascript
const images = {
  "morning": "https://images.unsplash.com/photo-1517188206596-1e1f7c954177?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&fm=jpg&fit=crop&w=800&h=800",
  "afternoon": "https://images.unsplash.com/photo-1566452348683-91f934cd9051?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&fm=jpg&fit=crop&w=800&h=800",
  "night": "https://images.unsplash.com/photo-1519446251021-1c4ee77fec1e?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&fm=jpg&fit=crop&w=800&h=800"
}
```

### Setting our profile picture

Now that we've got our images we need to create an async function that will handle setting our profile picture.

```javascript
async function setPFP() {  
  console.log(images)
}
```

An async function is important as it allows us to wait for a line of code to complete before moving to the next line using the `await` keyword.

What should we do first? How about setting a profile picture! Inside our `setPFP` function add the following lines. This will fetch the contents of the image.

```javascript
const image = await axios.get(images.afternoon, {
  responseType: "arraybuffer"
});
```

Awesome! We now have the image, let's set it to our profile picture on Slack. We can do this using the [users.setPhoto](https://docs.slack.dev/reference/methods/users.setPhoto/) API endpoint.
```javascript
const client = new WebClient();
await client.users.setPhoto({
  image: image.data,
  token: process.env.SLACK_TOKEN
});
```
In the above code we are creating an instance of the Slack Web API Client. Then we make a request to the users.setPhoto API endpoint, with our image data and our token. We need the token so that Slack knows who we are and that we are allowed to make this change. We're sending the data as an array buffer, these are a bit complicated but if you're curious you can read more about them [here](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/ArrayBuffer).

Now to run this function, just add the following to the bottom of your `index.js` file:

```javascript
setPFP()
```
This simply calls your function, now run `node --env-file=.env index.js`.

Check Slack... do you see any difference in your profile? Fingers crossed you do but if you don't, check the console for any errors and check your code for any typos ;)

### Changing the Profile Picture Based on Time

Sooooo it may be the afternoon for you but it may not ¯\\\_(ツ)_/¯

Try changing `images.afternoon` to `images.morning` and running your program. You should see a different image as your profile picture after a couple of seconds.

We need the hour in your time zone. A server might be running on a different clock, so put this at the **start** of `setPFP`. I live in Singapore. Replace `Asia/Singapore` with your own time zone, like `Europe/London`.

```javascript
const hour = Number(new Intl.DateTimeFormat('en', {
  timeZone: 'Asia/Singapore', hour: 'numeric', hourCycle: 'h23'
}).format(new Date()))
```

This gives a number from 0 to 23 and follows daylight saving changes for the place you picked.

Now let's set the image based on hours using a couple of `if` statements and an `else` statement:

```javascript
let image
if (5 <= hour && hour < 12) {
  image = await axios.get(images.morning, {
    responseType: "arraybuffer",
  });
}
else if (12 <= hour && hour < 20) {
  image = await axios.get(images.afternoon, {
    responseType: "arraybuffer",
  });
}
else {
  image = await axios.get(images.night, {
    responseType: "arraybuffer",
  });
}
```

We want to replace our original image fetching code block with this to make our final code file this:

```javascript
const { WebClient } = require('@slack/web-api');
const axios = require('axios').default;
const images = {
  "morning": "https://images.unsplash.com/photo-1517188206596-1e1f7c954177?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&fm=jpg&fit=crop&w=800&h=800",
  "afternoon": "https://images.unsplash.com/photo-1566452348683-91f934cd9051?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&fm=jpg&fit=crop&w=800&h=800",
  "night": "https://images.unsplash.com/photo-1519446251021-1c4ee77fec1e?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&fm=jpg&fit=crop&w=800&h=800"
} 
async function setPFP() {
  const hour = Number(new Intl.DateTimeFormat('en', {
    timeZone: 'Asia/Singapore', hour: 'numeric', hourCycle: 'h23'
  }).format(new Date()))
  let image
  if (5 <= hour && hour < 12) {
    image = await axios.get(images.morning, {
      responseType: "arraybuffer",
    });
  }
  else if (12 <= hour && hour < 20) {
    image = await axios.get(images.afternoon, {
      responseType: "arraybuffer",
    });
  }
  else {
    image = await axios.get(images.night, {
      responseType: "arraybuffer",
    });
  }
  const client = new WebClient();
  await client.users.setPhoto({
    image: image.data,
    token: process.env.SLACK_TOKEN
  });
}

setPFP()
```
## Making it serverless on Vercel

A function lets us run this code when a request arrives, even if our laptop is shut.

Move `index.js` into a new `api` folder and rename it `photo.js`. Keep `package.json`, `.gitignore` and `.env` in the project root. Replace **only the last line**, `setPFP()`, with this handler:

```javascript
module.exports = async (req, res) => {
  const secret = process.env.CRON_SECRET
  if (!secret || req.headers.authorization !== 'Bearer ' + secret) {
    return res.status(401).send('Unauthorized')
  }
  await setPFP()
  res.status(200).send('Profile picture updated!')
}
```

That check keeps random visitors from changing your photo. Use a password manager to generate a long random password for `CRON_SECRET`. Keep it separate from your Slack token.

1. In VS Code, open **Source Control** and choose **Publish to GitHub**. Check that `.env` is excluded and choose a private repository.
2. Open [New Project on Vercel](https://vercel.com/new), connect your GitHub account and import that repository.
3. Under **Environment Variables**, add `SLACK_TOKEN` with the user token and `CRON_SECRET` with your new password. Deploy. If you add them later under **Settings → Environment Variables**, redeploy for the change to take effect.
4. Open `/api/photo` on your production URL. You should see **Unauthorized**. That means the function rejected the request because it didn’t have the password.

## Scheduling a trigger

Create a job on [cron-job.org](https://cron-job.org/en/). Paste your full production URL, for example `https://your-project.vercel.app/api/photo`, and choose **GET**. In the advanced settings, add a request header named `Authorization` with the value `Bearer YOUR_PASSWORD`. Replace `YOUR_PASSWORD` with the value of `CRON_SECRET` and keep the space after `Bearer`. Your Slack token stays on Vercel.

Pick the same time zone as your code. Set the schedule to run daily at 05:00, 12:00 and 20:00, when the image changes. For a custom cron schedule, use `0 5,12,20 * * *`. Save and run a test. Check the job history for status 200 and check your photo on Slack. A 401 means you should check the header and the Vercel password.

To stop the changes, disable the scheduled job and restore your original photo in Slack. You can also remove the app from your workspace.
