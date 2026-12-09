# Browser tools

The skill is tied to no browser tool. It needs a set of abilities, proves each in pre-flight, and records honestly what it could not check.

## What the walk needs

| Ability | Used for | If the tool lacks it |
| --- | --- | --- |
| Open a URL, click, type, press keys | Everything | The walk cannot run. Journey outcome: Not walked |
| Take a screenshot to a file | Evidence for each finding and each screen | Describe the screen in words and record `screenshots: not checked` |
| Read the page as text or an accessibility tree | Reading labels and small text exactly | Read from the screenshot, and record `page text: from screenshot` |
| Read the console | Errors the person cannot see | Record `console: not checked` |
| See requests and status codes | 4xx and 5xx behind a screen that looks fine | Record `network: not checked` |
| Set the viewport size | The 375 px check | Record `375 px: not checked` |
| Set the colour scheme, or reach the app's own toggle | Dark mode | Record `dark mode: not checked` |
| Send Tab, Shift+Tab, Enter, Escape | The keyboard check | Record `keyboard: not checked` |
| Clipboard, downloads, pop-ups, permission prompts | Only when a journey uses them: a copy button, an export, a sign-in window | Record it as `not checked`. A failure here may be the tool's and not the app's; the author pass decides |

Pre-flight tries each ability once against the base URL and writes the result into `run.json` under `checks`. Each is `ok`, `not checked`, or `not applicable` (the app has no dark mode).

## Working with any tool

- **Prefer text to pictures for reading.** An accessibility tree or page text gives exact labels. Use screenshots for what only a picture shows: layout, overlap, contrast, what draws the eye first.
- **"What they see first" needs a screenshot.** Take it before reading the page as text, and answer from the picture. Reading the text first tells you what is there, not what is prominent.
- **Number the screenshots.** `screens/NN-<route-slug>.<ext>`, where `NN` is the number of the move the shot follows, with a letter for further shots after the same move (`03`, `03b`). Add a suffix for a variant: `-375`, `-dark`, `-focus`. Keep whatever image format the tool produces. Some tools save a screenshot to a place of their own and return the path; copy the file into the run folder straight away.
- **Record the real width.** Note the starting viewport width in `run.json` and in each finding. Do not assume 1280.
- **Wait for the page to settle** before judging it: no pending requests, no skeleton or spinner. A spinner that never goes away is a finding, not a reason to wait longer than about ten seconds.
- **Retry once.** A click that did nothing, a page that failed to load: try once more before logging it. If it worked the second time, log it as intermittent and say so.
- **Development servers leak.** A dev server's network list shows source file paths, and frameworks add toolbars and overlays to the page. Tell the walker to read only status codes from the network list, and list the dev-only things on screen in `allowlist.ui` so they are not logged as findings.
- **The pointer stays where it last clicked.** Whatever is under it shows its hover state, which looks like a highlight that has stuck. Move the pointer away before judging one, and drop a finding that turns out to be this.
- **Start from one fresh tab.** Close tabs left open by earlier work before the walk. A console tool may still return lines from earlier page loads; tell the walker how to tell the new ones.
- **A hidden window runs slowly.** When the browser's window or pane is not on screen, animations and timers slow down or stop. Record speed as `not checked`, and do not log a slow page or a slow fade from such a run.
- **One tab.** Keep the walk in one tab unless the app opens another. A link that opens a new tab without warning is worth noting for the persona.
- **Reset between variants.** After the 375 px and dark mode checks, return to the starting size and scheme before continuing the journey.

## Tools that act in a real browser profile

Some tools drive the user's own browser, with their real sessions and saved passwords. With those:

- Use a fresh tab and the walk account only. Do not use, and do not sign out of, any session the user already has.
- Do not accept a password manager's offer to fill a field.
- Stay on the hosts in the config. If the app sends the walker to a third party (a payment page, an identity provider), stop at the boundary, record where the journey left the app, and ask the user how to proceed.

## Tools that only see pixels

A tool that works from screenshots and coordinates alone can walk a journey, but it cannot read the console or the network, and its element names come from what it sees. Run the walk, mark those checks `not checked`, and keep the findings. A verdict with gaps that are stated is more useful than no walk.

## Subagents and the browser

The walker is a subagent where the host allows it. Before briefing it, confirm a subagent can reach the same browser tool you can: some hosts give subagents a smaller tool set. If it cannot, you walk, and `run.json` records `walker: not isolated`.

Give the walker the tool's name and any setup it needs (a session to attach to, the viewport to start at). Do not give it advice on where things are in the app.
