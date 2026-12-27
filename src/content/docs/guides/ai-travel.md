---
title: "Make an AI Trip Planner for a Club Adventure"
description: "Build a trip planner with a browser form and a server endpoint that keeps your AI provider key private."
type: jam
authors:
  - { name: "ShubhamPatilsd" }
source: "https://jams.hackclub.com/jam/ai-travel"
topics: [AI, Clubs]
category: "Use AI in your apps"
languages: ["HTML", "JavaScript"]
difficulty: intermediate
time: "1.5-2 hours"
thumbnail: "https://cdn.hackclub.com/01a28fe7-65c1-7c95-bd71-d8e020addff5/00000image__2___1_-2_50.webp"
imported: true
slides: "https://www.figma.com/proto/eT0znn6hYdESlhCSfmmwBG/Untitled?node-id=1-2&scaling=contain&page-id=0%3A1"
slides_source: "https://www.figma.com/file/eT0znn6hYdESlhCSfmmwBG/Untitled?node-id=1%3A2"
slides_pdf: "https://cdn.hackclub.com/019c5a68-6a41-7f47-ab8f-ec634b876df6/ai_trip_itinerary_planner.pdf"
---

:::caution[Keep your provider key on the server]
Never paste an AI API key into `script.js`, HTML, or any other file sent to the browser. Visitors can inspect browser code and network requests. In this guide, the browser sends trip details to your own Node server, and only the server reads the key from an environment variable. Do not commit your `.env` file.
:::

As a club, it's time to have a 5-day club retreat! Y'all can go on vacation anywhere, but the question is, where?

Take some time as a club to brainstorm the greatest place to take a vacation. Maybe it could be San Francisco, Los Angeles, or New York City. Whatever it is, take a minute to think of what this vacation would look like and what you all would do.

However, you might have run into a problem: you can't think of things to do! For example, in San Francisco, you might think of going to the Golden Gate Bridge, but what else?

This is where we can use AI and code to solve our problem by making an AI travel itinerary planner:
![Live Demo Gif](https://cdn.hackclub.com/01a28fe7-3e22-713e-8b50-76e6b0a6c3a5/0plantripwithaigif.gif)

There is no verified live demo link for this guide.

## What you'll build

The page collects a destination and two dates. A small Node server checks those values, asks an AI provider for an itinerary, checks the returned data, and sends a simple JSON response back to the page. The browser then adds each event to the page using DOM methods, so model text is treated as text and never as HTML.

You need Node.js 20.6 or newer. You can use Replit's Node.js template or install Node on your computer. The examples use Node's built-in HTTP server and `fetch`, so no extra packages are needed. The API key must be provided as a Replit Secret or a local `.env` value.

## 1. Create the page

Create `index.html`, `style.css`, and `script.js` in your project. The names matter because the server below serves these three files.

In `index.html`, add the form and an empty element where results will appear:

```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Club trip planner</title>
    <link rel="stylesheet" href="/style.css">
    <script src="/script.js" defer></script>
  </head>
  <body>
    <main>
      <h1>Plan a club trip</h1>
      <form id="trip-form">
        <label>
          Destination
          <input name="location" type="text" maxlength="120" required>
        </label>
        <label>
          First day
          <input name="startDate" type="date" required>
        </label>
        <label>
          Last day
          <input name="endDate" type="date" required>
        </label>
        <button type="submit">Make itinerary</button>
      </form>
      <p id="status" role="status" aria-live="polite"></p>
      <section id="event-list" aria-label="Suggested itinerary"></section>
    </main>
  </body>
</html>
```

The `name` values let JavaScript read each input. `required` helps the browser catch an empty form, but the server must check too: someone can call an endpoint without using your page.

## 2. Add a little styling

Put this in `style.css`:

```css
body {
  max-width: 46rem;
  margin: 2rem auto;
  padding: 0 1rem;
  font: 1rem/1.5 system-ui, sans-serif;
}

form, #event-list {
  display: grid;
  gap: 1rem;
}

label { display: grid; gap: .35rem; }
input, button { padding: .65rem; font: inherit; }
.event { border: 1px solid #bbb; border-radius: .5rem; padding: 1rem; }
```

## 3. Understand the API request

An API is a way for one program to talk to another. Here, the browser talks to our server, and the server talks to the AI provider. The browser sends a `POST` request because it includes trip details in a request body. `POST` does not encrypt data; use HTTPS when the app is online.

The browser-to-server body will look like this:

```json
{
  "location": "San Francisco",
  "startDate": "2026-07-19",
  "endDate": "2026-07-21"
}
```

The server creates a different request for the provider. The API key is sent only in the server's `Authorization` header. The example uses the Chat Completions API with JSON mode. Choose a model available to your API account and set its name in `OPENAI_MODEL`; see [OpenAI's model documentation](https://platform.openai.com/docs/models). A model's answer is still untrusted input, so the server validates it before returning anything.

## 4. Configure the server

Create `package.json`:

```json
{
  "type": "module",
  "scripts": {
    "start": "node server.mjs"
  }
}
```

Create `.gitignore` and make sure it contains:

```text
.env
node_modules/
```

For local development, create `.env`:

```dotenv
OPENAI_API_KEY=put_your_secret_key_here
OPENAI_MODEL=gpt-4o-mini
PORT=3000
```

Replace the placeholder with a key from your provider account. Keep `.env` on your computer and never paste its contents into chat, screenshots, or source control. On Replit, add `OPENAI_API_KEY` and `OPENAI_MODEL` under Tools → Secrets instead; secrets are environment variables for the server. Use your provider's current model list if the example model is unavailable to your account.

## 5. Add the server endpoint

Create `server.mjs`. It serves the page and defines `POST /api/itinerary`. It checks that the location and dates are valid, limits a trip to 14 days, handles provider and JSON errors, and returns `{ "events": [...] }` to the browser.

```js
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";

const port = Number(process.env.PORT ?? 3000);
const apiKey = process.env.OPENAI_API_KEY;
const model = process.env.OPENAI_MODEL;

const pageFiles = new Map([
  ["/", ["index.html", "text/html; charset=utf-8"]],
  ["/index.html", ["index.html", "text/html; charset=utf-8"]],
  ["/script.js", ["script.js", "text/javascript; charset=utf-8"]],
  ["/style.css", ["style.css", "text/css; charset=utf-8"]],
]);

function sendJson(res, status, value) {
  res.writeHead(status, { "Content-Type": "application/json; charset=utf-8" });
  res.end(JSON.stringify(value));
}

function isDate(value) {
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(`${value}T00:00:00Z`);
  return !Number.isNaN(date.valueOf()) && date.toISOString().slice(0, 10) === value;
}

async function readJson(req) {
  let body = "";
  for await (const chunk of req) {
    body += chunk;
    if (body.length > 16_384) throw new Error("Request body is too large.");
  }
  return JSON.parse(body);
}

function validEvents(events, startDate, endDate) {
  return Array.isArray(events) && events.length > 0 && events.length <= 60 && events.every((event) =>
    event &&
    typeof event.eventTitle === "string" && event.eventTitle.trim().length > 0 && event.eventTitle.length <= 160 &&
    isDate(event.date) && event.date >= startDate && event.date <= endDate &&
    typeof event.startTime === "string" && /^([01]\d|2[0-3]):[0-5]\d$/.test(event.startTime) &&
    typeof event.endTime === "string" && /^([01]\d|2[0-3]):[0-5]\d$/.test(event.endTime)
  );
}

async function handleItinerary(req, res) {
  if (!apiKey || !model) {
    sendJson(res, 500, { error: "The server is missing its AI provider configuration." });
    return;
  }
  if (!req.headers["content-type"]?.includes("application/json")) {
    sendJson(res, 415, { error: "Send the trip details as JSON." });
    return;
  }

  let trip;
  try {
    trip = await readJson(req);
  } catch {
    sendJson(res, 400, { error: "The request body must be valid JSON under 16 KB." });
    return;
  }

  const { location, startDate, endDate } = trip ?? {};
  if (typeof location !== "string" || !location.trim() || location.trim().length > 120 || !isDate(startDate) || !isDate(endDate)) {
    sendJson(res, 400, { error: "Enter a destination and valid start and end dates." });
    return;
  }
  const days = (Date.parse(`${endDate}T00:00:00Z`) - Date.parse(`${startDate}T00:00:00Z`)) / 86_400_000;
  if (days < 0 || days > 13) {
    sendJson(res, 400, { error: "The end date must be on or after the start date, and trips can be at most 14 days." });
    return;
  }

  const prompt = `Suggest 2 or 3 realistic activities per day for a club trip to ${location.trim()} from ${startDate} through ${endDate}. Return an object with an "events" array. Each event must have exactly these fields: "date" (YYYY-MM-DD), "eventTitle" (string), "startTime" (24-hour HH:MM), and "endTime" (24-hour HH:MM). Use dates inside the trip range. Do not include markdown.`;

  try {
    const upstream = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model,
        response_format: { type: "json_object" },
        messages: [{ role: "user", content: prompt }],
      }),
      signal: AbortSignal.timeout(30_000),
    });

    if (!upstream.ok) {
      sendJson(res, 502, { error: "The AI provider could not make an itinerary. Check the server logs and provider settings." });
      console.error("AI provider returned HTTP", upstream.status);
      return;
    }

    const completion = await upstream.json();
    const text = completion.choices?.[0]?.message?.content;
    if (typeof text !== "string") throw new Error("The provider response had no message text.");
    const result = JSON.parse(text);
    if (!validEvents(result.events, startDate, endDate)) throw new Error("The provider returned an invalid events array.");
    sendJson(res, 200, { events: result.events });
  } catch (error) {
    console.error("Itinerary request failed:", error instanceof Error ? error.message : "unknown error");
    sendJson(res, 502, { error: "Could not read a valid itinerary from the AI provider. Please try again." });
  }
}

export const server = createServer(async (req, res) => {
  const url = new URL(req.url ?? "/", "http://localhost");
  if (req.method === "POST" && url.pathname === "/api/itinerary") {
    await handleItinerary(req, res);
    return;
  }
  if (req.method === "GET" && pageFiles.has(url.pathname)) {
    const [file, type] = pageFiles.get(url.pathname);
    try {
      const contents = await readFile(new URL(`./${file}`, import.meta.url));
      res.writeHead(200, { "Content-Type": type });
      res.end(contents);
    } catch {
      res.writeHead(404);
      res.end("Page file not found. Create index.html, script.js, and style.css first.");
    }
    return;
  }
  res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
  res.end("Not found");
});

if (process.env.NODE_ENV !== "test") {
  server.listen(port, () => console.log(`Trip planner running at http://localhost:${port}`));
}
```

The provider response has a `choices` array whose first message contains JSON text. The server parses that text once, validates the events, then returns its own stable `{ events }` shape. The browser never has to know the provider's response format. The model may suggest places or opening hours that are out of date, so check details before booking.

## 6. Send the form from the browser

Put this in `script.js`. The browser checks the HTTP status before reading JSON and shows a useful error when something goes wrong.

```js
const form = document.querySelector("#trip-form");
const statusMessage = document.querySelector("#status");
const eventList = document.querySelector("#event-list");

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  const formData = new FormData(form);
  const trip = {
    location: String(formData.get("location") ?? "").trim(),
    startDate: String(formData.get("startDate") ?? ""),
    endDate: String(formData.get("endDate") ?? ""),
  };

  statusMessage.textContent = "Planning your trip…";
  eventList.replaceChildren();

  try {
    const response = await fetch("/api/itinerary", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(trip),
    });
    const result = await response.json();
    if (!response.ok) throw new Error(result.error ?? "The request failed.");
    if (!Array.isArray(result.events)) throw new Error("The server sent an unexpected response.");

    for (const event of result.events) {
      const card = document.createElement("article");
      card.className = "event";
      const title = document.createElement("h2");
      title.textContent = event.eventTitle;
      const date = document.createElement("p");
      date.textContent = new Date(`${event.date}T00:00:00`).toLocaleDateString(undefined, { dateStyle: "medium" });
      const time = document.createElement("p");
      time.textContent = `${event.startTime}–${event.endTime}`;
      card.append(title, date, time);
      eventList.append(card);
    }
    statusMessage.textContent = result.events.length ? "Here are some ideas. Check details before you go!" : "No activities were returned.";
  } catch (error) {
    statusMessage.textContent = error instanceof Error ? error.message : "Something went wrong. Please try again.";
  }
});
```

`textContent` places each generated value on the page as text. Avoid putting AI output into `innerHTML`: a response can contain markup or scripts, even when your prompt asks for plain text.

## 7. Run it

For local development, load `.env` and start the server from the project folder:

```sh
node --env-file=.env server.mjs
```

Open `http://localhost:3000`, enter a destination and dates, and submit. In Replit, add the secrets first, then use the Run button or run `npm start` in the Shell and open the web preview. The server and page must use the same origin so `/api/itinerary` reaches this server.

If the page says the server is missing configuration, check the server's environment variables and restart it. If the provider rejects the request, confirm the key, model access, and billing in your provider account. Never print the API key in logs to debug it.

This example has no sign-in or request rate limit. Before putting it on a public URL, add protection against automated requests so other people cannot use your provider quota. Keep the provider key in the hosting platform's secret settings.

## What next?

Try adding an activity preference, estimated cost, or accessibility needs to the form. Validate every new field on the server too, and render it with `textContent` or another safe DOM method. AI suggestions can be inaccurate: verify opening times, travel distances, accessibility, and prices before making plans.

This guide is adapted from [ShubhamPatilsd's original AI Travel jam](https://jams.hackclub.com/jam/ai-travel). Thanks for making and sharing the original learning material!
