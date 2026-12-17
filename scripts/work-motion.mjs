import { chromium } from "playwright";
import assert from "node:assert/strict";
import { mkdirSync } from "node:fs";
mkdirSync("qa-output", { recursive: true });
const base = process.env.BASE || "http://127.0.0.1:3000";
const browser = await chromium.launch({ channel: "msedge" });
try {
  for (const width of [390, 1440]) {
    const page = await browser.newPage({
      viewport: { width, height: 900 },
      reducedMotion: "no-preference",
    });
    await page.goto(base);
    await page.waitForTimeout(1300);
    await page.evaluate(() => {
      window.positions = [];
      addEventListener("scroll", () => window.positions.push(scrollY));
    });
    await page.locator("a.primary").click();
    await page.waitForTimeout(1100);
    const [count, top] = await page.evaluate(() => [
      window.positions.length,
      document.querySelector("#work").getBoundingClientRect().top,
    ]);
    console.log(width, count, top);
    assert.ok(count > 2 && Math.abs(top - 32) < 2);
    for (const slug of ["promptshield", "mindpulse", "escrowgig"]) {
      const panel = page.locator("." + slug);
      await panel.evaluate((el) =>
        el.scrollIntoView({ behavior: "instant", block: "center" }),
      );
      await page.waitForSelector("." + slug + ".tracing");
      const animations = () =>
        panel.evaluate(
          (el) =>
            el
              .getAnimations({ subtree: true })
              .filter(
                (a) => a instanceof CSSAnimation && a.playState === "running",
              ).length,
        );
      await page.waitForTimeout(300);
      assert.ok(
        await panel.evaluate((el) =>
          el
            .getAnimations({ subtree: true })
            .some((a) => a.animationName === "scan"),
        ),
      );
      await page.waitForTimeout(2300);
      assert.equal(await animations(), 0);
      await panel.locator("button").click();
      await page.waitForTimeout(150);
      assert.ok(await animations());
      await page.waitForTimeout(slug === "mindpulse" ? 1170 : 645);
      await panel.screenshot({ path: "qa-output/" + slug + width + ".png" });
    }
    for (const slug of ["promptshield", "mindpulse", "escrowgig"]) {
      await page.goto(base + "/work/" + slug);
      await page.locator(".diagram").scrollIntoViewIfNeeded();
      await page.waitForSelector(".tracing");
    }
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto(base);
    await page.locator("a.primary").click();
    assert.equal(await page.locator(".replay").count(), 0);
    assert.equal(
      await page.evaluate(
        () => getComputedStyle(document.documentElement).scrollBehavior,
      ),
      "auto",
    );
    await page.close();
  }
} finally {
  await browser.close();
}
