// Shared helpers: find a Chromium-based browser, take an exact-size screenshot, read image sizes.
// No dependencies. Node 18+.
import { spawnSync } from "node:child_process";
import { existsSync, mkdtempSync, openSync, readSync, closeSync, rmSync } from "node:fs";
import os from "node:os";
import path from "node:path";
import { pathToFileURL } from "node:url";

// Print one clear line instead of a stack trace.
process.on("uncaughtException", (error) => {
  console.error(`Error: ${error.message}`);
  process.exit(1);
});

const PATHS = {
  darwin: [
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
    "/Applications/Chromium.app/Contents/MacOS/Chromium",
    "/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge",
    "/Applications/Brave Browser.app/Contents/MacOS/Brave Browser",
  ],
  win32: [
    "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
    "C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe",
    "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe",
    "C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe",
  ],
  linux: [],
};
const NAMES = ["google-chrome", "google-chrome-stable", "chromium", "chromium-browser", "microsoft-edge", "brave-browser"];

export function findBrowser() {
  const fromEnv = process.env.CHROME_PATH || process.env.PUPPETEER_EXECUTABLE_PATH;
  if (fromEnv && existsSync(fromEnv)) return fromEnv;
  for (const p of PATHS[process.platform] ?? []) if (existsSync(p)) return p;
  const which = process.platform === "win32" ? "where" : "which";
  for (const name of NAMES) {
    const r = spawnSync(which, [name], { encoding: "utf8" });
    const found = r.status === 0 && r.stdout.split(/\r?\n/)[0].trim();
    if (found) return found;
  }
  throw new Error(
    "No Chromium-based browser found. Install Chrome, Chromium or Edge, or set CHROME_PATH to its executable.",
  );
}

function launch(extra, file) {
  const browser = findBrowser();
  const profile = mkdtempSync(path.join(os.tmpdir(), "infographic-chrome-"));
  const args = [
    "--headless=new",
    "--disable-gpu",
    "--hide-scrollbars",
    "--no-first-run",
    "--no-default-browser-check",
    "--disable-extensions",
    "--allow-file-access-from-files",
    `--user-data-dir=${profile}`,
    ...extra,
  ];
  if (process.platform === "linux" && process.getuid?.() === 0) args.push("--no-sandbox");
  args.push(pathToFileURL(path.resolve(file)).href);
  const r = spawnSync(browser, args, { encoding: "utf8", timeout: 120000, maxBuffer: 256 * 1024 * 1024 });
  rmSync(profile, { recursive: true, force: true });
  return r;
}

// Load a local page, let its scripts run, and return the resulting DOM as text.
export function dumpDom(file, wait = 0) {
  const extra = ["--dump-dom"];
  if (wait > 0) extra.push(`--virtual-time-budget=${wait}`);
  return launch(extra, file).stdout || "";
}

// Throw if the browser could not parse an SVG file. A screenshot of a broken SVG is a
// full-size picture of an error box, which is easy to miss.
export function assertParses(file) {
  const dom = launch(["--dump-dom"], file).stdout || "";
  const at = dom.indexOf("<parsererror");
  if (at === -1) return;
  const message = dom.slice(at, at + 1200).replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
  throw new Error(`The SVG is not well-formed XML. ${message}`);
}

// Screenshot a local file (SVG or HTML) at exactly width x height CSS pixels.
export function shoot(file, outPng, width, height, { transparent = false, wait = 0 } = {}) {
  const extra = [`--window-size=${width},${height}`, "--force-device-scale-factor=1", `--screenshot=${path.resolve(outPng)}`];
  if (transparent) extra.push("--default-background-color=00000000");
  if (wait > 0) extra.push(`--virtual-time-budget=${wait}`);
  rmSync(outPng, { force: true });
  const r = launch(extra, file);
  if (!existsSync(outPng)) {
    throw new Error(`Browser wrote no screenshot.\n${(r.stderr || "").split("\n").slice(-6).join("\n")}`);
  }
  const got = imageSize(outPng);
  if (got.width !== width || got.height !== height) {
    throw new Error(`Screenshot is ${got.width}x${got.height}, expected ${width}x${height}.`);
  }
}

// Width and height of a PNG, JPEG or WebP file.
export function imageSize(file) {
  const fd = openSync(file, "r");
  const buf = Buffer.alloc(256 * 1024);
  const n = readSync(fd, buf, 0, buf.length, 0);
  closeSync(fd);
  const b = buf.subarray(0, n);
  if (b.readUInt32BE(0) === 0x89504e47) return { width: b.readUInt32BE(16), height: b.readUInt32BE(20) };
  if (b[0] === 0xff && b[1] === 0xd8) {
    let i = 2;
    while (i + 9 < b.length) {
      if (b[i] !== 0xff) { i++; continue; }
      const marker = b[i + 1];
      if (marker >= 0xc0 && marker <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(marker)) {
        return { width: b.readUInt16BE(i + 7), height: b.readUInt16BE(i + 5) };
      }
      i += 2 + b.readUInt16BE(i + 2);
    }
  }
  if (b.toString("ascii", 0, 4) === "RIFF" && b.toString("ascii", 8, 12) === "WEBP") {
    const kind = b.toString("ascii", 12, 16);
    if (kind === "VP8X") return { width: 1 + b.readUIntLE(24, 3), height: 1 + b.readUIntLE(27, 3) };
    if (kind === "VP8 ") return { width: b.readUInt16LE(26) & 0x3fff, height: b.readUInt16LE(28) & 0x3fff };
    if (kind === "VP8L") {
      const v = b.readUInt32LE(21);
      return { width: (v & 0x3fff) + 1, height: ((v >> 14) & 0x3fff) + 1 };
    }
  }
  throw new Error(`Cannot read the size of ${file}. Use a PNG, JPEG or WebP.`);
}

// Tiny argv parser: positionals plus --flag and --key value.
export function parseArgs(argv, booleans = []) {
  const pos = [];
  const opt = {};
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (!a.startsWith("--")) { pos.push(a); continue; }
    const key = a.slice(2);
    if (booleans.includes(key)) { opt[key] = true; continue; }
    const value = argv[++i];
    if (value === undefined) throw new Error(`--${key} needs a value`);
    if (key in opt) opt[key] = [].concat(opt[key], value);
    else opt[key] = value;
  }
  return { pos, opt };
}
