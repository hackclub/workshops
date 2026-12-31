---
title: "Populous Cities"
description: "Map the 50 largest city populations in the GeoNames dataset using React Leaflet."
type: workshop
authors:
  - { name: "faisalsayed10", github: "faisalsayed10" }
source: "https://workshops.hackclub.com/populous_cities/"
license: "CC BY-SA 4.0"
topics: [Web]
category: "Frameworks"
languages: ["JavaScript"]
difficulty: intermediate
time: "1 hour"
thumbnail: "https://cdn.hackclub.com/01a28fee-93b5-7159-a41f-179ebf8ed469/0image.png"
imported: true
changed: improved
---

Today, We'll be creating a simple bubbles map using a popular JavaScript library [`Leaflet`](https://leafletjs.com/). In fact the React version of it - [`React-Leaflet`](https://react-leaflet.js.org/).

![React Leaflet's Epic Logo](https://cdn.hackclub.com/01a28fee-90a1-72bc-a08b-dc186fb277d5/0image.png)

![Populous Cities](https://cdn.hackclub.com/01a28fee-93b5-7159-a41f-179ebf8ed469/0image.png)

## Part 1: Prerequisites

You should know the basics of React. Before proceeding, work through the [Mini Calendar guide](/guides/react-calendar/). If you're having trouble, feel free to ask [me](https://app.slack.com/client/T0266FRGM/user_profile/U014ND5P1N2) or anyone in the [Hack Club Slack](https://hackclub.com/slack/)!

## Part 2: Setup

Install [Node.js](/docs/place-to-code/#nodejs) on your computer. Open a terminal and run the following lines in order. If Vite asks to install and start immediately, choose no. These versions of [React Leaflet](https://react-leaflet.js.org/docs/start-installation/) and Leaflet work with React 19.

```sh
npm create vite@latest cities -- --template react
cd cities
npm install react@19 react-dom@19 leaflet@1.9.4 react-leaflet@5
npm run dev
```

## Part 3: Building the project

### 1) Making a basic map

Open the local URL that Vite prints. Empty `src/index.css` so the starter styles won’t restrict the map. Replace `src/App.jsx` with the following code, then save to check the heading.

```jsx
import React, { useEffect, useState } from "react";
import { MapContainer, CircleMarker, TileLayer, Tooltip } from "react-leaflet";
import Leaflet from "leaflet";
import "leaflet/dist/leaflet.css";

export default function App() {
  return (
    <div className="App">
      <h3 style={{ textAlign: "center" }}>
        50 Largest Cities in GeoNames
      </h3>
    </div>
  );
}
```

Explanation: We imported `useEffect` and `useState` as we'll use it later in the workshop. Next, `MapContainer`, `CircleMarker`, `TileLayer` and `Tooltip` are the 4 components that we are going to use to plot our map. Similarly, we also import the CSS styles for the map from `leaflet`.

Next, we use inline styles to align the heading to the center.

Now, let's create a container that will hold our map using `leaflet` in React!

```jsx
export default function App() {
  return (
    <div className="App">
      <h3 style={{ textAlign: "center" }}>
        50 Largest Cities in GeoNames
      </h3>
      <MapContainer
        center={[0, 0]}
        zoom={2}
        minZoom={1.5}
        style={{ height: "100vh", width: "100%" }}
      ></MapContainer>
    </div>
  );
}
```

Explanation: the `MapContainer` component will act as the main container to our map. It requires certain props such as `center` which we have kept as `0, 0` (latitude and longitude), the default `zoom` which we have kept as 2, the minimum zoom limit (`minZoom`) as 1.5 and also the width and height for the map.

Learn more about the [`MapContainer component`](https://react-leaflet.js.org/docs/api-map#mapcontainer).

You'll be able to see a basic map container rendered on the browser!

![The page title above an empty grey map with zoom buttons](https://cdn.hackclub.com/01a2b656-b25b-7b73-a1dc-742c4f02ea18/populous-cities-1image-6ef9.png)


Next we’ll add a TileLayer inside our `MapContainer`. It is used to load and display tile layers of the map using a specific tile url.

```jsx
<MapContainer
  center={[0, 0]}
  zoom={2}
  minZoom={1.5}
  style={{ height: "100vh", width: "100%" }}>
  <TileLayer attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors, cities from <a href="https://www.geonames.org/">GeoNames</a>' url="https://tile.openstreetmap.org/{z}/{x}/{y}.png" />
</MapContainer>
```

Voila! We can see the map of the world rendered in the browser. Keep the attribution visible and follow the [OpenStreetMap tile policy](https://operations.osmfoundation.org/policies/tiles/) if you publish your map.

Learn more about the [`TileLayer component`](https://react-leaflet.js.org/docs/api-components#tilelayer).

![map of the world](https://cdn.hackclub.com/01a28fee-960f-72a1-9e82-9223833e91e0/0image.png)

Here, we finish building a very basic map of the world using `react-leaflet`!

### 2) Fetching the data

Open [the GeoNames query](https://public.opendatasoft.com/api/explore/v2.1/catalog/datasets/geonames-all-cities-with-a-population-1000/records?select=geoname_id,name,population,coordinates&order_by=population%20desc&limit=50) in a browser. We ask for the city ID, name, population and coordinates. `order_by=population%20desc` puts larger populations first and `limit=50` keeps the first 50 records. These are the figures in the dataset. City boundaries and census dates vary.

Put `url` above your component. Inside `App`, put the state and effect before the existing `return`. Keep the map you already wrote.

```jsx
const url = "https://public.opendatasoft.com/api/explore/v2.1/catalog/datasets/geonames-all-cities-with-a-population-1000/records?select=geoname_id,name,population,coordinates&order_by=population%20desc&limit=50"

export default function App() {
  const [cities, setCities] = useState();

  useEffect(() => {
    async function fetchCities() {
      try {
        const res = await fetch(url);
        if (!res.ok) throw new Error(`City data: HTTP ${res.status}`);
        setCities(await res.json());
      } catch (err) {
        console.error(err);
      }
    }

    fetchCities();
  }, []);
```

`fetchCities` requests the data, checks the status and saves the JSON in state. The empty dependency list tells React to run the effect on mount. In development, Strict Mode can run it twice. In your browser’s Network panel, inspect the response and find the `results` array.

Learn more about [`useEffect`](https://react.dev/reference/react/useEffect).  
Learn more about [`async-await`](https://javascript.info/async-await).

<details><summary>Your code so far:</summary>

```jsx
import React, { useEffect, useState } from "react";
import { MapContainer, CircleMarker, TileLayer, Tooltip } from "react-leaflet";
import Leaflet from "leaflet";
import "leaflet/dist/leaflet.css";

const url = "https://public.opendatasoft.com/api/explore/v2.1/catalog/datasets/geonames-all-cities-with-a-population-1000/records?select=geoname_id,name,population,coordinates&order_by=population%20desc&limit=50"

export default function App() {
  const [cities, setCities] = useState();

  useEffect(() => {
    async function fetchCities() {
      try {
        const res = await fetch(url);
        if (!res.ok) throw new Error(`City data: HTTP ${res.status}`);
        setCities(await res.json());
      } catch (err) {
        console.error(err);
      }
    }

    fetchCities();
  }, []);

  return (
    <div className="App">
      <h3 style={{ textAlign: "center" }}>
        50 Largest Cities in GeoNames
      </h3>
      <MapContainer
        center={[0, 0]}
        zoom={2}
        minZoom={1.5}
        style={{ height: "100vh", width: "100%" }}
      >
        <TileLayer attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors, cities from <a href="https://www.geonames.org/">GeoNames</a>' url="https://tile.openstreetmap.org/{z}/{x}/{y}.png" />
      </MapContainer>
    </div>
  );
}
```

</details>

### 3) Creating the bubbles

We can now use this data to locate those cities on the map and create bubbles on that location according to their population!

We need such bubbles at the location of each city and for this, we can simply use the JavaScript `map()` method!

```jsx
<MapContainer center={[0, 0]} zoom={2} minZoom={1.5} style={{ height: "100vh", width: "100%" }}>
  <TileLayer attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors, cities from <a href="https://www.geonames.org/">GeoNames</a>' url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"/>

  {cities &&
    cities.results.map((city, i) => {
      return (
        <CircleMarker
          center={[
            city.coordinates.lat,
            city.coordinates.lon
          ]}
          radius={1.5 * (city.population / 1000000)}
          fillOpacity={0.4}
          stroke={true}
          key={city.geoname_id}>
        </CircleMarker>
      );
    })}
</MapContainer>
```

Explanation: By using `cities && cities.results.map`, we first make sure that `cities` isn't empty by any chance or our whole app might crash! Next, if we take a look into the data, we have an array `results` containing an object for each city. So, we map the `results` array.

The `map()` method calls the provided function once for each element in an array, in order. Each element of that array is referred as a `city` at each iteration (you can name it anything else too). We also use a variable `i` to refer the index of an element.

Next, by making the use of the `CircleMarker` component, we create those bubbles. `CircleMarker` takes in the props such as:

1. `center` takes the latitude first and longitude second. These are `city.coordinates.lat` and `city.coordinates.lon`.

2. `radius` - This takes in the radius of the circle as to how big it must be.

3. `fillOpacity` - The opacity of the bubble (circle).

4. `stroke` - This is a boolean prop which determines whether the circle should have a stroke or not!

5. `key` - The `key` prop is always necessary while mapping arrays. Also, it should always be a unique value for each element. Each city has a unique `geoname_id` and we use it as the key of that element.

Learn more about the [`map()`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/map) method.
Learn more about the [`CircleMarker component`](https://react-leaflet.js.org/docs/api-components#circlemarker).

Woah! Woah! Woah! Look what you just built! We have a bubble mapped perfectly for each city and also with a varying size!

![Bubble Mapped for each city](https://cdn.hackclub.com/01a28fee-9bd2-7a50-b6a2-1c0c7406b888/0image.png)

The most populous city has a bigger circle and the less populous cities have a slightly smaller circle and so on!

But wait! We aren't finished here yet! Let’s show the name and population when we hover over a city!

Let's work on building this functionality which turns out to be much much easier than anything!

Here's where the `Tooltip` component comes into picture! This component is used inside a `CircleMarker` component to create a popup for that circle.

```jsx
{cities &&
  cities.results.map((city, i) => {
    return (
      <CircleMarker
        center={[city.coordinates.lat, city.coordinates.lon]}
        radius={1.5 * (city.population / 1000000)}
        fillOpacity={0.4}
        stroke={true}
        key={city.geoname_id}>
        <Tooltip direction="top" offset={[0, -2]} opacity={1}>
          <span>
            {i + 1}. {city.name} : {city.population}
          </span>
        </Tooltip>
      </CircleMarker>
    );
})}
```
Explanation: For each mapped bubble, a `Tooltip` component will be created with the `direction` as `top`, a `y-offset` of -2 so it's a bit above the center of the circle and also the `opacity` set to 1.

A `span` will be rendered out as the popup which will display the rank of the city using `i + 1` (index starts from 0, so we added 1 to it), the name of the city and also the population of it!

Learn more about the [`Tooltip component`](https://react-leaflet.js.org/docs/api-components#tooltip).

Annnd we can see the tooltip on hover! Yippee!

![Tooltip popup image](https://cdn.hackclub.com/01a28fee-9e76-7c74-a454-d4ec673b9693/0image.png)

![WOOOOOWWW](https://cdn.hackclub.com/01a2b495-3583-7d26-92bd-acab62d44393/giphy.gif)

We are pretty much done! But before winding up, we need to make some finishing changes to our workshop.

1. You might notice that the map is continuous which feel a bit annoying.

2. There's a bug which lets you drag the map out of the visible browser screen which is not very appealing.

So let's fix all these bugs in the next section!

**NOTE:** If you feel satisfied with the current state of the project, it's totally upto you and you can skip it. But if you want to learn new stuff, then stick around!

<details><summary>Your code so far:</summary>

```jsx
import React, { useEffect, useState } from "react";
import { MapContainer, CircleMarker, TileLayer, Tooltip } from "react-leaflet";
import Leaflet from "leaflet";
import "leaflet/dist/leaflet.css";

const url =
  "https://public.opendatasoft.com/api/explore/v2.1/catalog/datasets/geonames-all-cities-with-a-population-1000/records?select=geoname_id,name,population,coordinates&order_by=population%20desc&limit=50";

export default function App() {
  const [cities, setCities] = useState();

  useEffect(() => {
    async function fetchCities() {
      try {
        const res = await fetch(url);
        if (!res.ok) throw new Error(`City data: HTTP ${res.status}`);
        setCities(await res.json());
      } catch (err) {
        console.error(err);
      }
    }

    fetchCities();
  }, []);

  return (
    <div className="App">
      <h3 style={{ textAlign: "center" }}>
        50 Largest Cities in GeoNames
      </h3>
      <MapContainer
        center={[0, 0]}
        zoom={2}
        minZoom={1.5}
        style={{ height: "100vh", width: "100%" }}
      >
        <TileLayer attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors, cities from <a href="https://www.geonames.org/">GeoNames</a>' url="https://tile.openstreetmap.org/{z}/{x}/{y}.png" />

        {cities &&
          cities.results.map((city, i) => {
            return (
              <CircleMarker
                center={[
                  city.coordinates.lat,
                  city.coordinates.lon
                ]}
                radius={1.5 * (city.population / 1000000)}
                fillOpacity={0.4}
                stroke={true}
                key={city.geoname_id}
              >
                <Tooltip direction="top" offset={[0, -2]} opacity={1}>
                  <span>
                    {i + 1}. {city.name} : {city.population}
                  </span>
                </Tooltip>
              </CircleMarker>
            );
          })}
      </MapContainer>
    </div>
  );
}

```

</details>

### 4) Making the finishing changes

First, let's remove the continuity of the map. This can be simply done by adding a boolean prop `noWrap` set to `true` in the `TileLayer` component!

```jsx
<MapContainer center={[0, 0]} zoom={2} minZoom={1.5} style={{ height: "100vh", width: "100%" }}>
  <TileLayer
    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors, cities from <a href="https://www.geonames.org/">GeoNames</a>' url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
    noWrap={true}
  />
  {/* ... */}
</MapContainer>
```

![Demo after writing the following code](https://cdn.hackclub.com/01a28fee-a204-780d-be14-f83ce08a6a0c/01.gif)

YAY! We now have our map as a single layer and not as an infinite map! Exactly as we wanted!

Next, to fix the bug which is causing the map go out of the window, we'll need to set the `maxBounds` and the `maxBoundsViscosity` for our map!

When `maxBounds` is set, the map restricts the view to the given geographical bounds, bouncing the user back if the user tries to pan outside the view.

To set `maxBounds`, we'll need to define 2 points with a certain latitude and longitude using `latLng`. Then, by using these values, we'll create the bounds using `LatLngBound`.

First, let's create those 2 variables outside our app component.

```jsx
const corner1 = Leaflet.latLng(-90, -200); // Here, -90 is the latitude, -200 is the longitude.
const corner2 = Leaflet.latLng(90, 200); // Here, 90 is the latitude, 200 is the longitude.

export default function App() {
  // ...
}
```

Next, we'll simply create the bounds containing both the points!

```jsx
const corner1 = Leaflet.latLng(-90, -200);
const corner2 = Leaflet.latLng(90, 200);
const bounds = Leaflet.latLngBounds(corner1, corner2);
```

Now, to actually set this bounds on our map, we'll pass the `maxBounds` prop to the `MapContainer` component and then pass its value as `bounds`.

```jsx
<MapContainer
  center={[0, 0]}
  zoom={2}
  minZoom={1.5}
  maxBounds={bounds}
  style={{ height: "100vh", width: "100%" }}
>
```

Now, we'll also set the `maxBoundsViscosity` prop in the `MapContainer`. If maxBounds is set, this option will control how solid the bounds are when dragging the map around. The default value of 0.0 allows the user to drag outside the bounds at normal speed, higher values will slow down map dragging outside bounds, and 1.0 makes the bounds fully solid, preventing the user from dragging outside the bounds.

```jsx
<MapContainer
  center={[0, 0]}
  zoom={2}
  minZoom={1.5}
  maxBounds={bounds}
  maxBoundsViscosity={0.4}
  style={{ height: "100vh", width: "100%" }}
>
```

Now if you check your map, we have fixed all the little bugs and its looks much better now!

![Final Demo](https://cdn.hackclub.com/01a28fee-a4b7-7cb0-8325-9067d3a45d60/02.gif)

<details><summary>Your Final Code</summary>

```jsx
import React, { useEffect, useState } from "react";
import { MapContainer, CircleMarker, TileLayer, Tooltip } from "react-leaflet";
import Leaflet from "leaflet";
import "leaflet/dist/leaflet.css";

const url =
  "https://public.opendatasoft.com/api/explore/v2.1/catalog/datasets/geonames-all-cities-with-a-population-1000/records?select=geoname_id,name,population,coordinates&order_by=population%20desc&limit=50";
const corner1 = Leaflet.latLng(-90, -200);
const corner2 = Leaflet.latLng(90, 200);
const bounds = Leaflet.latLngBounds(corner1, corner2);

export default function App() {
  const [cities, setCities] = useState();

  useEffect(() => {
    async function fetchCities() {
      try {
        const res = await fetch(url);
        if (!res.ok) throw new Error(`City data: HTTP ${res.status}`);
        setCities(await res.json());
      } catch (err) {
        console.error(err);
      }
    }

    fetchCities();
  }, []);

  return (
    <div className="App">
      <h3 style={{ textAlign: "center" }}>
        50 Largest Cities in GeoNames
      </h3>
      <MapContainer
        center={[0, 0]}
        zoom={2}
        minZoom={1.5}
        maxBounds={bounds}
        maxBoundsViscosity={0.4}
        style={{ height: "100vh", width: "100%" }}
      >
        <TileLayer
          noWrap={true}
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors, cities from <a href="https://www.geonames.org/">GeoNames</a>' url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {cities &&
          cities.results.map((city, i) => {
            return (
              <CircleMarker
                center={[
                  city.coordinates.lat,
                  city.coordinates.lon
                ]}
                radius={1.5 * (city.population / 1000000)}
                fillOpacity={0.4}
                stroke={true}
                key={city.geoname_id}
              >
                <Tooltip direction="top" offset={[0, -2]} opacity={1}>
                  <span>
                    {i + 1}. {city.name} : {city.population}
                  </span>
                </Tooltip>
              </CircleMarker>
            );
          })}
      </MapContainer>
    </div>
  );
}
```

</details>

## Part 4: The End

Annd we just learnt React Leaflet and built this wonderful map!

![yay](https://cdn.hackclub.com/01a2b487-60e3-7f10-805c-03600b6aa45b/giphy.gif)

Hover over a circle and compare the name and population to the matching entry in `results`. If you only see the map, look for an HTTP error in the console. The data service may be temporarily unavailable.

Now it is up to you! Do crazy things with this project!

Here are some helpful links:

1. [LeafletJS Documentation](https://leafletjs.com/)

2. [React Leaflet Documentation](https://react-leaflet.js.org/docs/start-introduction)

Here are some tasks for you:

1. Play around with different types of Tile Layers!  
[Here is the full list](https://leaflet-extras.github.io/leaflet-providers/preview/)

2. Add popups and markers to your map!  
[Example](https://react-leaflet.js.org/docs/example-popup-marker)

3. Create a map which shows your location!  
[Example](https://react-leaflet.js.org/docs/example-events)

Check out these cool examples!

1. [Animated Panning in a map!](https://react-leaflet.js.org/docs/example-animated-panning)

2. [A map, but with another minimap!](https://react-leaflet.js.org/docs/example-react-control)

3. [A map which has a default latitude and longitude!](https://react-leaflet.js.org/docs/example-external-state)
