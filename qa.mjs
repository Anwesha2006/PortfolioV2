import { chromium } from "playwright";
import { mkdirSync } from "node:fs";
mkdirSync("qa-output", { recursive: true });
const browser = await chromium.launch({ channel: "msedge" });
const base = process.env.BASE || "http://127.0.0.1:3000";
const page = await browser.newPage({ reducedMotion: "reduce" });
page.on("pageerror", (e) => console.log(e.message));
page.on("console", (m) => {
  if (m.type() === "error") console.log(m.text().slice(0, 120));
});
const paths = [
  "/",
  "/resume",
  "/work/promptshield",
  "/work/mindpulse",
  "/work/escrowgig",
  "/missing",
];
for (const path of paths) {
  const res = await page.goto(base + path);
  console.log(path, res.status());
  await page.evaluate(() => document.fonts.ready);
  if (path === "/")
    console.log(
      "Initial encoded bytes (total, scripts)",
      await page.evaluate(() => {
        const entries = [
          ...performance.getEntriesByType("navigation"),
          ...performance.getEntriesByType("resource"),
        ];
        const sum = (items) => items.reduce((n, e) => n + e.encodedBodySize, 0);
        return [
          sum(entries),
          sum(
            entries.filter(
              (e) => e.initiatorType === "script" || e.name.endsWith(".js"),
            ),
          ),
        ];
      }),
    );
  for (const href of await page
    .locator("a")
    .evaluateAll((nodes) => nodes.map((a) => a.getAttribute("href")))) {
    if (href.startsWith("/") && !paths.includes(href.split("#")[0]))
      console.log("unknown", href);
  }
  for (const width of [320, 360, 390, 768, 1024, 1440, 1920]) {
    await page.setViewportSize({ width, height: width < 600 ? 844 : 900 });
    if (
      await page.evaluate(
        () => document.documentElement.scrollWidth > innerWidth,
      )
    )
      console.log("overflow", width);
    if (path === "/" && [390, 1440].includes(width)) {
      for (const fullPage of [false, true])
        await page.screenshot({
          path: "qa-output/" + width + (fullPage ? "full" : "") + ".png",
          fullPage,
        });
      console.log(width, await page.locator("h1").boundingBox());
    }
  }
  await page.addScriptTag({ path: "node_modules/axe-core/axe.min.js" });
  console.log(
    await page.evaluate(async () =>
      (await axe.run()).violations.map((v) => [v.id, v.nodes[0].target]),
    ),
  );
  if (path === "/resume")
    await page.pdf({ path: "qa-output/resume.pdf", format: "A4" });
}
await page.setViewportSize({ width: 390, height: 844 });
await page.goto(base);
await page.keyboard.press("Tab");
console.log(
  "focus",
  await page.evaluate(() => document.activeElement.textContent.slice(0, 30)),
);
await page.keyboard.press("Enter");
await page.getByText("Explore my work", { exact: false }).click();
console.log(page.url());
await page.evaluate(() =>
  Object.defineProperty(navigator, "clipboard", {
    configurable: true,
    value: {
      writeText: async (text) => {
        if (text !== "Anwesha.birati@gmail.com") throw Error();
      },
    },
  }),
);
await page.getByRole("button", { name: "Copy email" }).click();
console.log(await page.getByRole("status").innerText());
await page.evaluate(() =>
  Object.defineProperty(navigator, "clipboard", { value: null }),
);
await page.getByRole("button", { name: "Copy email" }).click();
console.log(await page.getByRole("status").innerText());
const plain = await browser.newPage({ javaScriptEnabled: false });
for (const path of paths.slice(0, -1)) {
  await plain.goto(base + path);
  console.log(
    path,
    await plain.locator("h1").innerText(),
    (await plain.locator("main").innerText()).length,
  );
}
await browser.close();
