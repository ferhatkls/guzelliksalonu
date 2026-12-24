import { chromium } from "playwright";
import assert from "node:assert/strict";
import { mkdirSync } from "node:fs";
mkdirSync(".research", { recursive: true });
const browser = await chromium.launch({ channel: "chrome" });
try {
  for (const width of [1440, 390]) {
    const p = await browser.newPage({
      viewport: { width, height: 850 },
      reducedMotion: "reduce",
      deviceScaleFactor: 0.6,
    });
    p.setDefaultTimeout(3500);
    p.on("pageerror", console.error);
    await p.goto(process.argv[2] || "http://localhost:5173");
    await p.waitForSelector("h1");
    await p.evaluate(() => document.fonts.ready);
    await p.screenshot({ path: ".research/" + width + ".jpg" });
    await p.locator(".menu a").nth(2).click();
    await p.locator(".split a.pill").click();
    assert.equal(await p.locator("[name=service]").inputValue(), "Cilt Bakımı");
    await p.locator("input").first().fill("Deneme");
    await p.locator("[type=date]").fill("2030-01-01");
    await p.locator("form button").click();
    await p.getByText("Mesajı Kopyala").waitFor();
    for (const title of [
      "Galeri",
      "İletişim",
      "Salonumuz",
      "Hizmetler",
      "Ana Sayfa",
    ]) {
      if (width < 950) await p.locator(".toggle").click();
      await p.locator("nav").getByText(title).click();
      await p.waitForTimeout(120);
      assert(
        await p.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
        title,
      );
      if (title === "Galeri") {
        await p.locator(".frame").first().click();
        await p.locator("dialog button").click();
      }
    }
    console.log(width, "ok");
  }
} finally {
  await browser.close();
}
