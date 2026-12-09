#!/usr/bin/env node
// Make the images you need to check a render by eye.
//
//   node inspect.mjs compare comp.png render.png sheet.png
//       Three panels: the comp, the render, and the render with the comp ghosted over it in magenta.
//       Doubled or offset magenta means the render moved something.
//
//   node inspect.mjs tiles render.png tiles/ [--tile 1280] [--overlap 64]
//       Cuts the render into full-resolution tiles (r1c1.png, r1c2.png ...).
//       Proofread from these. A whole 2K image shown to a vision model is downscaled, and small text is lost.
//
//   node inspect.mjs colours render.jpg 60,60 1024,300 [--expect "#F6F0E4"]
//       Prints the colour at each x,y point (averaged over a 9 px square).
//       With --expect, also says how far each point is from that colour.
//
//   node inspect.mjs bounds cutout.png
//       Says whether a PNG has real transparency, and prints the box around its visible pixels.
//       Use it to check a cut-out or a layer, and to trim a cut-out's empty margin.
import { mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import zlib from "node:zlib";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { dumpDom, imageSize, parseArgs, shoot } from "./chrome.mjs";

const { pos, opt } = parseArgs(process.argv.slice(2));
const [mode, ...rest] = pos;
const url = (f) => pathToFileURL(path.resolve(f)).href;
const page = (dir, html) => {
  const f = path.join(dir, `.inspect-${process.pid}.html`);
  writeFileSync(f, `<!doctype html><meta charset="utf-8"><style>html,body{margin:0;background:#fff;overflow:hidden}</style>${html}`);
  return f;
};

if (mode === "compare" && rest.length === 3) {
  const [comp, render, out] = rest;
  const { width, height } = imageSize(render);
  const w = Math.min(width, 900);
  const h = Math.round((height * w) / width);
  const gap = 12;
  const img = (f, css = "") => `<img src="${url(f)}" style="position:absolute;inset:0;width:${w}px;height:${h}px;${css}">`;
  const cell = (i, inner) => `<div style="position:absolute;left:${i * (w + gap)}px;top:0;width:${w}px;height:${h}px;isolation:isolate">${inner}</div>`;
  // Ghost: the comp's dark ink turned magenta, multiplied over a faded render.
  const ghost =
    img(render, "opacity:.55") +
    `<div style="position:absolute;inset:0;mix-blend-mode:multiply;isolation:isolate;background:#f0f">${img(comp, "mix-blend-mode:screen;filter:grayscale(1) contrast(1.6)")}</div>`;
  const f = page(path.dirname(path.resolve(out)), cell(0, img(comp)) + cell(1, img(render)) + cell(2, ghost));
  try {
    shoot(f, out, w * 3 + gap * 2, h);
  } finally {
    rmSync(f, { force: true });
  }
  console.log(`${out}: comp | render | comp ghosted in magenta over render`);
} else if (mode === "tiles" && rest.length === 2) {
  const [render, dir] = rest;
  const { width, height } = imageSize(render);
  const tile = Number(opt.tile ?? 1280);
  const overlap = Number(opt.overlap ?? 64);
  const step = tile - overlap;
  const cols = Math.max(1, Math.ceil((width - overlap) / step));
  const rows = Math.max(1, Math.ceil((height - overlap) / step));
  mkdirSync(dir, { recursive: true });
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      // Spread the tiles evenly, so the overlap is shared and no two tiles nearly coincide.
      const x = cols > 1 ? Math.round((c * (width - tile)) / (cols - 1)) : 0;
      const y = rows > 1 ? Math.round((r * (height - tile)) / (rows - 1)) : 0;
      const w = Math.min(tile, width);
      const h = Math.min(tile, height);
      const f = page(dir, `<img src="${url(render)}" style="position:absolute;left:${-x}px;top:${-y}px;width:${width}px;height:${height}px">`);
      const out = path.join(dir, `r${r + 1}c${c + 1}.png`);
      try {
        shoot(f, out, w, h);
      } finally {
        rmSync(f, { force: true });
      }
      console.log(`${out} x=${x} y=${y} ${w}x${h}`);
    }
  }
  console.log(`${rows * cols} tiles from ${width}x${height}`);
} else if (mode === "colours" && rest.length >= 2) {
  const [image, ...points] = rest;
  const pts = points.map((p) => p.split(",").map(Number));
  if (pts.some((p) => p.length !== 2 || p.some(Number.isNaN))) throw new Error("points are x,y pairs, for example 60,60");
  const f = page(
    path.dirname(path.resolve(image)),
    `<canvas id="c"></canvas><pre id="out"></pre><script>
      const img = new Image();
      img.onload = () => {
        const c = document.getElementById("c");
        c.width = img.naturalWidth; c.height = img.naturalHeight;
        const g = c.getContext("2d", { willReadFrequently: true });
        g.drawImage(img, 0, 0);
        const res = ${JSON.stringify(pts)}.map(([x, y]) => {
          const d = g.getImageData(Math.max(0, x - 4), Math.max(0, y - 4), 9, 9).data;
          const s = [0, 0, 0];
          for (let i = 0; i < d.length; i += 4) for (let k = 0; k < 3; k++) s[k] += d[i + k];
          return s.map((v) => Math.round(v / (d.length / 4)));
        });
        document.getElementById("out").textContent = "RESULT" + JSON.stringify(res);
      };
      img.src = ${JSON.stringify(url(image))};
    </script>`,
  );
  let dom;
  try {
    dom = dumpDom(f, 3000);
  } finally {
    rmSync(f, { force: true });
  }
  const found = dom.match(/RESULT(\[[^<]*\])/);
  if (!found) throw new Error("Could not read pixels from the image.");
  const hex = (rgb) => "#" + rgb.map((v) => v.toString(16).padStart(2, "0")).join("").toUpperCase();
  const want = opt.expect ? opt.expect.replace("#", "").match(/../g).map((h) => parseInt(h, 16)) : null;
  JSON.parse(found[1]).forEach((rgb, i) => {
    const off = want ? `  off ${hex(want)} by ${Math.max(...rgb.map((v, k) => Math.abs(v - want[k])))} of 255` : "";
    console.log(`${points[i]}  ${hex(rgb)}${off}`);
  });
} else if (mode === "bounds" && rest.length === 1) {
  const b = readFileSync(rest[0]);
  if (b.readUInt32BE(0) !== 0x89504e47) {
    console.log(`${rest[0]}: not a PNG, so it has no transparency`);
    process.exit(0);
  }
  const width = b.readUInt32BE(16);
  const height = b.readUInt32BE(20);
  const [depth, colour, , , interlace] = b.subarray(24, 29);
  if (colour !== 6 && colour !== 4) {
    console.log(`${rest[0]}: ${width}x${height}, no alpha channel (fully opaque)`);
    process.exit(0);
  }
  if (depth !== 8 || interlace !== 0) throw new Error("bounds reads 8-bit, non-interlaced PNGs only");
  const chunks = [];
  for (let i = 8; i < b.length; ) {
    const len = b.readUInt32BE(i);
    if (b.toString("ascii", i + 4, i + 8) === "IDAT") chunks.push(b.subarray(i + 8, i + 8 + len));
    i += 12 + len;
  }
  const raw = zlib.inflateSync(Buffer.concat(chunks));
  const bpp = colour === 6 ? 4 : 2;
  const stride = width * bpp;
  let prev = Buffer.alloc(stride);
  let [x0, y0, x1, y1, clear] = [width, height, -1, -1, 0];
  for (let y = 0; y < height; y++) {
    const filter = raw[y * (stride + 1)];
    const line = Buffer.from(raw.subarray(y * (stride + 1) + 1, (y + 1) * (stride + 1)));
    for (let i = 0; i < stride; i++) {
      const a = i >= bpp ? line[i - bpp] : 0;
      const up = prev[i];
      const c = i >= bpp ? prev[i - bpp] : 0;
      if (filter === 1) line[i] = (line[i] + a) & 255;
      else if (filter === 2) line[i] = (line[i] + up) & 255;
      else if (filter === 3) line[i] = (line[i] + ((a + up) >> 1)) & 255;
      else if (filter === 4) {
        const p = a + up - c;
        const [pa, pb, pc] = [Math.abs(p - a), Math.abs(p - up), Math.abs(p - c)];
        line[i] = (line[i] + (pa <= pb && pa <= pc ? a : pb <= pc ? up : c)) & 255;
      }
    }
    for (let x = 0; x < width; x++) {
      const alpha = line[x * bpp + bpp - 1];
      if (alpha < 8) clear++;
      if (alpha > 128) {
        if (x < x0) x0 = x;
        if (x > x1) x1 = x;
        if (y < y0) y0 = y;
        if (y > y1) y1 = y;
      }
    }
    prev = line;
  }
  const share = Math.round((100 * clear) / (width * height));
  if (x1 < 0) console.log(`${rest[0]}: ${width}x${height}, fully transparent`);
  else {
    console.log(`${rest[0]}: ${width}x${height}, ${share}% transparent`);
    console.log(`visible box: x=${x0} y=${y0} width=${x1 - x0 + 1} height=${y1 - y0 + 1}`);
    if (share === 0) console.log("No transparent pixels: the background was painted in, not removed.");
  }
} else {
  console.error("usage: inspect.mjs compare <comp.png> <render.png> <sheet.png>\n       inspect.mjs tiles <render.png> <dir> [--tile 1280] [--overlap 64]\n       inspect.mjs colours <image> <x,y> [<x,y> ...] [--expect #RRGGBB]\n       inspect.mjs bounds <image.png>");
  process.exit(2);
}
