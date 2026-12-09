#!/usr/bin/env node
// Rasterise an SVG comp to PNG with a headless Chromium browser.
// Also crops or scales a PNG, JPEG or WebP: pass the image in place of the SVG.
// rsvg, ImageMagick and Inkscape drop <foreignObject>, so a browser is the only safe renderer.
//
//   node rasterize.mjs comp.svg out.png [--theme wire|comp|text]
//                                       [--crop x,y,w,h] [--scale 2] [--transparent] [--wait 3000]
//
// --theme        sets the class on the root <svg>, which the template's CSS reads
// --crop         renders only that rectangle of the comp (in comp units)
// --scale        multiplies the output size
// --transparent  keeps the page background transparent (implied by --theme text)
// --wait         milliseconds to let web fonts and images load
import { readFileSync, writeFileSync, rmSync } from "node:fs";
import path from "node:path";
import { assertParses, imageSize, parseArgs, shoot } from "./chrome.mjs";

const { pos, opt } = parseArgs(process.argv.slice(2), ["transparent"]);
if (pos.length !== 2) {
  console.error("usage: rasterize.mjs <comp.svg|image> <out.png> [--theme name] [--crop x,y,w,h] [--scale n] [--transparent] [--wait ms]");
  process.exit(2);
}
const [src, out] = pos;
let svg;
if (/\.(png|jpe?g|webp)$/i.test(src)) {
  // A raster image: wrap it so the same crop and scale options apply.
  const { width, height } = imageSize(src);
  svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}"><image href="${path.basename(src)}" width="${width}" height="${height}"/></svg>`;
} else {
  svg = readFileSync(src, "utf8").replace(/^﻿?\s*<\?xml[^>]*\?>/, "").replace(/<!DOCTYPE[^>]*>/i, "");
}

const open = svg.match(/<svg\b[^>]*>/);
if (!open) throw new Error(`${src} has no <svg> element`);
const box = open[0].match(/viewBox\s*=\s*["']\s*([-\d.]+)[\s,]+([-\d.]+)[\s,]+([\d.]+)[\s,]+([\d.]+)/);
if (!box) throw new Error(`${src}: the root <svg> needs a viewBox, for example viewBox="0 0 2000 2000"`);
const [W, H] = [Number(box[3]), Number(box[4])];

// Rewrite the root tag: fixed size, chosen theme class.
let root = open[0]
  .replace(/\s(width|height|x|y)\s*=\s*["'][^"']*["']/g, "")
  .replace(/<svg\b/, `<svg x="0" y="0" width="${W}" height="${H}"`);
if (opt.theme) {
  root = /\sclass\s*=/.test(root)
    ? root.replace(/\sclass\s*=\s*["'][^"']*["']/, ` class="${opt.theme}"`)
    : root.replace(/<svg\b/, `<svg class="${opt.theme}"`);
}
svg = svg.replace(open[0], root);

const crop = opt.crop ? opt.crop.split(",").map(Number) : [0, 0, W, H];
if (crop.length !== 4 || crop.some(Number.isNaN)) throw new Error("--crop takes x,y,w,h");
const scale = Number(opt.scale ?? 1);
const outW = Math.round(crop[2] * scale);
const outH = Math.round(crop[3] * scale);

// Nest the comp inside an outer <svg> whose viewBox does the cropping and scaling.
// The wrapper sits beside the source so relative hrefs (product photo, fonts) still resolve.
const wrapper = path.join(path.dirname(path.resolve(src)), `.raster-${process.pid}.svg`);
writeFileSync(
  wrapper,
  `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="${outW}" height="${outH}" viewBox="${crop.join(" ")}">${svg}</svg>`,
);
try {
  assertParses(wrapper);
  shoot(wrapper, out, outW, outH, {
    transparent: Boolean(opt.transparent) || opt.theme === "text" || /\.(png|webp)$/i.test(src),
    wait: Number(opt.wait ?? 0),
  });
} finally {
  rmSync(wrapper, { force: true });
}
console.log(`${out} ${outW}x${outH}`);
