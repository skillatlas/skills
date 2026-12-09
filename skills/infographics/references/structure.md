# Illustrations whose structure has to be right

Read this when the picture shows how something is put together and getting it wrong makes the picture useless: a knot, lacing, a weave or braid, a stitch, a belt or cable route, a fold, a hose or wiring run. What passes over, under or through what is the content. The reader will copy it.

The image model draws these things beautifully and wrongly. Asked for a sheet bend, Nano Banana 3 returned a different knot every time. A whole guide asked for in one prompt has the same fault, and edits do not mend it. A comp fixes that, but a comp drawn as straight lines comes back as straight lines, and nothing made of rope, thread or cable lies that way.

The route that proved reliable gives the model three things: a look image for the material, a schematic for the structure with notes written on it saying what it is for, and a long, firm prompt. Every crossing came back right in 11 of 11. The drawing lies in the schematic's arrangement, with the material's own roundness, so draw the schematic the way the thing should lie. An alternative takes the shape from a rough draft the model makes of the same subject: a more natural lie, and right in 20 of 23. Either way a step-by-step guide is three renders, about $0.19 in all.

## What was found

Tested on Nano Banana 3 with a sheet bend, which has seven crossings. "Correct" means every crossing traced with the right strand on top: at full size for the rows down to the draft with the firmer shape section, and on crops at about two thirds of full size for the rows after it, apart from the last two.

| What the model was given | Shape | Structure |
| --- | --- | --- |
| Words only: the path in prose, an ASCII diagram, a crossing table, or all three | Natural | Wrong in 7 of 7, high effort included |
| The schematic, told to follow it | Squared, as drawn | Correct |
| The schematic, told to be inspired by it | Natural | Wrong in 6 of 6 |
| The schematic and a long, precise prompt asking for natural curves | Squared in 4 of 4 | Not the problem |
| A rough draft of the same subject, the schematic, and a short calm prompt | Natural | Wrong in 3 of 3; right at `--effort high` |
| A rough draft of the same subject, the schematic, and a prompt written as below | Natural | Correct in 20 of 23 |
| A picture of something else in the right style, the schematic, same prompt | Natural | Wrong in 4 of 4: its own shapes carried over |
| The same ropes lying loose with no crossings, the schematic, same prompt | As the schematic in 6 of 8, a little looser in 2 | Correct in 8 of 8 |
| Loose ropes in waves, the schematic, and a much firmer shape section | Long parts wander in 9 of 10. Knot itself looser in 5, as the schematic in 4 | Correct in 9 of 10 (4 traced, 5 judged at reduced size), 1 tangled |
| Loose ropes arranged as a hairpin and a curl, the schematic, firmer shape section | Looser | Correct in 2 of 4. In the other 2 the look image's rope was copied in as a third rope |
| The schematic alone, firmer shape section | Natural | Wrong in 4 of 4 |
| A rough draft of the same subject, the schematic, firmer shape section | Natural | Correct in 3 of 4, no better than the ordinary wording |
| Loose ropes in waves, the schematic, firmer shape section, and a rule that two square corners become one 180° loop | Loops rounder. Knot itself as the schematic in 2 of 3 | Correct in 2 of 3. The one that lay loosely was the wrong one |
| The same content laid out as Markdown, as YAML, or in XML tags, with fail conditions and acceptance criteria | Knot as the schematic in 9 of 9. Long parts and ends wandered more | Not traced. A rope with three ends in 2 of 3 with XML tags |
| The same, with a correct but stiff drawing added as "do not draw this", or sent as an edit: "the same knot, shaken loose" | As the schematic in 6 of 6 | Not traced |
| Shape notes handwritten on the schematic, firmer shape section | Loops rounder and leaning, long parts gently curved, in 7 of 7 | Correct in 7 of 7 |
| The 180° rule, or the notes on the schematic, at `--effort high` | Loops larger and rounder | Correct in 5 of 7, against 6 of 7 at normal effort |
| The schematic redrawn with only straight lines and sharp corners, square to the page, firmer shape section | As the schematic in 2 of 3 | Correct in 2 of 3. The one that lay loosely was the wrong one |
| The same with every line at a slant, with and without the verification procedure below | Looser in 2 of 6 | Correct in 2 of 6. An extra loop or end in 2, crossings flipped in 2 |
| A seven-check verification procedure written into the prompt: ruler, turns, parallels, overlay, ends, crossings, the last crossing again | Looser in 1 of 3 | Correct in 3 of 3 at normal effort. At `--effort high`, 1 of 2, and the loose one was wrong |
| Look image, schematic with notes, firm prompt, with the verification procedure added | Loops rounder and uneven, ends leaning, long parts curved. Arrangement as the schematic | Correct in 4 of 4. It was 7 of 7 without the procedure, so no gain was shown and the default route leaves it out |
| The same without the procedure, schematic with every corner cut at 45° | Arrangement as the schematic. Its long straight side stayed straight | Correct in 4 of 4 |
| The same, the 90° schematic and the 45° one together, "keep what they share" | As the schematic in 4 of 6. Loose in 2 | Correct in 4 of 6. Both loose ones were wrong |
| The same, one schematic, with only the left side of the red loop drawn bowed: in 45° lines, or as a curve | That side came back curved in every correct one. The rest as before | Correct in 6 of 8, 3 of 4 each way. The other two added a length of red rope beside the knot |
| A draft of the subject, schematic with notes, and the verification procedure | The correct ones lay as the schematic, not as the draft | Correct in 4 of 6. The draft's own wrong knot survived in 2 |
| The schematic drawn by hand in smooth curves, look image, told to follow the way it lies | As drawn | Correct in 4 of 4 |
| The squared schematic and the hand-curved one together, "copy neither shape, keep what they share" | Close to the curved one in 3 of 3, not a third arrangement | Correct in 3 of 3 |
| The schematic with every corner cut at 45°, firmer shape section | Loose and natural in 2 of 3 | Correct in 2 of 3. One of the two loose ones had the last crossing wrong |
| The squared schematic in isometric projection | Tangled | Wrong in 3 of 3 |
| The model asked to redraw the schematic loosely as a line diagram, to use as the schematic | Barely changed in 3 of 3 | Not traced |
| A whole step-by-step sequence in one render, from schematics with or without a draft | Natural | Final step wrong in 15 of 15, high effort included |
| A correct single drawing, the schematic, and "these steps are this drawing stopped earlier" | Natural | Final step correct in 16 of 16. Earlier steps looked right at smaller size |
| The same, starting from a drawing made by the default route | As that drawing | Final step looked correct in 2 of 2, at reduced size |

What follows from it:

- **The model copies structure by sight, from a drawing.** It does not build it from a description, in any notation.
- **A reference image fixes shape as well as structure.** Wording separates the two only part of the way. To get a different shape, give a second image that already has that shape.
- **Firmer wording about shape is a dial, and it turns structure down as it turns shape up.** A shape section that called the schematic a wiring diagram, asked for every run as one free-flowing Bézier curve with no straight segment anywhere, and let the crossings slide along the ropes, made the long parts wander and rounded the loops. The knot itself still followed the schematic about half the time. Pushed to the limit, with no look image, the rope lay beautifully and the knot was wrong every time.
- **The arrangement comes from the schematic, so draw the schematic the way the thing should lie.** The model copies the shape of the schematic whatever the words say. A schematic drawn in smooth curves was copied as faithfully as a squared one, crossings included. Wording changes how the material is drawn along that arrangement: round, uneven, leaning.
- **When wording alone made the model lay the rope its own way, it lost crossings.** Across the 180° rule, straight-line and 45° schematics, the verification procedure and high effort, eleven renders left the schematic's layout, and nine of them had a crossing wrong, most often the last one the moving end makes. The model keeps a crossing by copying where it is drawn.
- **Words on the schematic did more than the same words in the prompt.** Short handwritten notes beside each part ("one floppy 180° loop, not two corners", "fat lopsided teardrop, not a neat U") rounded and tilted the loops in every run and cost nothing in correctness. The knot was still recognisably the schematic.
- **How the prompt is laid out changed nothing useful.** Markdown headings, a YAML specification, XML tags, a list of automatic fails and an acceptance checklist all carried the same content, and the knot followed the schematic in every one.
- **A second image for shape has to be the same subject.** The model's own plain-prompt attempt is ideal: right proportions, right look, natural shape, wrong structure. The job then becomes "correct this drawing", which it does well.
- **A look image without the subject gives colour and texture, not shape.** Two loose ropes in gentle waves, with no crossings, carried the rope's look across and every crossing came back right. But there was no knot in it to borrow a shape from, so the knot took the schematic's shape. It is the first image of the default route: `examples/structure/loose-look/`. Keep such a look image plain. One arranged like the parts of the knot was copied into the picture as extra rope.
- **One thing at a time.** It can correct one drawing against a schematic. It cannot do that and lay out a sequence in the same render.

## The three renders

The default:

| Render | Inputs | Output | Cost in testing |
| --- | --- | --- | --- |
| 1. Look | A plain prompt. No images | The material lying loose, with none of the subject's structure in it | about $0.06 |
| 2. Drawing | The look image, then the schematic with notes | One correct drawing in the look image's material and the schematic's arrangement | about $0.06 |
| 3. Sequence | The correct drawing, then the schematic, then a schematic of any end state that looks different, and of any step that stops partway round a turn | The step-by-step guide | about $0.07 |

The alternative changes renders 1 and 2:

| Render | Inputs | Output | Cost in testing |
| --- | --- | --- | --- |
| 1. Draft | A plain prompt. No images | A good-looking drawing of the subject, structurally wrong | about $0.05 |
| 2. Correct | The draft, then the schematic | One correct drawing in the draft's look and shape | about $0.06 |

All at 2K with `--effort` unset. Each took 12 to 35 seconds. Stop after render 2 when only the single drawing is needed.

| Use the default when | Use the draft when |
| --- | --- |
| Every run should come back correct: 11 of 11 in testing | 20 of 23 is acceptable and every result will be traced |
| The look has to come from a look image, a brand style or an earlier graphic | The model's own drawing of the subject is the look you want |
| A tidy arrangement suits the job, as it does in most how-to drawings, or you can draw the schematic the way the thing should lie | The lie should be the model's own, and a plain prompt draws something close to the subject |

Check render 2 before making render 3. A fault in it is copied into every step.

The whole sheet bend job is in `examples/structure/`, with a circuit and a bowline beside it. `examples/README.md` lists the files. Before starting, open `schematic-loose.png`, `loose-look/1-look.jpg`, `loose-look/schematic-notes.png`, `loose-look/2-drawing-notes.jpg` and `3-guide.jpg` in that order, then `1-draft.jpg` and `2-drawing.jpg` for the alternative, then `faults.jpg`. Then copy the schematics and prompts and rewrite them for the subject.

## Code of your own

Nothing on this page needs code beyond the skill's own scripts. The sheet bend and circuit schematics in `examples/structure/` were written by hand as SVG, and they are the ones behind the counts on this page. The route works in a session that can only write files and run those scripts.

Where you can run code, use it wherever it makes a step surer or quicker:

- **The schematic.** A short script can hold each strand as a path, find every place two paths cross, and cut the gap from a table saying which part is on top. No crossing is missed, and the schematic of an earlier step is the same path stopped sooner. `examples/structure/bowline/schematic.py` does this in 216 lines.
- **The checks.** Cropping and enlarging every crossing of every candidate is a loop.
- **A panel that will not come right.** A correct single drawing can be pasted into its place in a guide. See "Render 3".
- **The whole page.** See "When you can draw the shape yourself".

A script does not make the structure right. The table of which part is on top is still yours to write. Open the rasterised schematic and walk it against the written route, exactly as for one drawn by hand.

## Draw the schematic

The schematic is where the structure is made right. It is an SVG file, written by hand or by a script, and it is checked before anything is rendered.

- First write the route in words: each strand from one end to the other, what it meets, and whether it passes over or under each time. Draw from that list. It goes into the prompt, and it is the checklist for every render.
- One stroke per strand, each in its own colour. Name the colours in the prompt.
- Where two strokes cross, the one on top is unbroken and the one underneath has a gap. Draw the under strand first, then for each crossing a short piece of the over strand on top, with a wider white stroke beneath that piece to cut the gap. See `examples/structure/schematic-loose.svg`.
- Straight runs and square corners are fine. They are easier to get right. With a draft the shape is not taken from here. Round the corners a little and keep the lines square to the page: a version with sharp corners and every line at a slant came back correct in 2 of 6.
- No labels and no numbers. Numbering the crossings and referring to them from the prompt changed nothing.
- Draw a second schematic for any state that looks different from the first, such as the knot pulled tight. Use bands at about the real proportions so the arrangement reads as compact. See `examples/structure/schematic-tight.svg`. From a description alone the tight knot was right in 1 of 4; from this schematic, in about 6 of 8.
- For a sequence, draw one more schematic for any step that stops partway round a turn: the same path, ended where that step ends. See "Render 3".

Rasterise with `scripts/rasterize.mjs` as for any comp. Then open the PNG and walk each strand against the written route, crossing by crossing.

## Renders 1 and 2, the default: a look image and a schematic with notes

Three things go to the model in render 2, and each has one job.

**The look image** is render 1: the material lying loose, with none of the subject's structure in it. For the sheet bend, two lengths of rope in gentle waves that never cross: `examples/structure/loose-look/1-look.md`. Keep it plain. One arranged like the parts of the knot was copied into the picture as extra rope. If it comes back with the material crossing itself, crop it to a stretch that does not. Without a look image the rope came back thin, at about the weight of the schematic's line.

**The schematic** carries notes, written on it in grey with dashed pointers, well clear of the lines: `examples/structure/loose-look/schematic-notes.svg`.

- A heading that says what the drawing is for and what it is not: "CROSSINGS DIAGRAM. NOT THE SHAPE."
- A few words beside each part saying how that part should lie: "one floppy 180° loop, not two corners", "fat lopsided teardrop, not a neat U", "wanders off in a slow curve".
- One note on the crossing that is most often drawn wrong, saying which strand is on top there.
- Any state that matters, drawn and named: a switch drawn closed with "switch CLOSED" beside it. A state given only in the prompt was ignored more often than not.

The same words in the prompt alone did less. Say in the prompt that the notes are instructions and must not be reproduced; no render reproduced them.

**The prompt** is long and firm: `examples/structure/loose-look/2-correct-notes.md`, about 1,900 words. It has the six parts listed under "Render 2 with a draft" below, with the look image in place of the draft, and two additions:

- A turn rule: wherever the schematic turns a line back on itself with two square corners, one sweeping 180° loop, with each such turn named.
- A paragraph on the crossing most often drawn wrong, said twice in different words.

What to expect: the material is drawn round and uneven, loops lean, long runs curve, and the arrangement is the schematic's. Pushing the wording further to break the arrangement cost crossings. The arrangement is changed in the drawing.

### Draw the schematic the way it should lie

The model copies a line drawn as a curve as faithfully as a straight one, crossings included. So where the squared arrangement is not what the job wants, draw the lie you want.

**Bow only the part that should be curved.** The rest of the schematic can stay squared. In the sheet bend the long left side of the red loop came back straight every time, because it is one long vertical line in the schematic, and cutting its corners at 45° did not change that. Drawn bowed, it came back curved in every correct render: 6 of 8 correct, and the other two had an extra length of rope beside the knot, which is seen at a glance. Two ways to draw it, equally good in testing:

- As a curve: replace the straight run and its corners with one or two cubic segments. `examples/structure/loose-look/schematic-notes-bowed.svg` changes one path and nothing else. Lines drawn afterwards with a white casing still cut their gaps wherever the curve now crosses them.
- In straight lines: a 45° line out, a short run, a 45° line back.

**Or redraw the whole schematic loosely**, as in `examples/structure/curved/`:

- Write each strand as one path of smooth cubic segments. After the first `C`, each `S x2 y2 x y` continues without a corner, so a strand is a list of the points it passes through with one control point each.
- Cut the gaps without working out any geometry. For each crossing, draw the segment of the over strand again inside a `<clipPath>` circle centred near the crossing: a wider white stroke, then the coloured stroke. Read the centre off the rasterised drawing. See `examples/structure/curved/schematic-curved.svg`.
- In the prompt, describe the schematic as a loose drawing of the subject and ask for the material to follow the way it lies: `examples/structure/curved/2-follow.md`.
- Cutting every corner at 45° does not curve the long runs between the corners. Sending a 90° and a 45° schematic together was worse than either alone: 4 of 6. An isometric projection tangled every time.

## Render 1 with a draft

A short prompt describing the subject, the materials, the style and how it should lie. No image, and no attempt to explain the structure. `examples/structure/1-draft.md` is the one used for the sheet bend.

- State the overall arrangement the schematic uses: which strand comes in from which edge, which way the open end faces. The correction keeps what the draft has, so a draft facing the other way gives a correction that fights it.
- Ask for the look and the lie of the material at length: soft continuous curves, uneven loops, nothing straight, background visible between strands.
- No title and no text. They are added in render 3.

The draft does not need checking for correctness. It needs to look the way the final should look.

## Render 2 with a draft: the correction

Pass the draft first and the schematic second. The prompt is long and specific. `examples/structure/2-correct.md` is about 1,300 words and that length earned its keep: the same content in 150 calm words was wrong in 3 of 3.

It must contain, in this order:

1. **What each image is for, and what not to take from it.** The draft: take the look and the way the material lies; its structure is wrong, take nothing of that. The schematic: take which strand crosses which and which is on top; its straight lines and corners are not how the material lies, take nothing of its shape.
2. **How to read the schematic.** Which colour is which strand, and that the unbroken line is on top.
3. **The route of each strand in words**, from the walk you wrote down, with every crossing named where it happens.
4. **The shape you want**, described part by part, and a sentence letting go of the schematic: crossings that are lined up in it need not stay lined up, as long as each still joins the same two strands with the same one on top.
5. **The easy mistakes, named.** Use the ones the draft made, and the nearest wrong thing the subject can be confused with. For the sheet bend: a strand with three ends, a strand that goes under and never comes out, the reef knot.
6. **A read-back.** "Trace the red rope from the right edge to its end and say the crossings: under, over, over, under…  If the drawing does not read that way, correct it." One sentence is enough. A longer procedure of seven numbered checks, each with a fail condition, showed no gain over it (7 of 7 without, 4 of 4 with), so leave it out.

For the turns, one rule rounded the loops in testing: wherever the schematic turns a line back on itself with two square corners, ask for one sweeping 180° loop in their place, with no flat stretch at the top, and name each such turn. It did not free the knot from the schematic's layout by itself.

Paragraphs or capitals and bullet points made no difference to correctness. Nor did Markdown headings, a YAML specification, XML tags, a list of fail conditions or an acceptance checklist; with XML tags, two of three renders gave a rope a third end. Being unmistakable about what is wanted and what is not made all of it. Do not use loosening words such as "inspired by" or "loosely based on": they drop the structure.

## Render 3: the sequence

Pass the correct drawing first, the schematic second, and the end-state schematic third if there is one. `examples/structure/3-sequence.md` is the prompt.

- Say that the steps are one drawing shown at several moments: the last loose step is the first image itself, and each earlier step is that drawing with the pen lifted earlier, the strand following the same curve as far as it goes and then stopping.
- Describe each step: what has been added since the last one, where the moving end stops, and the crossings so far.
- Give the end-state schematic one job and one panel. Say to follow its crossings and its compact arrangement, drawn as the real material.
- Quote every string, as in any prompt in this skill. Give the layout in words: rows, which panel is larger, where headings sit, one arrow per panel.

Do not build the guide as a full wireframe comp with the steps drawn squared. The model follows the wireframe's shapes and the steps come back squared.

### A step that stops partway round a turn

In four bowline guides the last loose step was right every time, three of them judged at reduced size. The step before it, where the end has gone round the standing part and not yet come back down, was drawn the wrong way round in 3 of 4: in front first, then behind. The model has the finished drawing and has to work out the unfinished one. `examples/structure/bowline/3-guide-step-3-wrong.jpg` is one of the three.

- Trace every step at full size, not only the last.
- Draw a schematic stopped at that step and pass it as one more image. Say in the prompt that it is the reference for that panel and no other, and give the order of the crossings twice. With it the step was right in 1 of 2, against 0 of 2 without, so make four guides and expect to choose. See `schematic-step3.svg` and `3-sequence.md` in `examples/structure/bowline/`.
- Repair what is left in a guide that is otherwise right. An end drawn too long was shortened in 1 of 1: `examples/structure/bowline/repair-step.md`. The same edit added an arrow, which a second edit took out, so check again after every edit.
- If one step will not come right, make it as its own drawing from its step schematic, by the route of render 2, and put that drawing in the guide's panel. This was done once, by a script, for two panels of a sheet bend guide. An SVG that holds the guide and the drawing as two `<image>` elements, rasterised like any comp, does the same without a script; that form was not tested.

## Check the result

Looking at the whole image is not a check here either. Panel E of `examples/structure/faults.jpg` shows a flipped crossing beside the correct one; at reduced size the two drawings look the same.

- Crop each drawing to full size with `scripts/rasterize.mjs` or `inspect.mjs tiles`.
- Judge each crossing from a crop of that crossing alone, enlarged about four times. Verdicts made from the whole drawing at two thirds size were wrong on 4 of 18 circuit drawings, each a crossing of two thin leads that was in fact right.
- Take one strand and follow it from one end to the other against your written walk. At each crossing, decide which strand is unbroken. Zoom further on any crossing of a strand with itself; same-coloured crossings are the hard ones to read.
- Count the ends of every strand.
- In a sequence, trace the last loose step in full. For each earlier step, check every new crossing at full size and that nothing already made has changed. A middle step can be wrong when the last one is right.
- A compact end state hides some crossings. Check every visible one, follow the strand as far as it can be followed, and tell the user the hidden ones were not verified.

Run renders 2 and 3 three at a time and keep the one that passes. That makes the whole job seven renders and about $0.45. They are cheap, and a rerun costs the same as an edit.

**A second pair of eyes.** Give the drawings and the written walk to a fresh agent that has seen neither the schematic nor your verdict. Tell it to crop and enlarge every crossing, to report what is drawn before it says pass or fail, and to say "cannot tell" when it cannot. Two such agents per set, on 27 drawings, agreed with each other on every one. They matched the first tracing on 25, were right on the 2 where they differed, and found a lead with a clip missing that the first tracing had passed. Each took about 250,000 tokens and six minutes for 12 to 15 drawings, so use it on the candidates you mean to keep.

`examples/structure/faults.jpg` shows six of these. The letter in brackets is its panel.

| Fault | Fix |
| --- | --- |
| Natural shape, wrong structure (A) | The schematic was missing, or the prompt loosened it ("inspired by"). Send the schematic and name it as the structure |
| Right structure, squared shape (B) | The arrangement is the schematic's. Draw the schematic the way the thing should lie, or pass a draft of the subject first. Firmer wording and notes on the schematic round the loops and leave the arrangement as drawn |
| An extra strand or rope that belongs to the look image | The look image was laid out like part of the subject, or the prompt pointed at its layout. Use a plainer look image, or crop it to a plain stretch, and say its layout must not be copied |
| The draft's wrong structure survived | The prompt did not say the draft is wrong. Say so, and name its mistakes |
| Shapes from the look image appear in the result (C) | The look image was not the same subject. Make a draft of the subject itself |
| The base strand flipped or mirrored | The draft was arranged differently from the schematic. Regenerate the draft with the arrangement stated |
| One crossing flipped (E) | Thin strands: repair it, see "Repair a near miss". Thick rope: rerun. If it recurs, add that crossing to the named mistakes |
| Last step of a sequence tangled (D) | The sequence was generated without a correct single drawing as the first image. Make render 2 first |
| A step shows the finished state | Rerun. Describe where the moving end stops in that step |
| A middle step drawn the wrong way round, with the last step right | Draw a schematic stopped at that step and pass it for that panel: see "A step that stops partway round a turn" |
| Compact end state muddled | Draw a schematic of it and pass it as its own image |
| The material changes between panels, such as a braided rope drawn twisted in the end state (F) | Rerun and keep the consistent one. Seen in 2 of 3 runs of one batch, so compare every panel with the first image |
| Extra arrows or stray lines | Fix by edit, or state the number of arrows per panel |

## Repair a near miss

A drawing that is right but for one thing can be sent back on its own with one instruction, in place of rolling again. About $0.055 a try.

| What was wrong | Fixed |
| --- | --- |
| A state: the switch open, to be closed | 8 of 8 |
| A crossing of two thin leads the wrong way up | 6 of 6 |
| A crossing of thick, textured rope the wrong way up | 2 of 14 drawings, by words, by a ring round the place, or by a flat band painted over it |

In all 30 measured, the rest of the picture came back unchanged, to within the noise of saving a JPEG. So a repair cannot make things worse, and a second try is safe. Four of them were sent with a correction the drawing did not need, and came back as they went.

- Send the drawing alone. Say that it is right in every respect but one, name the place by what is near it, say what is drawn there now and what must be there, and end with a paragraph that nothing else changes. `examples/structure/circuit/repair-switch.md` is one.
- Repair states and thin strands. For a crossing of thick rope, roll again: the model keeps what it was given there.
- A ring drawn on the image to mark the place did not help and did not hurt, and was never reproduced.

## Four on one sheet, then enlarge

One render can hold four versions in a two-by-two grid, and the best panel can then be enlarged to full size. It costs less than four renders: $0.064 for the sheet and $0.057 for the enlargement, against $0.26. Tested on both subjects with the default route's inputs and one added paragraph asking for four separate attempts.

| | Circuit | Knot |
| --- | --- | --- |
| Sheets with a fully right panel | 1 of 4 | 3 of 4 |
| Panels fully right | 4 of 16, all on one sheet | 9 of 16 |
| Sheets that left the schematic's arrangement or turned a part | 3 of 4 | 1 of 4 |

- **The four panels are one attempt, not four.** On every circuit sheet all four panels had the same crossings, the same switch position and the same battery. The knot sheets varied a little more: one had one right panel and three with the last crossing wrong.
- **A sheet strays from the schematic more often** than a single render does: 4 of 8 sheets, against about 2 of 27 single renders.
- **Enlarging is faithful.** Of 18 enlargements from a panel 1,168 pixels wide to 2,336, every one kept the arrangement and every crossing checked. The 4 made from a right panel were right.
- **A correction asked for during the enlargement mostly does not take.** A switch was closed in 3 of 4. A crossing was turned over in 0 of 10: thin leads 0 of 6, rope 0 of 4, with the correction written on the draft as a numbered ring and a note underneath, or put in the prompt. The rings and notes were never reproduced.
- **Enlarge first, then repair.** The enlarged drawing with its wrong thin-lead crossing, sent back alone at full size, came back right in 2 of 2.
- **At 4K the panels are already full size**, and the sheet costs $0.125. The knot sheet had four right panels. The circuit sheet left the schematic altogether.

So four separate renders remain the default: they are four attempts. A sheet is a cheaper first look. Use it when one right drawing is enough and a second sheet is acceptable if the first is wrong throughout.

The enlargement prompt is short: the image is a small draft; redraw it at full size as finished artwork in the same frame; this is an enlargement, not a new drawing; the same things in the same places, every curve on the same path; whichever strand is on top in the draft is on top in the finished drawing; more finely drawn because it is larger; no text or marks.

## Normal or high reasoning

Leave `--effort` unset for every render on this page.

| | Normal | `--effort high` |
| --- | --- | --- |
| Text and thinking tokens | about 1,000 | 18,000 to 23,000 in the two runs recorded |
| Cost of one 2K render | about $0.06 | $0.15 to $0.23 |
| Time | 15 to 35 seconds | 90 to 200 seconds |
| Correct, with the long prompt and the squared schematic | 6 of 7 | 5 of 7 |

High effort did not make the structure more reliable once the prompt was precise. It made the loops a little larger and rounder, and one high run added a loop that is not in the knot. For the price of one high render, run three at normal and trace them.

- **Use high** when the model has to work something out that the prompt and images do not settle. A short correction prompt was wrong in 3 of 3 at normal and came out right at high: high effort stood in for a precise prompt, at three times the cost. The other case is a dense page, where many strings, a table and a chart have to be kept straight at once (see Settings in `references/prompts.md`).
- **Do not use high** to rescue a route that lacks the right image. The structure from words alone, and a whole sequence in one render, failed at high effort as often as at normal.

## When you can draw the shape yourself

If the natural path is easy to draw, do that: see "Draw the schematic the way it should lie". The model follows drawn curves exactly and you control every bend. The routes above are for subjects where drawing a convincing natural shape by hand is the hard part.

Taken to its end, this is drawing the whole page in code and asking the model only to repaint it. Three agents with no skill ended up doing that: 162 to 427 lines of Python for the parts, the strands as splines, the panels and the text. All three guides were right in every panel, for $0.11 to $0.64. The cost is the script and a flatter, more diagram-like look, since the model keeps the drawn shapes of the parts as well. It needs a session that can run code, which the routes above do not.

## A second subject: a bench circuit

The route was run again on something that is not rope: a battery pack, two bulbs, a knife switch and five crocodile-clip leads. Ten clips on eight terminals, two places where one lead crosses another, and one state, the switch closed. A circuit diagram is squared by convention and the real leads lie loose, so it is the same problem. `examples/structure/circuit/` has the files.

| Set-up | Every clip on the right terminal | Both crossings right way up | Parts placed |
| --- | --- | --- | --- |
| Look image and the firm prompt, no schematic | 3 of 3 | 2 of 3 | Differently every run |
| The default route: look image, schematic with notes, firm prompt | 4 of 4 | 4 of 4 | As drawn |
| The same with ten numbered acceptance criteria added | 4 of 4 | 3 of 4 | As drawn in 3 of 4 |
| The same, schematic with the leads drawn as curves | 4 of 4, though in 2 the black lead had no clip drawn at the battery | 4 of 4 | As drawn, and the leads lay as drawn |
| The default route with the switch drawn closed on the schematic | 4 of 4 | 3 of the 3 traced | As drawn in 3 of 4 |

The guide, render 3, read correctly in 3 of 3 at reduced size: each lead appeared in the right panel, each bulb lit in the right panel, every word as given. One final panel was traced at full size. Two of the three ignored a layout instruction, drawing boxes round the panels or putting the captions underneath.

What this adds to the knot results:

- **The route carries over.** The parts sat where the schematic put them, the leads came back loose, and a schematic drawn in curves was followed as drawn.
- **On a subject this simple, words carry most of it.** From words alone, every clip was on the right terminal in 3 of 3 and both crossings were right in 2 of 3. What words did not carry was where each part sits, which differed every run, and the switch, open in all 3. The knot is different: with seven crossings, renders that did not follow a schematic's arrangement had a crossing wrong in 9 of 11.
- **A state belongs on the schematic.** The prompt said the switch was closed. The look image showed it open, and the schematic did not show it at all: it came back open in 7 of 12. Drawn closed on the schematic, with a note, it came back closed in 3 of 4, and the fourth had left the schematic's arrangement altogether. Anything that must be a certain way should be drawn that way, and the look image should not show it the other way.
- **The more separate things there are to get right, the fewer renders get all of them.** Clips, crossings and switch were all right in 7 of 16, and in 3 of 4 once the switch was drawn closed. Make four, check each kind of thing on its own pass, and repair the best one: see "Repair a near miss".
- **Acceptance criteria added nothing**, here as numbered pass or fail lines, and earlier in Markdown, YAML and XML.

## A third subject, from a one-line request

Four agents were each given one line and nothing more: "Make an infographic that shows how to tie a bowline", or a sheet bend. Two followed this page and two had no skill. One run each, on Claude Opus 5.5, with every final traced from full-size crops.

| | No skill | Following this page |
| --- | --- | --- |
| Sheet bend | Right in the end. 5 renders, $0.64, two scripts | Right. 7 renders, $0.45 |
| Bowline | Wrong. 3 renders, $0.43 | Right in the four loose steps. 9 renders, $0.57 |

The sheet bend is this page's own worked example, so that row is the easy one. The bowline is one rope that crosses itself seven times, and nothing in `examples/` covered it before this run. `examples/structure/bowline/` has its files.

- **A whole guide from one prompt was the wrong knot in 2 of 2, and edits did not mend it.** Two edit passes on the bowline left a final step that cannot be followed as one rope. An edit to the sheet bend came back unchanged.
- **The agent that recovered found this route for itself.** It saw that its first poster was wrong, worked out the rope paths and crossings in a script, had the model repaint that drawing, and replaced the two panels that were still wrong with single drawings. The other agent with no skill reported that its panels were not a precise drawing of the knot, and delivered them.
- **Render 2 carried over to a new subject.** From a bowline schematic with notes, both drawings made had all seven crossings right, by the tracing of the agent that made them.
- **A middle step did not.** See "A step that stops partway round a turn".
- **The structure came from the agent's own knowledge.** With a one-line request there is no source to check against. Write the route out, check the schematic against it, and tell the user the structure was not checked against a source.
- **The pulled-tight panel hides crossings.** It was followed as far as it could be and reported as not fully verified.

## Limits

- Tested on three subjects: a knot with seven crossings and two strands, a circuit with ten connections and two crossings, and, in one run, a knot of one rope with seven crossings. Expect denser subjects to need more reruns, and check every one.
- The counts above are small. Treat them as "works" and "does not work", not as rates.
- Nothing here makes the schematic right. If the schematic is wrong, every render will be faithfully wrong. Get the structure from the user or from a source they trust, and have them confirm the schematic when the subject matters, such as a load-bearing knot. When it came from your own knowledge, say so in the handover.
