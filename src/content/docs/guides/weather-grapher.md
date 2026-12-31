---
title: "Weather Grapher"
description: "Graph the average temperature in any major city by using a Web API."
type: workshop
authors:
  - { name: "shayanhalder", github: "shayanhalder" }
source: "https://workshops.hackclub.com/weather_grapher/"
license: "CC BY-SA 4.0"
topics: [Web]
languages: ["JavaScript", "HTML"]
difficulty: intermediate
time: "1.5 hours"
last_checked: 2026-12-19
thumbnail: "https://cdn.hackclub.com/01a28ff3-2fb5-7d02-81b8-076bcf6fd9c1/0summary_image.png"
changed: improved
---

In this workshop, you'll build a weather grapher that graphs the average temperature in a city over a date range. You need to know basic JavaScript for it. We'll use Open-Meteo to find the city and to get its weather, and Chart.js to graph it. Open-Meteo is free and needs no account or key. This workshop should take around an hour and a half.

This is what you'll build by the end of this workshop:  
![Example Gif With End Result](https://cdn.hackclub.com/01a28ff3-25a2-7a6c-9b4a-94c644755e7c/0end_result.gif)    

### Prerequisites  
To complete this workshop you should have a basic understanding of the fundamentals of:  
- HTML 
- CSS  
- JavaScript (DOM, loops, arrays, objects, functions, and conditionals)   

You do NOT need any prior understanding of:   
- Web APIs    
- How to make API calls with `fetch()`   
- Chart.js Library

If any of these concepts don't sound familiar to you, don't worry! We'll be learning them as we go.   

Let's begin!

# Getting started  
You need three files: `index.html`, `style.css` and `script.js`. [Set up a web page](/docs/place-to-code/#a-web-page) gives you all three, in your browser or on your own computer.

## Loading Bootstrap and Chart.js
We'll be using Bootstrap to quickly style our interface and give it a clean look. We're simply using a CDN, a content delivery network, to load Bootstrap and the Chart.js library so we can use it later. [*What's a CDN?*](https://www.sitepoint.com/what-is-a-cdn-and-how-does-it-work/)

Start by copying the following lines of code between the `<head></head>` tags of your `index.html` file:

```html
    <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap@4.5.3/dist/css/bootstrap.min.css" integrity="sha384-TX8t27EcRE3e/ihU7zmQxVncDAy5uIKz4rEkgIXeMed4M0jlfIDPvg6uqKI2xXr2" crossorigin="anonymous">
    <script src="https://cdn.jsdelivr.net/npm/chart.js@2.9.4/dist/Chart.min.js"></script>
```      
Next, add these two `<script>` tags. These are simply some JavaScript libraries that Bootstrap requires to function.

```html    
    <script src="https://code.jquery.com/jquery-3.5.1.slim.min.js" integrity="sha384-DfXdz2htPH0lsSSs5nCTpuj/zy4C+OGpamoFVy38MVBnE+IbbVYUew+OrCXaRkfj" crossorigin="anonymous"></script>
    <script src="https://cdn.jsdelivr.net/npm/bootstrap@4.5.3/dist/js/bootstrap.bundle.min.js" integrity="sha384-ho+j7jyWK8fNQe+A12Hb8AhRq26LrZ/JpcUGGOn+Y7RsweNrtN/tE3MoK7ZeZDyx" crossorigin="anonymous"></script>
```

If you want to read about everything that Bootstrap has to offer, the [documentation](https://getbootstrap.com/docs/4.5/getting-started/introduction/) is the best place to start.

## Building the User Interface   
Inside of the `<body>` tag, add a `<h1>` tag with property `style="text-align:center;"` that displays "Weather Grapher" with `class="mt-3"`. This class adds a slight margin to the top so it doesn't look too cramped on the screen. 

Add a `<div>` after the header with the styling `style="display: flex; justify-content: center;"`, which centers it horizontally on the screen. This `<div>` will hold the input fields for the city, start date, and end date. Inside this `<div>` add an `<input>` with the following properties: `type="text" class="form-control mr-1" id="city" placeholder="City Name" style="width: 200px"`. Repeat this type of `<input>` two more times, except replacing the id and placeholder attributes with "Start Date" and "End Date" respectively.    

```html
<body>
  <h1 style="text-align: center;" class="mt-3"> Weather Grapher </h1>
  <div style="display: flex; justify-content: center;">
    <input type="text" class="form-control mr-1" id="city" placeholder="City Name" style="width: 200px;">
    <input type="text" class="form-control mr-1" id="startDate" placeholder="Start Date (YYYY-MM-DD)" style="width: 210px;">
    <input type="text" class="form-control mr-1" id="endDate" placeholder="End Date (YYYY-MM-DD)" style="width: 210px;">
  </div> 
</body>
```   
The `form-control` class applies some preset styling to make the input field look sleek and the `mr-1` class adds a slight margin to the right. The `placeholder` attribute adds preset text to the input field when nothing is entered in it. We also added (YYYY-MM-DD) to the placeholder because that it is the only date format that the API will accept, which we'll see later when we look at the documentation. We also made the date input fields a little longer so the placeholder text is able to fit.  

Add a `<button>` with a label of "Graph" with attributes `class="btn btn-outline-primary mr-1" onclick="getData()"`. The `btn` class adds some preset styling to make the button look sleek and the `btn-outline-primary` class adds a color transition when you hover over the button. We'll write the `getData()` function later in the Javascript section.   


```html
<body>
  <h1 style="text-align: center;" class="mt-3"> Weather Grapher </h1>
  <div style="display: flex; justify-content: center;">
    <input type="text" class="form-control mr-1" id="city" placeholder="City Name" style="width: 200px;">
    <input type="text" class="form-control mr-1" id="startDate" placeholder="Start Date (YYYY-MM-DD)" style="width: 210px;">
    <input type="text" class="form-control mr-1" id="endDate" placeholder="End Date (YYYY-MM-DD)" style="width: 210px;">
    <button class="btn btn-outline-primary mr-1" onclick="getData()">Graph</button>
  </div>
</body> 
```     

We're almost done with HTML!  

Add another `<div>` after the first `<div>` and also center it using `justify-content`. Nest another `<div>` inside with the styling `position: relative; width: 140vh; height: 85vh;` so it's big enough to hold the chart. A vh unit represents 1% of the height of the viewport. 

Inside of this, add a `<canvas>` element with an `id` of `myChart` and the same width and height as its parent `<div>`. The canvas will hold the chart once we add it in our Javascript. We have to nest the canvas inside of a `<div>` for us to adjust its size. We also have to nest that inside yet another `<div>` for us to center it. Once we implement the chart in Javascript, feel free to play around with the size and adjust it to your liking. 

At this point, the body of your HTML file should look like this, with the script tag from the starter still last: 

```html
<body>
  <h1 style="text-align: center;" class="mt-3"> Weather Grapher </h1>
  <div style="display: flex; justify-content: center;">
    <input type="text" class="form-control mr-1" id="city" placeholder="City Name" style="width: 200px;">
    <input type="text" class="form-control mr-1" id="startDate" placeholder="Start Date (YYYY-MM-DD)" style="width: 210px;">
    <input type="text" class="form-control mr-1" id="endDate" placeholder="End Date (YYYY-MM-DD)" style="width: 210px;">
    <button class="btn btn-outline-primary mr-1" onclick="getData()">Graph</button>
  </div>
  <div style="display: flex; justify-content: center;">
    <div style="width: 140vh; height: 85vh;">
      <canvas id='myChart' width='140vh' height='85vh'></canvas>
    </div>
  </div>
  <script src="script.js"></script>
</body> 
```
This is what we've built so far:   

![Image of Current User Interface](https://cdn.hackclub.com/01a28ff3-286b-7b9f-9db2-9bdb0eb0f66c/0user_interface.png) 


We're finally done with the HTML! It's time to tackle the JavaScript.   

# JavaScript
Yay! Now that we've finished writing HTML, it's time to start making it work with JavaScript.

## Setting up the Chart   
To get started with the Chart.js library, head on over to the documentation [here](https://www.chartjs.org/docs/2.9.4/). We use version 2, so make sure the page says 2.9.4. You'll see a starter template for us to use. Copy only the `ctx` and `myChart` variables. Then, navigate to the `script.js` file and paste those two variables in. This code creates a `Chart` object which we store in the variable `myChart`. The first argument in the constructor must be a drawing context that refers to the HTML canvas element that we want to draw to, which is the `ctx` variable. 

Change `myChart` variable to be a `let` variable and the `ctx` to a `const` variable, since we want to avoid using `var` to declare variables because of [ES6 conventions](https://javascript.info/var). The second argument in the constructor is an object with data that specifies how our chart will look like. Because we want our graph to start off empty, do the following:    

- Change the `type` to `'line'`.
- Delete all the values in the `labels` array.
- Empty the content of the `label` string.
- Empty the `data` array since we don't have any data yet. 
- Delete the `backgroundColor` property and add replace it with the property `fill: false`. 
    - This removes any shading that would be below the line in our chart. 
- Delete the array in the `borderColor` property and replace it with `borderColor: 'rgba(255, 99, 132, 1)'`. 
- Add the property `borderWidth: 1` so our line isn't too thick.     

```javascript
const ctx = document.getElementById('myChart').getContext('2d');
let myChart = new Chart(ctx, {
  type: 'line',
  data: {
    labels: [],
    datasets: [{
      label: "",
      data: [],
      fill: false,
      borderColor: 'rgba(255, 99, 132, 1)',
      borderWidth: 1
    }]
  },
  options: {
    scales: {
      yAxes: [{
        ticks: {
          beginAtZero: true
        }
      }]
    }
  }
});
```

We're almost done setting up the chart!    

Empty everything inside of the `options` object, and add the following properties (not including the options property):    

```javascript
options: {
  responsive: true,
  scales: {
    xAxes: [{
      ticks: {
        maxTicksLimit: 10,
      }
    }],
    yAxes: [{
      scaleLabel: {
        display: true,
        labelString: "Temperature in Celsius",
        padding: 20
      }
    }]
  }    
}
```

**Explanation**: The `responsive: true` property allows us the chart to resize itself with respect to its parent `div`. We add an `xAxes` object with a `ticks` object to describe the scaling of the graph. `maxTicksLimit: 10` sets the maximum number of x-axis ticks as 10. For the y-axis, we add a `scaleLabel` object.   

We can then add the properties `labelString: Temperature in Celsius` and `display: true` which will change the y-axis label to "Temperature in Celsius" and make it visible. Lastly, we add `padding: 20` which adds some space between the y-axis and its label. Customizable options like these can be found in the [Chart.js documentation](https://www.chartjs.org/docs/2.9.4/axes/cartesian/). 

We're done setting up the chart!

## Setting up the APIs
We need two addresses, both from Open-Meteo. The [geocoding API](https://open-meteo.com/en/docs/geocoding-api) turns a city name into coordinates, and the [historical weather API](https://open-meteo.com/en/docs/historical-weather-api) tells us how warm it was at those coordinates. Add these variables at the very top of your JS file.

```javascript
const geocodingURL = "https://geocoding-api.open-meteo.com/v1/search";
const weatherURL = "https://archive-api.open-meteo.com/v1/archive";
```

## Finding the City   
It's time to implement the `getData()` function that we applied to our "Graph" button. Note: All new code segments should be placed directly after the previous code segment unless otherwise specified. Let's start by retrieving the inputs of the city, start date, and end date. At the end of your `script.js` file, add:

```javascript 
async function getData() { // Retrieve the values of city, start date, and end date from input fields. 
  const city = document.getElementById('city').value;
  const startDate = document.getElementById('startDate').value;
  const endDate = document.getElementById('endDate').value;
}   
```
We simply retrieve the values of the inputs from the `index.html` file using the `.getElementById()` method and the `.value` property. We've made this an `async` function, which means that it will always return a promise. A promise is essentially an object returned by the function to handle a `fetch()` request.     

For our purposes, we use it because it is always required if the `await` expression is used anywhere inside the function, which we'll use in a bit. We also make it an `async` function because then it will pause the function until a promise is returned, which we'll need when making API calls.   

Read more in-depth about aync/await in JavaScript [here](https://javascript.info/async-await).    

**Note:** The start and end dates must be entered in `YYYY-MM-DD` format, like `2026-06-01`, and they have to be in the past. The newest days are only added after a few days. The [historical weather docs](https://open-meteo.com/en/docs/historical-weather-api) describe everything you can ask for. For this workshop, we won't cover input validation, but you can try adding it as an exercise afterward.

We should make sure that the user inputted all the required values, like so:   
```javascript
if(!(city && startDate && endDate))  {
  alert('Please input all data.');
  return;
}
```
Our boolean expression in the if statement checks if one or more of the values from the input field are not filled out. If this is true, then we alert the user and terminate the program.   

The weather API needs coordinates rather than a city name. So first, look up the city and get its latitude and longitude. Add this after the input validation above:

```javascript
const geocodingRequest = new URL(geocodingURL);
geocodingRequest.search = new URLSearchParams({
  name: city,
  count: "1",
  language: "en",
  format: "json"
});
const geocodingResponse = await fetch(geocodingRequest);
const geocodingData = await geocodingResponse.json();
const location = geocodingData.results?.[0];

if (!location) {
  alert("No location found for that city.");
  return;
}
```
The `URL` and `URLSearchParams` classes build a request URL with the city name. Open-Meteo returns a `results` array; we use its first location to get the coordinates. If there are no matches, we stop with a message.

The `await` keyword pauses the function until the promise from the API call is resolved. We then convert the response data to JSON format using the `.json()` method.

Read more about everything that `fetch()` has to offer [here](https://javascript.info/fetch).

Try `console.log(location)` and look in the console of your browser. You'll see an object with the name of the city, its country, and the `latitude` and `longitude` we need.

Now we can ask for the weather. We'll write that in its own function, `retrieveData()`, and use its answer to update the chart with `updateChart()`. Add this at the end of `getData()`:

```javascript
const graphData = await retrieveData(location, startDate, endDate); // Get the weather for this place and these dates.
if (!graphData) return; // If there is no data then stop here.
updateChart(graphData, location.name); // Update the chart.
```

## Retrieving Weather Data
Create a new `async` function named `retrieveData()` with parameters `location`, `start`, and `end`. The function will return an object with an array of dates for the x-axis and an array of temperatures for the y-axis.

We use `URL` and `URLSearchParams` again to build the address:

```javascript
async function retrieveData(location, start, end) { // This function also has to be async because we'll be making another fetch() request.
  const url = new URL(weatherURL); // Remember, weatherURL is the variable we defined at the beginning of the JS file.
  url.search = new URLSearchParams({
    latitude: location.latitude,
    longitude: location.longitude,
    start_date: start,
    end_date: end,
    daily: "temperature_2m_mean", // the average temperature of each day, 2 meters above the ground
    timezone: "auto" // days start at midnight in that city
  });
}
```

Now add a `fetch()` request inside the function, below that, and convert the response to JSON format like we did before.

```javascript
const response = await fetch(url);
const data = await response.json(); // Convert the response to JSON format.
```

If you `console.log(data)`, you'll see an object with a `daily` property. It has two lists of the same length, one with the days and one with the temperatures:

```json
{
  "daily": {
    "time": ["2026-06-01", "2026-06-02", "2026-06-03"],
    "temperature_2m_mean": [17.2, 18.9, 16.4]
  }
}
```

That's just what a chart needs. If something is wrong, like a date in the future, Open-Meteo sends an error with a `reason` instead. We show that reason to the user, so they know what to fix. Add this at the end of the function:

```javascript
if (data.error) {
  alert(data.reason);
  return false;
}

return {
  xDates: data.daily.time,
  yTemps: data.daily.temperature_2m_mean
};
```

Now we just have to graph this data and we're done!

## Graphing the Weather Data   

At the end of the `script.js` file, create a new function named `updateChart()` which takes two parameters, `inputData` and `cityName`. `inputData` is the data that was returned from the previous function.   

Create a constant variable named `newData` with a `label` property of ``Average temperature in ${cityName}``. We're using a *template literal*, which is a formatting tool that lets us easily combine strings and variable names. Anything between the backticks is a string. If a variable is needed, it can be referenced inside curly braces with a dollar sign in front.    

To load the y-axis data, add a `data` property with a value of `inputData.yTemps` since the return value from our previous function returned the x-axis and y-axis data in an object. Add a `fill` property with a value of `false` so the graph is not colored in. Lastly, add the properties of `borderColor: 'rgba(255, 99, 132, 1)'` and `borderWidth: 1` to make the lines red and thin.   

```javascript
function updateChart(inputData, cityName) {
  const newData = {
    label: `Average temperature in ${cityName}`,
    data: inputData.yTemps,
    fill: false,
    borderColor: 'rgba(255, 99, 132, 1)',
    borderWidth: 1 
  };
}
```
To add this data to our graph, set the first object of the `datasets` property in the `myChart` variable equal to the `newData` variable. To update the x-axis, set the `labels` property of the `myChart` variable equal to `inputData.xDates`. Finally, call the `.update()` method on the `myChart` variable so the updates are made visible to the user. 

```javascript
function updateChart(inputData, cityName) {
  const newData = {
    label: `Average temperature in ${cityName}`,
      data: inputData.yTemps,
      fill: false,
      borderColor: 'rgba(255, 99, 132, 1)',
      borderWidth: 1
  };
  myChart.data.datasets[0] = newData;
  myChart.data.labels = inputData.xDates;
  myChart.update();    
}
```

Now, save and look at your page. Enter a city, such as Berlin, and two dates from last year, such as `2025-06-01` and `2025-06-30`. You should see a graph!

Is nothing happening? Open the console with F12. A red line there names the line in your code that has a mistake.

Congratulations! You just built an awesome weather grapher project while also learning about `fetch()`, `async/await`, and the Chart.js library! 

## Extending the Project   
Now it's your turn to apply what you know to make this project even more awesome! Feel free to use the resources linked at the bottom which provide further depth into the concepts and tools used in this workshop. Here's some inspiration on ways you can extend the project!    

#### Multiple Datasets   

In this version, you can graph the average temperature of multiple cities, not just one.

#### Temperature Conversion
In this version, you can convert the graph data between Fahrenheit and Celsius.

#### Bar Chart
In this version, you can create bar charts of the monthly average temperature by inputting a specific range of months in a given year. 

#### Average Dataset
In this version, you can add a dataset to the graph that represents the average temperature of all the cities on the graph.

In each of these examples, including this workshop, there is not much input validation. If we enter dates that aren't in chronological order, the program won't work. As an extra exercise, you can try to implement this input validation on your own. Happy hacking! 

## Supplemental Resources      

- [The Coding Train's Course on Data and APIs](https://www.youtube.com/watch?v=DbcLg8nRWEg&list=PLRqwX-V7Uu6YxDKpFzf_2D84p0cyk4T7X)
- [Definition of API](https://www.investopedia.com/terms/a/application-programming-interface.asp)     
- [Promises, Async/Await](https://javascript.info/async)     
- [Network Requests with Fetch API](https://javascript.info/network)      
- [Open-Meteo Historical Weather API Documentation](https://open-meteo.com/en/docs/historical-weather-api)
- [Open-Meteo Geocoding API Documentation](https://open-meteo.com/en/docs/geocoding-api)
- [Chart.js Documentation](https://www.chartjs.org/docs/2.9.4/)     
- [Bootstrap Documentation](https://getbootstrap.com/docs/4.5/getting-started/introduction/)
