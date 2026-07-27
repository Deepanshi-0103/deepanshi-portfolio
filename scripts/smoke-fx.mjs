import { chromium } from "playwright";
import fs from "fs";
import path from "path";

const outDir = path.join(process.cwd(), "test-output");
fs.mkdirSync(outDir, { recursive: true });

const browser = await chromium.launch({ headless: true });
const page = await browser.newPage({
  viewport: { width: 1440, height: 900 },
  reducedMotion: "no-preference",
});

const logs = [];
page.on("console", (msg) => logs.push(`[${msg.type()}] ${msg.text()}`));
page.on("pageerror", (err) => logs.push(`[pageerror] ${err.message}`));

const url = process.env.SMOKE_URL || "http://localhost:3000/";
console.log("Opening", url);
await page.goto(url, { waitUntil: "domcontentloaded", timeout: 60000 });

await page.waitForTimeout(1500);
await page.screenshot({ path: path.join(outDir, "01-loader.png"), fullPage: false });

const loaderText = await page.locator("text=Deepanshi Singhal").first().isVisible().catch(() => false);
const initializing = await page.locator("text=Initializing").isVisible().catch(() => false);
const canvasCountEarly = await page.locator("canvas").count();

console.log({ loaderText, initializing, canvasCountEarly });

await page.waitForTimeout(5000);
await page.screenshot({ path: path.join(outDir, "02-hero.png"), fullPage: false });

const headline = await page.locator("h1").first().innerText().catch(() => "");
const canvasCount = await page.locator("canvas").count();
const aiAndWeb = await page.getByText("AI AND WEB", { exact: false }).first().isVisible().catch(() => false);

console.log({ headline, canvasCount, aiAndWeb });

await page.mouse.move(400, 300);
await page.waitForTimeout(400);
await page.screenshot({ path: path.join(outDir, "03-cursor.png"), fullPage: false });

await page.evaluate(() => window.scrollTo(0, window.innerHeight));
await page.waitForTimeout(1200);
await page.screenshot({ path: path.join(outDir, "04-intro.png"), fullPage: false });

fs.writeFileSync(path.join(outDir, "console.log"), logs.join("\n"));
console.log("--- console ---");
console.log(logs.join("\n"));

await browser.close();
