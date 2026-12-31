---
title: "CSS Basics"
description: "Style a web page with CSS rules, selectors, the box model and flexbox."
topics: [Web]
category: "Start here"
order: 2
languages: [CSS]
difficulty: beginner
time: "45 minutes"
source: https://github.com/hackclub/guide-to-web-dev/blob/main/guide/02-css-basics.md
license: none
thumbnail: "https://cdn.hackclub.com/01a2cd3c-d003-7c08-abe1-cc7b4848ba2e/guide-to-web-dev-02-css-basics.png"
---
CSS (Cascading Style Sheets) controls how HTML looks: color, spacing, layout, and fonts. HTML gives a page its content. CSS gives it its style.

## What you will build

A small page with a red heading, roomy paragraph text, and two boxes that sit side by side. You will write every piece of CSS yourself.

## What you need

- A code editor. Any editor works.
- A web browser, such as Chrome, Firefox, or Edge.
- A folder on your computer for two files: `index.html` and `style.css`.

## Steps

### Step 1: Make the HTML page

Create `index.html` in your folder and paste this in:

```html
<!DOCTYPE html>
<html>
  <head>
    <link rel="stylesheet" href="style.css">
  </head>
  <body>
    <h1>My first styled page</h1>
    <p>CSS changes how this text looks.</p>
  </body>
</html>
```

A **tag** is a word inside angle brackets, such as `<h1>` or `<p>`. Tags mark up the content. `<h1>` is a main heading and `<p>` is a paragraph. The `<link>` tag in `<head>` loads your stylesheet. Its `href` is the file name, `style.css`.

Create `style.css` in the same folder. Leave it empty for now.

**You should see:** open `index.html` in your browser. The heading and paragraph show in the browser's plain default style: black text, a serif font, and a bold, large heading.

The browser reads the HTML, finds the `<link rel="stylesheet" href="style.css">`, then loads `style.css` from the same folder. If your CSS has no effect, check that the filename and folder match and that the link is inside `<head>`.

### Step 2: Write your first rule

A **rule** tells the browser how to style something. Put this in `style.css`:

```css
h1 {
  color: #ec3750;
  font-size: 2rem;
}
```

- The **selector** is `h1`. It picks which elements the rule applies to. This one picks every `<h1>`.
- A **property** is the thing you want to change. Here they are `color` and `font-size`.
- A **value** is what you set the property to. `#ec3750` is a color written as a hex code. `2rem` is a size. `rem` is a unit based on the page's text size, so `2rem` is about twice normal.
- The `{ }` braces hold the list of property and value pairs.

Each declaration ends with a semicolon. If a rule stops working, check for a missing colon, semicolon, or brace. The browser ignores a declaration it cannot understand, so the rest of the rule may still work.

Save the file and reload the page (press F5).

**You should see:** the heading is now a red-pink color and bigger. The paragraph has not changed.

If two rules set the same property on one element, the browser resolves the conflict using the **cascade**. A more specific selector usually wins: an id selector such as `#header` is more specific than a class such as `.card`, which is more specific than a tag such as `p`. If selectors have equal specificity, the later declaration wins. Prefer simple classes for most styling so it stays predictable.

### Step 3: Style every paragraph

Add this rule under the first one:

```css
p {
  line-height: 1.5;
}
```

The selector `p` picks every paragraph. The property `line-height` sets the space between lines. The value `1.5` means one and a half times the text size.

**You should see:** the paragraph lines have more space between them. If your paragraph fits on one line, you will not see a change. Make the paragraph longer to test it.

### Step 4: Style a class

A **class** is a name you give to an element so CSS can find it. Add this to the body in `index.html`:

```html
<div class="card">
  <h2>Card title</h2>
  <p>This box has a border.</p>
</div>
```

A `<div>` is a plain box with no style of its own. `class="card"` gives it the class name `card`. In CSS, a class selector starts with a dot.

Add this rule to `style.css`:

```css
.card {
  border: 1px solid #ddd;
}
```

The `border` property draws an edge around the box. The value `1px solid #ddd` means a 1-pixel thick, solid line in light gray.

**You should see:** a thin light-gray border around the box. You can use the same class on as many elements as you want.

Classes are useful when several elements should share a style. One element can have more than one class, separated by spaces: `<div class="card featured">`. In CSS, `.featured` selects every element with that class.

### Step 5: Style one element with an id

An **id** is a name you give to one element. It should be used only once on a page. An id selector starts with `#`. Put this just after the opening `<body>` tag, before the `<h1>`.

```html
<div id="header">Site header</div>
```

Add this rule to `style.css`:

```css
#header {
  position: sticky;
  top: 0;
  background: white;
}
```

The `position: sticky` property keeps the element on screen while you scroll. `top: 0` tells it to stick to the top of the window.

**You should see:** on a short page, nothing moves. Add enough text below the header to make the page scroll. Then the header stays at the top while you scroll.

An id should be unique within the page. Use it when code or a link needs to identify one particular element; use a class when a style should apply to a group. Sticky positioning needs room to scroll and can be limited by a parent container, so it is fine if this short example seems unchanged.

### Step 6: Add space with padding and margin

Every element is a box. From the inside out, a box has:

1. **content**: the text or image itself
2. **padding**: space inside the border
3. **border**: the edge of the box
4. **margin**: space outside the border, between boxes

Add this rule to `style.css`:

```css
.box {
  padding: 16px;
  border: 1px solid #ccc;
  margin: 20px;
}
```

Then use it in your HTML: `<div class="box">Spaced box</div>`.

**You should see:** a gap inside the border, between the text and the edge (padding). There is also a gap outside the border, between this box and the things around it (margin).

By default, padding and border are added outside a declared width. A common starting rule is `* { box-sizing: border-box; }`, which makes a declared width include its padding and border. You do not need a width for this exercise, but it can make later layouts easier to reason about.

### Step 7: Put boxes side by side with flexbox

Flexbox lines up the items inside a box. Add this rule to `style.css`:

```css
.layout {
  display: flex;
  gap: 16px;
}
```

`display: flex` makes the element a **container**. Its direct children line up in a row. `gap: 16px` puts 16 pixels between them.

Add this to the body:

```html
<div class="layout">
  <div class="card">Box one</div>
  <div class="card">Box two</div>
</div>
```

**You should see:** "Box one" and "Box two" side by side, with a gap between them. Without `display: flex`, they would stack on top of each other.

Flexbox affects the direct children of `.layout`. The `gap` belongs to the container, so you only declare it once. On a narrow screen, boxes may become cramped; add `flex-wrap: wrap` to let them move onto another row:

```css
.layout {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
}
```

CSS normally follows the HTML order. Use `justify-content` to distribute items along the main direction (a row by default), and `align-items` to line them up across it. Try `justify-content: space-between` and `align-items: center` and observe which direction each changes.

## Worked example

Here is the page with the heading, paragraph, and flexbox cards together.

`index.html`:

```html
<!DOCTYPE html>
<html>
  <head>
    <link rel="stylesheet" href="style.css">
  </head>
  <body>
    <h1>My first styled page</h1>
    <p>CSS changes how this text looks. This sentence is long enough to wrap onto a second line when the window is narrow.</p>
    <div class="layout">
      <div class="card">Box one</div>
      <div class="card">Box two</div>
    </div>
  </body>
</html>
```

`style.css`:

```css
* {
  box-sizing: border-box;
}

h1 {
  color: #ec3750;
  font-size: 2rem;
}

p {
  line-height: 1.5;
}

.card {
  padding: 16px;
  border: 1px solid #ddd;
}

.layout {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
}
```

**You should see:** a red-pink heading, a paragraph with roomy lines, and two bordered boxes side by side.

## Where to go next

- Change the colors, sizes, and gaps, and reload to see each change.
- Try the flexbox properties `justify-content`, `align-items`, and `flex-wrap` on `.layout`. They control how the items line up and wrap.
- Next up: [JavaScript Basics](/guides/guide-to-web-dev-03-javascript-basics/) to make the page interactive. For a complete HTML and CSS project, continue with the [Personal Website workshop](/guides/personal-website/).
