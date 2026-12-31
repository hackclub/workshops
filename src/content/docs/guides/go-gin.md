---
title: Build a message board with Gin
description: Make a small Go web app with Gin, HTML templates, static files and SQLite.
type: guide
authors:
  - { name: "BananaJeans", github: "BananaJeanss" }
source: "https://github.com/hackclub/go-ship/blob/main/public/guides/gin.md"
license: MIT
ysws: go-ship
topics: [Web]
languages: [Go, HTML, CSS, SQL]
difficulty: intermediate
time: "2 hours"
imported: true
last_checked: 2026-12-30
changed: improved
thumbnail: "https://cdn.hackclub.com/01a2b499-a265-71bb-a870-bd38d7ae20e3/gin.webp"
---

# Gin Web Framework

<img src="https://cdn.hackclub.com/01a2b499-a265-71bb-a870-bd38d7ae20e3/gin.webp" alt="Gin Logo" width="250">

Gin is a web framework made for websites/APIs in Go. It's designed to be fast, simple, and easy to use. A few great
features it offers are middleware support, crash recovery, routing+grouping, and more.

You can find the documentation for Gin at <https://gin-gonic.com/en/>.

For this guide, we'll be using Gin to build a simple public message board using Gin, SQLite and templates.

## Getting Started

Assuming you already have Go installed, and are inside a folder, let's initialize a new Go module:

```bash
go mod init github.com/yourusername/yourproject
```

Replace `yourusername/yourproject` with your GitHub username and project name. Use the same module path in imports later in this guide.

You can also just do `go mod init yourproject`, but using a full module path is a good practice.

Next, let's install Gin:

```bash
go get github.com/gin-gonic/gin
```

Now, let's get to the `main.go` file.

---

We'll start off by making a basic Gin server that returns "Hello World" when you visit the homepage:

```go
package main

import "github.com/gin-gonic/gin"

func main() {
	// gin.Default initializes a new Gin router with default middleware (logger and recovery)
	r := gin.Default()

	// r.GET defines a route for the HTTP GET method at the root path ("/").
	// When this route is accessed, it executes the provided handler function,
	// in this case, returning a JSON response with a message "Hello, World!" and an HTTP status code of 200 (OK).
	r.GET("/", func(ctx *gin.Context) {
		ctx.JSON(200, gin.H{"message": "Hello, World!"})
	})

	// r.Run() starts the HTTP server on the defined address (default is ":8080")
	r.Run(":8080")
}
```

You can now run this server with `go run main.go` and visit <http://localhost:8080> to see the "Hello, World!" message.

![Hello World](https://cdn.hackclub.com/01a2b499-98e4-7a51-85b8-bdb10a90d465/gin-hello.webp)

You might get warnings about debug mode and trusted proxies, but you can ignore those while developing locally. You can read more about those in the documentation:

- Trusted Proxies: <https://gin-gonic.com/en/docs/server-config/trusted-proxies/>
- Debug Mode: <https://gin-gonic.com/en/docs/faq/#how-do-i-run-gin-in-production-mode>

---

But just a "Hello World" isn't enough. Let's make it display HTML, using templates.

Gin has built-in support for Go's `html/template` package, which allows us to render HTML templates easily.

First, let's create a folder called `templates` in the root directory. Inside that folder, create a file called `index.html` with the following content:

```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>{{ .Title }}</title>
  </head>
  <body>
    {{ .Title }}
  </body>
</html>
```

The `{{ .Title }}` syntax is the template syntax for inserting data. In this case, it will insert the value of `Title` that we pass from our Go code.

You can read more about Go's HTML templating syntax in the official documentation: <https://pkg.go.dev/html/template>.

Now, let's modify our `main.go` to render this template instead of returning JSON:

```go
package main

import (
	"github.com/gin-gonic/gin"
)

func main() {
	// gin.Default initializes a new Gin router with default middleware (logger and recovery)
	r := gin.Default()

	// Load HTML Templates into the Gin router.
	r.LoadHTMLGlob("templates/*")

	// r.GET defines a route for the HTTP GET method at the root path ("/").
	// When this route is accessed, it executes the provided handler function,
	// in this case, rendering the "index.html" template with a title variable.
	r.GET("/", func(ctx *gin.Context) {
		ctx.HTML(200, "index.html", gin.H{
			"Title": "Go Public Board",
		})
	})

	// r.Run() starts the HTTP server on the defined address (default is ":8080")
	r.Run(":8080")
}
```

Now, when you run the server and visit <http://localhost:8080>, you should see "Go Public Board" displayed on the page, rendered from the template.

<img src="https://cdn.hackclub.com/01a2b499-a96e-7510-b55f-5592bd013757/gin-title.webp" alt="Gin Template" width="400">

---

But how do we get CSS? By serving static files! Using r.Static, we can serve static files from a folder. Let's create a folder called `public` in the root directory, and inside that folder, create a file called `style.css` with the following content:

```css
@import url("https://fonts.googleapis.com/css2?family=Cause:wght@100..900&display=swap");

body {
  font-family: "Cause", sans-serif;
  background-color: #f0f0f0;
  margin: 0;
  padding: 20px;
}
```

Now, let's modify our `main.go` to serve this static file.

Add this line anywhere before `r.Run()`:

```go
// r.Static serves static files from the specified directory.
r.Static("/public", "./public")
```

Now, you can link to this CSS file in your `index.html` like this:

```html
<link rel="stylesheet" href="/public/style.css" />
```

Restart the server with `go run main.go` after changing Go code or templates, then refresh the page to see the new styling!

---

Alright, now we have static files and a basic template. But how do we actually get users to post messages? By making a HTML form, and adding a POST route to handle the form submission.

Let's add the following to our index.html:

```html
<form action="/post" method="POST">
  <input type="text" name="author" placeholder="Username..." required />
  <input type="text" name="content" placeholder="Write something..." required />
  <button type="submit">Post</button>
</form>
```

And let's add the connecting POST route to our `main.go`:

```go
// r.POST defines a route for the HTTP POST method.
// This will be handling form submissions to create a new post on the board.
r.POST("/post", func(ctx *gin.Context) {
})
```

But hold on, how do we actually store these posts? For that, we'll be using a database. In this guide, we'll be using SQLite, which is a simple lightweight file-based database.

To use SQLite in Go, we can use the `modernc.org/sqlite` package. It's written in Go itself, so you don't need a C compiler, and it works the same on Windows, Mac and Linux. Let's install it:

```bash
go get modernc.org/sqlite
```

To keep main.go clean, let's make a new file called `db.go` in a new directory `db`, which will handle the database.

```go
package db

import (
	"database/sql"
	"fmt"

	// _ is used to import the SQLite driver without directly referencing it in the code, preventing "imported and not used" errors.
	_ "modernc.org/sqlite"
)

// DB is a global variable that holds the database connection pool, used for executing queries.
var DB *sql.DB

// InitDB initializes the database connection and creates the necessary tables if they do not exist.
func InitDB() {
	var err error
	// sql.Open opens a connection to the SQLite database file "public_board.db", creating it if it does not exist.
	DB, err = sql.Open("sqlite", "public_board.db")
	if err != nil {
		panic(fmt.Sprintf("Failed to connect to database: %v", err))
	}

	// Create the "posts" table if it does not exist, with columns for id, content, and created_at timestamp.
	createTableQuery := `
	CREATE TABLE IF NOT EXISTS posts (
		id INTEGER PRIMARY KEY AUTOINCREMENT,
		author TEXT NOT NULL,
		content TEXT NOT NULL,
		created_at DATETIME DEFAULT CURRENT_TIMESTAMP
	);
	`
	_, err = DB.Exec(createTableQuery)
	if err != nil {
		panic(fmt.Sprintf("Failed to create posts table: %v", err))
	}
}
```

Then, in our `main.go`, we can initialize the database before the app starts, using `func init()`, which is a special function in Go that runs before the main function:

```go
func init() {
    db.InitDB()
}
```

Make sure your `main.go` imports the `strings` package we'll use below, your local database package, and Gin. Use the same module path that you put in `go.mod`:

```go
import (
    "strings"

    "github.com/yourusername/yourproject/db"
    "github.com/gin-gonic/gin"
)
```

Replace the empty `r.POST` block inside `main()` with this one. Keep it above `r.Run()`.

```go
// r.POST defines a route for the HTTP POST method.
// This will be handling form submissions to create a new post on the board.
r.POST("/post", func(ctx *gin.Context) {
    // Let's do some basic validation, and limits.

    // ctx.PostForm retrieves form data sent in the POST request.
    author := ctx.PostForm("author")
    content := ctx.PostForm("content")

    // Trim whitespace from the author and content to prevent posts that are just spaces.
    author = strings.TrimSpace(author)
    content = strings.TrimSpace(content)

    // Basic validation to ensure author and content are not empty.
    if author == "" || content == "" {
        ctx.JSON(400, gin.H{"error": "Author and content cannot be empty"})
        return
    }

    // And length check.
    if len(author) > 32 || len(content) > 300 {
        ctx.JSON(400, gin.H{"error": "Author name or content is too long"})
        return
    }

    // Let's add the post to the database.
    // Using ? placeholders in the SQL query to prevent SQL injection, and passing the author and content as parameters.
    _, err := db.DB.Exec("INSERT INTO posts (author, content) VALUES (?, ?)", author, content)
    if err != nil {
        ctx.JSON(500, gin.H{"error": "Failed to save post"})
        return
    }

    // And finally, we can redirect back to the main page after successfully adding the post.
    ctx.Redirect(303, "/")
})
```

Now, when you submit the form, it will add the post to the database. But we still need to display the posts on the main page.

Replace the existing `r.GET("/", ...)` block inside `main()` with the code below. We'll use a struct to represent a post, query the database for all posts, and pass them to the template.

```go
type Post struct {
    ID        int
    Author    string
    Content   string
    CreatedAt string
}

r.GET("/", func(ctx *gin.Context) {
    // Fetch posts from the database to display on the main page.
    rows, err := db.DB.Query("SELECT id, author, content, created_at FROM posts ORDER BY created_at DESC")
    if err != nil {
        ctx.JSON(500, gin.H{"error": "Failed to fetch posts"})
        return
    }
    // Don't forget to defer closing the rows to prevent memory leaks.
    // Defer ensures that the function (here, rows.Close()) will be called after
    // the surrounding function (the handler) returns, even if an error occurs.
    defer rows.Close()

    var posts []Post
    // Iterate over the rows returned by the query and scan them into Post structs.
    for rows.Next() {
        var post Post
        err := rows.Scan(&post.ID, &post.Author, &post.Content, &post.CreatedAt)
        if err != nil {
            ctx.JSON(500, gin.H{"error": "Failed to parse posts"})
            return
        }
        posts = append(posts, post)
    }
    if err = rows.Err(); err != nil {
        ctx.JSON(500, gin.H{"error": "Error iterating over posts"})
        return
    }

    // Render the "index.html" template, passing the title and the list of posts.
    ctx.HTML(200, "index.html", gin.H{
        "Title": "Go Public Board",
        "Posts": posts,
    })
})
```

And then, in our `index.html`, we can display the posts like this:

```html
<!-- range iterates over every single entry in the Posts variable -->
{{ range .Posts }}
<!-- .Author, .Content, and .CreatedAt are the fields of the Post struct -->
<div>
  <h3>{{ .Author }}</h3>
  <p>{{ .Content }}</p>
  <small>{{ .CreatedAt }}</small>
</div>
{{ end }}
```

Now, when you submit a post, it will be saved to the database and displayed on the main page!

Cool thing about templates, is that they prevent XSS by default, so if you try to submit a post with HTML or JavaScript, it will be escaped and displayed as text instead of being executed! (As long as you don't use unsafe template options.)

<img src="https://cdn.hackclub.com/01a2b499-afc8-715a-bac3-7c7b9396bac3/gin-form.webp" alt="Gin Board" width="400">

---

Pretty cool, right? This is just a basic example of what you can do with Gin. Maybe you could add these features next:

- Editing and deleting posts
- API endpoint for a random post
- User accounts and authentication
- Pagination for posts
- Sorts/Search for posts

## The whole main.go

Does something not work? Compare your `main.go` with this one. Only the two paths with `yourusername/yourproject` are different for you.

<details>
<summary>The whole main.go</summary>

```go
package main

import (
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/yourusername/yourproject/db"
)

type Post struct {
	ID        int
	Author    string
	Content   string
	CreatedAt string
}

func init() {
	db.InitDB()
}

func main() {
	r := gin.Default()

	r.LoadHTMLGlob("templates/*")
	r.Static("/public", "./public")

	// Show all posts.
	r.GET("/", func(ctx *gin.Context) {
		rows, err := db.DB.Query("SELECT id, author, content, created_at FROM posts ORDER BY created_at DESC")
		if err != nil {
			ctx.JSON(500, gin.H{"error": "Failed to fetch posts"})
			return
		}
		defer rows.Close()

		var posts []Post
		for rows.Next() {
			var post Post
			if err := rows.Scan(&post.ID, &post.Author, &post.Content, &post.CreatedAt); err != nil {
				ctx.JSON(500, gin.H{"error": "Failed to parse posts"})
				return
			}
			posts = append(posts, post)
		}
		if err = rows.Err(); err != nil {
			ctx.JSON(500, gin.H{"error": "Error iterating over posts"})
			return
		}

		ctx.HTML(200, "index.html", gin.H{
			"Title": "Go Public Board",
			"Posts": posts,
		})
	})

	// Save a new post.
	r.POST("/post", func(ctx *gin.Context) {
		author := strings.TrimSpace(ctx.PostForm("author"))
		content := strings.TrimSpace(ctx.PostForm("content"))

		if author == "" || content == "" {
			ctx.JSON(400, gin.H{"error": "Author and content cannot be empty"})
			return
		}
		if len(author) > 32 || len(content) > 300 {
			ctx.JSON(400, gin.H{"error": "Author name or content is too long"})
			return
		}

		_, err := db.DB.Exec("INSERT INTO posts (author, content) VALUES (?, ?)", author, content)
		if err != nil {
			ctx.JSON(500, gin.H{"error": "Failed to save post"})
			return
		}

		ctx.Redirect(303, "/")
	})

	r.Run(":8080")
}
```

</details>

The author's own version is on [Codeberg](https://codeberg.org/BananaJeans/go-public-board). It uses another SQLite package, but works the same way.


---

## Source and license

Adapted from the [Go Ship guide](https://github.com/hackclub/go-ship/blob/main/public/guides/gin.md) by [BananaJeanss](https://github.com/BananaJeanss). Reused under its MIT license.

```text
MIT License

Copyright 2026 BananaJeanss

Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files (the “Software”), to deal in the Software without restriction, including without limitation the rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software, and to permit persons to whom the Software is furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED “AS IS”, WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.
```
