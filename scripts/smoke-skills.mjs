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

const url = process.env.SMOKE_URL || "http://localhost:3000/";
console.log("Opening", url);
await page.goto(url, { waitUntil: "domcontentloaded", timeout: 60000 });
await page.waitForTimeout(5200);

await page.locator("#skills").scrollIntoViewIfNeeded();
await page.waitForTimeout(1500);
await page.screenshot({ path: path.join(outDir, "05-skills.png"), fullPage: false });

const arsenal = await page.getByText("My Arsenal", { exact: false }).isVisible();
const techTitle = await page.getByText("Technologies i", { exact: false }).isVisible();
const reactIcon = await page.locator('img[src*="react"]').first().isVisible().catch(() => false);
const keyword = await page.locator("#skills h2").innerText();

console.log({ arsenal, techTitle, reactIcon, keyword });
await browser.close();
