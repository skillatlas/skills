# Types, sizes and channels

## Types of infographic

Pick the type from what the reader needs to learn. One graphic, one job.

| Type | Answers | Layout | Draw exactly in the comp |
| --- | --- | --- | --- |
| Feature callouts | What makes it good? | Product in the centre, three to six callouts with leader lines, optional badge row | Leader dots on the product |
| Comparison | Why this one and not the other? | Two columns or a table, ours and theirs, five to seven rows | Ticks, crosses, row grid |
| Size and dimensions | Will it fit? | Product with dimension lines, a familiar object for scale, a few stat tiles | Dimension lines and values |
| How to use | How do I use it? | Three to five numbered steps in a row, grid or zigzag | Step numerals, connectors |
| What's in the box | What do I get? | Each item laid out and labelled | Labels and counts |
| Ingredients or materials | What is it made of? | Product or cut-away with labelled parts | Labels, percentages |
| Data or chart | How much better? | One chart, one headline finding, a source line | The whole chart |
| Benefits with proof | Why believe it? | Product, three benefit points, one small chart or stat as evidence, optional badge row | The chart, the values on it |
| Before and after | What changes? | Two matched panels with a divider | Divider and labels |
| Benefits with lifestyle photo | How will it feel? | Full-bleed photo, three short overlays | Overlay cards |
| Size or variant guide | Which one do I pick? | Table of variants with the recommended row marked | The whole table |
| Buyer's guide (tall) | Everything, in order | Stacked sections, each one of the types above | Every table and chart |

Rules of thumb:

- Three to six points per graphic. Seven is a second graphic.
- Titles of two to five words. Descriptions of one line.
- One focal point. If the product is the hero, it takes at least a third of the canvas. In a benefits or data graphic the product can be smaller, but it should still be the largest single object.
- A listing gallery is a sequence. Give each image a different job: callouts, then dimensions, then how to use, then comparison, then lifestyle.

## Canvas by channel

Channel rules change. Check the current spec when the output is for upload, and tell the user which size you used.

| Channel | Size to make | Notes |
| --- | --- | --- |
| Amazon listing, gallery images | 1:1, 2048 × 2048 | Amazon asks for at least 1000 px on the longest side for zoom and at most 10,000 px. Many sellers use 1600 px or more |
| Amazon main image | Not an infographic | Pure white background, product only, no text or graphics. Do not put an infographic in the main slot |
| Amazon A+ standard header | 970 × 600 | Make at 16:9 or 3:2 with the design inside a centred 970:600 area, then crop |
| Amazon A+ premium full width | 1464 × 600 | Make at 21:9 with the design inside a centred 1464:600 area, then crop |
| Shopify and other product pages | 1:1 at 2048 × 2048, or 4:5 | Match the ratio of the store's other gallery images |
| Product-page explainer band | 16:9 or 21:9 | Design for the width it will be shown at; type shrinks on phones |
| Instagram or Facebook feed | 4:5 | 1:1 also fine |
| Stories, Reels cover, TikTok | 9:16 | Keep the top and bottom 12% clear of text |
| Pinterest | 2:3 | Tall guides do well; keep the headline in the top third |
| Blog or email | 3:2 or 16:9 | Email clients shrink images; use larger type |
| Slide | 16:9 | One idea |

A+ module sizes vary by module. The A+ Content Manager shows the expected size beside each image slot; use that number.

## When the target ratio is not a preset

The model returns only preset ratios: 1:1, 2:3, 3:2, 3:4, 4:3, 4:5, 5:4, 9:16, 16:9, 21:9, 1:4, 4:1, 1:8, 8:1.

1. Pick the nearest preset that contains the target shape.
2. Build the comp at the preset ratio. Draw the background to the full canvas and keep all content inside the centred target area.
3. Generate, check, then crop to the target: `node <skill>/scripts/rasterize.mjs render.jpg final.png --crop x,y,w,h`. Add `--scale` to land on the exact pixel size.

## Marketplace and claim rules

- Every claim, number and badge comes from the user or their product data. Do not add "No. 1", "best", "clinically proven", "eco-friendly", "FDA approved", award badges, star ratings or review quotes unless the user supplies them and can back them.
- Do not add a competitor's name or logo. Use "ordinary bottle", not a brand.
- Do not add prices, discounts, shipping promises or contact details to marketplace images. Marketplaces reject them.
- Comparisons must compare like with like. State the test condition in small print when a number depends on one.
- If the product photo shows a logo, keep it as photographed. Do not add logos that are not in the user's assets.
