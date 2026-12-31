---
title: "Weather App"
description: "Making a Weather App using HTML, CSS and JavaScript."
type: workshop
authors:
  - { name: "gautamjajoo", github: "gautamjajoo" }
source: "https://workshops.hackclub.com/weather_app/"
license: "CC BY-SA 4.0"
topics: [Web]
category: "Web apps"
languages: ["HTML", "JavaScript", "CSS"]
difficulty: beginner
time: "1.5 hours"
thumbnail: "https://cdn.hackclub.com/01a28ff3-22d7-7c4e-8ae2-9e81d6c9fedd/0weather-app.png"
imported: true
last_checked: 2026-12-30
changed: improved
---

Are you a beginner in JavaScript and don't know where to get started? If yes, you're in the right place! Being a beginner in coding and having to learn the fundamentals can be very painful—but the best way to learn is to make fun, simple projects! In this workshop, you'll build an app that uses web APIs to get the weather for any city.

Here's what the final version looks like:

![final_app](https://cdn.hackclub.com/01a29051-306f-7596-9160-4128fc4e5fcb/0screenshot_from_2020-10-23_19-26-13.png)

By the end of this workshop, you'll have learned how to use web APIs, which you could expand to use even more creatively in future projects. You'll also learn some fundamentals of JavaScript, as well as some nice CSS tricks for making beautiful designs.

## 1. The Prerequisites

Some basic understanding of HTML, CSS and Javascript/JSON.

If you don't know any of the above, don't worry! This workshop will guide you through it.

## 2. Setting up the project

Follow the **On your own computer** steps in [Set up a web page](/docs/place-to-code/#a-web-page) for `index.html`, `style.css` and `script.js`.

## 3. Making a skeleton of the app

Let's start by adding some code to the `index.html` file. The basic lines are already added in the file.

At line 1 we have `<!DOCTYPE html>`. This declares that this file is an `HTML` file. If we take a look in the `<html>` tag, we will find a `<body>` tag. Here's where we will write the code.
If you take a look in the `<head>` tag in your `HTML`, you will find a line of code

```html
<link href="style.css" rel="stylesheet" type="text/css" />
```

This means that your HTML file is linked to your CSS file and if you look at the `<body>` tag you will find

```html
<script src="script.js"></script>
```

This means that your HTML file is linked to your JavaScript.

Let us start the project by changing the title of the project. After changing the title, the HTML file will look something like this:

```html
<!DOCTYPE html>
<html>
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width" />
    <title>Weather App</title>
    <link href="style.css" rel="stylesheet" type="text/css" />
  </head>
  <body>
    <script src="script.js"></script>
  </body>
</html>
```

Since we have linked the `JS` file with the `HTML` file, now we can start making a card on which we would display the content.

Inside our `<body>` we will add `<div>` with class as `container` which makes our main card and for the content inside the card we will add another
`<div>` with class as `content`.

```html
<div class="container">
  <div class="content"></div>
</div>
```

Make sure you close the `</div>` tags which have been declared above.

Then add a heading to our app using `<h1>` inside the content.

```html
<h1>WEATHER APP</h1>
```

To input the city from the user we use the `input` tag and declare it with class as `input` and `id` as `input`.

`class` is used for passing information in `CSS` and `id` is used for `JavaScript`.

Also, add a `placeholder` which guides the user about the expected value of the input.

```html
<input id="input" class="input" placeholder="Enter the City Name" />
```

On the next line, close the `content` `<div>`:

```html
<div class="content">
  <h1>WEATHER APP</h1>
  <input id="input" class="input" placeholder="Enter the City Name" />
</div>
```

Lastly, after the content we will add `<div>` with class as `main-weather` to display the weather details.

```html
<div class="main-weather"></div>
```

We will be using `<p>` for every detail we display. We will assign an `id` to every weather detail we display. Hence we declare the weather details in the following manner:

```html
<div class="main-weather">
  <p id="date">Date</p>
  <p id="city">City</p>
  <p id="temp">Temp</p>
  <p id="min-max">Min and Max Temp</p>
  <p id="weather-type">Sunny</p>
</div>
```

Also, add a `class` as `temp` to the `<p>` tag which declares the temperature because we wish to display the temperature of the city with bigger font than the other details.

```html
<div class="main-weather">
  <p id="date">Date</p>
  <p id="city">City</p>
  <p class="temp" id="temp">Temp</p>
  <p id="min-max">Min and Max Temp</p>
  <p id="weather-type">Sunny</p>
</div>
```

Make sure you close all the `</div>` tags which have been declared initially.

Our `HTML` code is done and now we can move to the `CSS` part. At the end, the `HTML` code will look like this:

```html
<!DOCTYPE html>
<html>
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width" />
    <title>Weather App</title>
    <link href="style.css" rel="stylesheet" type="text/css" />
  </head>
  <body>
    <div class="container">
      <div class="content">
        <h1>WEATHER APP</h1>
        <input id="input" class="input" placeholder="Enter the City Name" />
      </div>
      <div class="main-weather">
        <p id="date">Date</p>
        <p id="city">City</p>
        <p class="temp" id="temp">Temp</p>
        <p id="min-max">Min and Max Temp</p>
        <p id="weather-type">Sunny</p>
      </div>
    </div>
    <script src="script.js"></script>
  </body>
</html>
```

## 4. Improving the design of skeleton using CSS

We will start the `CSS` code by adding some style to the `<body>`.

We start by adding a `background-color` to our website. With CSS, colours can be specified in different ways and one of the ways is using `hexadecimal` value. In this app we will be using `hexadecimal` value i.e. `#dfe7ee` which makes the background colour as bluish-grey.

If you want to customize the color, you can use W3School's [HTML Color Picker](https://www.w3schools.com/colors/colors_picker.asp) to get the `hexdecimal` value of whatever color you want.

We will set the display value as `flex` because `flex` enables you to align your items perfectly to the center without using float or positioning.
Also, we will add `font-size`, `line-height` and `font-family` for styling the text inside our body.

Navigate to the `style.css` file and add:

```css
body {
  background-color: #dfe7ee;
  line-height: 1.5;
  font-size: 125%;
  display: flex;
  font-family: sans-serif;
}
```

Now we will start making the Card. As mentioned earlier in the project, we assign a `background-color` to our container.
Then we will use `padding` to generate some space around our element inside the defined borders. Similarly, we add `margin` to create space around elements but outside the defined borders. These properties help us in positioning the card on our webpage.
Padding is the space between the content and the border, whereas margin is the space outside the border.

Next, we will add a shadow behind the card to give it a highlighted effect. For this we will be using the `drop-shadow()` function which applies a drop shadow effect to the card we have created.

For more information regarding `webkit-filter` refer to the [Mozilla Docs](https://developer.mozilla.org/en-US/docs/Web/CSS/filter-function/drop-shadow)

```css
.container {
  background-color: #fff;
  padding: 0 4.5em 7em;
  margin: 1em auto 0 auto;
  -webkit-filter: drop-shadow(0 1em 1em rgba(0, 0, 0, 0.1));
  filter: drop-shadow(0 1em 1em rgba(0, 0, 0, 0.1));
}
```

Then, we will add some properties to our heading by adding the following code:

```css
h1 {
  border-bottom: 4px solid deepskyblue;
  padding-bottom: 0.25em;
  margin-bottom: 1em;
  text-align: center;
}
```

So far, we have designed almost all the elements and we are only left with the input box and the details which we wish to display.

For the input box we add the following code:

```css
.input {
  border: none;
  outline: none;
  font-size: 1.4rem;
  text-align: center;
  font-weight: bold;
  display: flex;
  margin-left: auto;
  margin-right: auto;
}
```
We will set the `border` and `outline` as `none` which deletes the line displayed around the input box.

And for the weather details, we add the following code:

```css
.main-weather {
  display: none;
  line-height: 2.2rem;
  height: 30vh;
  text-align: center;
  color: #23313e;
  font-weight: bold;
}

.temp {
  margin: 25px;
  font-size: 40pt;
}
```

Here we will use `display: none` because we wish to hide everything before any input is taken. Rest all elements are basic `CSS` properties.

This is how our CSS file should look like:

```css
body {
  background-color: #dfe7ee;
  line-height: 1.5;
  font-size: 125%;
  display: flex;
  font-family: sans-serif;
}

/*--------------------------------------- CARD ------------------------------------------*/

.container {
  background-color: #fff;
  padding: 0 4.5em 7em;
  margin: 1em auto 0 auto;
  -webkit-filter: drop-shadow(0 1em 1em rgba(0, 0, 0, 0.1));
  filter: drop-shadow(0 1em 1em rgba(0, 0, 0, 0.1));
}

/* ------------------------------------------------------------------------------------------*/

h1 {
  border-bottom: 4px solid deepskyblue;
  padding-bottom: 0.25em;
  margin-bottom: 1em;
  text-align: center;
}

/*----------------------------------- INPUT BOX---------------------------------------*/

.input {
  border: none;
  outline: none;
  font-size: 1.4rem;
  text-align: center;
  font-weight: bold;
  display: flex;
  margin-left: auto;
  margin-right: auto;
}

/*------------------------------------DETAILS----------------------------------------- */

.main-weather {
  display: none;
  line-height: 2.2rem;
  height: 30vh;
  text-align: center;
  color: #23313e;
  font-weight: bold;
}

.temp {
  margin: 25px;
  font-size: 40pt;
}
```

## 5. Adding JS and learning how to work with APIs

### What are APIs and how do they work?

API stands for Application Programming Interface. An API is a messenger that delivers your request to the provider that you’re requesting it from and then delivers the response back to you. In layman terms, an API is like a waiter in a restaurant where you are the customer and the chef is the provider. You order the food to the waiter and the waiter informs the chef and then serves the food back to the customer.

Developers use APIs to make their jobs more efficient by reusing code and only changing the part that is relevant to the process they want to improve.

For this project, we use [Open-Meteo](https://open-meteo.com/), a free weather API. You don't need an account or a secret key, so you can put your app online later without giving anything away.

We'll make two requests. The first one finds a city's place on the map, and the second one gets the weather there. Paste the first one into your browser to see what comes back:

```text
https://geocoding-api.open-meteo.com/v1/search?name=London&count=1
https://api.open-meteo.com/v1/forecast?latitude=51.5&longitude=-0.13&current=temperature_2m,weather_code&daily=temperature_2m_min,temperature_2m_max&timezone=auto&forecast_days=1
```

We'll keep the start of both addresses in an object called `api`.

Navigate to the `script.js` file and add:

```js
const api = {
  geo: 'https://geocoding-api.open-meteo.com/v1/search?count=1',
  base: 'https://api.open-meteo.com/v1/forecast?current=temperature_2m,weather_code&daily=temperature_2m_min,temperature_2m_max&timezone=auto&forecast_days=1',
};
```

Listen for the Enter key in our city field. `trim()` removes extra spaces so we can ignore blank searches.

```js
const Input = document.getElementById('input');

Input.addEventListener('keydown', (event) => {
  if (event.key === 'Enter' && Input.value.trim()) {
    getWeather(Input.value.trim());
  }
});
```

`document.getElementById('input')` finds our input field. When you press Enter, `getWeather` takes the city name from its `value`. We'll hide the old card until we have a new result, then display the date and time on your computer with `new Date().toLocaleString()`.

```js
async function getWeather(city) {
  const card = document.querySelector('.main-weather');
  card.style.display = 'none';
  Input.disabled = true;
  try {
    const search = await fetch(`${api.geo}&name=${encodeURIComponent(city)}`);
    if (!search.ok) throw new Error(`City lookup failed (${search.status}).`);
    const { results } = await search.json();
    if (!results) throw new Error('City not found. Check the spelling.');
    const place = results[0];

    const response = await fetch(`${api.base}&latitude=${place.latitude}&longitude=${place.longitude}`);
    if (!response.ok) throw new Error(`Weather request failed (${response.status}).`);
    const details = await response.json();
    showWeather(place, details);
    document.getElementById('date').textContent = new Date().toLocaleString();
    card.style.display = 'block';
  } catch (error) {
    alert(error.message);
  } finally {
    Input.disabled = false;
    Input.focus();
  }
}
```

- `encodeURIComponent` keeps spaces and symbols in the city name from changing the URL.
- `count=1` in the address asks for the first match only. If there is none, `results` is missing and we say so.
- Each `await` waits for a [promise](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Using_promises) to finish.
- `fetch` can also bring back an error, so we check `ok` before reading the data.
- `finally` turns the input back on, even if a request fails.

Now we need the function `showWeather`, which puts the details on the page. Before you write it, look at what you get. Add this for a moment and search for a city:

```js
function showWeather(place, details) {
  console.log(place, details);
}
```

Open your browser's console with F12. `place` holds the name and the country. `details` looks about like this:

```json
{
  "current": { "temperature_2m": 11.9, "weather_code": 3 },
  "daily": {
    "temperature_2m_min": [8.4],
    "temperature_2m_max": [12.6]
  }
}
```

To get something out of it, follow the names: `details.current.temperature_2m` is the temperature right now. The daily values are lists with one entry per day, so `[0]` is today.

The weather itself is only a number. [Open-Meteo's page](https://open-meteo.com/en/docs) says what each one means, and we turn them into words. Put this under `api`:

```js
const words = {
  0: 'Clear', 1: 'Mostly clear', 2: 'Partly cloudy', 3: 'Cloudy',
  45: 'Fog', 48: 'Fog',
  51: 'Drizzle', 53: 'Drizzle', 55: 'Drizzle', 56: 'Freezing drizzle', 57: 'Freezing drizzle',
  61: 'Light rain', 63: 'Rain', 65: 'Heavy rain', 66: 'Freezing rain', 67: 'Freezing rain',
  71: 'Light snow', 73: 'Snow', 75: 'Heavy snow', 77: 'Snow',
  80: 'Showers', 81: 'Showers', 82: 'Heavy showers', 85: 'Snow showers', 86: 'Snow showers',
  95: 'Thunderstorm', 96: 'Thunderstorm with hail', 99: 'Thunderstorm with hail',
};
```

Now replace `showWeather` with the real one:

```js
function showWeather(place, details) {
  let city = document.getElementById('city');
  city.textContent = `${place.name}, ${place.country_code}`;

  let temperature = document.getElementById('temp');
  temperature.textContent = `${Math.round(details.current.temperature_2m)}°C`;

  let minMax = document.getElementById('min-max');
  const min = details.daily.temperature_2m_min[0];
  const max = details.daily.temperature_2m_max[0];
  minMax.textContent = `${Math.round(min)}°C (Min) and ${Math.round(max)}°C (Max)`;

  let weatherType = document.getElementById('weather-type');
  weatherType.textContent = words[details.current.weather_code] ?? 'Unknown';
}
```

`Math.round()` takes off the decimals, and `textContent` writes the result as plain text. If a number isn't in our list, `??` shows `Unknown` instead.

Want Fahrenheit? Add `&temperature_unit=fahrenheit` to the end of `base` and change `°C` to `°F`.

Here's the whole `script.js`:

```js
const api = {
  geo: 'https://geocoding-api.open-meteo.com/v1/search?count=1',
  base: 'https://api.open-meteo.com/v1/forecast?current=temperature_2m,weather_code&daily=temperature_2m_min,temperature_2m_max&timezone=auto&forecast_days=1',
};

const words = {
  0: 'Clear', 1: 'Mostly clear', 2: 'Partly cloudy', 3: 'Cloudy',
  45: 'Fog', 48: 'Fog',
  51: 'Drizzle', 53: 'Drizzle', 55: 'Drizzle', 56: 'Freezing drizzle', 57: 'Freezing drizzle',
  61: 'Light rain', 63: 'Rain', 65: 'Heavy rain', 66: 'Freezing rain', 67: 'Freezing rain',
  71: 'Light snow', 73: 'Snow', 75: 'Heavy snow', 77: 'Snow',
  80: 'Showers', 81: 'Showers', 82: 'Heavy showers', 85: 'Snow showers', 86: 'Snow showers',
  95: 'Thunderstorm', 96: 'Thunderstorm with hail', 99: 'Thunderstorm with hail',
};

const Input = document.getElementById('input');

Input.addEventListener('keydown', (event) => {
  if (event.key === 'Enter' && Input.value.trim()) {
    getWeather(Input.value.trim());
  }
});

async function getWeather(city) {
  const card = document.querySelector('.main-weather');
  card.style.display = 'none';
  Input.disabled = true;
  try {
    const search = await fetch(`${api.geo}&name=${encodeURIComponent(city)}`);
    if (!search.ok) throw new Error(`City lookup failed (${search.status}).`);
    const { results } = await search.json();
    if (!results) throw new Error('City not found. Check the spelling.');
    const place = results[0];

    const response = await fetch(`${api.base}&latitude=${place.latitude}&longitude=${place.longitude}`);
    if (!response.ok) throw new Error(`Weather request failed (${response.status}).`);
    const details = await response.json();
    showWeather(place, details);
    document.getElementById('date').textContent = new Date().toLocaleString();
    card.style.display = 'block';
  } catch (error) {
    alert(error.message);
  } finally {
    Input.disabled = false;
    Input.focus();
  }
}

function showWeather(place, details) {
  let city = document.getElementById('city');
  city.textContent = `${place.name}, ${place.country_code}`;

  let temperature = document.getElementById('temp');
  temperature.textContent = `${Math.round(details.current.temperature_2m)}°C`;

  let minMax = document.getElementById('min-max');
  const min = details.daily.temperature_2m_min[0];
  const max = details.daily.temperature_2m_max[0];
  minMax.textContent = `${Math.round(min)}°C (Min) and ${Math.round(max)}°C (Max)`;

  let weatherType = document.getElementById('weather-type');
  weatherType.textContent = words[details.current.weather_code] ?? 'Unknown';
}
```

Yippee! We have now finished coding our weather app and the App is ready to be used.

To see the result, save your files and look at your page.

![app](https://cdn.hackclub.com/01a28ff3-1d87-7ea3-a84b-903b60a849dc/0repl.gif)

Try a small town, then a word that isn't a city. You should see a message instead of a broken card.

## 6. Put it online

Your app has no secrets in it, so anyone may see the code. [Put your page online](/docs/place-to-code/#put-your-page-online) and open the link on your phone. The weather data is free for projects like this one that don't make money. Open-Meteo asks you to name them, so add this line at the end of the `container` `<div>`, after `main-weather`:

```html
<p>Weather data by <a href="https://open-meteo.com/">Open-Meteo.com</a></p>
```

## 7. Hacking

Here are some things which you should consider to improve your knowledge of APIs and make some changes in this project as well.

- You could add different images / [icons](https://erikflowers.github.io/weather-icons/) depending upon the weather type(sunny, rainy etc). You can pick one by the number in `weather_code`.

- Try to make another card besides the weather card where you could display the map of the city entered. (You will get to know about new APIs of Maps)

- Open-Meteo knows a lot more. Add `relative_humidity_2m` or `wind_speed_10m` after `weather_code` in the address and show it too.

- Add a search button beside the input that calls `getWeather()` so you can use it without pressing Enter.

Last but not the least, be as creative and dynamic as possible. This is only a headstart and I am sure after this workshop you will create
some amazing projects.

![yayy](https://cdn.hackclub.com/01a28ff3-2008-78df-b00e-8b97ee3f672e/0yay.gif)
