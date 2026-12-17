import { chromium } from "playwright";
import assert from "node:assert/strict";
import { mkdirSync } from "node:fs";
mkdirSync("qa-output", { recursive: true });
const browser = await chromium.launch({ channel: "msedge" });
try {
  for (const width of [390, 1440]) {
    const p = await browser.newPage({
      viewport: { width, height: 900 },
      reducedMotion: "no-preference",
    });
    await p.addInitScript(() => {
      window.started = [];
      document.addEventListener("animationstart", (e) =>
        window.started.push(e.animationName),
      );
    });
    await p.goto(process.env.BASE || "http://127.0.0.1:3000");
    const canvas = p.locator("canvas");
    await canvas.waitFor({ timeout: 5000 });
    await p.waitForTimeout(1100);
    assert.equal(
      await p.evaluate(
        () => window.started.filter((n) => n === "hero-arrival").length,
      ),
      4,
    );
    const frame = () => canvas.evaluate((el) => el.toDataURL());
    const before = await frame();
    await p.waitForTimeout(250);
    assert.ok(before !== (await frame()));
    await p.screenshot({ path: "qa-output/hero" + width + ".png" });
    await p.getByRole("button", { name: "Pause signal" }).focus();
    await p.keyboard.press("Space");
    await p.getByRole("button", { name: "Play signal" }).waitFor();
    await p.waitForTimeout(100);
    const frozen = await frame();
    await p.waitForTimeout(250);
    assert.ok(frozen === (await frame()));
    await p.keyboard.press("Enter");
    await p.waitForTimeout(300);
    assert.ok(frozen !== (await frame()));
    await p.emulateMedia({ reducedMotion: "reduce" });
    await canvas.waitFor({ state: "hidden" });
    assert.equal(await p.locator(".signal-field img").isVisible(), true);
    console.log(
      width,
      "entrance, playback, pause, resume, reduced motion passed",
    );
    await p.close();
  }
} finally {
  await browser.close();
}
