---
title: "The Lightweight card"
description: "Make a website or an app that is under 5 KB."
type: guide
authors:
  - { name: "Crescent" }
ysws: crescent
topics: [Web]
difficulty: intermediate
time: "1 hour"
source: "https://crescent.hackclub.com/guides/lightweight"
last_checked: 2026-12-19
---

:::caution[Crescent has ended]
Crescent has finished, so the shipping rules in this guide no longer apply to new submissions. The build steps are still a good way to learn the topic.
:::


Make a website or an app that is **under 5 KB**.

## The size limit, precisely

Your target is **5 KB.** Try to reach it, or go under it!

For Crescent's original challenge, **16 KB was the hard ceiling**. A build between 5 KB and 16 KB was over the target but still within the ceiling; a build over 16 KB did not meet the limit. The ceiling applies to every format, including tiny games such as [.kkrieger](https://en.wikipedia.org/wiki/.kkrieger).

It’s also important to say… **no cheating!** Ya can’t download a 30 MB file from a 5 KB file and say it counts…!

## Websites

The web is the easiest place to start, because the browser forgives a surprising amount! For example: did you know that you can write `<p>`, not close it, and the browser will close it *for you?* How splendid!

Now… you’re probably gonna want to **write it by hand.** Frameworks are *big*! React and its runtime are already several times over budget. A single `.html` file works perfectly here!

…and there’s plenty of tricks you can use:

- **Drop the optional tags.** HTML does not need `</p>`, `</li>`, `</td>`, `</tr>`, `<html>`, `<head>` or `<body>`. The parser puts them back. Quotes around attribute values are optional when the value has no spaces.
- **Minify the JavaScript**, then look at what the minifier could not do: long identifiers inside strings, repeated patterns…
- **Really small class names**. Why call something `my-cool-div` when you can simply call it `m`?

Try looking up **js1k** and **js13k**, competitions built entirely on this constraint. The entries are a good education in what fits in a few kilobytes, which is much more than you would guess!

## Windows executables

Making small binaries is a bit trickier, but oh so so so much fun. The compiler is your problem here, not your code. A default MSVC or GCC build wastes most of its size on runtime and headers before your program does anything.

- **Crinkler** is the tool for this: a linker and compressor built for REALLY small executables!
- **Do not link the C runtime.** This might sound scary, but Windows provides a lot of the functions you’d usually need. Usually the runtime is baked into the binary, but Windows functions are, well, part of Windows!
- **No libraries.** They usually have lots of stuff you don’t need!
- **UPX** is also a good choice! It compresses executables, unpacks them on the fly, and saves you a lot of bytes.

## Linux executables

Same thing as Windows, we just need to use different tools!

- **Compile with `-Os`, strip everything**, and turn off the things that are silently included: `-nostdlib`, `-fno-asynchronous-unwind-tables`, `-fno-stack-protector`, `-static`.
- **Syscalls directly** instead of libc. Talk to the kernel directly!
- **Hand-write the ELF header** if you’re hardcore. I’ll be very impressed if you go THIS far…

## Everywhere else

There’s many different interpretations you can have of this card!

- A **PICO-8** cart is size-limited by design, but its usual 32 KB cart limit is higher than this card's 16 KB ceiling. Count it only if the actual cart is 16 KB or less.
- An **uxn** or **WASM-4** ROM are other fantasy consoles you can try!
- A **bootsector** program. If you make one, I’ll personally give you a strong, warm handshake and a “waow!”
- A **QR code** that contains the whole program. You can put 4 KB of HTML into one!

## What to put in your README

- The final size, how you measured it, and whether it is compressed. You can give your figures as compressed by gzip or Brotli! …but it’s so much cooler if it’s uncompressed.
- The trickery you’ve used!

## On this page

- [The size limit, precisely](#the-size-limit-precisely)
- [Websites](#websites)
- [Windows executables](#windows-executables)
- [Linux executables](#linux-executables)
- [Everywhere else](#everywhere-else)
- [What to put in your README](#what-to-put-in-your-readme)

---

*First published on [crescent.hackclub.com](https://crescent.hackclub.com/guides/lightweight). Moved here with small layout changes.*
