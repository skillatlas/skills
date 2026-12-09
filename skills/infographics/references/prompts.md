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

Always pass `--aspect`. 4K costs about 2.5 times as much and does not sharpen small text; for sharper text on a tall page, render it in bands.

## 1. Wireframe to finished graphic (the default)

Inputs: `wire.png`, and the product photo if it is not already in the comp.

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
