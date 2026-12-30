# Verdicts on the 176 guides that PR #42 wanted to cut

48 guides stay, 2 move to the docs and 126 are cut. The numbers match the PDF of cut guides.

This is the list as it was decided on December 29, 2026, before the fixes were made. The guides on the site now have them. The hardware guides were not built, so someone still has to follow each one once.

## Changes for the whole site

- **Changed guides:** every guide that was rewritten or improved says so at the top, with a link to the original. The 61 guides that are mostly new text and only said "small changes" at the end are marked now too.
- **Program:** guides that come from a Hack Club program say so at the top, like "First made for Shrink".
- **Missing program links:** these 10 guides come from a program but don't link to it: [Make a Minecraft Mod](https://workshops.hackclub.com/guides/macondo-docs-en-minecraft-modding/), [Hardware tools and software](https://workshops.hackclub.com/guides/macondo-hardware-tools-and-software/), [Make a Bill of Materials](https://workshops.hackclub.com/guides/make-a-bom/), [Ordering your PCB](https://workshops.hackclub.com/guides/ordering-your-pcb/), [How to make beautiful READMEs](https://workshops.hackclub.com/guides/beautiful-readmes/), [Bring Down the Cost of a JLCPCB Order](https://workshops.hackclub.com/guides/jlcpcb-cost-optimizing/), [Write a README and Markdown files](https://workshops.hackclub.com/guides/markdown-files/), [Write a README that ships](https://workshops.hackclub.com/guides/embassy-readme/), [Build a website](https://workshops.hackclub.com/guides/embassy-website/), [Starting a hardware project](https://workshops.hackclub.com/guides/coral-starting-a-hardware-project/).
- **Easel:** it gets its own program page and sidebar section. It ended on June 30, 2024. The four Easel guides that stay belong in it: the start, the lexer, the parser and the interpreter. It still needs a logo.
- **Broken tables:** small tables look broken on every page. The cause is `display: block` with the full width in `src/styles/article.css`, line 71.
- **Broken picture:** [Give Your Website a Pulse](https://workshops.hackclub.com/guides/stardance-give-your-website-a-pulse/) has one.
- **Functional Programming:** parts 2 and 3 are cut too, though PR #42 keeps them.
- **Old links:** every cut guide's old link goes to the guide named below. Where none is named, the link in PR #42 can stay, unless it leads to a guide that is cut here.

## Stays (48)

### Web

#### 2. [Archive YouTube videos with Tube Archivist](https://workshops.hackclub.com/guides/tube-archivist/)

Keep, with the new text. Flag that it was rewritten.

**Level and time:** Intermediate, not beginner: it needs Docker and a terminal. 45 minutes, not 45 to 60.

#### 3. [BitEx](https://workshops.hackclub.com/guides/bitex/)

Improve. It’s OK but needs fixing:

- Use one script name everywhere (`script.js`) and make the HTML script tag match.
- Name the icon file and make `default_icon` in `manifest.json` point to that exact file.
- Show a message in the popup when the price can’t load, instead of leaving “Loading...”.
- Correct the claim that Chrome asks for the CoinGecko permission at install.
- Add the image tag for `bitcoin.png`, or drop that download step.

Found while checking:

- The up and down arrows have no size set, so they’ll likely fill the popup. Give them a small width.
- A broken tag shows as plain text above the sample data.

**Level and time:** Intermediate, not beginner: the guide asks for HTML, CSS and JavaScript basics. 1 hour is right.

#### 12. [Dashboard](https://workshops.hackclub.com/guides/dashboard/)

Improve. Good to go once these are fixed:

- Change the level from beginner to intermediate.
- Make the times match: 1 hour on the card too, as the text says.
- Fix the news. The free NewsAPI key only works on localhost, so it fails once the page is online. Best is a free news source that works online.
- Show an error when the news or weather can’t load.

**Level and time:** Intermediate, not beginner: it assumes you can code a little. 1 hour, not 45 minutes. The guide itself says around an hour.

#### 19. [Host your own media server with Jellyfin](https://workshops.hackclub.com/guides/jellyfin/)

Improve. It’s the only Jellyfin guide:

- Give a setup file that works when you copy it, and say which parts to change.
- Add the steps to open Jellyfin, create the admin account and add a first movie.

**Level and time:** Intermediate, not beginner: it needs Docker and a terminal. 1 hour is right once the missing steps are in.

#### 22. [Make a 3D website with Three.js](https://workshops.hackclub.com/guides/polygon-3d-website/)

Improve:

- Put all code in proper code blocks, so people can copy it.
- Start the animation in part 1, so the cube really spins.
- Take out the Polygon submission text and the filler text.

**Level and time:** Fine as it is: intermediate, 2 hours.

#### 23. [Make an interactive Christmas tree website](https://workshops.hackclub.com/guides/interactive-christmas-tree/)

Improve:

- Offer the tree and ornament images as a download.
- Show ornaments all year, not only from December 1 to 24.

**Level and time:** Fine as it is: beginner, 1 hour. It explains HTML and CSS from the start.

#### 24. [Make Your Own Music Visualizer](https://workshops.hackclub.com/guides/make-your-own-music-visualizer/)

Improve. It’s the only visualizer guide:

- Add the missing lines that create the canvas.
- Take out the Waveform submission text.

**Level and time:** Intermediate, not beginner: it needs JavaScript. 1 hour is right, but the guide says 1 to 2 hours, so change that line.

#### 27. [Painting App](https://workshops.hackclub.com/guides/painting-app/)

Improve. It’s a full project:

- Fix the broken `window.onload` line, so the app runs.
- Fix the broken comment in the HTML.

**Level and time:** Intermediate, not beginner: the guide asks for HTML, CSS and JavaScript basics. 1 hour is right.

#### 29. [Pixel Art Pad](https://workshops.hackclub.com/guides/pixel-art-pad/)

Improve, and keep it in Java:

- Move it from the abandoned Processing.js to the Processing app. The pad then opens in its own window.
- Take out the HTML part and the warning about using Java for websites.
- Replace the dead demo and final code links.

**Level and time:** Intermediate, not beginner: the guide asks for Java basics. 1 hour, not 45 minutes, with the Processing app to install.

#### 30. [Publishing a Firefox Add-on](https://workshops.hackclub.com/guides/ship-docs-browser-extensions-firefox/)

Improve. It’s the only Firefox guide:

- Add links to Mozilla’s pages and explain how to make the ZIP, like the Chrome guide does.
- Take out the advice to put the file on GitHub if Mozilla rejects it. Normal Firefox only installs signed add-ons.
- Add the new manifest line that says what data the add-on collects.

**Level and time:** Intermediate, not beginner: you need a finished extension first. 1 hour is right.

#### 31. [Put your API online with Cloudflare Tunnel](https://workshops.hackclub.com/guides/cloudflare-tunnels-selfhosted/)

Improve. No other guide fully explains how to put an API from your own computer online:

- Add the install steps without Docker.
- Fix the Docker command for Mac and Windows.
- Show the free option that needs no domain.
- Check if the Flavortown domain offer still exists, or take it out.

**Level and time:** Intermediate, not beginner: it needs a terminal and a finished API. 30 minutes is right.

#### 34. [Run your own Minecraft server](https://workshops.hackclub.com/guides/minecraft-server/)

Improve. It’s the only guide on running a Minecraft server, but it needs a rewrite:

- Start with the short Docker setup that’s at the very end now.
- Then explain joining with friends, choosing who can join, plugins and backups, in the guide’s own words.
- Take out the pasted manuals and the example with the wrong folder path.

**Level and time:** Intermediate, not beginner: it needs Docker and a terminal. 1 hour is right.

#### 36. [Self-hosting basics](https://workshops.hackclub.com/guides/cloudfall-self-hosting-basics/)

Improve. It’s a good first guide for a home server:

- Add a step to install Docker.
- Turn the Tailscale part into real steps.
- Say how to create the media folder that the example uses.
- Show how to make the backup, not only that you should.

**Level and time:** Fine as it is: intermediate, 45 minutes.

#### 39. [Sketch Together](https://workshops.hackclub.com/guides/collaborative-sketch/)

Improve. It’s the only guide where friends draw together live:

- Use one file name everywhere. It creates `script.js` and then switches to `main.js`, so the app breaks.
- Move it to the current Firebase version.

**Level and time:** Intermediate, not beginner: it needs JavaScript and a Firebase project. About 1.5 hours, not 1, so change the line in the guide too.

#### 43. [Weather Grapher](https://workshops.hackclub.com/guides/weather-grapher/)

Improve:

- Get the temperatures from Open-Meteo too. The guide already uses it for the city, and it needs no account or key.
- Close the data part in the chart code, because it doesn’t run like this.
- Say at the top that you need to know basic JavaScript.

**Level and time:** Intermediate, not beginner: it asks for JavaScript basics. 1.5 hours is right, but the guide says 20 to 30 minutes, so change that line.

#### 44. [Web Scraper](https://workshops.hackclub.com/guides/web-scraping/)

Improve a lot. It’s the only guide on web scraping:

- Scrape a practice site like Quotes to Scrape instead of the Premier League page.
- Use plain JavaScript instead of TypeScript, so most of the setup goes away.
- Update the code to the current Cheerio version.

**Level and time:** Intermediate, not beginner: it needs JavaScript and a terminal. 45 minutes is right once the setup is simpler.

#### 45. [Write a Dockerfile for React and Express](https://workshops.hackclub.com/guides/dockerfile-react-express/)

Improve. No other guide that stays explains how to write a Dockerfile:

- Explain every instruction, also the ones it skips.
- Add how to build and run the container.
- Start with a link to “What is a container?” for people new to Docker.
- Take PostgreSQL out of the description, because the guide never covers it.

**Level and time:** Intermediate is right. 45 minutes, not 30, once building and running is in.

### Hardware

#### 47. [Bluetooth Messenger Display](https://workshops.hackclub.com/guides/bluetooth-messenger-display/)

Keep and improve:

- Say in the parts list that you need the ESP32 version of the board. It only comes up in step 3 now, after the board is designed.
- Say that it works with Android, but not with an iPhone.
- Add how to order and solder the board.
- Fix the table. It’s a site problem that shows on every small table.

**Level and time:** Intermediate, not beginner: you design and solder a circuit board. About 2.5 hours, not 1, plus the wait for the board.

#### 51. [Build your own BLARE alarm clock](https://workshops.hackclub.com/guides/stardance-blare-alarm-clock/)

Keep and improve. The board and case parts are good, but the code only shows the number 42:

- Add the code for the time, the alarm, the buzzer and the keys.
- Turn the kit list into a shopping list, since the program has ended.
- Write out the wiring, not only as one picture.

Someone has to test the new code on a real clock before it goes online.

**Level and time:** Intermediate is right, but the guide says no experience is needed, so change that line. 6 hours now, about 8 once the alarm code is in.

#### 55. [Draw animated stripes with Verilog](https://workshops.hackclub.com/guides/verilog-vga-stripes/)

Keep and improve. It’s the only chip design guide:

- From step 15 on, put each explanation under the right step.
- Add pictures of the editor and the finished stripes.
- Say at the top that you need no parts, because it all runs in the browser. Add Software as a second topic.

**Level and time:** Fine as it is: beginner, 45 minutes.

#### 56. [Electronic Die](https://workshops.hackclub.com/guides/seven-segment-display/)

Improve. It’s a nice first Arduino project that runs in the browser:

- Rename the second and third `setup()` to `loop()`.
- Use `random(1,7)` in the final code, so the die can roll a 6.
- For a real Arduino, connect the display’s shared pin to 5V instead of pin 9. One pin can’t safely power all segments.

**Level and time:** Fine as it is: beginner, 1 hour.

#### 57. [How to Grow a Sprig](https://workshops.hackclub.com/guides/sprig-how-to-grow-a-sprig/)

Keep. One fix: link the two parts libraries it uses, because you can’t follow the steps without them.

**Level and time:** Intermediate, not advanced: it explains each step with pictures. About 1.5 hours, not 4.

#### 59. [Mechanical Keyboard: Design the case](https://workshops.hackclub.com/guides/jolts-guides-keeb-06-case/)

Improve. The keyboard series that stays has no case part without it:

- Make the top plate before cutting the switch holes in it.
- Change USB-C to micro USB, because that’s what the Pico has.
- Link it again from part 5.

**Level and time:** Fine as it is: intermediate, 2 hours, plus the printing.

#### 60. [Meme Songs with Arduino](https://workshops.hackclub.com/guides/coffin-dance-arduino/)

Improve. It’s not outdated, and no other guide that stays makes music with an Arduino:

- Take out the free kit offer, because it’s over.
- Correct the note names. The 329 Hz notes are E, not F.
- Add the missing links to the list of notes.

**Level and time:** Fine as it is: beginner, 1 hour.

#### 63. [Spotify Display - A Tutorial](https://workshops.hackclub.com/guides/spotify-display-a-tutorial/)

Improve:

- Give the exact redirect address that the Spotify library needs, instead of a random one. Signing in fails without it.
- Say at the top that you need Spotify Premium.
- Fix the line that turns text into text again, because it doesn’t compile.
- Leave the screen wiring and the three buttons as they are. No new steps for those.

**Level and time:** Intermediate, not beginner: it needs case design, wiring and code. About 4 hours, not 2 to 3.

#### 74. [Temperature Monitor](https://workshops.hackclub.com/guides/temperature-monitor/)

Improve:

- Explain what the main lines of the code do.
- Say that a bare sensor needs a 10k resistor between data and 5V.
- Remove the download link, because the code is on the page.
- Fix the comment that says 2 seconds where the code waits 10.

**Level and time:** Fine as it is: beginner, 45 minutes.

### Software

#### 78. [An Introduction to 6502 Assembly](https://workshops.hackclub.com/guides/some-assembly-required-6502/)

Improve:

- Correct the commands DNC, DNX and DNY to DEC, DEX and DEY.
- Swap the two bytes in the `$1011` example, because the low byte is stored first.
- Fix the first jump example. It lands at `$0201`, not `$0102`.
- Say that a jump changes the program counter, not the stack pointer.
- Take out the author’s note about the JavaScript example.

**Level and time:** Intermediate is right. About 1.5 hours, not 1, with the setup and the exercises.

#### 84. [Easel: write a parser](https://workshops.hackclub.com/guides/easel-writing-a-parser/)

Improve. Without it, the Easel series stops after part 2:

- Fix the order of operations. 10 - 5 - 2 comes out as 7 instead of 3.
- Put `&&` and `||` after the comparisons.
- Replace the 1,500 lines of raw data with a short example.
- Link it from part 2, the lexer, instead of the old site.

**Level and time:** Intermediate and 2 hours are right, like part 2.

#### 85. [Easel: write an interpreter](https://workshops.hackclub.com/guides/easel-writing-an-interpreter/)

Improve. It’s the part where the language finally runs:

- Fix the while loop, because it never stops.
- Keep the changes that a for loop makes to variables outside it.

**Level and time:** Intermediate and 2 hours are right.

#### 89. [Python Data Viz](https://workshops.hackclub.com/guides/python-data-viz/)

Improve:

- Write out the steps that are only videos on another site: the Jupyter introduction, saving, and adding the Google Trends data.
- Use real data in the guide itself, not only in an extra at the end.
- Add `plt.show()` to the finished example.

**Level and time:** Beginner is right. 1 hour, not 45 minutes.

#### 92. [Rust: Build a Desktop App with egui](https://workshops.hackclub.com/guides/rust-egui-desktop-app/)

Improve:

- Change the code to the newest version of eframe. The function `update` is now called `ui` and gets the `ui` directly. Fix the text around it too.
- Write out the steps for publishing the app on GitHub Releases, with a complete workflow file.

**Level and time:** Fine as it is: intermediate, 3 hours.

#### 94. [Smart Calculator](https://workshops.hackclub.com/guides/smart-calculator/)

Improve:

- Move the “beyond my ability” answer out of the loop, so it only shows when no word fits.
- Add “divide” to the words it knows.
- Take out the demos at the end, because their links are missing.

**Level and time:** Fine as it is: beginner, 45 minutes.

#### 95. [Some Assembly Required 3: Writing Assembly](https://workshops.hackclub.com/guides/some-assembly-required-writing-code/)

Improve:

- Change `mul rax, rbx` to `imul rax, rbx`, and the other `mul` lines with two values too.
- Fix the function example. Its first `pop` takes the return address instead of an argument.
- Correct the stack part: a `push` lowers the stack pointer.

**Level and time:** Fine as it is: intermediate, 2 hours.

### Games

#### 105. [Find Bigfoot](https://workshops.hackclub.com/guides/find-bigfoot/)

Improve:

- Show how to link `style.css` and `script.js` in the HTML.
- Change `/forest.jpg` to `forest.jpg`, so the picture loads.
- Check that the images can still be downloaded, or put them on the page.

**Level and time:** Fine as it is: beginner, 1 hour.

#### 106. [Make a Roblox game in Luau](https://workshops.hackclub.com/guides/pixl-270-roblox/)

Improve. It’s the only Roblox guide:

- Add the steps for making the coin and for adding both scripts.
- Add a step to test the game before publishing.
- Say that publishing needs an age check. The part about 16+ being free is right.

**Level and time:** Beginner is right. 1 hour, not 2.

#### 107. [Make a WarioWare Game](https://workshops.hackclub.com/guides/stardance-make-a-warioware-game/)

Improve:

- Set `JUMP_VELOCITY` to `-500.0`. With 500 the player can’t jump.
- Use the same scene names and folders in the text and in the code.
- Stop after the second minigame, because there is no third.

**Level and time:** Fine as it is: intermediate, 5 hours.

#### 111. [Maze Game: adding gameplay mechanics](https://workshops.hackclub.com/guides/sprig-maze-game-mechanics/)

Improve. It’s part 2 of the Sprig maze game that stays:

- Write `onInput` with a capital I in the step limit solution.
- Set the steps back to 0 when the level starts again.
- Declare `previousX` and `previousY` once with `let`.
- Add the missing functions `win()`, `lose()` and `resetLevel()`.

**Level and time:** Fine as it is: intermediate, 1.5 hours.

#### 113. [Pixel art guide](https://workshops.hackclub.com/guides/pixl-290-pixel-art/)

Improve:

- Add one small drawing to follow along step by step, with pictures. The free Piskel editor is enough.

**Level and time:** Fine as it is: beginner, 1 hour.

### Tools

#### 128. [Syncthing](https://workshops.hackclub.com/guides/stern-docs-syncthing/)

Keep, with the new text. Flag that it was rewritten.

**Level and time:** Intermediate, not beginner: it needs a terminal. 30 minutes is right.

### Clubs

#### 131. [Explaining Hacking to Teachers](https://workshops.hackclub.com/guides/club-explaining-hacking/)

Improve. No other club guide that stays covers this:

- Add the missing link to the proof that Hack Club is a non-profit, or take that sentence out.
- Update the old facts about Hack Club.

**Level and time:** Fine as it is: beginner, 5 minutes.

#### 137. [Raising Money for Your Club](https://workshops.hackclub.com/guides/club-fundraising/)

Improve. It’s the only guide on raising money:

- Take out the list of restaurants with percentages, because the numbers can be old.

**Level and time:** Fine as it is: beginner, 5 minutes.

### PCB

#### 147. [Electronic parts for your first PCB](https://workshops.hackclub.com/guides/solder-parts/)

Improve. No other guide that stays explains the basic parts in one place:

- Correct the text on transistors (it calls the base a gate) and on which way an LED goes.
- Take out the sentences about the old kit and the leftover website links.
- Fix the typos.

**Level and time:** Beginner is right. 10 minutes, not 20, because you only read it.

### AI

#### 154. [Build an MCP Tool in JavaScript](https://workshops.hackclub.com/guides/toolsmith-javascript-mcp/)

Improve:

- Add the missing `"type": "module"` line to `package.json`, so the tool starts.
- Test with the free inspector first, because Claude accounts are 18+.
- Take out the Hackatime step and the rules for handing it in.
- Link to the Python version, 155.

**Level and time:** Intermediate is right. 1 hour, not 2.

#### 155. [Build an MCP Tool in Python](https://workshops.hackclub.com/guides/toolsmith-python-mcp/)

Keep, with small fixes:

- Install `requests` together with `fastmcp`, because the code needs it.
- Replace the last install command after publishing, because its `--from-pip` option doesn’t exist.
- Test with the free inspector first, because Claude accounts are 18+.
- Take out the Hackatime step and the rules for handing it in.
- Link to the JavaScript version, 154.

**Level and time:** Intermediate is right. 1 hour, not 1 to 2.

#### 161. [Web Search for AI](https://workshops.hackclub.com/guides/ai-docs-web-search/)

Improve:

- Correct the address in the Python example to the one with `/proxy/v1`, like in the other AI guides.

**Level and time:** Intermediate is right. 30 minutes, not 1 hour.

### Terminal

#### 163. [Linux basics](https://workshops.hackclub.com/guides/linux-basics/)

Improve. No other guide that stays teaches the basics of the terminal:

- Put the commands in code blocks.
- Fix the example on permissions, because its letters don’t match the explanation.
- Take out the text that’s only about Nest, and the sentence that says Linux has no graphical interface.

**Level and time:** Fine as it is: beginner, 30 minutes.

#### 169. [Rust: Build a Terminal UI with ratatui](https://workshops.hackclub.com/guides/rust-ratatui-tui/)

Improve:

- Repair the install line, so it reads `cargo add ratatui crossterm`.

**Level and time:** Intermediate is right. 1.5 hours, not 3.

### CAD

#### 174. [The Anicept Vex: my adventures with a CoreXY 3D Printer](https://workshops.hackclub.com/guides/the-anicept-vex-my-adventures-with-a-corexy-3d-printer/)

Improve. It’s the only guide on building a 3D printer:

- Say at the top that it’s one person’s experience and not step by step.
- Say that someone who knows mains power has to check the wiring before it’s switched on.
- Take out the claim that tinning wires is illegal, but keep the advice not to do it.
- Take out the $350 grant, because that program is over.

**Level and time:** Advanced, not intermediate. 45 minutes to read.

## Moves to the docs (2)

#### 123. [Learning resources](https://workshops.hackclub.com/guides/learning-resources/)

Move it to the docs, because it’s a good link list but not a guide. Send the old link there, and also the links of cut guides that point to it.

#### 125. [Set up a place to code](https://workshops.hackclub.com/guides/place-to-code/)

Move it to the docs, as PR #42 already does.

## Cut (126)

### Web

- **1.** [Amazing Scrapbook CSS](https://workshops.hackclub.com/guides/scrapbook-css/): Interesting, but it doesn’t really work anymore.
- **4.** [Build a backend with Express](https://workshops.hackclub.com/guides/express-backend/): It feels like a bad guide.
- **5.** [Build a Chrome extension!](https://workshops.hackclub.com/guides/popup-chrome-extension/): Send the old link to “Build a small browser extension” instead.
- **6.** [Build a Collaborative App with Automerge](https://workshops.hackclub.com/guides/local-first-collaborative-app/): The owner of the project asked for that on December 27.
- **7.** [Build and publish your first website with HTML and CSS](https://workshops.hackclub.com/guides/boba-drops/): Not a bad guide, but it was made as a slideshow and only works well as one.
- **8.** [Code your API in GitHub Codespaces](https://workshops.hackclub.com/guides/codespaces/): It’s only the setup page for a workshop, and the slides it leads to are missing.
- **9.** [Color Scheme Generator](https://workshops.hackclub.com/guides/color-scheme-generator/): Low quality. Send the old link to “React Hooks API” instead of the Web list.
- **10.** [Create a Christmas clicker game with React](https://workshops.hackclub.com/guides/react-christmas-clicker/): It stops at a bare counter, its setup command is broken and its pictures are missing.
- **11.** [Create Your Personal Web-based Operating System](https://workshops.hackclub.com/guides/webos/): It’s just too hard to follow.
- **13.** [Dashboard with Next.js](https://workshops.hackclub.com/guides/nextjs-dashboard/): It’s almost a rewrite, and 12, Dashboard, is the same project. Send the old link there.
- **14.** [Docker Basics](https://workshops.hackclub.com/guides/docker-basics/): Bad guide: no code examples, videos, GIFs or photos. Send the old link to “What is a container?” instead.
- **15.** [DVD and Blu-ray ripping](https://workshops.hackclub.com/guides/dvd-and-blu-ray-ripping/): Mostly copied text, and it names tools that remove copy protection.
- **16.** [Functional Programming with JS (Part 1)](https://workshops.hackclub.com/guides/functional-programming-1/): Cut, and cut parts 2 and 3 of the series too. PR #42 still keeps those two. Send all three old links to JavaScript Basics.
- **17.** [Getting Started with React](https://workshops.hackclub.com/guides/getting-started-with-react/): Mini Calendar, Make a personal site in React and React Hooks API already teach React better.
- **18.** [Hardlinks and Instant Moves (Atomic-Moves)](https://workshops.hackclub.com/guides/hardlinks-and-instant-moves-atomic-moves/): The setup and examples are only links to another website.
- **20.** [How Compose works](https://workshops.hackclub.com/guides/how-compose-works/): It only explains terms and has no example to try.
- **21.** [Jamming with Muse](https://workshops.hackclub.com/guides/muse/): It never explains how to write Muse.
- **25.** [Mastering the Matrix: Crafting Your Own Web-based AR App](https://workshops.hackclub.com/guides/web-ar/): The template and the 3D files it needs are missing.
- **26.** [Page Color Picker (advanced guide)](https://workshops.hackclub.com/guides/widget-page-color-picker/): Chrome blocks the main button’s code, and the guide admits it.
- **28.** [Personal Site](https://workshops.hackclub.com/guides/stardance-personal-site/): “Your first site, line by line” does the same with all its code.
- **32.** [Put your API online with ngrok](https://workshops.hackclub.com/guides/ngrok-selfhosted/): The Cloudflare Tunnel guide does the same job. Add a short part on ngrok there, for people who want a fixed address without a domain, and send the old link there.
- **33.** [Rickroll](https://workshops.hackclub.com/guides/rick-roll/): Cut, together with 138, its leader guide. It only works if a club leader sets up a paid phone account first.
- **35.** [Self-hosting](https://workshops.hackclub.com/guides/self-hosting/): It reads like an old encyclopedia page and has nothing to do in it. Send the old link to 36, Self-hosting basics.
- **37.** [Serverless Contact Form](https://workshops.hackclub.com/guides/contact-form-serverless/): It’s almost a rewrite. Send the old link to Robotic Emails, which shows how to send mail.
- **38.** [Setting up a compact HTML app](https://workshops.hackclub.com/guides/shrink-setting-up-data-uri-app/): It’s only the setup page for Shrink, a program that has ended, and you never build an app in it.
- **40.** [The Dawgshop](https://workshops.hackclub.com/guides/dawgshop/): It’s fun, but JavaScript Basics teaches the same trick the current way. Send the old link there.
- **41.** [Tribute](https://workshops.hackclub.com/guides/tribute/): It needs a lot of new text. Send the old link to Your first site, line by line.
- **42.** [VR World](https://workshops.hackclub.com/guides/vr-worlds/): Cut, without moving parts over. Send the old link to Making 3D Worlds in HTML, which uses the same library in a current version.

### Hardware

- **46.** [Adding in other components](https://workshops.hackclub.com/guides/hackpad-adding-components/): Guides that stay already show these parts, with wiring pictures.
- **48.** [Build a high-altitude balloon payload](https://workshops.hackclub.com/guides/balloon-payload-build/): It’s written for the Apex launch event and has no pictures.
- **49.** [Build a USB hub (jam)](https://workshops.hackclub.com/guides/usb-hub/): The four-part USB hub series that stays covers the same project better and goes up to ordering. Send the old link there.
- **50.** [Build an I2C sensor board (Hermes)](https://workshops.hackclub.com/guides/stasis-hermes-i2c-sensor-board/): Fixing it would take too long, and Designing with OLED screens already shows how to connect I2C parts to the same board. Send the old link there.
- **52.** [Design a mechanical keyboard](https://workshops.hackclub.com/guides/mechanical-keyboard/): It’s only the start page of the keyboard series. Move its parts list into part 1, and change the cable to micro USB.
- **53.** [Designing your own projects](https://workshops.hackclub.com/guides/highway-designing-your-own-project/): It’s an unfinished outline.
- **54.** [Double Row Keyboards!](https://workshops.hackclub.com/guides/double-row-keyboards/): The trick is clever, but it’s hard to follow and has no real wiring plan or code. It could become a short tip in the keyboard schematic guide.
- **58.** [How to Make Your Own Macropad](https://workshops.hackclub.com/guides/hackpad-macropad/): The Hackpad guide is the newer and more complete one. Send the old link there.
- **61.** [Plan a custom 3D printer](https://workshops.hackclub.com/guides/plan-a-3d-printer/): It’s only a short checklist. Send the old link to 174, the Anicept Vex, which stays.
- **62.** [Split Keyboard](https://workshops.hackclub.com/guides/split-keyboard/): The Wireless Split Keyboard series covers the same keyboard. Move the layout tips and the firmware link into that series as a last part, and send the old link there.
- **64.** [Tamagotchi CAD: Design the case](https://workshops.hackclub.com/guides/fallen-cad-design-the-case/): The complete Tamagotchi series stays. Link the guides on ordering a PCB and designing a case at its end.
- **65.** [Tamagotchi console: Enclosure](https://workshops.hackclub.com/guides/jolts-guides-tamagotchi-07-enclosure/): Cut, with the rest of the second Tamagotchi.
- **66.** [Tamagotchi console: Footprint fixes](https://workshops.hackclub.com/guides/jolts-guides-tamagotchi-04-footprint-fixes/): Cut, with the rest of the second Tamagotchi.
- **67.** [Tamagotchi console: Getting started](https://workshops.hackclub.com/guides/jolts-guides-tamagotchi-01-getting-started/): Cut, with the rest of the second Tamagotchi.
- **68.** [Tamagotchi console: Order your board](https://workshops.hackclub.com/guides/jolts-guides-tamagotchi-06-order-your-board/): Cut, with the rest of the second Tamagotchi.
- **69.** [Tamagotchi console: PCB layout](https://workshops.hackclub.com/guides/jolts-guides-tamagotchi-03-pcb-layout/): Cut, with the rest of the second Tamagotchi.
- **70.** [Tamagotchi console: Routing & DRC](https://workshops.hackclub.com/guides/jolts-guides-tamagotchi-05-routing/): Cut, with the rest of the second Tamagotchi.
- **71.** [Tamagotchi console: Schematic](https://workshops.hackclub.com/guides/jolts-guides-tamagotchi-02-schematic/): Cut, with the rest of the second Tamagotchi. The buzzer could become an extra in the series that stays.
- **72.** [Tamagotchi console: the full build](https://workshops.hackclub.com/guides/jolts-guides-tamagotchi-index/): It’s a second Tamagotchi with nearly the same parts, and the complete one stays.
- **73.** [Tamagotchi: the whole build on one page](https://workshops.hackclub.com/guides/fallen-tamagotchi-tutorial/): It’s an older one-page version of the same build.
- **75.** [Wire a 555 timer](https://workshops.hackclub.com/guides/timer-555-circuit/): The Blinky Board guides use the same chip to build a real board. Send the old link there.
- **76.** [Writing your first app](https://workshops.hackclub.com/guides/hackxpansion-first-app/): Cut, together with 77 and 146. You need the HackXpansion console, and the program has ended. Its program page can stay.
- **77.** [Writing your first driver](https://workshops.hackclub.com/guides/hackxpansion-first-driver/): Cut, together with 76 and 146.

### Software

- **79.** [Browser engine part 1: DOM and CSS](https://workshops.hackclub.com/guides/braize-browser-engine-dom-css/): Cut, together with 80 and 81.
- **80.** [Browser engine part 2: layout and paint](https://workshops.hackclub.com/guides/braize-browser-engine-layout-paint/): Cut, together with 79 and 81.
- **81.** [Build a tiny browser engine](https://workshops.hackclub.com/guides/braize-browser-engine/): Cut, with both parts. It’s only an outline without working code.
- **82.** [Create your own Club Crypto Currency](https://workshops.hackclub.com/guides/erc-20-token/): The free test money is hard to get, and the wallet advice isn’t safe.
- **83.** [Easel: read a program](https://workshops.hackclub.com/guides/easel-decoding-a-program/): It’s mostly story and never gives you the program it talks about.
- **86.** [Fit a Program inside a QR Code](https://workshops.hackclub.com/guides/program-in-a-qr-code/): It was made for an event that has ended, and it has no example you build.
- **87.** [Learn ARM assembly with ARMlite](https://workshops.hackclub.com/guides/arm-assembly-with-armlite/): 78, An Introduction to 6502 Assembly, teaches the same kind of thing in the browser. Send the old link there.
- **88.** [Password cracker with Python!](https://workshops.hackclub.com/guides/passwordcracker/): It’s about guessing other people’s passwords. The Flask login guide explains the same idea from the safe side, so send the old link there.
- **90.** [Python Turtle](https://workshops.hackclub.com/guides/python-turtle/): It’s mostly a list of commands. Drawing Shapes with Turtle builds a real drawing program, so send the old link there.
- **91.** [Reading the Internet](https://workshops.hackclub.com/guides/read-the-internet/): It all depends on one COVID site with old numbers. The Web Scraper guide, 44, stays and teaches the same thing, so send the old link there.
- **93.** [Shared Clipboard](https://workshops.hackclub.com/guides/shared-clipboard/): Making it safe is too much work.
- **96.** [Some Assembly Required 4: Build an Uppercaser](https://workshops.hackclub.com/guides/some-assembly-required-uppercaser/): It only works on older Intel Macs and has no steps to run it. Send the old link to 95, Writing Assembly, and take out the links to this part.
- **97.** [Write a Global Descriptor Table](https://workshops.hackclub.com/guides/bootos-global-descriptor-table/): One of its tables is wrong. Send the old link to the bootloader guide.
- **98.** [Write a Krita Plugin in Python](https://workshops.hackclub.com/guides/krita-plugin/): Few people need it, and someone would have to test the missing files in Krita.
- **99.** [x86 CPU modes for OS developers](https://workshops.hackclub.com/guides/bootos-x86-cpu-modes/): Its code doesn’t run by itself. Send the old link to the bootloader guide.

### Games

- **100.** [Asset Libraries (Sprites, Backgrounds, etc.)](https://workshops.hackclub.com/guides/asset-libraries-sprites-backgrounds-etc/): It’s just five links. Move them into the Storyboard Quickstart Guide and send the old link there.
- **101.** [Change Minecraft with Mixins](https://workshops.hackclub.com/guides/change-minecraft-with-mixins/): The part that does something is left empty. Send the old link to the guide on a first Minecraft command with Fabric.
- **102.** [Code a pet game with CircuitPython displayio](https://workshops.hackclub.com/guides/circuitpython-pet-game/): It needs new pictures. Send the old link to the Snake Game in Python.
- **103.** [Create a 2D game in Unreal Engine](https://workshops.hackclub.com/guides/unreal-engine-2d-game/): It stops before you can play anything. Send the old link to Getting started with Unreal Engine.
- **104.** [Dice Game](https://workshops.hackclub.com/guides/dicegamereactnative/): It needs one person’s old starter project. Send the old link to the React Native app guide.
- **108.** [Make an AI Game in 40 Lines](https://workshops.hackclub.com/guides/wizard-orpheus/): The AI model it asks for was shut down in March 2026.
- **109.** [Make Your First 2D Game with Sprig](https://workshops.hackclub.com/guides/sprig/): It’s mostly links to slides. Send the old link to Make your first game in Sprig.
- **110.** [Making games with KABOOM!](https://workshops.hackclub.com/guides/kaboom/): It’s only a link to slides. Send the old link to Build a game (with explosions!).
- **112.** [Pac-Man Game](https://workshops.hackclub.com/guides/pacman-game/): It’s too close to the real game. Send the old link to Maze.
- **114.** [Rock Paper Scissors](https://workshops.hackclub.com/guides/rock-paper-scissors/): The code is confusing. Send the old link to Tic Tac Toe.
- **115.** [Save the Hack Club Bank!](https://workshops.hackclub.com/guides/save-hack-club-bank/): It needs the password cracker, 88, which is cut too.

### Tools

- **116.** [A guide to git commits](https://workshops.hackclub.com/guides/a-guide-to-git-commits/): Good Git commits is better. Send the old link there.
- **117.** [Build a project you can finish](https://workshops.hackclub.com/guides/pixl-building/): It’s only three short tips.
- **118.** [Getting unstuck](https://workshops.hackclub.com/guides/pixl-getting-unstuck/): It’s only a few general tips.
- **119.** [Hackatime](https://workshops.hackclub.com/guides/twisted-docs-hackatime/): The Hackatime setup guide from Pixl stays. Send the old link there.
- **120.** [Hardware design resources](https://workshops.hackclub.com/guides/stasis-design-resources/): Move its table of screw sizes into Designing for 3D printing, and send the old link to Hardware tools and software.
- **121.** [How the BitTorrent Protocol Works](https://workshops.hackclub.com/guides/bittorrent/): It reads like an encyclopedia page and has nothing to do in it.
- **122.** [How to Write a Guide](https://workshops.hackclub.com/guides/project-ysws-guide-writing/): It’s about making slides. Send the old link to the site’s own docs on writing a guide.
- **124.** [Ordering guide](https://workshops.hackclub.com/guides/hardware-codex-ordering/): Ordering your PCB is better. Send the old link there.
- **126.** [Sourcing parts](https://workshops.hackclub.com/guides/hardware-codex-part-sourcing/): Make a Bill of Materials is better. Send the old link there.
- **127.** [Starting a software project](https://workshops.hackclub.com/guides/coral-starting-a-software-project/): It’s only a general checklist. Send the old link to Software setup.
- **129.** [Troubleshooting 101](https://workshops.hackclub.com/guides/hardware-codex-troubleshooting/): It’s only a few general tips.

### Clubs

- **130.** [Discussion Meetings](https://workshops.hackclub.com/guides/club-discussion-meetings/): It’s mostly one story about a bitcoin talk.
- **132.** [Growing Attendance with Handouts](https://workshops.hackclub.com/guides/club-growing-attendance/): Send the old link to Marketing Your Club.
- **133.** [Hardware Meetings with micro:bit](https://workshops.hackclub.com/guides/club-hardware-meetings/): It still has a placeholder in it.
- **134.** [Meeting Templates](https://workshops.hackclub.com/guides/guide-meetings-readme/): The meeting guides that stay already link all four slide templates. Send the old link to Workshop Days.
- **135.** [Opening Your First Meeting](https://workshops.hackclub.com/guides/club-first-meeting-talk/): Send the old link to The First Meeting.
- **136.** [Preparing for Your First Meeting](https://workshops.hackclub.com/guides/club-first-meeting-prep/): Send the old link to The First Meeting.
- **138.** [Rickroll Leader Prep](https://workshops.hackclub.com/guides/rick-roll-leader/): Cut, together with 33, Rickroll.
- **139.** [Running a Club Fair Booth](https://workshops.hackclub.com/guides/club-fairs/): Marketing Your Club covers club fairs. Send the old link there.
- **140.** [Student Sign-ups](https://workshops.hackclub.com/guides/guide-student-signups/): Send the old link to Marketing Your Club.
- **141.** [Teaching Git at a Club Meeting](https://workshops.hackclub.com/guides/club-git-meeting/): Send the old link to Git and GitHub.
- **142.** [Venue Hunting](https://workshops.hackclub.com/guides/guide-venue/): It’s about rooms for 24-hour hackathons, not for clubs.

### PCB

- **143.** [Create Your Own eFidget](https://workshops.hackclub.com/guides/create-your-own-efidget/): The button code is wrong. Send the old link to Hackpad.
- **144.** [Design an STM32 devboard](https://workshops.hackclub.com/guides/fabricate-devboard/): A part for USB is missing, and it never says how to program the board. Send the old link to Design an RP2040 devboard.
- **145.** [Design your first PCB with Solder](https://workshops.hackclub.com/guides/solder-getting-started/): It’s mostly the rules of the Solder program. Send the old link to the KiCad Tutorial.
- **146.** [Designing your first module](https://workshops.hackclub.com/guides/hackxpansion-first-module/): Cut, together with 76 and 77.
- **148.** [How to Build Your First PCB: A Heart of LEDs](https://workshops.hackclub.com/guides/sleepover-first-pcb-heart/): The lights skip the resistor that protects them. Send the old link to Blinky Board in KiCad, which uses the same chip.
- **149.** [Make a Meshtastic LoRa board](https://workshops.hackclub.com/guides/stasis-meshtastic-lora/): Important radio parts are missing. Send the old link to LoRa Puck.
- **150.** [Make Your Own Electronic Trash Out Of A Magical Hat](https://workshops.hackclub.com/guides/components-in-a-cap/): The link to the part picker is missing, and the free board offer is over.
- **151.** [SparkleTilt: Design a Digital Level PCB](https://workshops.hackclub.com/guides/sparkletilt-pcb/): The part on programming it never came out, so you can’t use the board. Send the old link to Design an RP2040 devboard.
- **152.** [Two-sided boards and copper pours](https://workshops.hackclub.com/guides/solder-advanced-tutorial/): It’s very short. Send the old link to Blinky Board in KiCad, which covers copper pours too.

### AI

- **153.** [Build a Website around a Teachable Machine Model](https://workshops.hackclub.com/guides/image-classifier-website/): It stops before the website works. Send the old link to Teachable Machine.
- **156.** [Create Your Own Comic Book with AI](https://workshops.hackclub.com/guides/web-ai-comic/): It’s mostly long ChatGPT chats, and it stops in the middle of a sentence.
- **157.** [Create Your Own Smart AI Voice Companion](https://workshops.hackclub.com/guides/artificial-intelligence/): It puts the secret OpenAI key where every visitor can see it. Send the old link to Teachable Machine.
- **158.** [Predict project hours with machine learning](https://workshops.hackclub.com/guides/catch-fraud-with-machine-learning/): It’s a copy of the rules from Haggle’s own site. Send the old link to the Haggle page, which stays.
- **159.** [Using Replicate Models](https://workshops.hackclub.com/guides/ai-docs-replicate/): It has only two short examples, one with lyrics about drinking. Send the old link to Get started with Hack Club AI.
- **160.** [Using with Vercel AI SDK](https://workshops.hackclub.com/guides/ai-docs-using-with-vercel-ai-sdk/): Move its few lines into Get started with Hack Club AI, and send the old link there.

### Terminal

- **162.** [How to fish](https://workshops.hackclub.com/guides/how-to-fish/): Send the old link to Bash conditionals.
- **164.** [Linux on a Stick](https://workshops.hackclub.com/guides/linux-on-a-stick/): It needs a program that nobody updates anymore. Send the old link to Set up Bash on Windows with WSL.
- **165.** [Make an App That Runs over SSH](https://workshops.hackclub.com/guides/ssh-app/): It has no code. Send the old link to Making your first TUI with Bubble Tea.
- **166.** [Rice your Linux desktop 1: install Linux](https://workshops.hackclub.com/guides/riceathon-part-1-en-us/): Cut, together with 167 and 168. You wipe your disk, and then the computer doesn’t start. Send the old link to the Riceathon page.
- **167.** [Rice your Linux desktop 2: install more packages](https://workshops.hackclub.com/guides/riceathon-part-2-en-us/): Cut, together with 166. Send the old link to the Riceathon page.
- **168.** [Rice your Linux desktop 3: make it yours](https://workshops.hackclub.com/guides/riceathon-part-3-en-us/): Cut, together with 166. Send the old link to the Riceathon page.

### CAD

- **170.** [Decorative CAD](https://workshops.hackclub.com/guides/decorative-cad/): It’s a collection of tips, and one part is missing. Send the old link to Designing for 3D Printing.
- **171.** [Design a 1x3 Gridfinity Bin in Onshape](https://workshops.hackclub.com/guides/shipfinity-onshape/): Send the old link to Design a Gridfinity Bin in FreeCAD.
- **172.** [Design a mouse in Onshape](https://workshops.hackclub.com/guides/squeak/): It’s almost only pictures, and it needs someone else’s file.
- **173.** [Design a Stationery Organiser in CAD](https://workshops.hackclub.com/guides/jus-study-stationery-organiser/): Send the old link to BakeBuild.

### Bots

- **175.** [Build and Host a Slack Bot with Bolt](https://workshops.hackclub.com/guides/ship-docs-chat-bots-slack/): Send the old link to Make a Slack Bot.
- **176.** [Pyramid Bot](https://workshops.hackclub.com/guides/pyramid-discord-bot/): The bot never answers. Send the old link to Discord Custom Message Bot.
