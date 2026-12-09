# Building and checking the comp

The comp is one SVG file. It holds the layout, the real copy, the real product photo and any exact graphics. The model never decides where things go; it styles and fills what the comp gives it.

Start from `templates/comp.svg`. Copy it into the working folder and edit it there. For a finished one, see `examples/wireframe/`: the copy deck, the comp written from it, and the comp rasterised as `wire.png`. In the commands below, `<skill>` is this skill's folder.

## Canvas

- Set `viewBox="0 0 W H"` to the output's aspect ratio. Use roughly the pixel size the model will return: 2048 × 2048 for 1:1 at 2K, about 1530 × 2720 for 9:16. The ratio has to be right; the exact pixel count does not. The template is 2000 × 2000 and is fine as it is for a 1:1 graphic: do not rescale its coordinates to 2048.
- Pick the ratio from the model's presets: 1:1, 2:3, 3:2, 3:4, 4:3, 4:5, 5:4, 9:16, 16:9, 21:9, 1:4, 4:1, 1:8, 8:1. If the channel needs another ratio, see `references/formats.md`.
- Keep important content at least 4% in from every edge.

## Structure

| Part | How to write it |
| --- | --- |
| Background | `<rect class="bg" width="W" height="H"/>` |
| Text | `<foreignObject>` holding `<div xmlns="http://www.w3.org/1999/xhtml" class="...">` |
| Product photo | `<image class="product" href="product.png" x y width height preserveAspectRatio="xMidYMid meet"/>` |
| Slot the model fills | `<g class="ph" id="...">` with a grey shape and two crossing lines |
| Panels and tiles | `<rect class="panel">` or `<rect class="tint">` |
| Rules and axes | `<line class="rule">` or `<path class="rule">` |
| Leader lines | `<path class="lead">` ending in `<circle class="dot">` |
| Chart marks | `<rect class="bar">`, `<path class="series">`, `<path class="series alt">` |

Text roles in the template: `h1` headline, `h2` subhead, `t` title or label, `d` description, `num` numerals, plus `center`, `right` and `accent`. Change the sizes in the CSS, or override one element with `style="font-size:44px"`.

Brand colours and the typeface are CSS variables at the top of the `<style>` block: `--font`, `--bg`, `--ink`, `--mute`, `--accent`, `--panel`, `--tint`, `--rule`.

## Text

- Put all text in `foreignObject` so HTML wraps it. Give each block the width it may occupy, and a height with room for one more line than you expect.
- Every `div` needs `xmlns="http://www.w3.org/1999/xhtml"`.
- Paste strings from the copy deck. Do not retype them.
- Break lines where you want them broken with `<br/>`. The model copies the comp's line breaks.
- Minimum sizes on a 2K canvas: 28 px for anything that must be read, 36 px for body text on a mobile-first image. A cap height under about 18 px in the output comes back soft.
- Long paragraphs are the model's weak spot. Keep any single block under about 40 words.

The file must be well-formed XML. The usual breakages:

- `&` in copy must be `&amp;`, and `<` must be `&lt;`.
- `<br>` must be `<br/>`.
- No `--` inside an XML comment, and no angle brackets inside a CSS comment.

`rasterize.mjs` stops with the parser's message if the file is broken.

## Typeface

The model copies the typeface it sees in the comp and ignores a font named in the prompt. So set `--font` to the typeface the final graphic should use, in both themes.

- An installed font: name it in `--font`.
- A font file: add `@font-face{font-family:'Brand';src:url('fonts/Brand.woff2')}` to the `<style>` block, with the file beside the comp.
- A web font: add `@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;700;800&amp;display=block');` as the first line of the `<style>` block, and rasterise with `--wait 4000`. Note the `&amp;`. List every weight the comp's CSS uses; the template uses 400, 500, 700 and 800.

After rasterising, look at the letterforms. If they are the fallback font, the font did not load.

## Product photo

Embed the real photo at its final size and position. The model then keeps the product as photographed, and leader lines land on the right part of it.

- Use a cut-out with a transparent background. If you only have a photo on a backdrop, make the cut-out first with the cut-out prompt in `references/prompts.md`.
- Check the cut-out and trim its empty margin, so the image box hugs the product:

  ```bash
  node <skill>/scripts/inspect.mjs bounds cutout.png
  # cutout.png: 1530x2720, 73% transparent
  # visible box: x=485 y=223 width=560 height=2292
  node <skill>/scripts/rasterize.mjs cutout.png product.png --crop 485,223,560,2292
  ```

  "No alpha channel" or "0% transparent" means the background was painted in. Make the cut-out again.
- Do not judge a cut-out by opening the file. Transparent pixels can hold leftover colour that some viewers show as smears. Trust `bounds`, and look at it placed in the comp, or beside the original with `inspect.mjs compare photo.jpg cutout.png sheet.png`.
- Size the `<image>` box to the trimmed cut-out's own aspect ratio.
- Place leader dots after the photo is in, by looking at a raster. Never place them against an empty placeholder.
- If there is no photo at all, leave a crossed placeholder and describe the product in the prompt. Keep leaders short, or point them at broad regions, because the drawn product will differ in size and shape.

## Placeholders

A placeholder is a grey shape with a cross through it. It tells the model "draw something here, this big".

- Give each one an `id` and note beside it what belongs there.
- Number them in reading order in the prompt: top to bottom, left to right.
- Make slots generous. On a mostly empty canvas the model misjudges small slots.
- Keep one icon style per graphic, and say so in the prompt.
- Panels, pills and tiles drawn in the comp come back in the same shape unless the prompt releases them. If the model should invent the containers, leave them out of the comp and describe them in the prompt.

## Exact graphics

Anything that carries a number is drawn in the comp, not described.

- **Charts.** Fix the scale first and write it in a comment: `<!-- y: 0 °C at y=1500, 20 px per °C -->`. Compute every bar length and point from the data. Draw gridlines, ticks and tick labels. Label series at the line end; legends invite mistakes.
- **Axes.** Start a bar chart's axis at zero unless the user asks otherwise. A cut-off axis makes a small gap look large. If the brief sets one, print the values on the bars and tell the user what it does to the picture.
- **Two series.** Use `bar` and `bar alt`, or `series` and `series alt`. They stay distinguishable in the grey wireframe. Put a value inside a bar with the `onbar` class.
- **Tables.** One `foreignObject` per cell, on a fixed grid. Draw row rules. Mark a highlighted row with a `tint` rectangle behind it.
- **Dimension lines.** Draw the line, the end ticks and the value. Tie each to the product photo's real edges.
- **Numbered steps.** Put the numerals in the comp as text.

After computing, check two values by hand against the scale.

A horizontal bar chart, 70 to 95 °C:

```xml
<!-- x: 70 °C at x=600, 40 px per °C, so 95 °C at x=1600 -->
<path class="rule" d="M600 1380 V1600 M800 1380 V1600 M1000 1380 V1600 M1200 1380 V1600 M1400 1380 V1600 M1600 1380 V1600"/>
<rect class="bar" x="600" y="1400" width="720" height="70"/>      <!-- 88 °C: (88-70)*40 = 720 -->
<rect class="bar alt" x="600" y="1500" width="440" height="70"/>  <!-- 81 °C: (81-70)*40 = 440 -->
<foreignObject x="1120" y="1412" width="180" height="50"><div xmlns="http://www.w3.org/1999/xhtml" class="num right onbar" style="font-size:36px">88 °C</div></foreignObject>
<foreignObject x="540" y="1612" width="120" height="40"><div xmlns="http://www.w3.org/1999/xhtml" class="d center" style="font-size:26px;margin:0">70 °C</div></foreignObject>
```

## Themes

The class on the root `<svg>` picks the render. `rasterize.mjs --theme` overrides it.

| Theme | What it renders | Use it for |
| --- | --- | --- |
| `wire` | Grey wireframe: real copy in the real typeface, grey panels, crossed placeholders | The default input. The model applies the colours and finish from the prompt |
| `comp` | The finished flat design in brand colours | When the flat design is final. The model only fills placeholders and adds finish |
| `text` | Type only, on a transparent background | Live-text handover, over a text-free image |

## Rasterise

```bash
node <skill>/scripts/rasterize.mjs comp.svg wire.png
node <skill>/scripts/rasterize.mjs comp.svg comp.png --theme comp
node <skill>/scripts/rasterize.mjs comp.svg text.png --theme text
node <skill>/scripts/rasterize.mjs comp.svg band2.png --crop 0,900,1530,900
```

The script also crops and scales a PNG, JPEG or WebP: pass the image in place of the SVG.

Use a browser to rasterise. rsvg, ImageMagick and Inkscape drop `foreignObject`, so the text vanishes.

If no Chromium-based browser can be installed, open the SVG in whatever browser tool is available and take a screenshot at exactly the canvas size.

## Check the comp

Look at the raster before sending anything. The model reproduces the comp's mistakes faithfully.

- Every string from the copy deck is present, once, and spelt as in the deck.
- No text is clipped, overflowing its block, or touching another element.
- Line breaks fall where you want them.
- The typeface is the intended one.
- Each leader dot sits on the part of the product its callout names.
- Chart marks match the data at two spot-checked values.
- Nothing important is within 4% of an edge.
- Hierarchy reads at a glance: one headline, one focal point.
- Shrink it to about 400 px wide: `node <skill>/scripts/rasterize.mjs wire.png thumb.png --scale 0.2`. The headline and the main claim must still read. Listing images are seen at thumbnail size first.

Fix the SVG and rasterise again until every line passes.

## Stacking and stitching

To combine images, write a small SVG that places them and rasterise it. The same script does every composite.

Live text over a text-free image:

```xml
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 2048 2048">
  <image href="art.png" width="2048" height="2048"/>
  <image href="text.png" width="2048" height="2048"/>
</svg>
```

Three bands stitched into one tall page:

```xml
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 2048 3640">
  <image href="band1.png" y="0" width="2048" height="1213"/>
  <image href="band2.png" y="1213" width="2048" height="1213"/>
  <image href="band3.png" y="2426" width="2048" height="1214"/>
</svg>
```
