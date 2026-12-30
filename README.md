<p align="center"><img width="200" height="200" alt="Hack Club" src="https://assets.hackclub.com/flag-standalone.png"></p>
<h1 align="center"><a href="https://workshops.hackclub.com/">Hack Club Workshops</a></h1>
<p align="center"><i>Every Hack Club guide, workshop, jam and YSWS guide in one place.</i></p>

At [Hack Club](https://hackclub.com/) meetings, we [believe in](https://hackclub.com/philosophy/) everyone learning what they're interested in, at their own pace. This is the library for that: hundreds of guides, for a club meeting or on your own. You can sort them by skill level, topic, language and program, so you can ask for "a beginner Python guide that takes under an hour" and actually get one.

## Where the guides came from

The workshops used to live in [hackclub/hackclub](https://github.com/hackclub/hackclub/tree/main/workshops), and this repo was just the website. Now the text is here too, next to the guides from [jams.hackclub.com](https://github.com/hackclub/jams) and [guides.hackclub.com](https://github.com/hackclub/guides), and the ones that only lived on the pages and repos of individual YSWS programs.

Each guide keeps its authors and a link to where it first lived, and workshop text stays [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/), like in the original repo.

Some topics and levels were guessed from titles and descriptions, so a few are probably wrong. If you spot one, fix it. That's a good first pull request.

## Run it

You need Git, [Node](https://nodejs.org) 22 or newer and [Bun](https://bun.sh). No accounts, tokens or database.

```sh
git clone https://github.com/hackclub/workshops.git
cd workshops
bun install
bun run dev
```

Open `http://localhost:4321`. Before a pull request, run `bun run lint`, `bun run check`, `bun run build` and `bun run test`, because GitHub runs the same four and it's nicer to find out on your own computer.

## Write a guide

A guide is one Markdown file in `src/content/docs/guides/`. The quickest way to start is:

```sh
bun run new-guide
```

It asks a few questions and writes the file for you. The fields at the top are checked when the site builds, so a missing one shows up as an error on your pull request and not as a broken page.

One tip: keep it small. If you can't say what the reader ends up with in one sentence, it's probably two guides.

## Docs

The docs live in this repo too, in `src/content/docs/docs/`:

- [Write a guide](src/content/docs/docs/write/index.md) for templates, fields, pictures, style and the checklist
- [Website](src/content/docs/docs/website.md) for how the site is built and how to change it
- [JSON API](src/content/docs/docs/api/index.md) for getting the guides as data, free and with no key

Every page on the site also has a plain Markdown copy (add `.md` to its address), and [`/llms.txt`](https://workshops.hackclub.com/llms.txt) maps the whole site for programs that read it.

[docs/README.md](docs/README.md) is for maintainers: how guides are judged, what was taken off and why. [docs/guide-flags.md](docs/guide-flags.md) lists the guides that still need work, and [docs/lost-pictures.csv](docs/lost-pictures.csv) the pictures nobody has a copy of any more.

## Built with

[Next.js](https://nextjs.org) and [Pagefind](https://pagefind.app), with a layout that started from [Starlight](https://starlight.astro.build), styled with Hack Club's colors and fonts from [`@hackclub/tokens` and `@hackclub/css-base`](https://github.com/hackclub/theme). The icons are [Kubai Icons](https://icons.kubai.design) (MIT).

## License

The site's code is under the MIT license. Please see [`LICENSE.md`](LICENSE.md) for the full text. Each guide's page says what its own text is under.
