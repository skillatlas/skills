# Severity and kinds

## Severity

Four levels. They map onto the P0 to P3 scale many teams already use.

| Level | P | Meaning | Examples |
| --- | --- | --- | --- |
| Blocker | P0 | The person cannot finish the job, or the app tells them it worked when it did not | An invite link lands on "Invite unavailable". "Saved" appears and the record is unchanged after a reload |
| Major | P1 | They would give up, contact support, or end up with something they did not ask for without knowing | Money shown in millionths of a unit. A required field asks for something the persona has no way to know |
| Minor | P2 | A workaround exists and they would find it | An action needs an id typed in when a picker would do. The page must be reloaded to show a new item |
| Polish | P3 | No real cost | Section headers laid out differently on two screens |

Rules for choosing:

- **The tiebreak is "would they contact support?"** Yes means Major or above. No means Minor or below.
- **Judge for the persona who walked.** A trade term on a shared screen can be Major for a newcomer and no finding at all for a specialist. Do not average.
- **Position matters.** The same friction is worse early. A confusing label on step 2 of sign-up loses more people than the same label in settings; when torn, rank the earlier one higher.
- **An easy way round does not make it Minor if they would not know to take it.** A default that does the wrong thing, one click from the right thing, is Major when nothing tells the person which they got.
- **A False success is always a Blocker.** It is worse than an error, because the person leaves believing the job is done.
- **Several personas, one finding.** It keeps the highest level any of them gave it.
- **Do not inflate.** A report where everything is Major tells the reader nothing. If more than a third of the findings are Major or above, re-read them against the tiebreak.

## Kinds

Every finding has exactly one kind from this list. The list is fixed so that two walkers file the same problem the same way, which is what lets a later run be matched against this one. Never write a new kind.

Read the list from the top and take the **first** kind that applies.

| # | Kind | The finding is that… |
| --- | --- | --- |
| 1 | `false-success` | The app said it worked and it had not |
| 2 | `dead-end` | There is no way forward: nothing to press, a broken link, a loop, or the job cannot be finished on this surface |
| 3 | `error` | The person sees an error: an error message, an error page, a crash, a broken screen |
| 4 | `no-feedback` | An action gives no visible result, or the result does not say what changed |
| 5 | `cant-find` | The next step, or the feature, is not where the persona looks |
| 6 | `wrong-words` | A word the persona would not know, an internal name, or text that misleads |
| 7 | `unreadable-value` | A value is shown raw: an internal id, an unconverted unit, an unformatted date |
| 8 | `form-friction` | A field is required without need, its format is not stated, or validation does not say how to fix the input |
| 9 | `empty-state` | A screen with nothing in it gives no next step |
| 10 | `inconsistent` | It differs from neighbouring screens in pattern or wording |
| 11 | `layout-broken` | Content is clipped, overlapping, or scrolls sideways, at any width |
| 12 | `dark-mode` | It is wrong only in dark mode |
| 13 | `keyboard` | Focus is invisible or out of order, or the action cannot be done without a mouse |
| 14 | `slow` | Slow enough that the persona would wonder whether it worked |
| 15 | `polish` | Visual roughness with no real cost |

Worked choices:

- A "Save" button does nothing and the console shows a 500. Kind `no-feedback` (4). The person saw nothing, so it is not `error`; the 500 goes in `evidence`. Had the page said "Something went wrong", it would be `error` (3).
- Kinds are judged by what the person can see. Console lines and failed requests are evidence for a finding, never its kind.
- The walker cannot find where to invite a teammate because the link is labelled "Seats". Kind `cant-find` (5). The label is why, and belongs in `observed`.
- A table at 375 px scrolls sideways and its dark-mode header is white. Two findings: `layout-broken` and `dark-mode`. Different kinds are different problems.
- A footer has no margin at 375 px. Kind `polish` (15). `layout-broken` is only for content that is cut off, overlapping or scrolling sideways; missing margins, uneven spacing and misalignment are `polish`.

## Checks that are not kinds

"375 px", "keyboard" and "console" are checks, not kinds. A problem found at 375 px is usually `layout-broken`; record the width in the finding's `viewport` field, not in its kind.

## What is not a finding

- Advice that could be written without opening the app ("consider adding onboarding").
- Taste, with no cost to this persona ("the blue feels cold").
- A missing feature the journey does not need.
- Something the persona would not notice and that blocks nothing.

Log these nowhere. If the user asked for design critique as well, that is a different job from this walk.
