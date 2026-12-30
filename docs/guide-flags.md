# Guide review flags

A running list of guides flagged for review. Add each flagged guide under the matching heading, with a checkbox. Take it off the list once the guide is fixed. Add a new heading when a note needs a flag that isn't listed below, and add subnotes under an item for extra details or exact wording.

Flags: `bad` · `needs work` · `rewrite` · `outdated` · `delete` · add more when needed (like `merges`)

The [review log](quality-review.csv) covers all 573 guides in the original review. On 27 December 2026 we checked the 166 initial picks again and repaired 215 of the 232 score-3 guides still on main after [#41](https://github.com/fazin-ahamed/hackclub-guides/pull/41) consolidated two duplicates. On 29 December 2026 Jerry read the 176 guides that were going to be cut. 48 of them stay. On 30 December 2026 the other 380 were checked too: 11 were cut and 23 merged into other guides, so the site has 394 English guides and 33 translations. [Verdicts on the other guides](guide-verdicts.md) has the decision for each of those, and [High quality guides](high-quality-guides.md) lists the best ones. [Verdicts on the cut guides](cut-guide-verdicts.md) has the decision for each one, and [cut-guides.csv](cut-guides.csv) lists every guide that was taken off on purpose. Don't add those again. The original score describes the version before repairs. The revision column explains the final decision. [Checked guides](checked-guides.md) says which guides Jerry has checked.

Judge a guide by whether someone can complete it today. An old publication date alone is fine. Look for missing setup steps, retired tools, inaccessible files, unfinished lessons and program requirements that no longer make sense. Check source history before excluding work for AI authorship. Keep the old address working when removing a guide.

A review or a code check alone doesn’t earn a `last_checked` date. Record that date when someone follows the whole guide and gets the expected result.

## Needs work

### Never tried from start to finish

- [ ] Every guide without a `last_checked` date

> A date means someone built the project by following the guide. The hardware, CAD and PCB guides need the parts or the programs, so they can only be checked by a person who has them. The home page's "Recently checked" sort puts guides without a date last.

### Lost pictures

- [ ] [Todo App](https://github.com/hackclub/workshops/blob/main/src/content/docs/guides/full-stack-todo-app.md): 23
- [ ] [PyChristmas](https://github.com/hackclub/workshops/blob/main/src/content/docs/guides/py-christmas.md): 11
- [ ] [Teaching Kids to Code](https://github.com/hackclub/workshops/blob/main/src/content/docs/guides/club-teaching-kids-to-code.md): 7
- [ ] [JavaScript Snake](https://github.com/hackclub/workshops/blob/main/src/content/docs/guides/javascript-snake.md): 6
- [ ] [Web Chat](https://github.com/hackclub/workshops/blob/main/src/content/docs/guides/web-chat.md): 6
- [ ] [Running a Hack Camp](https://github.com/hackclub/workshops/blob/main/src/content/docs/guides/club-hack-camp.md): 6
- [ ] [Handwriting Recognition](https://github.com/hackclub/workshops/blob/main/src/content/docs/guides/digit-recognition.md): 3
- [ ] [Tic Tac Toe](https://github.com/hackclub/workshops/blob/main/src/content/docs/guides/tic-tac-toe.md): 3
- [ ] [Fibonacci Graph Generator](https://github.com/hackclub/workshops/blob/main/src/content/docs/guides/fibonacci-sequence.md): 2
- [ ] [JsonDB](https://github.com/hackclub/workshops/blob/main/src/content/docs/guides/json-db.md): 2
- [ ] [Kahoot Clone: Kuizzy](https://github.com/hackclub/workshops/blob/main/src/content/docs/guides/kuizzy.md): 2
- [ ] [Parallax Effect](https://github.com/hackclub/workshops/blob/main/src/content/docs/guides/parallax-effect.md): 2
- [ ] [Development Teams](https://github.com/hackclub/workshops/blob/main/src/content/docs/guides/club-development-teams.md): 2
- [ ] [Animated 3D Models](https://github.com/hackclub/workshops/blob/main/src/content/docs/guides/3d-models-with-zdog.md): 1
- [ ] [Dungeon Crawler Overworld](https://github.com/hackclub/workshops/blob/main/src/content/docs/guides/dungeon-crawler.md): 1
- [ ] [Web Login](https://github.com/hackclub/workshops/blob/main/src/content/docs/guides/login-auth.md): 1
- [ ] [Password Hashing Demo with Python](https://github.com/hackclub/workshops/blob/main/src/content/docs/guides/python-password-generator.md): 1
- [ ] [Space Bar Games](https://github.com/hackclub/workshops/blob/main/src/content/docs/guides/space-game.md): 1

> These pictures are gone from the site that held them, and the Internet Archive has no copy that loads. The steps make sense without them, but a new screenshot would help, most of all in the first few guides. [lost-pictures.csv](port-audit/lost-pictures.csv) has every old address and what the picture showed.

- [ ] Old newsletters: 58

> 41 were on Google and 17 on postal.hackclub.com, which doesn't answer any more. The 17 are marked "Lost picture" on the page. Someone at Hack Club may still have the files.
