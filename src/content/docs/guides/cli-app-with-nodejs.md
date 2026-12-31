---
title: "CLI App"
description: "Craft your own CLI App using Node.js."
type: workshop
authors:
  - { name: "aaryanporwal", github: "aaryanporwal" }
source: "https://workshops.hackclub.com/cli_app_with_nodejs/"
license: "CC BY-SA 4.0"
topics: [Terminal]
category: "Terminal apps"
languages: ["JavaScript", "Bash"]
difficulty: beginner
time: "1 hour"
thumbnail: "https://cdn.hackclub.com/01a28fe8-9e56-757e-8e25-86ffdbd40902/0image.png"
imported: true
changed: improved
---

Ever wondered how commands in terminal (like `cd` or `ls` ) are written?

Did you ever want to make an app that can run directly from the comfort of your terminal or command prompt?

Developers love CLI tools because they can work on any operating system and are extremely efficient. This trend is enhanced by the fact that most development platforms these days offer CLI tools first and then add GUI tools on top of that.

This workshop will serve as a great starter to make CLI _(short for Command Line Interface)_ apps!

## What will we be making? 🤔

Let's make an app that fetches jokes? 
Because ... who doesn't like jokes?

![A gif that says no idea](https://cdn.hackclub.com/01a28fe8-81b1-7f16-8710-1b15b9372274/0giphy.gif)

## Part 1: The Prerequisites

You need to have a beginner level understanding of how things work in:

- JavaScript
- Node.js

That's it!

## Part 2: The Setup

[Set up a Node.js project](/docs/place-to-code/#nodejs), in your browser or on your own computer. Everything happens in a terminal.

## Part 3: Building the App

1. Make a new file called `jokes.js`.

2. In the terminal, type `npm init -y` to initialize the project. It makes a `package.json` file.

3. In the first line of your JavaScript file, type: `#!/usr/bin/env node` to tell your computer that this file is to be run by _**node**_. This line is also called a shebang or a hashbang.

4. Now to check if everything is working fine, in your js file, type:

    ```javascript
    console.log('Hack Club is awesome!')
    ```   

5. Execute the app by typing `node jokes.js` in your terminal.

    You should see something like this:
    ![console.log() returns the statement](https://cdn.hackclub.com/01a28fe8-8dc6-7dd3-b3ed-13ab1dc326d5/0image.png)
    Where the string inside the _console.log_ function is printed in the terminal

>Note: In future whenever you want to execute the app we'll use the same syntax used in point number 5.

## Part 4: Add Support for Command Line Arguments

Most CLI applications accept one or more command line arguments, such as optional/required parameters, commands, flags/switches, or other configuration values. Although you can _parse_ command line parameters by inspecting the Node.js `process.argv` value, there are modules available that will save you a lot of time and effort.

The `yargs` module is one such module for Node.js designed to support the most common CLI scenarios.

1. Use a current Node.js LTS release. Tell Node we’re using JavaScript modules and install [yargs 18](https://github.com/yargs/yargs/releases/tag/v18.0.0).

    ```bash
    npm pkg set type=module
    npm install yargs@18
    ```

2. Next, update your JavaScript file with the following code:

   ```javascript
   #!/usr/bin/env node

   import yargs from "yargs";
   import { hideBin } from "yargs/helpers";

   const options = yargs(hideBin(process.argv))
    .usage("Usage: -n <name>")
    .option("n", { alias: "name", describe: "Your name", type: "string", demandOption: true })
    .parseSync();

   const greeting = `Hello, ${options.name}👋 \n`;

   console.log(greeting);
   ```

`process.argv` includes the paths to Node and our script. `hideBin` skips those two entries. We tell yargs to require a name, accept either `-n` or `--name`, and read it as text. `parseSync()` gives us the options, so `options.name` is ready to use.

Try `node jokes.js -n Ada`. Run `node jokes.js --help` to see the help page yargs built for you!

### Our App So Far

![Code preview](https://cdn.hackclub.com/01a28fe8-90bf-73a4-91d1-cd750d12bf4b/0image.png)

Your screen should look similar to the above screen!

But our app doesn't do a lot of stuff right now, so let's get to the next part!!

## Part 5: Calling API from the Command Line

In this part of the tutorial, we are going to fetch a random joke from a [jokes database](https://icanhazdadjoke.com/) and display it in the terminal, sounds fun, right?

![gif saying awesome!](https://cdn.hackclub.com/01a28fe8-938c-7d3e-b380-f1f098db7865/0giphy.gif)

One of the most popular libraries for retrieving and sending data to an API in Node.js is [axios](https://www.npmjs.com/package/axios). Start by adding axios as a dependency:

```bash
npm install axios
```

Next, replace the contents of your JavaScript file with the following code.

```javascript
#!/usr/bin/env node

import yargs from "yargs";
import { hideBin } from "yargs/helpers";
import axios from "axios";

const options = yargs(hideBin(process.argv))
 .usage("Usage: -n <name>")
 .option("n", { alias: "name", describe: "Your name", type: "string", demandOption: true })
 .parseSync();

const greeting = `Hello, ${options.name}👋 \n`;
console.log(greeting);

console.log("Here's a random joke for you:");

const url = "https://icanhazdadjoke.com/";

axios.get(url, { headers: { Accept: "application/json", "User-Agent": "Hack Club joke CLI" } })
 .then(res => {
   console.log(res.data.joke);
 })
 .catch(error => {
   console.error("Couldn't fetch jokes:", error.message);
   process.exitCode = 1;
 });
```

![what's happening](https://cdn.hackclub.com/01a28fe8-965e-7586-9f06-0493e43891eb/0whats-happening.gif)

**Code Explanation:**

In addition to responding with a greeting, the CLI application will now retrieve a random joke from the website's [API](https://icanhazdadjoke.com/api) using axios and display it immediately after the greeting. We'll take a look at how this works in a minute.

**_How does the app look now 🤔 ?_**

![random joke functionality](https://cdn.hackclub.com/01a28fe8-98ed-7652-953e-7462a7b0a0e2/0image.png)

_Pretty cool, right?_

![Oh yes gif](https://cdn.hackclub.com/01a28fe8-9bc8-7730-a1b1-d0829c62a872/0oh-yes.gif)

## Adding Search Feature

For this lovely feature, we'll add another argument: `--search` or `-s` in short. For this we'll summon our _Yargs_ module again 🏴‍☠️ !

Now let's update our JavaScript file again with the following code:

```javascript
#!/usr/bin/env node

import yargs from "yargs";
import { hideBin } from "yargs/helpers";
import axios from "axios";

const options = yargs(hideBin(process.argv))
 .usage("Usage: -n <name>")
 .option("n", { alias: "name", describe: "Your name", type: "string", demandOption: true })
 .option("s", { alias: "search", describe: "Search term", type: "string" })
 .parseSync();

const greeting = `Hello, ${options.name}👋 \n`;
console.log(greeting);

if (options.search) {
 console.log(`Searching for jokes about ${options.search}....`)
} else {
 console.log("Here's a random joke for you:");
}

// The url depends on whether user is searching or not!
const url = options.search ? `https://icanhazdadjoke.com/search?term=${encodeURIComponent(options.search)}` : "https://icanhazdadjoke.com/";

axios.get(url, { headers: { Accept: "application/json", "User-Agent": "Hack Club joke CLI" } })
 .then(res => {
   if (options.search) {
        //if searching for jokes, loop over the results, where j is an iterator and \n is a newline character
     res.data.results.forEach( j => {
       console.log("\n" + j.joke);
     });
     if (res.data.results.length === 0) {
       console.log("no jokes found :'(");
     }
   } else {
     console.log(res.data.joke);
   }
 })
 .catch(error => {
   console.error("Couldn't fetch jokes:", error.message);
   process.exitCode = 1;
 });
```

_Now, where did the above code come from?_

Run `node jokes.js -n Ada -s "ice cream"`. `encodeURIComponent` keeps spaces and punctuation inside the search term. The [API](https://icanhazdadjoke.com/api) returns a list in `results` when you search and one `joke` when you leave out `-s`. Try both and look for the difference!

**Alright you did it! But the journey has just begun** - 

_"A journey of a thousand miles begins with a single step."_

This was your first step, there's a whole journey ahead, enjoy it!

## Where Can You Go From Here?

There are of course a lot of things that you can hack together in your app, but here are some points to ponder:

1. How to make our app look pretty ✨ 

2. Use the API documentation to add more features and to make it more powerful 💪 .

3. Add a `--limit` option to choose how many jokes to print.

### How To Make Our App Look Pretty?

Let's take a look at two super cute libraries that you can add to your app:

1. [Chalk](https://www.npmjs.com/package/chalk): To format your text with colors, underlines, bold, italics and so much more

2. [Boxen](https://www.npmjs.com/package/boxen): Add all your text in a box!!

Try printing the greeting in green and drawing a box around each joke.

### API Documentation

Take a look at the docs [here](https://icanhazdadjoke.com/api) and try to add more features! _Psst.. you can fetch the jokes as an image too!!!_

## What You've Learnt

You've made a fully functional Node.js cli application, you've learnt how to easily parse command-line arguments using `yargs` and to make cool help messages, and you learnt how to use `axios` to work with APIs, and you upped your `Node.js` skills!

Next, you can learn how to [publish](/guides/firstnpmpackage/) your first npm package!

## Additional Resources

Here are some resources to help you in your CLI-ninja 🥷  journey:

- Need ideas to make your own CLI app? Check out this [awesome list](https://github.com/agarrharr/awesome-cli-apps) for a plethora of ideas with source code too! (literally awesome!)
  
- [nexe](https://github.com/nexe/nexe) - To create a single executable out of a node.js app
  
- [node.js cli best practices](https://github.com/lirantal/nodejs-cli-apps-best-practices) - Nodejs cli app best practices

## Apps Built By Our Hack Club Hackers

1. Khushraj Rathod built the whole app not only in Node.js but also in Deno using Typescript!
2. Tanishq Soni built a random e-mail generator!
3. Faisal Sayed wonderfully used `chalk` to _beautify_ the app!

All the best with your journey ahead! ^_^
