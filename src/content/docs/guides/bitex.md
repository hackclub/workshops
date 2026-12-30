---
title: "BitEx"
description: "Build a simple chrome extension which tracks Bitcoin prices."
type: workshop
authors:
  - { name: "faisalsayed10", github: "faisalsayed10" }
source: "https://workshops.hackclub.com/bitex/"
license: "CC BY-SA 4.0"
topics: [Web]
languages: ["JavaScript", "CSS", "HTML"]
difficulty: intermediate
time: "1 hour"
thumbnail: "https://cdn.hackclub.com/01a28fe8-0e99-7361-bff0-324835f07370/0image.png"
last_checked: "2026-12-19"
changed: improved
---

:::note
Updated for Manifest V3 (current Chrome).
:::


Today we'll be building a simple chrome extension which is based on web technologies. It uses HTML, CSS and JavaScript and once, we build it, it will track live Bitcoin prices! 

Here's how it will look like:

![Demo of how our extension will look like](https://cdn.hackclub.com/01a28fe8-0e99-7361-bff0-324835f07370/0image.png)

## Part 1: Prerequisites

You should have a beginner understanding of:

- HTML
- CSS
- JavaScript

 If you're having trouble, feel free to ask [me](https://app.slack.com/client/T0266FRGM/user_profile/U014ND5P1N2) or anyone in the [Hack Club Slack](https://hackclub.com/slack/)!

## Part 2: Setup

You need three files: `index.html`, `style.css` and `script.js`. [Set up a web page](/docs/place-to-code/#a-web-page) gives you all three, in your browser or on your own computer. An extension only runs from a folder on your computer, so if you work in the browser, you'll download your files at the end.

## Part 3: Building the project

### 1) The Manifest

If there is something which is really important for any chrome extension, then it is the `manifest.json` file. Without it, we can't create any extensions. So let's first create our `manifest.json` file!

Make a new file next to your other three and name it `manifest.json`.

Let's now start writing the json. First, we need to create an empty object (`{}`). Then, inside that, we'll first create a `name` key, then the `manifest_version` and so on.

```json title="manifest.json"
{
  "name": "BitEx",
  "manifest_version": 3,
  "version": "1.0",
  "description": "Chrome Extension which tracks Bitcoin prices",
  "action": {
    "default_title": "BitEx",
    "default_icon": "bitcoin.png",
    "default_popup": "index.html"
  },
  "host_permissions": ["https://api.coingecko.com/*"]
}
```

Explanation: The `manifest_version` will be 3. Current Chrome no longer loads Manifest V2 extensions, so this guide uses V3. The `version` is your extension's version. If you roll out updates to your extension, the version number increases.

Now, we are going to have our extension's icon in the main Google Chrome toolbar and also have a popup UI for our extension, therefore we will use the `action` key.

In Manifest V3, `action` replaces both `browser_action` and `page_action`, so there is no separate key for an icon that isn't always visible.

Next, the `action` will need the `default_title`, `default_icon` and the `default_popup` values for our extension to work. (Although these values are optional but for our case, we need them.)

**NOTE:** The icon is a picture called `bitcoin.png`. [Download it here](https://cdn.hackclub.com/019c258c-0209-7e41-8e0b-42ca4fe71ba5/0image.png), rename it to exactly `bitcoin.png` and put it next to your other files. If the name in the manifest doesn't match the file, Chrome won't load the extension.

The popup fetches prices from CoinGecko, so declare that API host in `host_permissions`. That line lets your popup read the answer. Chrome doesn't ask about it when you load the extension from a folder.

And with this, we finish building our manifest!

![done!](https://cdn.hackclub.com/01a28fe8-13e3-7b31-a5ca-ae6d7e43202a/0image.png)

### 2) HTML

Let's start building the UI for our extension. Building an extension's UI is no different than building a website! So let's start writing the HTML!

```html title="index.html"
<!DOCTYPE html>
<html>
  <head>
    <meta charset="utf-8" />
    <link rel="stylesheet" href="style.css" />
  </head>
  <body>
    <div>
      <h1 class="title">Bitcoin Price Tracker</h1>
      <img src="bitcoin.png" alt="Bitcoin" />
      <div class="bitcoin">Loading...</div>
    </div>
    <script src="script.js"></script>
  </body>
</html>
```

We simply create a `div` element containing a heading, an image and also another `div` which will display `Loading...` for now.

You should see something like this in your preview window:

![Demo of the code written so far](https://cdn.hackclub.com/01a28fe8-18b3-72fa-80ad-d74f40326b80/0image.png)

What mess have we created! It definitely needs some styles! Let's add CSS in the next section!

### 3) CSS

Let's start by importing a few fonts, then adding styles to each elements!

```css
@import url('https://fonts.googleapis.com/css2?family=Sansita+Swashed:wght@300;400;500;600;700&display=swap');
@import url('https://fonts.googleapis.com/css2?family=Merriweather:wght@300;400;700&display=swap');

body {
  min-width: 450px;
  background-color: #f4f4f4ee;
  color: #0e0e0e;
  text-align: center;
}

h1 {
  font-family: 'Sansita Swashed', cursive;
  font-size: 28px;
  letter-spacing: 1px;
}

img {
  display: block;
  margin: 0 auto;
  width: 76px;
}
```

Explanation: First, we import two fonts namely, `Sansita Swashed` and `Merriweather` from fonts.google.com. Then, the HTML `body` has a minimum width of 450px, a background color, a text color and all the text is aligned to `center`.

Similarly, the heading tag uses the font family `Sansita Swashed` and has a font size of 28px. There is also a letter spacing set to 1px.

The bitcoin logo image is set to `display: block` so that we can align it to center using `margin: 0 auto`. As it was a very large image, we also set its width to 76 pixels.

Let's also set some styles to the `<div>` with the class of `bitcoin`, and a size for the little arrows we add later.

```css
.bitcoin {
  font-family: 'Merriweather', serif;
  font-size: 22px;
}

svg {
  width: 20px;
}
```

Here, we simply set its font family to `Merriweather` and its font size is set to 22px. An `svg` with no size fills the whole popup, so the last rule keeps the arrows small.

Yay! Now we have a far better UI compared to what we had earlier!

![live demo of code written so far](https://cdn.hackclub.com/01a28fe8-1acd-7fa2-9235-8ebc4da4c9cc/0image.png)

### 4) JavaScript

Now we will use JavaScript to fetch the realtime Bitcoin prices and then to show it on the browser screen instead of showing `Loading...` all the time. First, navigate to your `script.js` file and let's start writing!

```js
const div = document.querySelector(".bitcoin");
const url =
  "https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&ids=bitcoin%2Cbitcoincash%2Cethereum%2Clitecoin%2Cbinancecoin%2Cripple&order=market_cap_desc&per_page=100&page=1&sparkline=false&price_change_percentage=24h";

let data;
```

We select the `div` tag with the class of `bitcoin` using `querySelector()` and assign it to the `div` variable. The `querySelector()` method returns the first element that matches a specified CSS selector(s) in the document.

Learn more about [`querySelector()`](https://www.w3schools.com/jsref/met_document_queryselector.asp).

Then, we assign the API URL from where the data will be fetched to the variable `url`. We also create a `data` variable where we'll store the fetched data later.

Now, let's fetch the data from that `url`.

```js
async function fetchData() {
  try {
    const res = await fetch(url);
    if (!res.ok) throw new Error(`CoinGecko answered with ${res.status}`);
    data = await res.json();
  } catch (err) {
    console.error(err);
    div.textContent = "Couldn't load the price. Try again in a minute.";
  }
}
```

Explanation: We first create an `async function` and then by using the `try-catch` blocks, the response we receive is stored inside the `res` variable. Then, after converting this response to `json` format, it is then stored into the `data` variable. As usual, the `fetch` API returns a promise and to handle that promise, we used the `async-await` syntax.

CoinGecko only answers a certain number of free requests a minute. `res.ok` is false when it turns one down. If there's any error, it gets logged and the popup says so, instead of showing `Loading...` forever.

Learn more about [`async-await`](https://javascript.info/async-await).


<details><summary>Now if you try console logging the data variable, you should see something like this:</summary>

```js
[ { id: 'bitcoin',
    symbol: 'btc',
    name: 'Bitcoin',
    image: 'https://assets.coingecko.com/coins/images/1/large/bitcoin.png?1547033579',
    current_price: 19327.06,
    market_cap: 357299782216,
    market_cap_rank: 1,
    fully_diluted_valuation: 404286280236,
    total_volume: 41738893348,
    high_24h: 19832.27,
    low_24h: 18338.09,
    price_change_24h: -257.1378091,
    price_change_percentage_24h: -1.31299,
    // ...
    last_updated: '2020-12-01T15:05:30.303Z',
    price_change_percentage_24h_in_currency: -1.3129860318628117 },
  {
    // ...
  }
]
```

</details>

We get an array of data about various cryptocurrencies! From this, we'll make use of the `current_price` value and the `price_change_percentage_24h` value of Bitcoin!

Now, let's create a function which will extract these values and add them to the DOM!

Also an important thing to keep in mind is that the `price_change_percentage_24h` can be negative or positive. So we'll need to check that and display it in a green color or a red color accordingly.

```js
function showPrices() {
  if (data[0].price_change_percentage_24h > 0) {
    // Gentle Reminder: We are using backticks below and not quotes.
    div.innerHTML = 
    `<p>1 BTC = $${data[0].current_price}</p>
      <p class="increased">
        <span>
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 15l7-7 7 7" />
          </svg>
        </span>
        ${data[0].price_change_percentage_24h}%
      </p>`;
  }
}
```

Explanation: We simply check if the `price_change_percentage_24h` is greater than 0 or not. If this is true, we start to add various `<p>` tags inside the `<div>` tag.

**NOTE:** Using backticks (``) allows you to inject HTML elements in the DOM using JavaScript, and that's exactly what we do in the above code.

In the first `<p>` tag, we render bitcoin's current price. Next, we create a `<p>` tag with a class of `increased` in which we create a `<span>` containing a `'chevron up'` svg and next to it, we show the price change percentage.

Similarly, we will add an `else` condition which will do the rendering if the `price_change_percentage_24h` is negative.

```js
function showPrices() {
  if (data[0].price_change_percentage_24h > 0) {
    // ...
  } else {
    div.innerHTML = 
    `<p>1 BTC = $${data[0].current_price}</p>
      <p class="decreased">
        <span>
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
          </svg>
        </span>
        ${data[0].price_change_percentage_24h}%
      </p>`;
  }
}
```

Explanation: Everything seems similar here, except the class of the `<p>` element is now as `decreased` and the svg we now use is `'chevron down'`.

Now let's call this function once all the data is fetched.

```js
async function fetchData() {
  try {
    const res = await fetch(url);
    if (!res.ok) throw new Error(`CoinGecko answered with ${res.status}`);
    data = await res.json();
    showPrices(); // Calling the showPrices() function!
  } catch (err) {
    console.error(err);
    div.textContent = "Couldn't load the price. Try again in a minute.";
  }
}
```

And lastly, call the `fetchData()` function at the very last line of the document!

<details><summary>Your JavaScript code so far:</summary>

```js
const div = document.querySelector(".bitcoin");
const url =
  "https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&ids=bitcoin%2Cbitcoincash%2Cethereum%2Clitecoin%2Cbinancecoin%2Cripple&order=market_cap_desc&per_page=100&page=1&sparkline=false&price_change_percentage=24h";

let data;

async function fetchData() {
  try {
    const res = await fetch(url);
    if (!res.ok) throw new Error(`CoinGecko answered with ${res.status}`);
    data = await res.json();
    showPrices();
  } catch (err) {
    console.error(err);
    div.textContent = "Couldn't load the price. Try again in a minute.";
  }
}

function showPrices() {
  if (data[0].price_change_percentage_24h > 0) {
    div.innerHTML = `<p>1 BTC = $${data[0].current_price}</p>
  <p class="increased">
    <span>
      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 15l7-7 7 7" />
      </svg>
    </span>
    ${data[0].price_change_percentage_24h}%
  </p>`;
  } else {
    div.innerHTML = `<p>1 BTC = $${data[0].current_price}</p>
    <p class="decreased"><span><svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
</svg></span>${data[0].price_change_percentage_24h}%</p>`;
  }
}

fetchData();
```

</details>

If you open `index.html` in your browser, you should see something like this!

![Preview of the code written so far](https://cdn.hackclub.com/01a28fe8-1d79-76e7-9540-c0fd67ece67a/0image.png)

We haven't yet implemented the CSS for the classes `increased` and `decreased` due to which we don't see the green/red color for the price change percentage. Let's do that finally!

### 5) CSS, again

Head back to `style.css` again and let's add styles for those 2 classes.

```css
.increased {
  padding: 4px;
  color: #4dbb79;
}

.decreased {
  padding: 4px;
  color: #f56565;
}
```

The `increased` class gets a greenish color and similarly, the `decreased` class gets a reddish color!

Now if you refresh the page, you'll see that everything works perfectly as we expected!

![Demo of code written so far](https://cdn.hackclub.com/01a28fe8-0e99-7361-bff0-324835f07370/0image.png)

And now its finally time to turn this into an extension!

![Mind is blown, boom boom boom](https://cdn.hackclub.com/01a2b487-56a3-7bde-a980-43740c23fac0/giphy.gif)

### 6) Adding your extension to Chrome

If you wrote your code in the browser, download the project now and unzip it. On StackBlitz, that's the cloud with an arrow above the list of files. If you worked on your own computer, you already have the folder.

Next, navigate to `chrome://extensions` in your chrome browser. You'll see a list of all your installed extensions!

![image of chrome extensions page](https://cdn.hackclub.com/01a28fe8-225f-761b-ace8-2f47ac8da131/0image.png)

On the top right corner, make sure you have `Developer mode` turned on. If not, make sure you turn it on!

![developer mode image](https://cdn.hackclub.com/01a28fe8-24ea-7f2c-956f-4c4166837ad2/0image.png)

Now you'll see 3 new options popped up! Click on the `Load unpacked` option and select the folder containing your code!

![Load unpacked option](https://cdn.hackclub.com/01a28fe8-272d-78e0-be45-d6fe96218dcf/0image.png)

And there we go! We successfully installed our extension into our chrome browser! Now you'll be able to see your extension's icon in the chrome toolbar!

## Part 4: The End

Yay! We successfully built a wonderful chrome extension which tracks Bitcoin prices!

![yay](https://cdn.hackclub.com/01a2b487-60e3-7f10-805c-03600b6aa45b/giphy.gif)

If you have a developer account, feel free to publish it on the chrome web store! Here's [how](https://developer.chrome.com/docs/webstore/publish/).

Here are some helpful links:

1. [Chrome Extension Documentation](https://developer.chrome.com/docs/extensions)

2. [CoinGecko API](https://docs.coingecko.com/)

Here are some tasks for you:

1. Create an extension which shows the current prices for top 5 cryptocurrencies.

2. Want to censor/highlight any words on websites you browse? You can create an extension for that too!  
[Example where it highlights the word `Hack Club` on websites.](https://github.com/faisalsayed10/rainbow_extension)

3. Create a chrome extension which shows the past prices of any cyptocurrency of any given date(s)!

4. Add a feature which alerts you if there is a big price drop!

Now that you have finished building it, you should share your beautiful creation with other people! (I can't wait to see you ship this!)

You probably know the best ways to get in touch with your friends and family, but if you want to share your project with the worldwide Hack Club community there is no better place to do that than on Slack.
1. In a new tab, open and follow [these directions][slack] to signup for our Slack.
2. Then, post the link to the [`#ship`](https://hackclub.slack.com/messages/ship) channel to share it with everyone and also ping me!

[slack]: https://slack.hackclub.com/


PS. I'm `@fayd` on slack.

![Byeeee!](https://cdn.hackclub.com/01a2b487-69d1-7e83-b683-670bf903c032/giphy.gif)
