# Prompts

Written for Nano Banana 3 (`google/gemini-nano-banana-3`). Save each prompt as a `.md` file and pass it with `--prompt @file.md`. Text in `[brackets]` is yours to fill in. `<skill>` is this skill's folder.

## Rules for every prompt

- Say what each input image is and what it is for: "Image 1 is a greyscale wireframe…", "Image 2 is the product photo…".
- Quote every string that must appear, with its role. End with `No other text anywhere.`
- Give colours as HEX.
- Describe what should be there. "No frame behind it" works; a long list of negatives does not.
- Number placeholders in reading order: top to bottom, left to right.
- On any edit, name what must stay and end with `Change nothing else.`
- Do not paste the SVG source or a JSON layout with coordinates. The model ignores coordinates in text and makes more mistakes with them.

## Settings

| Job | `--size` | `--effort` | Cost in testing |
| --- | --- | --- | --- |
| Look sheet, drafts | 1K | leave unset | about $0.04 |
| Final graphic | 2K | leave unset | $0.05 to $0.06 |
| Dense page: 40 or more strings, or a table together with a chart | 2K | high | $0.11 to $0.18 |
| Product cut-out | match the photo: 1K for a photo up to about 1200 px, else 2K | leave unset | about $0.05 |
| Layers | 2K | high | about $0.25 |
| Structure renders (`references/structure.md`) | 2K | leave unset | $0.06 to $0.07 each |

`--effort high` multiplies the thinking: about 1,000 text and thinking tokens became 18,000 to 23,000 in the runs recorded, and a render took 90 to 200 seconds where it had taken 15 to 35. It pays when one image has many things to keep straight at once, as in the two rows above that ask for it. It does not make up for a missing input: where a route failed at normal effort for want of the right image, it failed at high effort too. For a render that can simply be run again, three at normal cost the same as one at high and give three chances.

The script prints the token counts and the cost after each call. `examples/README.md` breaks the example jobs down by token, with the per-million rates used.

Always pass `--aspect`. 4K costs about 2.5 times as much and does not sharpen small text; for sharper text on a tall page, render it in bands.

## 1. Wireframe to finished graphic (the default)

Inputs: `wire.png`, and the product photo if it is not already in the comp.

A filled-in copy of this prompt, with the wireframe it was sent with and the render it returned, is in `examples/wireframe/`.

```text
Image 1 is a greyscale wireframe of [a feature-callout infographic for an Amazon product listing]. Produce the finished design from it.

Layout: match the wireframe exactly. Every text block, panel, line and image slot stays at the same position and the same size, with the same alignment and the same line breaks.

The real product photo is already placed in the wireframe at its final position and size. Keep [the bottle] exactly as it is (shape, colour, [cap, wordmark], size, position); only give it a soft contact shadow.

Imagery. Each grey shape with a cross through it only marks the area an image occupies. Draw each one inside that area with no frame, box or tint behind it:
- Placeholder 1 (reading order: top to bottom, left to right): [icon of a screw cap with a small padlock].
- Placeholder 2: [icon of two nested walls in cross-section].

Text. Every string in the wireframe is final copy. Reproduce each one exactly, where the wireframe has it:
- [Headline, top centre]: "[Cold for 24 hours. Hot for 12.]"
- [Left callout 1 title, pointing to the cap]: "[Leak-proof twist cap]"

Style: [Premium outdoor-brand ecommerce look. Warm off-white background (#F4EFE6), deep pine-green type (#16302B), muted grey-green secondary type (#5C6F68), burnt-orange accents (#D9642B). Keep the wireframe's typeface. Thin dark-green leader lines ending in small orange dots. Small white line icons inside solid orange circles.]

Do not carry over the wireframe's grey fills, crosses or placeholder outlines. No other text anywhere. No logos, no watermarks, no extra captions.
```

Notes:

- If the product is a separate input, replace the product paragraph with: `Image 2 is the product photo. Use it only for the product itself: reproduce [the bottle] exactly as photographed. Do not copy its background.` and list the product slot as placeholder 1.
- If a placeholder should stay a panel (a photo inside a rounded card), say so for that slot.
- If the background must be one flat colour, say so: `The background is one flat, even colour edge to edge, with no vignette, gradient or texture.`
- For a chart, restate the data in one sentence and add `Keep every bar and line exactly where the wireframe draws it.` Name each series' colour and line style.
- For a table, add `Keep the table's rows, columns and alignment exactly as drawn.`

## Changing the look without changing the layout

The wireframe fixes where things are and how big they are. By default it also fixes their shape: a rounded panel comes back as a rounded panel and a pill as a pill. Style words alone do not change that. Asked only for an "organic, hand-made" look, the model added paper texture and a hand-drawn outline and kept every pill and panel.

To get a different kind of shape on the same layout, release the shapes in so many words. `examples/look/` has both cases on one wireframe: the prompt with style words only and its render, and the prompt with the shapes released and its render.

In the layout paragraph, after "match the wireframe exactly":

```text
The wireframe fixes where things are and how big they are. It does not fix what shape they are: every box, pill, circle and straight edge in it is only a position marker, to be redrawn as described below.
```

Then name each shape and what it becomes:

```text
Shapes to redraw by hand:
- The large rounded chart panel becomes [a sheet of torn off-white handmade paper with a soft, irregular deckled edge], covering the same area.
- The three badge pills become [three loose dry-brush strokes of darker cream (#E8DCC6), each a slightly different shape, with ragged ends], each sitting behind its text in the same place.
- The two chart bars become [single hand-painted gouache brush strokes with rough ends]. Each stroke starts at the same left edge and ends at exactly the same right-hand position as the wireframe's bar, because the length is data.
- Gridlines and the axis become [thin, slightly wavering pencil lines] at the same positions.
```

Describe icons the same way: `Draw each as [a loose hand-inked sketch with a terracotta wash behind it shaped like an uneven thumbprint, not a circle].`

In testing this kept every text block in place and changed every shape.

**Releasing the shapes without naming them.** You can stop after the first sentence and add `you decide what form each one takes, in whatever way best suits the style below`. The layout still holds, but expect less than you might hope:

- The model changes how a shape is made, not what it is. A rounded panel became a soft watercolour wash or a hand-drawn outline, still a rounded rectangle. Pills stayed pills with softer edges. Icons lost their circles.
- A style that implies a way of making things goes further. "Cut paper" turned the panel into a cut sheet with a second sheet offset behind it. A style with no such hint ("distinctive, warm and crafted") came back as the default rounded panel and outlined pills.
- Whatever is left open varies between runs, and that includes colour. With the bar colours unstated, one run made the product's bar black and another gave the accent colour to the competitor's bar.

So use an open release to explore, the way you would use a look sheet. Always keep stating the things that carry meaning: each series' colour, which text is primary and secondary, and that bar ends and gridlines stay put. When a run produces a form you like, name it in the prompt so the next run repeats it.

Notes:

- **Or loosen the comp.** Delete the panels and pills from the comp, leaving the text and the chart, and tell the model what to add behind them. This worked as well, and suits a look where the containers are the model's to invent.
- **Typeface.** Change it in the comp. A serif set in the comp came back as that serif throughout. The one thing the prompt can change is a display headline: `The headline is hand-lettered in confident brush script, at the same position and overall size as the wireframe's headline, on one line` worked. The same request for smaller titles was ignored.
- **Data drawn by hand.** A brush-stroke bar has a ragged end that overshoots by a few pixels. Keep the value printed on or beside each bar, and check the stroke's solid end against the ghost sheet.
- A photographed product stays a photograph. If the whole piece should look drawn, say how the photo sits in it: `on the paper, with a soft natural shadow`.

## 2. Finished comp to finished graphic

Use when brand colours and type must be exact. Input: `comp.png` (theme `comp`), with the product embedded.

```text
Image 1 is the approved flat layout for [a feature-callout infographic]. Finish it. Do not redesign it.

Keep every piece of text exactly as it is: the same words, typeface, weight, size, colour, position and line breaks. Keep every panel, line, dot, bar and the background colour exactly where and as they are.
The product photograph is already in place. Keep it exactly as it is: same shape, colour, size and position. Only tidy its cut-out edge.

Replace each crossed placeholder, in place and at the same size:
- Placeholder 1 (reading order: top to bottom, left to right): [icon of a screw cap with a small padlock].

All icons share one style: [white line drawings with an even stroke inside solid #D9642B circles].

Finish: add a soft, natural contact shadow under photographed objects and a very fine paper grain across the background, so it reads as a polished, professionally produced graphic.

Change nothing else. No other text anywhere. No logos, no watermarks, no extra captions.
```

Notes:

- This prompt needs no list of strings: the text is already final in the image, and the model is told to keep it.
- If the comp has a chart or table, add `Keep every bar, line, axis and table cell exactly as drawn.`
- Leave out the paper grain when the background must stay one flat colour.
- This route keeps the comp's flat look. If the result feels plain, the comp was plain: improve the comp, or use the wireframe route.

## 3. Look sheet: four directions for the price of one

Use before building the comp when the look is open. Input: the product photo, if there is one. 1K, 1:1.

```text
Create a contact sheet: one image divided into a clean 2×2 grid of four equal panels separated by thin white gutters. Each panel is a complete, different design direction for the same [feature-callout infographic for an Amazon product listing]. Small type will not be legible at this size, so concentrate on composition, hierarchy, colour and mood.

Every panel shows [the bottle from image 1, kept identical], the headline "[Cold for 24 hours. Hot for 12.]", [five short feature callouts with icons], and [a row of three badges]. Palette for all four: [#F4EFE6, #16302B, #D9642B].

Panel 1 (top left): [calm and minimal. Product centred, callouts either side, lots of air.]
Panel 2 (top right): [bold and graphic. Product large on a solid colour block, huge headline.]
Panel 3 (bottom left): [technical. Cut-away view, thin blueprint lines, numbered callouts.]
Panel 4 (bottom right): [lifestyle. Product in its setting, callouts on translucent cards.]

No panel labels, no numbering outside the designs, no other text.
```

Make the four directions different in kind, not four shades of one idea. The copy on the sheet is throwaway. Show the sheet to the user and let them pick. Then crop the chosen panel, here the top right of a 1024 px sheet:

```bash
node <skill>/scripts/rasterize.mjs sheet.png look.png --crop 512,0,512,512
```

## 4. Wireframe for layout, thumbnail for look

Inputs: `wire.png`, `look.png`, and the product photo if it is not in the comp.

```text
Image 1 is a greyscale wireframe of [an infographic]. Image 2 is a small thumbnail of the approved visual direction. [Image 3 is the product photo.]

Layout comes from the wireframe: every text block, icon, leader line and badge stays at the same position and size, with the same line breaks. Look comes from the thumbnail: [the product standing on a mossy rock by a forest stream in soft morning light, each callout on a translucent frosted card so the type stays readable]. The thumbnail's wording is placeholder; ignore it.

Text. Every string in the wireframe is final copy. Reproduce each exactly, where the wireframe has it:
- [role]: "[string]"

Do not carry over the wireframe's grey fills or crosses. No other text anywhere.
```

Describe the look in words as well. The thumbnail alone is too small to carry it.

## 5. Thumbnail straight to final

For a loose, illustration-led piece where the exact layout does not matter. Inputs: `look.png`, product photo.

```text
Image 1 is a small thumbnail of the approved design direction for [an infographic]. Re-create it as the final, full-resolution piece. Keep its composition, colour blocking, illustration style and the placement of every element.
Image 2 is the product photo. Reproduce [the bottle] exactly as photographed.
The thumbnail's wording is placeholder. Replace it with this exact copy, fitting each string into the matching element of the design:
- [role]: "[string]"

Set all type crisply in the thumbnail's typeface style, in the case written here. No other text anywhere. No logos, no watermarks.
```

Expect the model to restyle: bold poster looks come back in capitals, and a cut-away view invents the product's insides. Check both against what the user can truthfully claim.

## 6. Product cut-out

Input: the product photo. Pass `--aspect` as the preset nearest the photo's own shape, and `--size` to match the photo, not larger: the model invents texture when it upscales. If the user has a larger original, ask for it.

```text
Extract [the bottle] from this product photo onto a transparent background. Keep it exactly as photographed: same shape, colour, [wordmark, cap], at the same size and position in the frame. Crisp, clean edges with no white fringe. Nothing else in the image.
```

Add `Include a soft, semi-transparent contact shadow directly under the base.` only if you want the shadow baked in. Without it the model adds one at the finishing step, which sits better.

Check it with `node <skill>/scripts/inspect.mjs bounds cutout.png`, then trim the empty margin before embedding it. See "Product photo" in `references/comp.md`.

## 7. Fix by edit

Input: the render. One fault per call.

```text
Change only [the subtitle under the headline] so it reads exactly "[ALDER 750 Insulated Bottle]" [in mixed case], in the same typeface, size, colour and position. Keep [the headline, the product, every callout, icon, leader line, badge and the background] identical. Change nothing else.
```

Other fixes in the same shape:

- `Remove [the small thermometer icon beside "24 h" in the first tile]. Fill the space with the tile's plain background.`
- `Redraw [the upper chart line] as a dashed grey line (#9A8F7C) along exactly the same path.`
- `Remove the numbers printed on [the cut-away illustration]. Keep the numbered list beside it.`

In testing a one-string fix changed half a percent of the pixels.

## 8. Localise

Input: the finished render. One call per language.

```text
Localise this infographic into [German]. Replace each English string with the [German] string below, exactly as written, in the same typeface, weight, colour and position; let long lines wrap inside the space the English text occupied. Keep [the product, including the wordmark on it], every icon, leader line, dot, badge outline and the background identical. No other text.

- "[Cold for 24 hours. Hot for 12.]" becomes "[24 Stunden kalt. 12 Stunden heiß.]"
- "[750 ml / 25 oz]" stays "[750 ml / 25 oz]"
```

Supply the translations yourself or from the user. Do not ask the image model to translate. List strings that stay unchanged, so nothing is left to guess. Proofread the result like any other render.

For a language that runs much longer or right to left, rebuild the comp with the translated copy and generate again.

## 9. Split into layers

Input: the finished render. `--effort high`, same aspect ratio as the render. Returns one image per layer.

```text
Decompose this [1:1] infographic into 4 aligned layers on the original canvas, returned as 4 separate images:
1. Background: the clean [off-white] background only, inpainted where anything else sat.
2. Product: [the green bottle] with its contact shadow, isolated on a transparent background. Keep the wordmark printed on it.
3. Graphics: [the five round icons, the leader lines and dots, and the three pill badges without their text], isolated on a transparent background.
4. Text: all text, isolated on a transparent background.
Rebuild anything hidden behind another layer. Keep every layer at its exact original position and size.
```

Run `node <skill>/scripts/inspect.mjs bounds` on each layer: every layer after the background must be the original size and mostly transparent. Then stack them and compare with the original. For live text, stack layers 1 to 3 and put `text.png` (theme `text`) on top in place of layer 4. See "Stacking and stitching" in `references/comp.md`.

Each layer is billed as an image.

## 10. Bands, for a tall dense page

When small text must be sharper than one 2K render gives. Crop the wireframe into two or three bands at section boundaries, render each at 2K, and stitch.

Render the top band first with prompt 1. For every later band, pass the wireframe band and the finished first band:

```text
Image 1 is a greyscale wireframe of one horizontal band of a tall infographic: [the size table, the line chart and the wall cross-section]. Produce the finished band from it. The background runs edge to edge with no border or frame, because bands are stitched together afterwards.

Image 2 is an already finished section of the same infographic. Match its background colour, typeface, weights, colours and finish exactly so the sections join seamlessly; do not copy its content.
```

then the layout, imagery, text and style paragraphs from prompt 1 for this band only.

Cut bands where there is plain background, never through a panel or illustration. Check each band on its own before stitching, and check the seams after.

## 11. Text-only brief

The fallback when no comp can be made, and fine for a loose editorial piece. Layout will vary from run to run, so do not use it when position or data matters.

```text
Create [a four-step how-to infographic for a product page], [4:5], for [audience and channel].

Layout: [headline across the top. Four steps in a zigzag down the page, each with a numbered circle, an illustration, a title and one line of description. A tip bar across the bottom.]

Text, exactly as written:
- [Headline]: "[Cold brew in 4 steps]"

Style: [as in prompt 1].

No other text anywhere. No logos, no watermarks.
```

## 12. Structure: look, drawing, sequence, repair

For a drawing where what crosses or connects to what must be right and the result should still look natural. The prompts are long, so they are files and not blocks here, each beside the image it returned. Read `references/structure.md` before rewriting them.

| Prompt | File, written for a sheet bend | Written for other subjects |
| --- | --- | --- |
| Render 1, the look image | `examples/structure/loose-look/1-look.md` | `examples/structure/circuit/1-look.md` |
| Render 2, the drawing | `examples/structure/loose-look/2-correct-notes.md` | `examples/structure/circuit/2-drawing.md`, `examples/structure/bowline/2-drawing.md` |
| Render 3, the sequence | `examples/structure/3-sequence.md` | `examples/structure/circuit/3-sequence.md`, `examples/structure/bowline/3-sequence.md` |
| Repair of one fault | | `examples/structure/circuit/repair-switch.md`, `examples/structure/bowline/repair-step.md` |

```bash
node <skill>/scripts/generate.mjs --prompt @1-look.md --aspect 4:3 --size 2K --out look
node <skill>/scripts/generate.mjs --prompt @2-correct-notes.md --in look.jpg --in schematic-notes.png --aspect 4:3 --size 2K --out drawing
node <skill>/scripts/generate.mjs --prompt @3-sequence.md --in drawing.jpg --in schematic.png --in schematic-tight.png --aspect 3:2 --size 2K --out guide
node <skill>/scripts/generate.mjs --prompt @repair.md --in drawing.jpg --aspect 4:3 --size 2K --out drawing-repaired
```

The order of the `--in` images matters: the image whose look or shape should survive goes first. Run the second command about four times and trace each `drawing.jpg` crossing by crossing before running the third. A schematic of a step that stops partway round a turn goes on the third command as one more `--in`.

The alternative start takes the shape from a plain-prompt draft of the subject in place of the look image. The prompts are `examples/structure/1-draft.md` and `2-correct.md`:

```bash
node <skill>/scripts/generate.mjs --prompt @1-draft.md --aspect 4:3 --size 2K --out draft
node <skill>/scripts/generate.mjs --prompt @2-correct.md --in draft.jpg --in schematic.png --aspect 4:3 --size 2K --out drawing
```
