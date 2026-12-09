# Checking a render

A render is not finished until it has been proofread at full size and compared with the comp. Most renders pass. The ones that fail look just as polished as the ones that pass, so looking at the whole image is not a check.

## Make the check images

```bash
node <skill>/scripts/inspect.mjs compare wire.png render.jpg sheet.png
node <skill>/scripts/inspect.mjs tiles render.jpg tiles/
node <skill>/scripts/inspect.mjs colours render.jpg 40,40 1024,300 --expect "#F6F0E4"
```

`<skill>` is this skill's folder. Use the file name `generate.mjs` printed; renders usually come back as `.jpg`.

- `sheet.png` shows the comp, the render, and the comp ghosted in magenta over the render. Clean magenta sitting on the render's own type and lines means nothing moved. Doubled or offset magenta means something did.
- `tiles/` holds full-resolution crops: four for a 2K square, six for a 2K 9:16 page. Open every one and proofread from them. A whole 2K image shown to a vision model is scaled down first, and small text is lost.
- `colours` prints the colour at each point you name, and how far it is from the colour you expected. Use it on the background, a panel and an accent before calling a colour wrong.

## The checks

Work through all of them. Write down each failure with where it is.

**Copy**, string by string against the copy deck, from the tiles:

- Every string is present, once.
- Spelling, numbers and units match, including spaces: "25 °C", not "25°C".
- Case matches. The model sometimes sets a mixed-case line in capitals.
- Line breaks match the comp where they matter.
- Nothing extra: no added caption, tagline, label, legend or watermark.
- Small print and footnotes are complete to the last word.

**Layout**, from the sheet:

- Every block sits where the comp has it.
- No placeholder box, cross or grey fill survives.
- No panel or tint has appeared behind an illustration that should float.
- Leader lines end on the part of the product their callout names.

**Data**, from the tiles:

- Bars and points sit at the right values. Read two off the axis and compare with the data.
- Each series has the right colour and line style.
- Axis labels are all present, with units.
- Table cells are in the right rows and columns, and the highlighted row is the right one.

**Imagery**:

- The product matches the photo: shape, colour, wordmark, proportions.
- Illustrations and props carry no invented text or numbers. Look closely at cut-aways, packaging, screens, rulers and gauges.
- An illustration that explains the product shows it truthfully. A cut-away invents internals; check them with the user.
- Icons share one style and colour.
- A knot, weave, route or wiring layout is traced, not looked at: each crossing and each connection from its own crop, enlarged about four times, against the written route. See "Check the result" in `references/structure.md`.
- No stray icons or marks.

**Finish**:

- Text is sharp in the tiles at the size it will be shown.
- The background is even, with no seams between bands. Sample a corner and the centre: a difference under about 4 of 255 cannot be seen and is not a fault.
- Brand colours are within about 4 of 255 of the HEX values asked for.
- At about 400 px wide, the headline and main claim still read.

## What goes wrong, and the fix

| Fault | Fix |
| --- | --- |
| A line set in the wrong case, or one string wrong | Fix by edit, quoting the exact string |
| An added caption, label or legend | Fix by edit: remove it. Add `No other text anywhere.` if it was missing |
| Numbers or badges repeated on an illustration | Fix by edit: remove them from the illustration, keep the list |
| Invented text on a prop | Fix by edit: make the prop plain |
| Grey box or tint left behind a slot | Fix by edit, or regenerate with "only marks the area, no frame, box or tint behind it" |
| Wrong typeface throughout | The comp was in the wrong typeface. Fix the comp and regenerate |
| Series in the wrong colour or line style | Fix by edit, naming the colour and style. Next time name both in the prompt |
| Chart values wrong | The chart was not drawn in the comp, or no comp was sent. Draw it and regenerate |
| Leader lines miss the product | The product was not embedded. Embed the cut-out, re-place the dots, regenerate |
| Whole layout re-arranged | No image was sent, or it was sent without "match the wireframe exactly". Regenerate with both |
| Small icons or objects at the wrong size, or piled up | Slots were too small on an empty canvas. Enlarge them, or generate the whole graphic and not a text-free plate |
| Small text soft | Enlarge the text in the comp, or render in bands. 4K does not help |
| Background has a visible vignette, gradient or blotches, or a colour is clearly off | Sample it first. If it is real, regenerate with the flat-background sentence from prompt 1, or on the finished-comp route. An edit did not fix this in testing |
| Pills, panels and bars stayed geometric when a looser look was wanted | Style words do not change shapes. Regenerate with the shapes released one by one: see "Changing the look without changing the layout" in `references/prompts.md` |
| A knot, weave or route drawn wrongly: a strand with three ends, a different knot | The structure was described, not drawn, or the wrong image was sent first. Follow `references/structure.md` |
| One crossing the wrong way up, or one state wrong, in a drawing that is otherwise right | Thin strands and states: send the drawing back alone with that one correction. Thick rope: make another. See "Repair a near miss" in `references/structure.md` |
| A middle step of a how-to sequence drawn the wrong way round | Pass a schematic stopped at that step: see "A step that stops partway round a turn" in `references/structure.md` |
| A knot, weave or route correct but stiff and squared | The arrangement is the schematic's. Write shape notes on the schematic and draw as a curve the part that should curve, or pass a plain-prompt draft of the same subject as the first image: see `references/structure.md` |
| Flat, plain result from the comp route | Improve the comp, or switch to the wireframe route |
| Several small style slips on a dense page | Regenerate with `--effort high` |

Fix one fault per edit. After two failed edits on the same fault, change the comp or the prompt and regenerate.

After any fix, run the checks again on the new image. An edit can disturb something else.

## Reporting

Tell the user which checks ran and what they found. If a check could not be done, such as no browser to make tiles, say so and say what is unverified. Never describe a render as proofread when it was only looked at whole.
