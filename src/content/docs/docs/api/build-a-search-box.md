---
title: Build a search box
description: Make a small web page that searches every guide as you type, using one file from the API.
---

You've got a club site and you'd like people to find a guide without leaving it. The guides already have a search box, but it lives on our site. So let's make your own, in one HTML file, with no libraries.

It works because of one file. [`search-index.json`](/api/v1/search-index.json) is the whole guide list cut down to the fields a search box needs: title, description, topics, languages, tags, difficulty and time. It's much smaller than `guides.json`, so the page loads fast.

## What you'll have

A page with a text box. Type `arduino led` and the matching guides appear underneath, with a link to each one.

## 1. The page

Make a file called `search.html` and paste this in:

```html title="search.html"
<!doctype html>
<meta charset="utf-8">
<title>Find a guide</title>
<input id="q" placeholder="Search guides" autofocus>
<p id="count"></p>
<ul id="results"></ul>
```

Open it in your browser. You'll see an empty box, which is fine for now.

## 2. Load the list

Add a script at the bottom of the file. It downloads the index once, when the page opens:

```html title="search.html"
<script type="module">
  const res = await fetch('https://guides.dino.icu/api/v1/search-index.json');
  const { guides } = await res.json();
  document.querySelector('#count').textContent = `${guides.length} guides loaded`;
</script>
```

Reload the page. You should see "370 guides loaded", or whatever the number is today.

If you see nothing, open the browser console. A red message about CORS means the host isn't sending the header that lets a page on another site read the API, and serving your file from a local server doesn't change that, because a local page is still another site. That's a known gap. The [tips page](/docs/api/tips/#from-a-web-page) has three ways around it, and the simplest is to save a copy of `search-index.json` next to your page and change the address in `fetch` to `./search-index.json`. Open the page through a local server, like `python -m http.server`, because most browsers won't let a page opened straight from disk `fetch` a file.

## 3. Filter as you type

Now the part that does the searching. Replace the script with this one:

```html title="search.html"
<script type="module">
  const res = await fetch('https://guides.dino.icu/api/v1/search-index.json');
  const { guides } = await res.json();

  // One lower-case string per guide, so each search is a quick text match.
  const rows = guides.map((g) => ({
    guide: g,
    title: g.title.toLowerCase(),
    text: [g.title, g.description, ...g.topics, ...g.languages, ...g.tags]
      .join(' ')
      .toLowerCase(),
  }));

  const box = document.querySelector('#q');
  const list = document.querySelector('#results');
  const count = document.querySelector('#count');

  function search() {
    const words = box.value.toLowerCase().split(/\s+/).filter(Boolean);
    if (words.length === 0) {
      list.replaceChildren();
      count.textContent = `${guides.length} guides to search`;
      return;
    }

    const hits = rows
      .filter((r) => words.every((w) => r.text.includes(w)))
      .sort((a, b) => Number(words.every((w) => b.title.includes(w))) - Number(words.every((w) => a.title.includes(w))))
      .slice(0, 20);

    count.textContent = `${hits.length} shown`;
    list.replaceChildren(
      ...hits.map(({ guide }) => {
        const li = document.createElement('li');
        const a = document.createElement('a');
        a.href = guide.url;
        a.textContent = guide.title;
        li.append(a, ` · ${guide.difficulty ?? 'any level'}, ${guide.time ?? 'time not set'}`);
        return li;
      }),
    );
  }

  box.addEventListener('input', search);
  search();
</script>
```

Type `arduino led`. A guide has to contain both words somewhere to show up, and a guide with them in its title comes first.

## How it works

Every guide becomes a row with one long lower-case string. Typing splits your words and keeps the guides that contain all of them. The sort puts guides with all the words in the title above the ones that only mention them in the description. After that, `slice(0, 20)` stops the list from growing to hundreds of lines.

We build the links with `textContent` and not by pasting strings into the page. Descriptions are written by many people, and building the page this way means a stray `<` in one can't break it.

## Test it

- **Nothing shows up for a word you know exists.** Check the spelling. The match is on whole text, so `ardiuno` won't find anything.
- **The count says 0 loaded.** The fetch failed. Look at the console.
- **Some guides say "time not set".** Some guides really don't have a time or difficulty. It's null in the data, and the page handles it.

## What this doesn't cover

It's not a smart search. It doesn't forgive typos, it doesn't rank by how often a word appears, and it only looks at the fields in the index, not the text of the guides. If you need more, load `guides.json` and add your own rules, or look at how the examples page [searches with the index](/docs/api/examples/#search-with-the-index).

## What's next

Add a dropdown for `difficulty`, or a row of buttons for topics, and filter on those too. Each is one more `.filter()` before the `.slice()`. Or show a thumbnail by switching from the index to `guides.json`, which has a `thumbnail` field.
