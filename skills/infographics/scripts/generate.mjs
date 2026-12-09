#!/usr/bin/env node
// Call an image model on OpenRouter and save every image it returns.
// Use this when a step needs more than one output image (layers), a thinking level, or a transparent PNG.
//
//   node generate.mjs --prompt @prompt.md --out render [--in comp.png --in product.png]
//                     [--aspect 1:1] [--size 1K|2K|4K] [--effort minimal|medium|high]
//                     [--model google/gemini-nano-banana-3]
//
// One image is saved as render.png (or .jpg). Several are saved as render.1.png, render.2.png ...
// Reads the key from OPENROUTER_API_KEY. Never pass a key on the command line.
import { readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { parseArgs } from "./chrome.mjs";

const { opt } = parseArgs(process.argv.slice(2));
if (!opt.prompt || !opt.out) {
  console.error("usage: generate.mjs --prompt @file|text --out stem [--in image ...] [--aspect r] [--size 1K|2K|4K] [--effort level] [--model id]");
  process.exit(2);
}
const key = process.env.OPENROUTER_API_KEY;
if (!key) {
  console.error("OPENROUTER_API_KEY is not set.");
  process.exit(2);
}

const MIME = { ".png": "image/png", ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".webp": "image/webp" };
const prompt = opt.prompt.startsWith("@") ? readFileSync(opt.prompt.slice(1), "utf8") : opt.prompt;
const content = [].concat(opt.in ?? []).map((file) => {
  const mime = MIME[path.extname(file).toLowerCase()];
  if (!mime) throw new Error(`${file}: input images must be PNG, JPEG or WebP`);
  return { type: "image_url", image_url: { url: `data:${mime};base64,${readFileSync(file).toString("base64")}` } };
});
content.push({ type: "text", text: prompt });

const body = {
  model: opt.model ?? "google/gemini-nano-banana-3",
  messages: [{ role: "user", content }],
  modalities: ["image", "text"],
};
const imageConfig = {};
if (opt.aspect) imageConfig.aspect_ratio = opt.aspect;
if (opt.size) imageConfig.image_size = opt.size;
if (Object.keys(imageConfig).length) body.image_config = imageConfig;
if (opt.effort) body.reasoning = { effort: opt.effort };

const started = Date.now();
const res = await fetch("https://openrouter.ai/api/v1/chat/completions", {
  method: "POST",
  headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
  body: JSON.stringify(body),
});
const text = await res.text();
let json;
try {
  json = JSON.parse(text);
} catch {
  console.error(`HTTP ${res.status}: ${text.slice(0, 600)}`);
  process.exit(1);
}
if (!res.ok || json.error) {
  console.error(`HTTP ${res.status}: ${JSON.stringify(json.error ?? json).slice(0, 600)}`);
  process.exit(1);
}

const message = json.choices?.[0]?.message ?? {};
const images = message.images ?? [];
const EXT = { "image/png": "png", "image/jpeg": "jpg", "image/webp": "webp" };
images.forEach((image, i) => {
  const [head, data] = image.image_url.url.split(",", 2);
  const ext = EXT[head.match(/data:([^;]+)/)?.[1]] ?? "bin";
  const file = images.length === 1 ? `${opt.out}.${ext}` : `${opt.out}.${i + 1}.${ext}`;
  writeFileSync(file, Buffer.from(data, "base64"));
  console.log(`saved ${file}`);
});
if (typeof message.content === "string" && message.content.trim()) {
  console.log(`model said: ${message.content.trim().slice(0, 400)}`);
}
const usage = json.usage ?? {};
if (usage.prompt_tokens != null) {
  const out = usage.completion_tokens ?? 0;
  const img = usage.completion_tokens_details?.image_tokens;
  console.log(`tokens: ${usage.prompt_tokens} in, ${out} out${img != null ? ` (${img} image, ${out - img} text and thinking)` : ""}`);
}
const cost = json.usage?.cost;
console.log(`${images.length} image(s) in ${((Date.now() - started) / 1000).toFixed(1)}s${cost != null ? `, $${cost.toFixed(3)}` : ""}`);
if (images.length === 0) {
  console.error("No image came back. Check the prompt, the model id and the aspect ratio.");
  process.exit(1);
}
