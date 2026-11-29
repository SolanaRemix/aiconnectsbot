import { chromium } from "playwright";
import { mkdir, readFile, writeFile } from "node:fs/promises";

const svg = await readFile(new URL("../public/brand/bot-avatar.svg", import.meta.url), "utf8");
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 640, height: 640 } });
await page.setContent(`<!doctype html><style>html,body{margin:0;background:#080b16}</style>${svg}`);
const png = await page.screenshot({ type: "png" });
const jpeg = await page.screenshot({ type: "jpeg", quality: 90 });
await browser.close();
await mkdir(new URL("../public/brand/", import.meta.url), { recursive: true });
await writeFile(new URL("../public/brand/bot-avatar.png", import.meta.url), png);
await writeFile(new URL("../public/brand/bot-avatar.jpg", import.meta.url), jpeg);
console.log(`avatar ${jpeg.length} bytes`);
