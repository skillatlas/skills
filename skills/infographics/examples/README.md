# Worked examples

Three jobs that were run with this skill, with what went in and what came out. Open the images. Reading about a wireframe is not the same as seeing one beside its render.

The images are reduced copies, 1400 to 2100 px wide, to keep the skill small. The real renders were 2K. Do not use these files as inputs to a new job, and do not judge small-text sharpness from them.

Everything here is for one made-up product, two knots or one circuit. Copy the approach, not the content.

## What these cost (illustrative)

These figures are illustrative. The token counts were recorded by running each example's prompt again with its inputs (for `structure/` renders 1 and 2, a prompt of the same length with the same number of images), and are priced at the rates below. Prices change, and the text and thinking tokens vary from run to run by a few hundred, so treat them as a guide to scale and check the current rates before quoting a job.

Rates used, for Nano Banana 3 (`google/gemini-nano-banana-3`) on OpenRouter:

| Tokens | Price per million |
| --- | --- |
| Input: the prompt and the input images | $1.50 |
| Output, text and thinking | $7.50 |
| Output, image | $30.00 |

One 2K image came back as 1,680 image tokens at every aspect ratio used here, which is $0.050. That is about three quarters or more of every render below. Input images cost about 1,000 tokens each, a sixth of a cent.

| Render | Input tokens | Text and thinking tokens | Image tokens | Cost |
| --- | --- | --- | --- | --- |
| `wireframe/`: one wireframe in, 2K out | 2,122 | 1,134 | 1,680 | $0.062 |
| `look/`: either render, one wireframe in | 2,238 | 1,194 | 1,680 | $0.063 |
| `structure/` render 1: prompt only | 260 | 500 | 1,680 | $0.055 |
| `structure/` render 2: two images in | 3,762 | 900 | 1,680 | $0.063 |
| `structure/` render 3: three images in | 5,518 | 1,324 | 1,680 | $0.069 |
| `structure/loose-look/` render 2: look image and schematic with notes in, 1,900-word prompt | 4,429 | 945 | 1,680 | $0.064 |

What each job came to:

| Job | Renders | Cost |
| --- | --- | --- |
| `wireframe/`, the one render shown | 1 | $0.06 |
| `look/`, both renders | 2 | $0.13 |
| `structure/`, one pass through the three renders | 3 | $0.19 |
| `structure/`, as it was run: render 1 once, renders 2 and 3 three times each, best kept | 7 | $0.45 |
| `structure/loose-look/`, one pass: look image, drawing, guide | 3 | $0.19 |
| `structure/circuit/`, one pass: look image, drawing, guide | 3 | $0.18 |
| `structure/bowline/`, as it was run: one look image, two drawings, four guides, two repairs | 9 | $0.57 |

`--effort high` cost between $0.11 and $0.23 a render in testing. The extra is thinking: two runs recorded 18,278 and 22,806 text and thinking tokens where the same job at normal effort used about 900. Fixes by edit and reruns are extra renders at about the same price each. `scripts/generate.mjs` prints the token counts and the cost the provider reports after every call, so a job's real cost is the sum of those lines.

## `wireframe/`: the default route

An Amazon gallery image for a made-up ceramic coffee dripper. One generation.

| File | What it is |
| --- | --- |
| `copy-deck.md` | The copy deck: every string, with its role, and the chart data |
| `comp.svg` | The comp, written from the copy deck. It embeds `product.png` and loads its typeface from the web |
| `product.png` | The product cut-out the comp embeds |
| `wire.png` | **Input.** The comp rasterised in theme `wire`. This is the only image the model was sent |
| `prompt.md` | **Input.** The wireframe prompt (prompt 1 in `references/prompts.md`) |
| `render.jpg` | **Output.** The finished graphic |

Compare `wire.png` with `render.jpg`. Every string, the product, the bar lengths and the positions are unchanged. The model added colour, the three icons in the crossed circles, and the shadows. That is the whole division of labour.

## `look/`: changing the look without changing the layout

The same `wireframe/wire.png`, sent twice with different prompts.

| File | What it is |
| --- | --- |
| `prompt-style-words-only.md` | Asks for a hand-made, organic look in the style section only |
| `render-style-words-only.jpg` | **Output.** Icons and bars became painterly. The panel and the pills stayed as drawn: a rounded rectangle and three pills |
| `prompt-shapes-released.md` | Says the wireframe fixes position and size, not shape, and names each shape to redraw |
| `render-shapes-released.jpg` | **Output.** The panel is torn paper and the pills are brush strokes. Text, product, bar lengths and positions are unchanged |

See "Changing the look without changing the layout" in `references/prompts.md`.

## `structure/`: a drawing whose structure must be right

A five-step guide to tying a sheet bend. Three renders, described in `references/structure.md`. The files at this level are the schematics, the sequence prompt, and renders 1 and 2 of the alternative route, which starts from a draft knot. `loose-look/` below has renders 1 and 2 of the default route.

| File | What it is |
| --- | --- |
| `schematic-loose.svg`, `.png` | The loose knot as two lines, with a gap where a line passes under. Drawn by hand in SVG. This is where the knot is made correct |
| `schematic-tight.svg`, `.png` | The tightened knot as two bands |
| `1-draft.md` | **Render 1 input.** A plain prompt, no image |
| `1-draft.jpg` | **Render 1 output.** Looks right, lies naturally, and is not a sheet bend |
| `2-correct.md` | **Render 2 input**, with `1-draft.jpg` then `schematic-loose.png` |
| `2-drawing.jpg` | **Render 2 output.** The draft's rope and curves with the schematic's crossings. Traced: seven of seven correct |
| `3-sequence.md` | **Render 3 input**, with `2-drawing.jpg`, `schematic-loose.png`, then `schematic-tight.png` |
| `3-guide.jpg` | **Render 3 output.** The guide |
| `faults.jpg` | Six things that went wrong on the way, labelled A to F |

Look at `schematic-loose.png`, `1-draft.jpg` and `2-drawing.jpg` in that order. The first is correct and stiff, the second is natural and wrong, and the third takes the right half of each.

What `faults.jpg` shows:

- **A.** The knot described in words, with no image. A different knot.
- **B.** The schematic with no draft. Correct, and it lies as stiffly as the schematic does.
- **C.** A look image of a different subject, a loose tangle of rope. Its loops came through into the result.
- **D.** The whole guide asked for in one render. Steps 1 to 3 are fine and step 4, the finished knot, is tangled.
- **E.** One crossing flipped in a render 2 result: on the left the end passes under the blue rope where it should pass over, as on the right. This is only visible at full size, which is why each crossing is traced.
- **F.** In step 5 the thin rope is drawn twisted, where it is braided in every other step.

### `structure/loose-look/`: the default route, a look image and a schematic with notes

The same job by the route `references/structure.md` recommends: a look image with no knot in it, the schematic with notes written on it, and a long firm prompt. It cannot pass on a wrong knot, and every crossing came back right in 11 of 11.

| File | What it is |
| --- | --- |
| `1-look.md`, `1-look.jpg` | **Render 1.** The prompt and the look image: rope colour, texture and the way it curves, nothing else |
| `schematic-notes.svg`, `.png` | `../schematic-loose.svg` with a heading that says what it is for, six short handwritten notes about how each part should lie, and one marking the crossing that went wrong most often |
| `2-correct-notes.md` | **Render 2 input**, sent with `1-look.jpg` then `schematic-notes.png`. What each image is for, the route in words, the shape, a rule that two square corners become one 180° loop, the named mistakes, and a one-sentence read-back of the crossings. About 1,900 words |
| `2-drawing-notes.jpg` | **Render 2 output.** Correct. Loops rounder and leaning, long parts curved. Arranged as the schematic is |
| `schematic-notes-bowed.svg`, `.png` | The same with one path changed: the left side of the red loop is drawn as a curve, because that side came back straight every time while it was drawn straight |
| `2-drawing-notes-bowed.jpg` | **Render 2 output** from the bowed schematic and the same prompt. Correct, and the left side is curved. 3 of 4 were correct. The fourth had an extra length of red rope beside the knot |
| `3-guide.jpg` | **Render 3 output**, from `../3-sequence.md` with the render 2 drawing, `../schematic-loose.png` and `../schematic-tight.png`. The final step was checked at reduced size only |

Three earlier results are kept for comparison:

| File | What it is |
| --- | --- |
| `2-drawing-calm-wording.jpg` | The plain schematic and the ordinary shape wording. Correct, and it traces the schematic |
| `2-correct-firm.md`, `2-drawing.jpg` | The plain schematic and a much firmer shape section, with no notes. Correct, long parts wander, loops rounder |

Compare `2-drawing-notes.jpg` with `../2-drawing.jpg`. The draft route gives the looser lie and was right in 20 of 23. This route was right every time and keeps the schematic's arrangement.

### `structure/curved/`: a schematic drawn the way the rope should lie

The arrangement of the result is the arrangement of the schematic, so this one is drawn in smooth curves. Each rope is one path of cubic segments, and each gap is cut by drawing the over strand again inside a clip circle, so no crossing point had to be calculated.

| File | What it is |
| --- | --- |
| `schematic-curved.svg`, `.png` | The sheet bend drawn loosely by hand. Same crossings as `../schematic-loose.svg` |
| `2-follow.md` | **Render 2 input**, sent with `../loose-look/1-look.jpg` then `schematic-curved.png`. Asks for the rope to follow the way the schematic lies. The four test runs also carried a three-check list at the end, since removed |
| `2-drawing.jpg` | **Render 2 output.** Correct in 4 of 4, and it lies as drawn |

### `structure/circuit/`: the same route on a second subject

A school bench circuit: a battery pack, two bulbs, a knife switch and five crocodile-clip leads. It was run to check that the route is not particular to rope. `references/structure.md` has the counts under "A second subject".

| File | What it is |
| --- | --- |
| `1-look.md`, `1-look.jpg` | **Render 1.** The parts and the five leads lying loose, nothing connected. Its switch is open, which the drawings then copied until the schematic showed it closed |
| `schematic-notes.svg`, `.png` | Grey outlines for the parts, a dot for each terminal, five coloured lines for the leads, gaps at the two crossings. Notes say what the drawing is for, how each lead should lie, which lead is on top at each crossing, which terminals carry two clips, and that the switch is closed |
| `2-drawing.md` | **Render 2 input**, sent with `1-look.jpg` then `schematic-notes.png`. About 1,600 words |
| `2-drawing.jpg` | **Render 2 output.** Every clip, both crossings and the switch are right. Three of four from this schematic were |
| `2-drawing-words-only.jpg` | The same prompt with no schematic. Every clip is on the right terminal and both crossings are right. The parts have moved and the switch is open |
| `schematic-curved.svg`, `.png`, `2-drawing-curved.md`, `2-drawing-curved.jpg` | The leads drawn as curves, and a result. The leads lie as drawn |
| `schematic-plain.svg`, `.png` | The schematic without notes, for render 3 |
| `repair-switch.md` | A repair prompt, sent with one drawing whose switch was open. It came back closed in 8 of 8 with nothing else changed |
| `3-sequence.md`, `3-guide.jpg` | **Render 3.** Five panels, one lead or two added in each, sent with a traced drawing then `schematic-plain.png` |

### `structure/bowline/`: a third subject, made from a one-line request

A five-step guide to tying a bowline: one rope that crosses itself seven times. An agent made it by following `references/structure.md`, given only "Make an infographic that shows how to tie a bowline". Nothing in these examples covered the knot before. It took nine renders and $0.57. `references/structure.md` has the account under "A third subject".

| File | What it is |
| --- | --- |
| `schematic.py` | The script the agent wrote to draw the schematics: the rope as one path, every crossing found by the script, the part on top taken from a table. The other schematics in `examples/` were written by hand; this shows the other way |
| `schematic-notes.svg`, `.png` | The loose knot with notes, for render 2 |
| `2-drawing.md`, `2-drawing.jpg` | **Render 2.** Sent with a look image of loose rope, then `schematic-notes.png`. All seven crossings right |
| `schematic-loose.svg`, `.png`, `schematic-tight.svg`, `.png` | The loose knot without notes and the knot pulled tight, for render 3 |
| `schematic-step3.svg`, `.png` | The knot stopped at step 3, where the end has gone round the standing part and not yet come back down |
| `3-guide-step-3-wrong.jpg` | A guide made without the step schematic. Step 3 is the wrong way round: the end passes in front of the standing part first, then behind. Step 4 looks right at reduced size |
| `3-sequence.md` | **Render 3 input**, sent with `2-drawing.jpg`, `schematic-loose.png`, `schematic-tight.png`, then `schematic-step3.png` |
| `repair-step.md` | A repair prompt for the one fault left: in step 3 the end ran on too far and crossed itself |
| `3-guide.jpg` | The guide after that repair and one more to remove an added arrow. Steps 1 to 4 traced and right. Step 5 hides some crossings and was not fully verified |

