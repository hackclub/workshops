---
title: "Build an API in C with Mongoose"
description: "Build a simple API in C using the Mongoose library."
type: guide
authors:
  - { name: "Samhithpola", github: "SamhithPola2025" }
  - { name: "Sahil Deshmukh", github: "sadeshmukh" }
credits:
  - { name: "RaspAPI", for: "the program it was first written for (ended)", url: "https://github.com/hackclub/raspapi" }
source: "https://github.com/hackclub/raspapi/blob/main/src/content/guides/building/c-mongoose.md"
license: none
ysws: raspapi
topics: [Web]
languages: ["C", "Bash"]
difficulty: intermediate
time: "1.5 hours"
last_checked: "2026-12-19"
imported: true
changed: improved
thumbnail: "https://cdn.hackclub.com/01a2cd3c-d6db-7b58-a00e-05b4bb4f8835/making-an-api-in-c-with-mongoose.png"
---

This guide is aimed towards people who want to build their **own API in C**!
Before we start, it would be useful to have the [Mongoose documentation](https://mongoose.ws/documentation/) open. I find that it's pretty understandable, even for beginners.

This guide also helps you understand what happens behind the scenes, especially if you’re used to libraries handling most tasks for you.

Please note that unlike Python or some other languages, C is a compiled language, not interpreted.
This means that you will have to re-compile your code every time you want to test it.

If you want a guide on the best setup for debugging and testing code in C, please refer to [this tutorial](https://www.tutorialspoint.com/cprogramming/c_environment_setup.htm). It explains in detail how to set up your C environment and use it with an IDE. I recommend using GCC if you are on Linux or MacOS. If you are on Windows, MSVC via Visual Studio is the best option. Check out [this guide](https://code.visualstudio.com/docs/cpp/config-msvc#_prerequisites) for setup and compiling your project.

To start, please copy [mongoose.c](https://raw.githubusercontent.com/cesanta/mongoose/master/mongoose.c) and the [mongoose.h](https://raw.githubusercontent.com/cesanta/mongoose/master/mongoose.h) header file to your source tree.

Now, make a C file called `main.c` next to them and open it up, let's get some code in here!

```c
#include "mongoose.h" // Including the dependency
#include <time.h> // For time(), we can use this later.

// Mongoose calls this every time something happens on a connection
static void ev_handler(struct mg_connection *c, int ev, void *ev_data) {
    if (ev == MG_EV_HTTP_MSG) {  // New HTTP request received
        struct mg_http_message *hm = (struct mg_http_message *) ev_data;

        if (mg_match(hm->uri, mg_str("/api/hello"), NULL)) {
            mg_http_reply(c, 200, "Content-Type: application/json\r\n", "{%m:%d}\n", MG_ESC("status"), 1);
        } else {
            struct mg_http_serve_opts opts = {.root_dir = "public", .fs = &mg_fs_posix};
            mg_http_serve_dir(c, hm, &opts);  // Serve static files
        }
    }
}

int main(void) {
    struct mg_mgr mgr; // Mongoose event manager, holds all connections
    mg_mgr_init(&mgr); // Initialize the event manager

    // Setup HTTP listener
    if (mg_http_listen(&mgr, "http://0.0.0.0:8000", ev_handler, NULL) == NULL) {
        printf("Could not listen on port 8000\n");
        return 1;
    }
    printf("Listening on http://localhost:8000\n");

    while (1) {
        mg_mgr_poll(&mgr, 1000);
    }

    return 0;
}
```

At the bottom, `main` creates the event manager, tells Mongoose to listen on port 8000, and then sets up an infinite event loop with `while (1)`. Each trip round the loop, `mg_mgr_poll` checks for new data (waiting up to 1000 milliseconds) and calls your event handler, `ev_handler`, when there is something to deal with. The handler has to come before `main` in the file, because C needs to know about a function before you use it.

![Diagram of the event loop](https://cdn.hackclub.com/019cc67f-fe11-7c18-9aa6-e09eb914cf86/untitled_diagram.drawio.png)

Mongoose has two basic data structures that you need to know:

- `struct mg_mgr` - An event manager that holds all active connections
- `struct mg_connection` - A single connection descriptor

Inside the handler:

- `MG_EV_HTTP_MSG` means a complete HTTP request has arrived. Every other event is ignored.
- `struct mg_http_message *hm = (struct mg_http_message *) ev_data;` - `*` indicates a pointer, storing the memory address of the struct, not the struct itself.
- `hm` just stands for “HTTP message.”
- `mg_http_reply` sends the response: the connection, the status code (200 means OK), any extra headers, then the body. `%m` with `MG_ESC("status")` prints a properly quoted JSON string, so the body is `{"status":1}`.
- Any other path is looked up in a folder called `public`.

Syntax Tips: The -> operator is used to access members of a structure or union through a pointer instead of the usual ".".

> Note that in the line:
> ```c
> struct mg_http_serve_opts opts = {.root_dir = "public", .fs = &mg_fs_posix};
> ```
> `.fs = &mg_fs_posix` tells Mongoose to read files from your computer's filesystem. Mongoose turns this filesystem on by default, including on Windows. Keep `root_dir` pointed at a folder that only holds files you want the world to see: if you used `"."`, anyone could download your source code.

Make that folder next to `main.c`, and put a file called `index.html` in it with a line of HTML, such as `<h1>My API is running</h1>`.

Note that HTTPS will not work unless TLS certificates are configured.  
For simplicity, this guide does not cover TLS setup. If you already know how to configure TLS certificates, you can enable HTTPS by creating an HTTPS listener the same way as the HTTP one, but using an `https://` address and attaching your TLS configuration. You can also use a reverse proxy like [Cloudflare Tunnel](https://developers.cloudflare.com/cloudflare-one/networks/connectors/cloudflare-tunnel/) or [ngrok](https://ngrok.com/docs/start).

Now, you've set up basic code that listens on port 8000. In a terminal in your project folder, compile and run it using a command like this for Mac or Linux:

```bash
gcc -o main main.c mongoose.c
./main
```

Windows (MSVC `cl`) example, run from the "Developer Command Prompt for VS" so that `cl` is found:

```bat
cl /std:c11 /W4 main.c mongoose.c /link /OUT:main.exe
main.exe
```

Where main is the executable name, and you are compiling main.c and linking mongoose.c to it.

If you head over to http://localhost:8000, you should see your `index.html`, and http://localhost:8000/api/hello should show `{"status":1}`. Your basic setup is done!
What you effectively now have set up is a single route. Press Ctrl+C to stop the server.

## Implementing Different Types of Requests
Right now the simple server you have set up only checks for a single route:

```c
/api/hello
```
If the request matches that path, the server returns a JSON response, otherwise it serves static files.

However, real APIs usually have multiple endpoints and different request types like `GET` and `POST`.

The parsed HTTP request stored in struct mg_http_message contains two important fields:

- `hm->uri` - the request path (for example /api/hello)
- `hm->method` - the HTTP method (GET, POST, etc.)

You can use these to create multiple endpoints. Here are three `GET` endpoints and one `POST` endpoint. Replace your whole `ev_handler` function with this one:

```c
static void ev_handler(struct mg_connection *c, int ev, void *ev_data) {
  if (ev == MG_EV_HTTP_MSG) {
    struct mg_http_message *hm = (struct mg_http_message *) ev_data;

    // GET /api/hello
    if (mg_match(hm->uri, mg_str("/api/hello"), NULL) &&
        mg_match(hm->method, mg_str("GET"), NULL)) {

      mg_http_reply(c, 200, "Content-Type: application/json\r\n", "{\"message\":\"hello\"}");

    // GET /api/time
    } else if (mg_match(hm->uri, mg_str("/api/time"), NULL) &&
               mg_match(hm->method, mg_str("GET"), NULL)) {

      mg_http_reply(c, 200, "Content-Type: application/json\r\n",
                    "{\"time\": %lu}", (unsigned long) time(NULL));

    // GET /api/status
    } else if (mg_match(hm->uri, mg_str("/api/status"), NULL) &&
               mg_match(hm->method, mg_str("GET"), NULL)) {

      mg_http_reply(c, 200, "Content-Type: application/json\r\n", "{\"status\":\"ok\"}");

    // POST /api/echo
    } else if (mg_match(hm->uri, mg_str("/api/echo"), NULL) &&
               mg_match(hm->method, mg_str("POST"), NULL)) {

      // Expect a JSON body such as {"message":"hello"}. Parse the value,
      // then use Mongoose's %m printer to escape it safely for JSON output.
      char *message = mg_json_get_str(hm->body, "$.message");
      if (message == NULL) {
        mg_http_reply(c, 400, "Content-Type: application/json\r\n",
                      "{\"error\":\"expected a string at $.message\"}\n");
      } else {
        mg_http_reply(c, 200, "Content-Type: application/json\r\n",
                      "{\"you_sent\":%m}\n", MG_ESC(message));
        mg_free(message);
      }

    } else {
      struct mg_http_serve_opts opts = {.root_dir = "public", .fs = &mg_fs_posix};
      mg_http_serve_dir(c, hm, &opts);
    }
  }
}
```

This code may look complex, but it simply sends different responses for GET and POST requests. Because C is compiled, stop the server, compile again and run it again. Then try the new routes from a second terminal (on Windows, use Git Bash):

```bash
curl http://localhost:8000/api/time
curl -X POST http://localhost:8000/api/echo -d '{"message":"hello"}'
```

The first prints the time as the number of seconds since 1970, and the second prints `{"you_sent":"hello"}`. Try experimenting with Mongoose to add your own endpoints.

> Note: In formatted I/O functions in C, % is a format specifier where you specify the type, and then write the value afterwards, it can take a bit to get used to.



If you want to take a look into the Mongoose documentation, take a look [here](https://mongoose.ws/documentation/) (they have amazing documentation).

## CORS Implementation
CORS (Cross-Origin Resource Sharing) is a browser-enforced policy that controls whether a web page from another origin can read a response. It is not authentication: non-browser clients can still send requests, and CORS does not protect an endpoint from unauthorized access. The `*` origin below makes responses readable by any website, so use it only for public data. For private data, authenticate requests and allow only trusted origins. Add the CORS headers to every response from your API. Here is the whole `main.c` with that done:

```c
#include "mongoose.h"
#include <time.h>

#define CORS_HEADERS \
    "Access-Control-Allow-Origin: *\r\n" \
    "Access-Control-Allow-Methods: GET, POST, OPTIONS\r\n" \
    "Access-Control-Allow-Headers: Content-Type\r\n"

// Two strings next to each other are joined into one
#define JSON_HEADERS CORS_HEADERS "Content-Type: application/json\r\n"

static void ev_handler(struct mg_connection *c, int ev, void *ev_data) {
    if (ev != MG_EV_HTTP_MSG) return;
    struct mg_http_message *hm = (struct mg_http_message *) ev_data;

    // Handle OPTIONS request for CORS preflight
    if (mg_match(hm->method, mg_str("OPTIONS"), NULL)) {
        mg_http_reply(c, 200, CORS_HEADERS, "");

    // GET /api/hello
    } else if (mg_match(hm->uri, mg_str("/api/hello"), NULL) &&
               mg_match(hm->method, mg_str("GET"), NULL)) {
        mg_http_reply(c, 200, JSON_HEADERS, "{\"message\":\"hello\"}\n");

    // GET /api/time
    } else if (mg_match(hm->uri, mg_str("/api/time"), NULL) &&
               mg_match(hm->method, mg_str("GET"), NULL)) {
        mg_http_reply(c, 200, JSON_HEADERS, "{\"time\": %lu}\n", (unsigned long) time(NULL));

    // GET /api/status
    } else if (mg_match(hm->uri, mg_str("/api/status"), NULL) &&
               mg_match(hm->method, mg_str("GET"), NULL)) {
        mg_http_reply(c, 200, JSON_HEADERS, "{\"status\":\"ok\"}\n");

    // POST /api/echo
    } else if (mg_match(hm->uri, mg_str("/api/echo"), NULL) &&
               mg_match(hm->method, mg_str("POST"), NULL)) {
        char *message = mg_json_get_str(hm->body, "$.message");
        if (message == NULL) {
            mg_http_reply(c, 400, JSON_HEADERS, "{\"error\":\"expected a string at $.message\"}\n");
        } else {
            mg_http_reply(c, 200, JSON_HEADERS, "{\"you_sent\":%m}\n", MG_ESC(message));
            mg_free(message);
        }

    } else {
        struct mg_http_serve_opts opts = {.root_dir = "public", .fs = &mg_fs_posix};
        mg_http_serve_dir(c, hm, &opts);
    }
}

int main(void) {
    struct mg_mgr mgr;
    mg_mgr_init(&mgr);

    if (mg_http_listen(&mgr, "http://0.0.0.0:8000", ev_handler, NULL) == NULL) {
        printf("Could not listen on port 8000\n");
        return 1;
    }
    printf("Listening on http://localhost:8000\n");

    while (1) {
        mg_mgr_poll(&mgr, 1000);
    }

    return 0;
}
```

The `CORS_HEADERS` string is passed as the third parameter to `mg_http_reply()`, so each header must end in `\r\n`. The `OPTIONS` branch answers the browser's preflight check; it does not grant authorization to access the API.

Recompile and start the server one last time. In a second terminal, try `curl -i -X OPTIONS http://localhost:8000/api/echo`. Look for `Access-Control-Allow-Origin: *` in the response. Then run the POST example above again to make sure the echo still works.
Next, you should come up with a creative idea (doesn't have to be very complex), and turn it into a few endpoints of your own!
