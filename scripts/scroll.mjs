import { chromium } from "playwright";
import assert from "node:assert/strict";
const browser = await chromium.launch({ channel: "msedge" });
try {
  for (const width of [390, 1440]) {
    const page = await browser.newPage({ viewport: { width, height: 844 } });
    await page.goto(process.env.BASE || "http://127.0.0.1:3000");
    await page.waitForTimeout(1250);
    for (const [selector, hash] of [
      ["nav a[href='/#about']", "about"],
      [".end a", "top"],
      ["header .outline", "top"],
      ["nav a[href='/#work']", "work"],
      ["article h3 a", "top"],
      [".study a[href='/#work']", "work"],
      ["nav a[href='/#contact']", "contact"],
      [".end a", "top"],
    ]) {
      const link = page.locator(selector).first();
      await link.evaluate((el) =>
        el.scrollIntoView({ behavior: "instant", block: "center" }),
      );
      await page.waitForTimeout(100);
      await page.evaluate(() => {
        window.ys = [];
        window.onscroll = () => window.ys.push(scrollY);
      });
      await link.click();
      await page.waitForTimeout(1300);
      const [steps, y, target] = await page.evaluate(
        (hash) => [
          window.ys.length,
          scrollY,
          hash === "top"
            ? 0
            : Math.min(
                document.documentElement.scrollHeight - innerHeight,
                document.getElementById(hash).getBoundingClientRect().top +
                  scrollY -
                  32,
              ),
        ],
        hash,
      );
      console.log(width, selector, steps, y, target);
      assert.ok(Math.abs(y - target) < 2);
      if (steps > 0) assert.ok(steps > 2);
    }
    await page.close();
  }
} finally {
  await browser.close();
}
