import { chromium } from "playwright";
import assert from "node:assert/strict";
const browser = await chromium.launch({ channel: "msedge" });
try {
  for (const touch of [false, true]) {
    const p = await browser.newPage({
      hasTouch: touch,
      isMobile: touch,
      viewport: { width: touch ? 390 : 1440, height: 900 },
      reducedMotion: "no-preference",
    });
    await p.goto(process.env.BASE || "http://127.0.0.1:3000");
    await p.waitForTimeout(1300);
    const light = p.locator(".pointer-glow");
    const active = () =>
      light.evaluate((el) => el.classList.contains("moving"));
    if (touch) {
      await p.touchscreen.tap(100, 110);
      assert.equal(await active(), false);
      console.log("touch passed");
      continue;
    }
    await p.mouse.move(740, 345, { steps: 8 });
    await p.waitForTimeout(75);
    const result = await light.evaluate((el) => [
      getComputedStyle(el).opacity,
      getComputedStyle(el).pointerEvents,
      el.getBoundingClientRect().left,
      el.getBoundingClientRect().top,
    ]);
    console.log(result);
    assert.deepEqual(result.slice(1), ["none", 668, 273]);
    assert.ok(+result[0] > 0.5);
    await p.screenshot({ path: "qa-output/glow.png" });
    await p.waitForTimeout(550);
    assert.equal(
      await light.evaluate((el) => getComputedStyle(el).opacity),
      "0",
    );
    await p.locator(".primary").click();
    assert.ok(p.url().endsWith("#work"));
    await p.emulateMedia({ reducedMotion: "reduce" });
    await p.mouse.move(630, 300);
    assert.equal(await light.isVisible(), false);
    console.log("movement, fade, click and reduced motion passed");
  }
} finally {
  await browser.close();
}
