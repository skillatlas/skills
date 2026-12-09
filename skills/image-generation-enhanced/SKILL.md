---
name: image-generation-enhanced
description: Generate and edit high-quality images with AI, defaulting to Google's Nano Banana 3. Emphasize strong prompt design, narrative briefs and structured prompting, reference-image workflows, text rendering, and iterative refinement. Use any time the user needs an image generated.
license: MIT
prerequisites:
  - OpenRouter API key
metadata:
  author: Skill Atlas
  version: "0.2.1"
  homepage: https://skillatlas.sh/
---

# Image Generation

Use this skill when an agent needs to generate or edit images.

## Prerequisites

- **OpenRouter API key** — Image generation models are accessed via [OpenRouter](https://openrouter.ai/). You need an OpenRouter API key to use this skill.

This skill is about **getting better images**, not about any single tool. If the environment already provides an image tool, SDK, or wrapper, use that. If the agent has an OpenRouter API key but has not been given another image tool, **minibanana** is a good lightweight place to start.

The default model is **Nano Banana 3** (`google/gemini-nano-banana-3` on OpenRouter, `gemini-nano-banana-3` on Google's API). The prompting advice below is written for it first and holds up well on other current image models.

This skill is intentionally biased toward **image quality** rather than minimal prompt length. The main idea is simple:

**Do not throw keyword soup at the model. Direct the image like a creative director.**

## What this skill is for

- Text-to-image generation from scratch
- Reference-guided image generation
- Image editing and compositing
- Product shots, posters, key art, concept art, social creatives, mockups
- Images that require deliberate control over composition, lighting, materials, camera, or text rendering

## Core principles

1. **Prompt quality is usually the biggest lever.** Better prompting often matters more than tiny model changes.
2. **Lead with intent.** Start with a strong verb such as `create`, `render`, `photograph`, `illustrate`, `design`, `edit`, `transform`, `replace`, or `remove`.
3. **Be specific about the visible result.** Subject, scene, composition, lighting, style, and materials should be explicit.
4. **Prefer positive framing.** Describe what should appear, not only what should be excluded.
5. **Use references deliberately.** Assign each reference image a role.
6. **Iterate surgically.** After each attempt, change the fewest prompt parts necessary.
7. **Write a brief, then add structure when the job needs it.** Full-sentence briefs are the default. Hybrid prompts with JSON help on multi-element scenes and specs you expect to patch.

## Tooling options

Use whatever interface the environment already gives you:

- an existing image tool
- a direct SDK or HTTP client
- a local wrapper already available in the repo
- **`minibanana`** as a lightweight fallback when the agent has an OpenRouter API key but no other image tool

If you do use `minibanana`, first inspect the current CLI behavior in the environment:

```bash
minibanana --help
```

Minimal example:

```bash
minibanana --prompt "A friendly whale" --model "google/gemini-nano-banana-3" --aspect-ratio 16:9 --out image.png
```

Practical defaults when using `minibanana`:

- Prefer **PNG** for edits, graphics, typography, diagrams, and anything sensitive to JPEG artifacts.
- Prefer **JPEG** when file size matters more than lossless output.
- Put any non-trivial prompt in a file and pass it with e.g. `--prompt @prompt.md`.
- Use repeated image inputs when you need references, and assign each one a role in the prompt.
- Always pass `--aspect-ratio`. Without it Nano Banana 3 picks a ratio from the prompt, and the pick can change between runs.
- Pass `--resolution 2K` or `--resolution 4K` when you need more than the 1K default. This needs `minibanana` 0.2.0 or later. If `--help` does not list `--resolution`, call OpenRouter directly (below).

```bash
minibanana --prompt @prompt.md --model "google/gemini-nano-banana-3" --aspect-ratio 4:5 --resolution 2K --out image.png
```

### Calling OpenRouter directly

Use this when no image tool is available, or the tool cannot set the resolution. OpenRouter's image endpoint takes the resolution, aspect ratio, and references as parameters. Confirm the current parameter list on the [model page](https://openrouter.ai/google/gemini-nano-banana-3) before relying on it, because an unlisted value is rejected.

```bash
curl -s https://openrouter.ai/api/v1/images \
  -H "Authorization: Bearer $OPENROUTER_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "model": "google/gemini-nano-banana-3",
    "prompt": "...",
    "resolution": "2K",
    "aspect_ratio": "4:5",
    "response_format": "b64_json"
  }'
```

- `resolution`: `1K`, `2K`, or `4K`
- `aspect_ratio`: one of the 14 presets listed under the working loop
- `input_references`: up to 14 entries shaped like `{"type": "image_url", "image_url": {"url": "..."}}`, each an https URL or a base64 data URL
- `n`: 1 only, so run separate requests for variations

The image endpoint returns one image. For a reply that holds several, such as layer decomposition, use the chat route. It also takes the thinking level:

```bash
curl -s https://openrouter.ai/api/v1/chat/completions \
  -H "Authorization: Bearer $OPENROUTER_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "model": "google/gemini-nano-banana-3",
    "modalities": ["image", "text"],
    "image_config": {"aspect_ratio": "1:1", "image_size": "2K"},
    "reasoning": {"effort": "high"},
    "messages": [{"role": "user", "content": [
      {"type": "image_url", "image_url": {"url": "data:image/png;base64,..."}},
      {"type": "text", "text": "..."}
    ]}]
  }'
```

Each returned image is a base64 data URL at `choices[0].message.images[i].image_url.url`. Save every entry, not only the first.

## The working loop

Always use this loop:

1. **Classify the task**
   - text-to-image
   - reference-guided generation
   - edit / inpaint / remove / replace
   - typography-heavy graphic
   - diagram / infographic

2. **Choose the aspect ratio from the job**
   - `1:1` for avatars, tiles, concept squares
   - `4:5` for social posts and product ads
   - `9:16` for stories, reels, wallpapers
   - `16:9` for cinematic scenes, thumbnails, hero images
   - `21:9` for banners and panorama-style scenes
   - Nano Banana 3 presets: `1:1`, `2:3`, `3:2`, `3:4`, `4:3`, `4:5`, `5:4`, `9:16`, `16:9`, `21:9`, `1:4`, `4:1`, `1:8`, `8:1`

3. **Choose a model that fits the job**
   - use the user's requested model if they named one
   - otherwise use Nano Banana 3

4. **Write the first prompt with strong direction**
   - a narrative brief for most scenes
   - hybrid narrative + JSON for complex scenes
   - editing prompt with a keep clause for image edits

5. **Generate and inspect the image**
   - if the model produces multiple output images, **review every single output** before deciding which one(s) to use — do not just pick the first image
   - verify subject
   - verify composition
   - verify lighting
   - verify materials/textures
   - verify text rendering if present
   - verify whether the image actually matches the intended use case

6. **Revise surgically**
   - if composition is wrong, change composition language first
   - if mood is wrong, change lighting and palette first
   - if anatomy is wrong, simplify pose and framing
   - if text is wrong, shorten it and make it more explicit

## Model selection heuristics

Use the model the user explicitly asks for unless there is a strong reason not to. Otherwise use Nano Banana 3.

### Default: Nano Banana 3

**`google/gemini-nano-banana-3`** (released December 2026) replaces the earlier Gemini image models as this skill's default for generation and editing.

- strong text rendering, including multilingual copy and translation inside an existing image
- edits that leave the rest of the image alone, with steadier multi-turn sessions
- up to 14 reference images per request, with consistent characters and products
- exact HEX colours and named fonts in the prompt
- 1K, 2K, and 4K output on OpenRouter, across 14 aspect ratios from `1:8` to `8:1`
- priced at launch around $0.034 per 1K image, $0.05 per 2K, and $0.11 per 4K, plus thinking tokens

Known weak spots: small type can blur at 1K, long passages of text are unreliable, and it sometimes adds a caption or subtitle nobody asked for.

Nano Banana 3 has modes beyond plain generation. Through OpenRouter, as tested in December 2026:

- **Works, by prompt alone:** true transparent PNG output (alpha channel), on both the image endpoint and the chat route.
- **Works, by prompt alone, on the chat route:** layer decomposition into aligned layers. The layers come back as several images in one reply, and the image endpoint returns only one.
- **Did not work:** layered SVG with editable text. A request for SVG code returned nothing.
- **Not tested:** binary-mask edits, direct upscaling, and 8K output.

Google's own API (`gemini-nano-banana-3`, paid tier) documents all of these. Do not promise the last three unless the environment can reach them. See "Modes beyond plain generation" below for how to prompt each one.

### Other options

- **`openai/gpt-5-image`**
  - strong instruction following
  - strong text rendering
  - strong detailed editing

### Model choice by task

- **Fast iteration / concept exploration:** Nano Banana 3 at 1K
- **High-fidelity editorial / concept art:** Nano Banana 3 at 2K, or a model the user prefers for its look
- **Precise edits / multi-image composition:** Nano Banana 3
- **Typography-heavy posters / ads / infographics:** Nano Banana 3 at 2K or above

## Prompting Nano Banana 3

Everything else in this skill applies to Nano Banana 3. This section covers what is specific to it.

### Write a brief, not a keyword list

Nano Banana 3 reasons about the prompt before it draws. Write full sentences, the way you would brief a photographer or designer. Keyword lists leave gaps, and the model fills gaps with props nobody asked for.

```text
[Subject] + [Action] + [Location/context] + [Composition] + [Style/specs]
```

Example:

```text
Photograph a hand-thrown stoneware mug with a speckled oat glaze, half full of black coffee, sitting on a worn oak workbench beside a coil of copper wire. Eye-level shot with the mug in the right third and empty bench to the left for a headline. Late-afternoon window light from the left, 85mm lens, shallow depth of field, visible glaze pooling and wood grain.
```

To make a photo look like a photo, name the camera, lens, film stock, and light source, then name the surface detail you expect to see: skin pores, fabric weave, creases, scratches.

### Describe what is there

State what the image contains. Write `an empty cobblestone street` and leave out `no cars`. Keep negatives for two jobs:

- clean exclusions at the end of the prompt: `No logos, no watermarks, no other text.`
- removals in an edit: `Remove the mug.`

A long negative list does not help this model.

### End every edit with a keep clause

Nano Banana 3 changes less than older models when you tell it what to hold still.

```text
[Change] + [Target] + [Material/colour details] + [Keep clause]
```

Example:

```text
Reupholster the armchair by the window in moss-green velvet (#4A6B3A) with brass nailhead trim. Keep the rug, the floor lamp, the wall colour, the daylight, and the camera angle identical. Change nothing else.
```

- Point at one unambiguous target: by position (`the lamp on the left`), by reference number (`image 2`), or by a mark drawn on the image (`the area circled in red`).
- If you draw marks on the image, say what each colour means and tell the model to remove all marks from the result.
- Make one change per turn. Stacked changes drift.
- If the pixels around the edit must not move at all, use a mask (see below).

### Give exact colours and fonts

- Write colours as HEX codes next to the colour word: `matte cobalt blue (#1B4F9C)`.
- Results land within a few RGB values of the target. For a brand colour that must be exact, sample the output and correct it in an editor.
- Name standard or web-available fonts. For a proprietary font the model falls back to the nearest lookalike, so attach a specimen image and reference it.

### Text in the image

- Quote every string, say where each one goes, and describe the type style.
- Finish with `No other text.` The model sometimes adds a subtitle or caption on its own.
- Agree the copy with the user before generating, then paste it in quotes.
- Use 2K or above for dense or small text. Small type can blur at 1K.
- On packaging and label layouts, quote all the small print too. Unspecified small text gets filler copy.

### Reference images

- Up to 14 references per request. Google's guidance is up to 10 object references and 4 character references.
- Label each one by role (talent, product, palette, location, type specimen) and say what not to copy from it.
- Refer to them by number in the prompt: `the skirt from image 2`.

### Thinking level

Nano Banana 3 has three thinking levels. On OpenRouter this is the `reasoning_effort` parameter; on Google's API it is `thinkingLevel`.

- **minimal:** fast drafts and simple edits
- **medium (default):** everyday generation and multi-turn editing
- **high:** dense or multilingual text, complex multi-object layouts, many references, aligned layers

Thinking tokens are billed, so raise the level only when the job needs it.

### Resolution and workflow

- Draft at 1K. Move to 2K for dense text, UI mockups, and fine detail.
- Get one master image approved, then branch variations from it in one or two steps.
- Upscale last, and only the images that will be used.
- Do not rely on `seed` or `temperature` for consistency. Google's API rejects them for this model. Use reference images and multi-turn edits.
- Keep a multi-turn session on one model. To switch models, start a new session and pass the latest image in as a reference.

### Modes beyond plain generation

Transparent cut-outs and layer decomposition work through OpenRouter from the prompt alone. Layered SVG, mask edits and upscaling need Google's API or a tool that exposes them (see "Default: Nano Banana 3"). Turn on the tool's mode where one exists, and reinforce it in the prompt.

**Transparent cut-outs**

```text
[Subject] + [isolated on a transparent background] + [border, margin, and edges] + [reconstruction or alignment rule]
```

- Add `no cast shadow` for clean stickers and icons. If you want a shadow, ask for `a soft, semi-transparent contact shadow`.
- Leave out backdrop words such as `floor`, `table`, or `plinth`. They compete with the transparency.
- Request PNG output. A transparent request with JPEG output fails. Through OpenRouter the model returns PNG by itself when the prompt asks for transparency.
- Confirm the result has an alpha channel before using it. A painted-in white or checkerboard background looks the same in a preview.

**Layer decomposition**

```text
[Decompose this image] + [clean inpainted background] + [named object or depth layers] + [rebuild hidden parts] + [preserve positions]
```

- Name every layer you want and finish with `Keep every layer at its exact original position and size.`
- Through OpenRouter, ask for the layers `returned as N separate images` and use the chat route, which returns them all in `message.images`.
- Asking to remove or isolate "all text" can take a wordmark printed on a product with it. Say in the product layer's line that the wordmark stays.
- Use high thinking and the original aspect ratio. At lower settings, layers can come back enlarged or re-centred.
- Each layer is billed as its own image.
- The background layer is a reconstruction, so visible background pixels can shift slightly. Keep the original image.

**Layered SVG**

```text
[Layered design + format] + [each quoted text string + its role] + [font style and HEX colours] + [clean imagery]
```

- This mode was not reachable through OpenRouter in testing. Use Google's API, or build the SVG text yourself and place it over a text-free image.
- Text comes back as live, editable SVG text. Render the file and check the longest line before handing it over.

**Mask edits**

```text
[Base image] + [same-size mask] + [reference for the replacement] + [what fills the masked area] + [keep clause]
```

- White mask pixels change and black pixels are preserved.
- Extend the mask past the object's silhouette, shadow, and reflection, or remnants of the old object stay behind.

**Upscaling**

- Send the approved image with no prompt. Upscaling keeps the composition and adds no new content.

### Quick fixes for Nano Banana 3

- **Plastic-looking skin:** describe concrete skin texture, and say how light falls on skin, hair, and eyes.
- **Stray lights or logos:** name every light source (`lit only by the amber desk lamp; no ceiling lights`) and add `no logos, no extra text`.
- **Unrequested caption or subtitle:** add `No other text.`
- **Blurry small type:** regenerate at 2K, or shorten the copy.
- **Edit changed too much:** add a keep clause that names what must stay, and end with `Change nothing else.`

Sources: Google's [Nano Banana 3 prompting guide](https://cloud.google.com/blog/products/ai-machine-learning/ultimate-prompting-guide-for-nano-banana) and [developer documentation](https://docs.cloud.google.com/gemini/platform/models/guides/gemini-nano-banana-3).

## Prompt format: choose the right shape

### Use a plain narrative prompt when

- you are using Nano Banana 3 and the job fits in a paragraph or two
- the scene is simple
- you want fast ideation
- you are exploring style directions loosely
- the image does not depend on many separate constraints

### Use a hybrid prompt when

- the request is high stakes
- multiple subjects or layers matter
- references have distinct roles
- there is product, brand, or material specificity
- composition must be tightly controlled
- text rendering matters
- you expect to iterate and patch only specific parts later

**When you do use structure:**

1. one or two natural-language sentences that state the visual goal clearly
2. a structured JSON block that encodes the exact specification

This often works better than raw JSON alone because the natural-language lead establishes the overall intent, while the JSON gives the model a stable structure.

On Nano Banana 3, start with a narrative brief. Move to the hybrid shape when the brief grows past what a few paragraphs can hold, and write the JSON values as descriptive phrases, not single keywords.

## Prompt anatomy

A strong image prompt usually covers these elements in roughly this order:

1. **Operation** — create, render, photograph, illustrate, edit, replace, remove, transform
2. **Primary subject** — who or what the image is really about
3. **Action / pose / state** — what the subject is doing
4. **Environment / context** — where the scene takes place
5. **Composition** — shot type, framing, angle, focal point, depth layers
6. **Lighting** — source, direction, softness, contrast, time of day, atmosphere
7. **Style / medium** — editorial photo, fantasy realism, watercolor, 3D render, film still
8. **Materials / textures** — leather, moss-covered stone, polished chrome, tweed, fog, wet pavement
9. **Color palette / grading** — warm neutrals, muted teal, rich contrast, desaturated sci-fi
10. **Text instructions** — exact text, font feel, placement, line count, language
11. **Constraints** — aspect ratio, realism level, keep background, preserve identity, no motion blur
12. **Negative prompt** — only targeted artifact suppression, not a giant trash list

## The simplest good formula

For text-to-image without references:

```text
[Verb] + [Subject] + [Action] + [Location/context] + [Composition] + [Lighting] + [Style] + [Materials/details] + [Output/use-case]
```

Example:

```text
Create a high-end editorial fashion portrait of a confident model wearing a tailored brown dress, sleek boots, and a structured handbag, standing in a statuesque pose against a seamless deep cherry-red studio backdrop. Medium-full shot, center-framed, photographed at a low three-quarter angle with soft cinematic key light and subtle rim light. Shot like a luxury fashion magazine campaign on medium-format analog film with pronounced grain, rich color, and realistic fabric texture.
```

## Prompt like a creative director

Do not stop at nouns. Control the scene deliberately.

#### 1. Direct the composition

Use terms such as:

- extreme close-up
- close-up
- medium shot
- medium-full shot
- wide shot
- aerial view
- top-down
- low angle
- high angle
- over-the-shoulder
- symmetrical framing
- centered composition
- rule-of-thirds placement
- foreground / midground / background layers

#### 2. Direct the camera and lens

Useful language:

- `24mm wide-angle` for environmental scale
- `35mm` for natural cinematic framing
- `50mm` for neutral human perspective
- `85mm portrait lens` for flattering compression
- `macro lens` for product and texture detail
- `shallow depth of field (f/1.8)` for subject separation
- `deep focus` for detailed environments

#### 3. Direct the lighting

Useful language:

- golden hour backlight
- overcast daylight
- soft studio softbox lighting
- three-point lighting
- harsh chiaroscuro lighting
- volumetric god rays
- fog diffusion
- neon edge lighting
- candlelit interior
- wet-surface reflections

#### 4. Direct materiality

This is one of the most underused quality levers. Name surfaces and imperfections.

Examples:

- weathered, cracked, moss-covered stone
- navy blue tweed with visible weave
- brushed aluminum with subtle micro-scratches
- rain-slick asphalt reflecting signage
- matte ceramic with fine glaze variation
- worn leather with creases and patina

#### 5. Direct the color story

Examples:

- muted teal and amber cinematic grading
- warm monochrome neutrals
- deep emerald and gold accents
- pastel candy palette with soft bloom
- high-contrast black-and-white with silver halation

## JSON prompting for high-control jobs

For complex or high-fidelity prompts, use a structured block. This is especially useful for:

- complex scenes with multiple subjects
- product shots with precise materials and layout
- image edits with clear preserve/change rules
- typography-heavy compositions
- iterative workflows where you need to patch one section later

### Hybrid JSON template

````md
Create a polished, high-fidelity image that feels intentional, cinematic, and production-ready.

```json
{
  "task": "text-to-image",
  "goal": "one-sentence visual objective",
  "subject": {
    "primary": "main subject",
    "secondary": ["supporting elements"]
  },
  "scene": {
    "location": "where it takes place",
    "time": "time of day",
    "weather": "weather or atmosphere",
    "story_moment": "what moment is being depicted"
  },
  "composition": {
    "framing": "wide shot / portrait / macro / etc.",
    "camera_angle": "low angle / eye level / aerial / etc.",
    "focus": "what the eye should land on first",
    "depth_layers": ["foreground", "midground", "background"]
  },
  "lighting": {
    "primary": "main light source",
    "secondary": ["secondary light sources"],
    "mood": "desired emotional tone"
  },
  "style": {
    "genre": "photorealistic / fantasy realism / 3D / watercolor / etc.",
    "visual_aesthetic": ["keywords"],
    "rendering": {
      "detail_level": "high",
      "sharpness": "high",
      "dynamic_range": "wide"
    }
  },
  "materials_and_textures": {
    "subject": "surface/material notes",
    "environment": "environment texture notes"
  },
  "color_palette": {
    "dominant": ["main colors"],
    "accents": ["accent colors"]
  },
  "text_rendering": {
    "enabled": false,
    "text": [],
    "placement": "",
    "style": ""
  },
  "technical_preferences": {
    "aspect_ratio": "16:9",
    "lens": "35mm",
    "depth_of_field": "moderate",
    "realism": "high"
  },
  "negative_prompt": ["blurry image", "flat lighting", "text or watermark"]
}
```
````

### Guidance for structured prompting

- Put the **most important constraints first**.
- Keep the hierarchy clean.
- Avoid contradictory instructions like `minimalist` plus `highly cluttered`.
- Keep negative prompts targeted and relevant.
- If the prompt becomes too long and starts failing, shorten it to the essential visual hierarchy.

## Reference-image prompting

Use `--in` for any reference images.

### Best practice: assign each input image a role

When more than one reference image is used, explicitly define what each image contributes.

Good pattern:

```text
Use reference image 1 for the composition and camera angle.
Use reference image 2 for the fabric texture and color palette.
Use reference image 3 for the product silhouette only.
Do not copy the background from references 2 or 3.
```

### Strong multimodal formula

```text
[Reference images] + [role of each reference] + [what must remain unchanged] + [new scenario] + [style and quality target]
```

Example:

```text
Using the first attached image for the room layout and camera position, and the second attached image for the velvet texture and olive-green color, create a high-end interior design render of a reading chair in a sunlit minimalist living room. Keep the composition and scale consistent with the layout reference, but redesign the chair into a premium sculptural form with realistic stitching, soft shadows, and polished oak legs.
```

### Rules for reference use

- Do not say only `use these references`; specify **what to borrow** from each.
- State **what not to copy** when necessary.
- For identity-sensitive edits, say what must remain unchanged: face, pose, camera angle, outfit color, logo placement, product geometry, etc.
- If references conflict, declare the priority order.

## Editing prompts

Editing prompts are different from fresh generation prompts.

### The golden rule for edits

**Be explicit about what changes and what stays exactly the same.**

Weak:

```text
Make this image better.
```

Better:

```text
Remove the man from the background while keeping the street, perspective, lighting, shadows, storefront signage, and camera position unchanged.
```

### Editing formula

```text
[Edit verb] + [specific target] + [exact change] + [what to preserve] + [quality/style target]
```

Examples:

```text
Replace the cloudy sky with a dramatic golden-hour sunset while keeping the building, camera angle, reflections, and street activity unchanged.
```

```text
Transform this product photo into a premium studio advertisement while preserving the exact bottle shape, label wording, brand colors, and front-facing composition.
```

```text
Remove the table lamp from the nightstand. Keep the bed, wall art, shadows, color palette, and image framing identical.
```

### Editing tips

- Name the object to change clearly.
- State preserve rules in plain language.
- For local edits, mention nearby context so the patch blends naturally.
- For realism, tell the model to preserve matching shadows, reflections, perspective, and grain.

## Text rendering and localization

Text in images is much better than it used to be, but it still benefits from very explicit prompting.

### Rules for good text rendering

- Put exact text in **quotes**.
- Keep text short whenever possible.
- State the **number of lines**.
- Specify the **placement**.
- Specify the **font feel** or a recognizable font style.
- Describe the **graphic design context** so the text feels integrated.
- End with **`No other text.`** so the model does not add copy of its own.

Example:

```text
Create a premium skincare advertisement. On the right side of the frame, render three lines of text with exact spelling: "GLOW" on the first line in an elegant flowing brush-script style, "10% OFF" on the second line in a bold block sans-serif style, and "Your First Order" on the third line in a thin minimalist geometric sans-serif. Keep the product jar large and centered-left, with warm studio lighting and clean luxury packaging aesthetics.
```

### Localization prompt pattern

```text
Render the poster text in Korean and Arabic with correct script rendering and natural layout. Keep the brand hierarchy identical, with the Korean text as the main headline and the Arabic text as the supporting line.
```

### Typography tips

- Quote the exact words.
- Keep copy shorter than you think.
- State the visual hierarchy: headline, subhead, caption, badge, CTA.
- For posters, specify whether the text is printed on a physical object, floating in layout space, or cut out of the background.
- If text keeps failing, shorten it and simplify the layout.

## Five prompt frameworks

### 1. Text-to-image without references

Use when starting from nothing.

Formula:

```text
[Subject] + [Action] + [Location/context] + [Composition] + [Lighting] + [Style]
```

### 2. Reference-guided generation

Use when you need consistency or blended inspiration.

Formula:

```text
[Attached references] + [role of each] + [new scenario] + [what to preserve] + [style target]
```

### 3. Conversational image editing

Use when you already have a base image and want to change part of it.

Formula:

```text
[Edit action] + [what changes] + [what stays the same]
```

### 4. Style transfer / composition transfer

Use when one image supplies content and another supplies the look.

Formula:

```text
[Base image content] + [style source] + [what must remain recognizable]
```

### 5. Text-first design prompts

Use for posters, ads, label mockups, and graphics.

Formula:

```text
[Design type] + [layout] + [exact text in quotes] + [font/style guidance] + [placement] + [background/subject]
```

## Advanced prompting tactics

### Put non-negotiables early

The first part of the prompt should contain the things that must be right even if the model ignores the rest.

### Separate must-haves from nice-to-haves

A useful structure is:

- **Must-have:** subject, composition, lighting, text, preserved identity
- **Nice-to-have:** extra atmosphere, tiny props, secondary story details

If quality drops, cut nice-to-haves first.

### Avoid contradiction density

The more conflicting adjectives you pile in, the more generic the result becomes.

Examples of bad pairings:

- minimalist + crowded with detail everywhere
- documentary realism + stylized anime cel shading
- soft diffused fog + razor-sharp hard sunlight everywhere

### Add a narrative moment

A picture gets more interesting when it captures a moment, not just an object.

Examples:

- `the instant before the temple mechanism awakens`
- `mid-step entering the rain`
- `just after the champagne cork pops`
- `the second before sunrise breaks through the clouds`

### Use materiality to escape the generic look

When an image looks synthetic or cheap, the fix is often not `make it realistic`. The fix is naming the materials, imperfections, surfaces, and light behavior.

### Use negative prompts sparingly

Good negative prompts remove common artifacts. Bad negative prompts become a giant bag of unrelated anxieties.

Good:

```text
negative_prompt: ["blurry image", "distorted hands", "flat lighting", "text or watermark"]
```

Less good:

```text
negative_prompt: [dozens of unrelated items that are unlikely to appear anyway]
```

## Symptom -> fix guide

### Problem: composition is wrong

Fix with:

- shot type
- camera angle
- focal subject
- subject placement
- lens choice
- depth layers

### Problem: image looks flat or cheap

Fix with:

- stronger primary light source
- secondary rim or bounce light
- material and surface detail
- realistic shadows/reflections
- color grading direction

### Problem: too busy / no focal point

Fix with:

- one primary subject
- simpler background
- explicit focus target
- fewer secondary objects

### Problem: anatomy or hands are bad

Fix with:

- simpler pose
- fewer visible fingers/hands if hands are not essential
- medium shot instead of extreme close-up of hands
- natural action with clear limb positions

### Problem: text is misspelled or ugly

Fix with:

- shorten copy
- put exact text in quotes
- define line breaks
- specify poster/ad layout
- raise the resolution to 2K, and the thinking level to high for dense layouts
- add `No other text.` if the model invented extra copy

### Problem: references are ignored

Fix with:

- reduce the number of references
- assign one explicit role per reference
- state what must be preserved from the base image
- declare priority if references conflict

### Problem: image feels generic

Fix with:

- add a story moment
- add material specificity
- add camera/lens choices
- add atmosphere/weather/time of day
- replace vague style labels with concrete visual direction

## Example high-control prompt

This example shows the general style of prompt that often produces strong results for complex scenes.

````md
Create a cinematic fantasy-realist image with a clear focal point, believable lighting, and rich environmental detail.

```json
{
  "title": "Bioluminescent Jungle Temple at Dawn",
  "style": {
    "genre": "fantasy realism",
    "visual_aesthetic": ["cinematic", "ultra-detailed", "atmospheric", "mythic"]
  },
  "scene": {
    "location": "ancient jungle temple courtyard",
    "environment": "dense tropical rainforest",
    "time_of_day": "early dawn",
    "weather": "light mist after rainfall"
  },
  "composition": {
    "camera_angle": "low three-quarter angle",
    "framing": "wide shot",
    "focus": "central altar and lone explorer",
    "depth_layers": [
      "foreground wet roots and glowing fungi",
      "midground broken steps and altar",
      "background towering ruins and canopy"
    ]
  },
  "lighting": {
    "primary_light_source": "soft golden dawn light through the canopy",
    "secondary_light_sources": [
      "warm lantern glow",
      "subtle bioluminescent cyan glow"
    ],
    "mood": "mysterious, sacred, awe-inspiring"
  },
  "technical_preferences": {
    "aspect_ratio": "16:9",
    "lens": "24mm cinematic wide-angle",
    "realism": "high"
  },
  "negative_prompt": [
    "cartoon style",
    "low detail",
    "flat lighting",
    "text or watermark"
  ]
}
```
````

## Final quality checklist

Before you stop, make sure the image has the following:

- a clear focal point
- composition that matches the use case
- lighting that supports the intended mood
- believable materials and textures
- no obvious artifacting or accidental clutter
- text that is spelled correctly if text is present
- aspect ratio that suits the output channel
- prompt file saved for reproducibility if the task is important

## Minimal agent playbook

When the user asks for an image:

1. infer the deliverable type and aspect ratio
2. use Nano Banana 3 unless the user named another model
3. write the prompt in a file if the request is non-trivial
4. write a narrative brief, add structure for complex scenes, and end every edit with a keep clause
5. generate once
6. if the model produces multiple output images, **review every single output** before deciding which one(s) to use — do not just pick the first image
7. inspect what is wrong
8. revise only the necessary sections
9. prefer prompt improvement over random model hopping

**IMPORTANT**: state of the art image generation models are expensive. **Check with the user** before revising images.

The fastest path to better image output is usually **clearer direction, cleaner hierarchy, and more deliberate visual language**.
