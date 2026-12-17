import { chromium } from "playwright";
import assert from "node:assert/strict";
import { mkdirSync } from "node:fs";
mkdirSync("qa-output", { recursive: true });
const browser = await chromium.launch({ channel: "msedge" });
try {
  for (const width of [390, 1440])
    for (const reducedMotion of ["no-preference", "reduce"]) {
      const p = await browser.newPage({
        viewport: { width, height: 900 },
        reducedMotion,
      });
      await p.addInitScript(() => {
        window.started = [];
        document.addEventListener("animationstart", (e) =>
          window.started.push(e.animationName),
        );
      });
      await p.goto(process.env.BASE || "http://127.0.0.1:3000");
      await p.waitForTimeout(1450);
      const enabled = reducedMotion === "no-preference";
      const starts = await p.evaluate(() => window.started);
      console.log(width, reducedMotion, starts);
      assert.deepEqual(starts, enabled ? Array(5).fill("rise") : []);
      assert.equal(
        await p.evaluate(
          () =>
            document.getAnimations().filter((a) => a.playState === "running")
              .length,
        ),
        0,
      );
      const canvas = p.locator("canvas");
      assert.equal(await canvas.isVisible(), enabled);
      if (enabled) {
        const frame = () => canvas.evaluate((el) => el.toDataURL());
        const before = await frame();
        await canvas.hover();
        await p.waitForTimeout(200);
        assert.ok(before !== (await frame()));
        await p.screenshot({ path: "qa-output/motion" + width + ".png" });
        const pause = p.getByRole("button", { name: "Pause signal" });
        await pause.focus();
        await p.keyboard.press("Space");
        await p.getByRole("button", { name: "Play signal" }).waitFor();
        await p.waitForTimeout(100);
        const frozen = await frame();
        await p.waitForTimeout(250);
        assert.ok(frozen === (await frame()));
        await p.keyboard.press("Enter");
        await p.waitForTimeout(300);
        assert.ok(frozen !== (await frame()));
      }
      await p.locator("article h3 a").first().focus();
      await p.waitForTimeout(300);
      assert.equal(
        await p
          .locator("article .diagram")
          .first()
          .evaluate((el) => getComputedStyle(el).transform !== "none"),
        enabled,
      );
      await p.close();
    }
} finally {
  await browser.close();
}
