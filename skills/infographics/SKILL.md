---
name: infographics
title: Infographics
description: Make infographics where the layout, the numbers and every word have to be right. Covers Amazon listing images and A+ graphics, product-page explainers, feature callouts, comparison tables, size and dimension graphics, how-to steps, charts and long buyer's guides. The layout is built first as an SVG comp with the real copy, the real product photo and exactly drawn charts, and checked by eye. An image model (Nano Banana 3 by default) then finishes it, and the result is proofread at full size against the copy. Also makes cheap four-up sheets for choosing a look, fixes single faults by edit, localises a finished graphic, and splits one into layers. Has a separate route for drawings whose structure must be right but should look natural, such as knot-tying steps, lacing, weaves and cable routes. Use when asked for an infographic, a listing or A+ image, a product explainer, callout, comparison, spec or how-to graphic, a chart as a designed image, or a step-by-step illustration that people will copy.
compatibility: Needs Node 18 or later, a Chromium-based browser (Chrome, Chromium or Edge) to rasterise the comp, an OpenRouter API key in OPENROUTER_API_KEY, and an agent that can look at images.
license: MIT
prerequisites:
  - OpenRouter API key
  - Node 18+ and Chrome, Chromium or Edge
metadata:
  author: Skill Atlas
  version: "0.1.0"
  homepage: https://skillatlas.sh/
---

# Infographics

An infographic fails in ways a poster does not: a wrong number, a misspelt claim, a leader line pointing at the wrong part. So the image model is not asked to design it. Three things make this different from prompting for a picture:

- **The layout is built in code.** You write an SVG comp with the real copy, the real product photo and exactly drawn charts. The model follows a comp image almost to the pixel. It does not follow coordinates given in text.
- **The model finishes; it does not design.** It adds colour, icons, illustration, shadow and polish to the comp. It never writes copy or plots data.
- **Every image is looked at twice.** The comp is checked before it is sent, and the render is proofread at full size before it is delivered.

This was tested on Nano Banana 3 across six kinds of infographic. With a comp, copy and chart values came back right on every style, including a page with 78 strings. Without one, layouts changed from run to run and some charts were wrong.

## Rules

- Every string in the image comes from the copy deck. Do not let the model write, shorten or translate copy.
- Every claim, number and badge comes from the user. Do not invent ratings, awards, certifications, comparisons or product features.
- Anything that carries a number is drawn in the comp: charts, tables, dimension lines, step numbers.
- Set the comp in the typeface the final graphic should use. The model copies the comp's typeface and ignores a font named in the prompt. The one exception is a hand-lettered display headline, which it will draw when asked.
- When a product photo exists, embed it in the comp. Do not have the model draw the product from a description.
- Look at the comp before sending it, and proofread the render from full-size tiles before delivering it.
- Do not paste the SVG source or a JSON layout into the prompt. Send the image.
- When what passes over, under or through what is the content (a knot, a weave, a cable route), do not describe it and hope. Draw it as a schematic and follow `references/structure.md`.
- Fix one fault per edit, and name what must stay the same.
- Do not call a render checked when a check was skipped. Say what was not verified.
- Each generation costs money: about $0.05 at 2K. A normal graphic takes two to four. Tell the user before a job that needs more than ten.

## The order

1. Brief and copy deck
2. Type, canvas and route
3. Look sheet, if the look is open
4. Build the comp
5. Check the comp
6. Generate
7. Check the render
8. Fix by edit
9. Variants and handover

Reference files, read when the step needs them:

- `references/formats.md`: the types of infographic, canvas sizes by channel, marketplace and claim rules
- `references/comp.md`: how to write the SVG comp, typefaces, the product photo, exact charts, themes, rasterising, the comp checklist
- `references/prompts.md`: every prompt, with settings and costs
- `references/qa.md`: the render checks, what goes wrong and the fix for each
- `references/structure.md`: the route for knots, weaves, routes and other drawings whose structure must be right: the schematic, the three renders, the checks

Files to use:

- `templates/comp.svg`: a working comp to copy and edit
- `templates/copy-deck.md`: the copy deck
- `examples/`: worked jobs with the images that went in and the images that came out: the wireframe route, a look change on the same layout, and the structure route on a sheet bend, a circuit and a bowline. `examples/README.md` lists every file
- `scripts/rasterize.mjs`: SVG to PNG; also crops and scales images
- `scripts/generate.mjs`: calls the image model and saves every image it returns
- `scripts/inspect.mjs`: comparison sheet, full-size tiles, colour sampler, transparency check

In every command, `<skill>` stands for this skill's folder. Run the scripts with `node` by their full path, from the working folder. They need no install.

Nothing here needs code of your own beyond these scripts: a comp or a schematic is an SVG file you write. Where you can run code, use it when it makes a step surer or quicker, such as placing chart marks from the data, working out where the strands of a schematic cross, or cropping every region to check. Look at what the code drew before sending it, as you would a comp written by hand.

## 1. Brief and copy deck

Find out, from the request or by asking once:

- What the reader should understand or decide after seeing it.
- Where it will be shown: marketplace gallery, product page, social, email.
- What assets exist: product photos, logo, brand colours, typeface, existing graphics to match.
- The facts: features, numbers, units, test conditions.

Then write the copy deck from `templates/copy-deck.md`: every string that will appear, with its role, plus any data. Keep it short: titles of two to five words, descriptions of one line, three to six points per graphic.

If the user gave facts but not wording, draft the copy and show it to them before building anything. Copy is cheap to change now and costly after generation.

Keep everything for one graphic in one working folder: copy deck, comp, product photo, prompts, renders.

## 2. Type, canvas and route

Pick the type of infographic and the canvas from `references/formats.md`. One graphic does one job. A listing gallery is a sequence of them.

Then pick the route:

| Situation | Route | Input to the model |
| --- | --- | --- |
| Most graphics, including ones with a brand palette | Wireframe | The comp in theme `wire`, plus a prompt giving the HEX colours and the finish |
| The flat design is already final and must not be restyled | Finished comp | The comp in theme `comp`, with "finish it, do not redesign it" |
| Dense page: 40 or more strings, or a table together with a chart | Wireframe, high thinking | As wireframe, with `--effort high` |
| Tall page whose small text must be sharp | Bands | The wireframe cut into two or three bands, each rendered at 2K |
| Loose editorial piece where position does not matter | Text-only brief | A written brief, no comp |
| A drawing whose structure must be right and should look natural: knot steps, lacing, a weave, a cable or belt route, a wiring layout | Structure, three renders | A look image, then the look image with a schematic that carries notes and a long firm prompt, then the correct drawing with the schematic. A plain-prompt draft can stand in for the look image. Do not ask for the whole guide in one prompt first: it came back as the wrong knot every time, and edits did not mend it. See `references/structure.md` |

When unsure, use the wireframe route. The structure route replaces steps 4 to 6; the brief, the copy deck and the checks still apply. Both routes return HEX colours within a few levels of what was asked, not pixel-exact; the finished-comp route also keeps your panel shapes, fills and spacing as drawn. One small chart does not make a page dense.

## 3. Look sheet, if the look is open

If the user has no brand look, or wants options, make one 1K image holding a 2×2 grid of four different directions. It costs about $0.04. Use prompt 3 in `references/prompts.md`.

Show the sheet and let the user choose. Crop the chosen panel and keep it. It becomes a second reference at step 6: the comp gives the layout, the thumbnail gives the look.

Skip this step when brand guidelines or an existing graphic already fix the look.

## 4. Build the comp

Read `references/comp.md`. On a first job, open `examples/wireframe/wire.png` and `examples/wireframe/render.jpg` to see what a wireframe looks like and what the model does with one. Copy `templates/comp.svg` into the working folder and rewrite it for this graphic:

- Set the canvas, the brand tokens and the typeface.
- Paste each string from the copy deck into its block.
- Embed the product cut-out at its final size. If there is only a photo on a backdrop, make the cut-out first (prompt 6).
- Draw every chart, table and dimension line from the data.
- Put a crossed placeholder wherever the model should draw an icon, illustration or scene, and note what belongs in each.

Rasterise it:

```bash
node <skill>/scripts/rasterize.mjs comp.svg wire.png
```

## 5. Check the comp

Open `wire.png` and look at it. Work through "Check the comp" in `references/comp.md`: every string present and unclipped, the right typeface, leader dots on the right part of the product, chart values right at two spot checks, and still readable at 400 px wide.

Fix the SVG and rasterise again until it passes. The model reproduces the comp faithfully, mistakes included, so a fault found here costs nothing and a fault found later costs a generation.

For a comp with real design weight, such as a tall guide or a gallery set, show the user the wireframe before generating.

## 6. Generate

Write the prompt from `references/prompts.md` (prompt 1 for the wireframe route, 2 for the finished comp) and save it beside the comp. The wireframe prompt says what the image is, tells the model to match the layout exactly, describes what goes in each placeholder, quotes every string with its role, gives the style with HEX colours, and ends with "No other text anywhere." The finished-comp prompt tells the model to keep all text as it is, so it needs no string list.

```bash
node <skill>/scripts/generate.mjs --prompt @prompt.md --in wire.png --aspect 1:1 --size 2K --out render
```

The script prints the file it saved. Renders usually come back as JPEG, so expect `render.jpg`.

- The comp fixes position and size, and by default shape too: a pill comes back as a pill. For a hand-made, organic or otherwise different look on the same layout, release the shapes explicitly. See "Changing the look without changing the layout" in `references/prompts.md`.
- Always pass `--aspect`, matching the comp.
- 2K for finals, 1K for drafts. 4K does not sharpen small text.
- Add `--effort high` for a dense page.
- Add the look thumbnail as a second `--in` if step 3 made one (prompt 4).

If the environment has its own image tool, it can run the single-image steps. Use `generate.mjs` for layers, which return several images.

## 7. Check the render

Read `references/qa.md`. Make the check images, then check from them:

```bash
node <skill>/scripts/inspect.mjs compare wire.png render.jpg sheet.png
node <skill>/scripts/inspect.mjs tiles render.jpg tiles/
```

- Open every tile. From them, proofread every string against the copy deck: spelling, numbers, units, case, nothing added.
- From the sheet, confirm nothing moved and no placeholder survives.
- Read two chart values off the axis. Check series colours and line styles.
- Look hard at illustrations and props for invented text or numbers.
- If a colour matters, sample it with `inspect.mjs colours` before deciding it is wrong.

A polished render can still carry a wrong number. Looking at the whole image is not a check.

## 8. Fix by edit

For each fault, send the render back with one instruction that names the change and what must stay (prompt 7). Then run step 7 again on the new image.

Regenerate instead when the fault came from the comp or the prompt: wrong typeface, re-arranged layout, wrong chart values, leader lines missing the product. `references/qa.md` lists which is which.

After two failed edits on the same fault, change the comp or the prompt.

## 9. Variants and handover

- **Other languages.** Localise the finished render by edit, supplying the translated strings yourself (prompt 8). Proofread each one.
- **Other sizes.** Rebuild the comp at the new ratio and generate again. Do not stretch or crop a finished graphic to a different ratio.
- **Editable layers.** Split the render into background, product, graphics and text (prompt 9). For live text, drop the text layer and place the comp's `text` theme on top.
- **A set.** For a gallery, reuse one set of tokens, one typeface and one icon style across every comp, and pass an approved render as a style reference to the next.

Deliver the final image with a short note: the size and ratio, which checks ran and what they found, anything not verified, and what was spent. Keep the comp and the copy deck beside the image so the next change starts from them.

## When something is missing

- **No Chromium-based browser.** Rasterise the SVG with any browser tool that can screenshot at an exact size. Without any browser, use the text-only brief, and tell the user the layout and data could not be locked.
- **No product photo.** Leave a crossed placeholder, describe the product in the prompt, and keep leader lines short. Tell the user the product is drawn, not photographed.
- **A different image model.** The method holds, but the results above are for Nano Banana 3. On an older or weaker model, expect more copy errors: check harder, and keep text larger.
