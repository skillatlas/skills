# Run files, matching findings and comparing runs

Two runs can only be compared if both wrote the same things the same way. There is no script: write the files by hand, or write a throwaway script if the run is large.

## The run folder

```
ux-walkthrough/runs/<run>/
  run.json          what was walked, with what, and what could not be checked
  brief.md          the filled walker brief, exactly as the walker received it
  moves.jsonl       one line per move, in order
  screens.jsonl     one line per screen: what the person is there for and what they see first
  findings.jsonl    one line per finding, appended as found
  screens/          NN-<route-slug>.<ext>, NN being the move it follows
  compare-<earlier run>.md   only on a re-run
  clips/            optional narrated clips and their beats files
  report.md         the report for the agent that will fix things
  report.html       the report for people, with annotated screenshots
```

`<run>` is `YYYYMMDD-HHMM` in local time. One run holds one walk: one persona, one journey, one starting state. Two personas are two runs.

## run.json

```json
{
  "run": "20260115-1430",
  "walk": "owner/first-order/empty",
  "persona": "owner",
  "journey": "first-order",
  "state": "empty",
  "surface": "browser",
  "reason": "first-run",
  "baseUrl": "http://localhost:3000",
  "commit": "a1b2c3d",
  "uncommitted": [],
  "startingState": "seeded as empty",
  "walker": "isolated",
  "browserTool": "playwright",
  "viewport": 1280,
  "checks": {
    "screenshots": "ok",
    "console": "ok",
    "network": "ok",
    "375px": "ok",
    "darkMode": "not applicable",
    "keyboard": "ok",
    "servingThisCheckout": "not checked"
  },
  "notChecked": ["Whether this server is serving this checkout: there is no health hook"],
  "outcome": "Done",
  "counts": { "moves": 14, "intended": 9, "offPath": 5, "deadEnds": 2, "screens": 6, "requiredFields": 4 },
  "offPathMoves": [3, 4, 7, 8, 11],
  "deadEndMoves": [4, 8],
  "untested": [],
  "status": "Complete",
  "blocked": [],
  "notVisited": []
}
```

- `walk` is `<persona>/<journey>/<state>`. Runs with the same `walk` are comparable; no others are.
- `reason` is one of `first-run`, `change`, `new-persona`, `re-run`.
- `walker` is `isolated`, `not isolated`, or `not isolated (author)`.
- `uncommitted` lists the files changed but not committed when the walk began. A comparison needs them to know what the app's source was.
- `startingState` is the state's name if it was seeded, or `as found` with a description.
- `notChecked` lists each check that could not be made, with the reason. A check that is `not applicable` is not listed.
- `outcome` is one of `Done`, `Done, unsure`, `False success`, `Gave up`, `Blocked`, `Not walked`.
- `counts` are the journey's, after the author pass has taken out what the test browser caused. `offPathMoves` and `deadEndMoves` give the move numbers behind two of them. `untested` lists each step the test browser refused, such as "move 3: copy to the clipboard".
- `status` is `Complete` or `Incomplete`.

## moves.jsonl

One JSON object per line:

```json
{"n": 3, "phase": "journey", "route": "/orders/new", "action": "click", "target": "Continue button", "why": "It is the only button and I have filled the form", "result": "Went to /orders/new/payment"}
```

- `phase` is `journey` or `sweep`.
- `action` is `click`, `submit`, `navigate`, `type-url`, `check`, or `blocked`. `navigate` is following a link or going back. `type-url` is typing an address; the walker does that only for the start page and for a page it has already visited.
- `route` is the page the action was made on, not the one it led to.
- `target` is the control, named as the app shows it.
- `why` is the persona's reason in one line. `result` is what happened, in one line.
- A `check` line is a reload or resize made only to run a check, or a click that missed because of the tester's own tool. It keeps the previous `n` and is not counted as a move.
- When the author pass takes a move out of the counts, it adds `"uncounted": "<why>"` to that line and renumbers nothing. The reports then list the move under "not counted", apart from the numbered path.

`screens.jsonl` has one line per screen the walker saw: `{"route": "/skills/:id", "screen": "Skill page", "hereTo": "<what this person is here to do>", "seesFirst": "<what the eye lands on>", "looks": "<finished, or where it is rough>"}`. The page for people is filled from it.

Arriving at the start is line `"n": 0` with action `navigate`; it is not counted. Ticking a box, switching a tab inside a page, activating a control from the keyboard, and each repeat click on something that did nothing are clicks, and are counted. Filling a field is not a move; submitting the form is. Note each required field once, in the `result` of the submit that enforced it, so they can be counted.

## findings.jsonl

One JSON object per line. The walker writes the first group of fields. The author adds the second group after the walk.

```json
{"run": "20260115-1430", "walk": "owner/first-order/empty", "persona": "owner", "surface": "browser", "route": "/orders/:id", "screen": "Order detail", "where": "Line items table, Price column", "kind": "unreadable-value", "phase": "journey", "step": 11, "viewport": 1280, "observed": "Prices show as 12990000 with no currency", "expected": "12.99 in the shop's currency", "evidence": "screens/11-orders-id.png", "title": "Order detail: prices show as raw numbers with no currency", "severity": "Major", "fix": "Format with the money helper used on the list page", "source": "src/routes/orders/$id.tsx:88", "toSee": "Open any order that has line items", "viewports": [1280, 375], "personas": ["owner"], "alsoOn": []}
```

| Field | Written by | Notes |
| --- | --- | --- |
| `run`, `walk`, `persona`, `surface` | Walker | From the brief |
| `route` | Walker | The route pattern, by the rule below |
| `screen` | Walker | The page's own title or main heading |
| `where` | Walker | The thing on the screen the problem is about, in the words the app shows: "Install all checkbox", "the command box under Install this skill" |
| `kind` | Walker | One from the fixed list in `severity-and-kinds.md` |
| `phase`, `step` | Walker | `step` is the move number `n` at which it was found. On a finding the author added, it is the walker's move that shows it, or is left out when the author found it by looking |
| `viewport` | Walker | Width in px. Add `"scheme": "dark"` when found in dark mode |
| `observed`, `expected` | Walker | What happened and what the persona expected, one line each |
| `evidence` | Walker | A screenshot path, a console line, or a request and status |
| `severity` | Walker proposes, author settles | Blocker, Major, Minor or Polish |
| `title` | Author | The place and the problem in under about twelve words: "Skill page: the single-skill command is cut off". Both reports, the index and the comparison name the finding by it |
| `fix`, `source` | Author | The smallest change, and `file:line` |
| `toSee` | Author | How to get the screen into the state the finding describes: the page, the width, what to tick or open. The agent that fixes it uses this to check the fix |
| `viewports` | Author | Every width the problem was seen at |
| `personas`, `alsoOn` | Author | Filled when findings are merged. `alsoOn` lists other routes |
| `authorNote` | Author | Why the severity was changed, or what the source showed. Leave out when there is nothing to say |
| `addedBy` | Author | `author`, on a finding the walker did not log: one the walker's moves or screenshots show, or one from an earlier run that you found still there by looking. Left out otherwise |

A title names the problem, not the screen. Four findings titled "Skill page" cannot be told apart in a list.

**Route pattern.** The path only: no host, query string or fragment. Replace every segment that is an id, a slug of user data or a token with `:id`. Drop a trailing slash. `/orders/8f3a-22/items?tab=2` becomes `/orders/:id/items`. Use the route where the problem was first met, even when it shows on every page; the author lists the other routes in `alsoOn`.

**Kind.** From the fixed list, judged by what the person can see. Take the first that applies, reading from the top.

The walker writes one line per problem. A second line for the same problem is worth writing only when it earns a higher severity at another width or on another page.

## Matching findings

Findings have no key and no id. Two findings are the same problem when one change to the app would close both, and the author decides that by reading them.

A computed key was tried: route, element and kind, with the naming rule tightened between three blind walks of one unchanged site. About half of the repeated problems came back under the same key each time. A walker who has seen neither the code nor the earlier runs will not pin a problem on the same element twice: one names the checkbox that causes it, the next names the box that shows it. Route and kind were mostly steady, so they are used to narrow the search, and nothing more.

To find a finding's match in another list:

1. Look at the findings with the same route and kind. Most matches are here.
2. If none fit, look at those with the same route and any kind, then those with the same kind on another route.
3. Read both `observed` lines and open both screenshots. Ask whether one change to the app would close both.

Do not match on wording alone. Two findings on one screen can both be "text is cut off" and be different problems; the screenshots settle it.

## Dedupe

In the author pass, in order:

1. **Same problem, one finding.** Where the walker logged a problem twice, at another width or on another page, keep one line. Keep the earliest `step` and the highest severity the walker proposed. That is still a proposal: you settle the level afterwards, and on a re-run of an unchanged screen the earlier run's level stands unless it was wrong. Join the evidence, and list every width it was seen at in `viewports`.
2. **Same problem on several routes.** One finding. Keep the route where it was first met in `route`; list the others in `alsoOn`.
3. **Same root cause, different places.** If one change in the source would close several findings (a money formatter used on five screens), merge them into the one met first and list the rest in `alsoOn`. Only do this after reading the source; do not guess at shared causes.
4. **Several personas.** Across runs of different personas, the same problem is one finding in a combined report. `personas` lists them and severity is the highest.
5. **Drop the generic.** Remove findings with no `evidence`, and findings whose `observed` could have been written without opening the app.

Rewrite `findings.jsonl` once, after dedupe, and keep the walker's original as `findings.raw.jsonl`. A finding you drop stays in the raw file; say in the report that it was dropped and why.

Write the file in report order: Blocker, Major, Minor, Polish; within a level, findings from the journey in move order, then from the look-around in move order. One you added goes by the move whose screen shows it, or last in its level when no move does. A finding's number is its line in the file. That number is for this run's reports and screenshots only. It is not an id, and the same problem will have another number in the next run.

On a re-run, go through the earlier run's findings that this walker did not log, and those its comparison lists as not seen that time, before comparing:

1. Read the walker's `moves.jsonl` and screenshots. A walker often writes a problem into a move's `result` and logs no finding for it. Where a move or a screenshot shows the earlier finding, add it to this run with `addedBy: author` and the move as its evidence.
2. For those still unaccounted for, on screens whose source has not changed, open the screen yourself and look. If the problem is there, add it with `addedBy: author` and your own screenshot as evidence.

Without these two steps the comparison reports as gone a problem that is still in the app, and the list of things to fix is short by that much.

## Comparing two runs

Compare only runs with the same `walk`. Call the earlier one A and the later one B.

**1. Outcome.** State A's and B's outcome. A change from anything to `Done` is the headline. A change away from `Done` is a regression and goes first.

**2. Counts.** For moves, off-path turns, dead ends, screens and required fields, give A, B and the difference. If the intended path changed between runs, say so: the off-path numbers are then not comparable.

**3. Findings.** Match A's findings to B's, as above, then sort each into one list:

| Status | Rule |
| --- | --- |
| Fixed | In A, not in B, B's `moves.jsonl` shows the route was visited, and the source on that screen changed between the two commits |
| Not re-checked | In A, not in B, and B did not visit the route |
| Still present | In both, counting findings the author carried forward into B |
| Severity changed | In both, with a different severity. Give both |
| New | In B only, on a screen whose source changed |
| Not seen this time | In A only, Minor or Polish, with no change to that screen's source, and you could not look for yourself. Probably still in the app; say so |
| First seen this time | In B only, Minor or Polish, with no change to that screen's source. Not new: A's walker did not notice it |

The last two together are the findings "seen in some runs only".

Before calling a finding New, look in the runs before A as well. A problem can be missed in one run and seen again in the next.

**4. Walker variation.** Two walkers do not notice exactly the same things, and do not give up at the same moment. That is what the last two lists are for: without them, a comparison of two runs of an unchanged app reports fixes and regressions that never happened. Counts can also differ by a move or two with no change to the app; do not report that as better or worse unless the source on that path changed.

Blockers and Majors are never filed as variation. If one is in A and missing from B with no source change, go and look at that screen yourself before writing anything.

Write the result to `runs/<B>/compare-<A>.md`: first the result in one sentence, then one sentence on what this comparison can be trusted on, then the outcome, the counts table, then the lists. Name each finding by its title. A finding of B's walker that you dropped in the author pass is not in B; if A had it, say under which list you put it and why.

The one-sentence result goes at the top of both reports: "Same result as the walk of 8 December; none of its 12 problems has been fixed." Give the earlier walk a date the reader knows, not only its run id.

Read the summary against the table before you finish. A summary that says "the same counts" above a table in which Minor went from 5 to 8 is wrong, and a reader who catches it stops trusting the rest. If a count moved, the summary says which and why.
