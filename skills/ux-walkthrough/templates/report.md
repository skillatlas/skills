# Walkthrough: <app>, <persona>, <journey>

Run `<run>` · commit `<commit>` · <base URL> · started because: <first run | a change | a new persona | re-run>

This file is for the agent that will fix what was found. Everything needed for a fix is here; no picture has to be opened. The page for people is [report.html](report.html).

## Verdict

- **Outcome**: <Done | Done, unsure | False success | Gave up | Blocked | Not walked>
- **Counts**: <n> moves (<n> intended) · <n> off-path · <n> dead ends · <n> screens · <n> required fields
- **Status**: <Complete | Incomplete: what was blocked or not visited>
- **Walker**: <isolated | not isolated | not isolated (author)>

<The answer in one short sentence: "Yes", "Yes, but only if…" or "No", with the one thing the reader most needs to know.>

- <The risk, in one line. Leave out if there is none.>
- <Any step that could not be tested and must be checked by hand. Leave out if there is none.>
- <On a re-run: the comparison's result in one sentence.>

The counts leave out moves the test browser caused.

- **Off-path turns**: <each one: the move number and what it was; or "none">
- **Dead ends**: <each one: the move number and what it was; or "none">
- **Could not be tested here**: <each step the test browser refused, with the move number; or "nothing">

## Fix first

<One to three findings, in the order to do them. Every Blocker and Major. A lesser finding joins them only when it is the other half of the same problem. With no Blocker or Major, the one fix that would most shorten the journey.>

1. **<title>** (finding <n>): <fix> `<file:line>`. <Why this one, in a few words.>

## Findings

<Every finding, in the order of `findings.jsonl`, numbered by its line there. <n> Blocker, <n> Major, <n> Minor, <n> Polish.>

### <n>. <title>

- **Severity**: <level>. <Why, when you changed the walker's level or a give-up condition is involved.>
- **Kind**: <kind>
- **Screen**: <screen> (`<route>`); also on <other routes, or leave out>
- **Where**: <the thing on the screen, in the app's own words>
- **Seen at**: <widths in px; "dark" when only in dark mode>
- **Observed**: <what happens>
- **Expected**: <what the persona expected>
- **Fix**: <the smallest change that closes it>
- **Source**: `<file:line>`
- **To see it**: <how to get the screen into this state: the page, the width, what to tick or open>
- **Found**: <on the journey, at move <n> | while looking around, at move <n> | by the author, from the walker's move <n> | by the author, by looking after the walk>
- **Evidence**: <`screens/<file>`; a console line or a request and status>
- **Since <earlier run>**: <still present | new | first seen this time | severity changed from <level>; leave out on a first run>

## Not checked

<Each check that could not be made, with the reason, one per line. "Nothing" if none. A fix for anything here cannot be confirmed by this walk.>

## Dropped or changed by the author

<Each walker finding that was dropped, merged or moved to another level, with the reason. "Nothing" if none.>

## What was walked

- **Path taken**: <the start, then the counted moves in Part 1, numbered, with off-path turns and dead ends marked. Then any move left out of the count, and why>
- **Intended path**: <the sealed path>
- **Swept**: <routes visited in Part 2, with the checks made on each>

## Compared with <earlier run>

<Only on a re-run. The result in one sentence. What the comparison can be trusted on, in one sentence. Then the outcome, the counts that changed, and one line per finding under: fixed, not re-checked, not seen this time. The findings above already say which are still present, new or first seen this time. Full detail in compare-<earlier run>.md.>
