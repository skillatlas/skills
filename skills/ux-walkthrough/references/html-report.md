# The report for people

`report.html` is one page a person opens in a browser. Its reader has just built or changed the app and wants two answers: can someone who has never seen it do the job, and what should be fixed first. Everything else on the page backs those two answers up.

`report.md` is for the agent that will do the fixing. Both are written from the same `findings.jsonl`, with the same numbers, titles and severities. Never put a finding in one that is not in the other.

Make the page on every walk, unless the user says no person will read it.

## What the reader gets, in order

1. **The verdict**: the answer in one sentence, then up to three short lines.
2. **Fix first**: one to three fixes, each with its file and line and the reason it was picked.
3. **The journey**: who walked, what they were trying to do, the counts, each wrong turn and dead end named, and the path taken beside the path intended. The narrated reel, if one was made.
4. **Everything found**: an index, then a card per finding with a close-up of the place on the screen.
5. **Screen by screen**, folded away: each screenshot with a numbered box on every finding.
6. **How it was run**, folded away: what else was looked at, and what was not checked.
7. **Since the last walk**, on a re-run.

The reader may stop after the second. Write the verdict and choose "Fix first" for that reader. The page is long; the two folded sections are reference, and a link to anything inside them opens them.

## How to make it

1. Copy `templates/report.html` to `runs/<run>/report.html`.
2. Replace the JSON block near the bottom with this run's data. Change nothing else. The page builds itself from that block.
3. Open the page in a browser and check it. See "Before you say it is done".

The page loads nothing from the network: no fonts, no scripts, no styles from elsewhere. Keep it that way, so the report works offline and sends nothing anywhere.

Inside the JSON block, write `</` as `<\/`. Otherwise a finding that quotes a closing tag ends the block early.

## Words

The reader has not read this skill. On the page, say things as you would to them:

- No kind names (`wrong-words`), state ids (`fresh-visitor`) or the words "walker", "sweep", "seeded" or "author pass". Write "a new visitor with no account", "the agent that walked it", "also looked at".
- The template turns `status.walker` into a sentence, and labels the counts in plain words. You write the rest.
- One item per entry in a list. Do not join five items into one with semicolons.
- One name for each thing, all the way down the page. If the persona says "add-on" and the app says "skill", pick one. The template says "wrong turn" and "page"; do not write "off-path" or "screen" beside them.
- A note you wrote for yourself is not ready for the reader. `severityWhy` is rewritten from `authorNote`, not copied.
- Leave out what does not apply. A check that is `not applicable` is not listed under "not checked".
- Say what it costs the person, not how the walk was scored. "They cannot read what they are about to run", not "the other half of the same give-up condition". Who proposed which level goes in `notes`, if anywhere.
- Say a limit once. A copy button that could not be tested belongs in the verdict's line and in "check by hand", not in every path step and screen as well.
- Name only what the reader can see. "The same in every walk so far" means nothing to someone holding one report; name the walk this one is compared with.
- `screen` is a plain name for the page, "Home page" or "Skill page", not its headline. Leave a route out of `alsoOn` if it is the finding's own.

## The data

| Field | What goes in it |
| --- | --- |
| `title` | Names the app and the job, as a question: "Skill Atlas: can a solo founder install one skill?" |
| `app`, `date`, `run`, `commit`, `baseUrl` | `date` is the day of the walk, written out. `commit` says so if there were uncommitted changes |
| `verdict`, `caveats` | See "The verdict" |
| `fixFirst` | One to three of `{ "n": 1, "why": "The only Major; it is this person's give-up condition" }`, in the order to fix them |
| `journeys` | One per journey. `persona` is who they are, in one sentence. `goal` is the goal in their own words. `givesUpWhen` is what makes them stop, from the persona; the verdict's "but only if" rests on it. `state` is where they started, in plain words. `wentWell` is one sentence on what worked and should be left alone. Then `outcome` and the counts. `offPathWhat` and `deadEndsWhat` name each wrong turn and dead end. `untested` names each step the test browser refused. `note` is the move where it went wrong, if it did. `reel` is the journey clip, and `transcript` its sentences |
| `status` | `status`, `walker` (`isolated`, `not isolated` or `not isolated (author)`), `startingState`, and lists for `notChecked` and `blocked` |
| `findings` | Every finding, in the order of `findings.jsonl`. `n` is its line there. `title`, `severity`, `screen`, `route`, `alsoOn`, `where`, `observed`, `expected`, `fix`, `source`, `viewports`. `found` is `journey`, `sweep` or `author`, and the page says it in plain words. `compared`, on a re-run, is `still there`, `new`, `first seen this time`, `more serious` or `less serious`. `severityWhy` when the level needs a reason. `clip` and its `transcript`, if a clip was made |
| `screens` | One per screenshot shown. `title` says which screen and in what state: "Skill page, with 'Install all' unticked". `image` is the path. `width` and `height` are the image's own size in pixels. `viewport` is the width the browser was set to. `hereTo`, `seesFirst` and `looks` come from the walker's `screens.jsonl`; `checks` says in a few words how the phone-width, keyboard and error checks went on this screen. `pins` are the boxes. `note` is for anything the reader must know about the picture |
| `walked` | `start` is arriving. `taken` is one line per counted move, so it has as many lines as the journey has moves. `uncounted` lists any move left out, with the reason. `intended` is the sealed path, with things named as the screen names them. `swept` is what was looked at afterwards |
| `comparison` | `null` on a first run. On a re-run, see below |
| `notes` | Anything else the reader must know: "the voice is the machine's own", "the bar at the bottom of each picture is a development tool, not part of the app", which findings were dropped and why |

All paths are relative to the run folder: `screens/pin-03-skill-page.jpg`, `clips/journey-install-one.mp4`.

### The verdict

`verdict` is the answer in one short sentence, about 25 words: "Yes", "Yes, but only if…" or "No", with the one thing the reader most needs to know. `caveats` is at most two short lines after it: the risk, and any step that could not be tested and must be checked by hand. On a re-run the page adds the comparison's `headline` as a third.

- "Yes, but only if they notice a small ticked box: the first command shown installs everything."
- "A founder who copies the first command installs the whole collection without knowing."
- "The copy button could not be tested in this browser. Check it by hand."

On a re-run where the walked pages did not change, the `headline` says so once: "Nothing on these pages has changed since the walk of 8 December; the same 13 problems were found." The page then leaves the "still there" tag off the findings, since it would be on every one.

The first finding under "Fix first" is shown with its close-up, so the reader sees the proof without scrolling. Make sure that finding has a pin.

A plain "Yes" above a Major finding is wrong, and so is a sentence that says yes and no at once. If the job can be done only by someone who spots the trap, the answer is "Yes, but only if". Where the outcome is Done and a Blocker or Major was found, the page colours the outcome amber.

### The counts

The counts are the app's. A move that failed only because the test browser refused it is not counted as a wrong turn or a dead end; it goes in `untested`, and the page lists it under "check by hand".

Every count above zero is explained. `offPathWhat` has one line per wrong turn and `deadEndsWhat` one line per dead end, each saying what the move was. If you cannot name them from `moves.jsonl`, the count is wrong; count again.

### The comparison

| Field | What goes in it |
| --- | --- |
| `against`, `againstDate` | The earlier run, and its date written out |
| `headline` | The result in one sentence. The page shows it in the verdict card: "Same result as the walk of 8 December; none of its 12 problems has been fixed" |
| `summary` | What changed, and why a count moved if one did. It must agree with `counts` |
| `trust` | One sentence on what this comparison can be trusted on: "The outcome and the one Major are the same in both walks. The smaller findings vary with who walks" |
| `counts` | Rows of `{ "name": "Moves", "a": 4, "b": 4, "diff": "0" }`. Give them all; the page shows the changed ones as a table and the rest on one line |
| `fixed`, `notRechecked`, `severityChanged`, `notSeenThisTime` | Lists of finding titles, one per line. These are the findings that are not in this run's list, or whose level moved |
| `pairs` | `{ "title", "before", "after" }` with two image paths. Only for a finding that is fixed or whose severity changed; two identical pictures tell the reader nothing |

Findings that are still there, new or first seen this time are not listed again. Each carries its `compared` tag, in the index and on its card, and the page counts them.

## Boxes on screenshots

A pin is `{ "n": 3, "box": [x, y, width, height] }`. The box is in pixels of the image file. The page turns it into percentages, so it stays in place at any width. Each finding's card also shows a close-up cut from the screenshots that pin it, the first two of them, so a pin does double duty.

The number sits above the box's top left corner, or below it when the box is near the top of the picture. Add `"label": "below"`, `"right"` or `"left"` to move it when it would cover what the finding quotes, or another number. A box at the picture's left edge has no room for `"left"`.

When the finding is that something is missing, such as a focus ring or a link, add `"missing": true`. The box is then dashed and its caption says the box is the report's own mark. A solid yellow ring round a control, under a finding that says the control shows no ring, reads as the ring.

Collect the boxes in the author pass, after the findings are numbered:

1. Open the screen and put it in the state the finding describes: the same width, the same option ticked, the same menu open. The finding's `toSee` says how.
2. Ask the page where the element is, then take the screenshot, with no action between the two. A click or a scroll in between moves everything.
3. Multiply the box by `image width / viewport width`, worked out for each screenshot. A 1024 px viewport often comes back as an 800 px image, and a 375 px one at twice its size.

`references/narrated-clips.md` has the script for the second step and the traps met in testing. If clips are being made too, take the boxes once and use them for both.

These screenshots are yours, taken after the walk. Save them beside the walker's with a name that says so, such as `screens/pin-03-skill-page.jpg`, and leave the walker's files as they are. If you cannot run a script in the page, estimate the box from the walker's screenshot.

Rules for pins:

- **Pin a finding on the screen it names.** A finding about the home page is boxed on a picture of the home page, at the width it was seen at. If you must use a picture of another screen that shows the same problem, say so in that screen's `note`.
- **Every finding with a place gets a pin**, so that every card has its close-up. Take another screenshot if you have to.
- **The close-up must show the claim.** If the finding is about what is below the fold, take a picture that reaches that far. If it is about two widths, or two screens that should match, pin it on both; the card shows both close-ups. A close-up of some other state, under a caption that names that state, tells the reader nothing.
- **One box per finding per screenshot.** Box the smallest thing that holds the whole problem.
- **Keep the numbers clear.** Check that no number covers the thing its own finding quotes, or a neighbour's, and move it with `label` if it does. Check again at 375 px wide, where the picture shrinks and the numbers do not: five pins can collide there.
- **Something missing still has a place.** Box where the person looked for it.
- **Some findings have no place.** A slow page or a failed request gets no pin. It is still in the list.
- **At most about six pins on one screenshot.** Beyond that the boxes hide the screen. Take a second screenshot, scrolled or at another width, and split them.

Show each screen that has a finding, each screen the journey passed through, and the screen where it ended. A step of the journey with no picture leaves a hole in the story.

Hide development tools before you take your own screenshots: a framework's toolbar or overlay, as listed in `allowlist.ui`. If you cannot, say in `notes` what the reader is looking at.

## Clips

Clips are made only when the user asks for them. Make them before the page, so the page can point at them. A finding the reel already shows needs no clip of its own. A clip plays only while the `clips` folder stays beside `report.html`.

Give each clip its `transcript`: the sentences from its beats file, in order. Captions burned into a video are too small to read on a phone, and a printed page has no video at all. The transcript covers both.

If no clips were made, leave `reel` and `clip` empty. The page then shows no players.

## Sending it to someone

The run folder is the report: `report.html`, `screens/` and `clips/` together. To send it, zip the folder.

`report-single.html` is not part of every walk. Make it when the user asks for one file or the report is about to be sent. Write a second copy, `report-single.html`, with each image path replaced by a `data:` URL of the image. Clips made from stills are small, a few hundred kilobytes each, so put them in the same way while the file stays under about 10 MB. Past that, leave the videos out of that copy and say so in `notes`. Keep `report.html` with its plain paths as the working copy.

Screenshots and clips show whatever was on screen: names, addresses, records. Before the report leaves the machine, look through them, and tell the user what they show. Walk with seeded test data where you can.

## Before you say it is done

Open `report.html` in the browser tool and look. Some browser tools show a local file as a snapshot and do not load the pictures beside it. If the screenshots are blank, serve the run folder from a local web server on this machine and open it from there. A browser keeps a served page; after you change the file, add something to the address, such as `?2`, or you will check the old one. A simple local server may also refuse to jump about in a video, which is the server's doing and not the clip's.

Read the top of the page as the person who asked for the walk:

- Is the first sentence one answer, and does it agree with the findings below it? Read each "Fix first" title and reason against its own finding and picture.
- Does every number at the top count only what the app did?
- Would "Fix first" still be your choice after reading every finding?
- Is every count above zero explained?
- On a re-run, is the result at the top, and does the comparison's summary agree with its numbers?

Then check the page itself:

- Is every box on the thing its finding talks about, on the screen the finding names? Check each one; a box that is off by a scroll is worse than no box.
- Does every finding's close-up show the problem?
- Does each video load and play, and does its transcript match it?
- Is the browser console empty?
- At 375 px wide: does anything run off the side, does each close-up show its whole box, and can each number on a screenshot be told from its neighbours?
- Does each cited `file:line` still point at the line that does it?
- Do `report.md` and the page list the same findings, with the same numbers, titles and severities?
