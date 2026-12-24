import { mkdirSync } from "node:fs";
mkdirSync(".research", { recursive: true });
import { chromium } from "playwright";
import { pathToFileURL } from "node:url";
import assert from "node:assert/strict";
const b = await chromium.launch({ channel: "chrome" });
try {
  await Promise.all(
    [390, 1440].map(async (width) => {
      const p = await b.newPage({
        viewport: { width, height: 844 },
        deviceScaleFactor: 0.5,
      });
      p.setDefaultTimeout(4500);
      p.on("pageerror", console.error);
      const url = pathToFileURL("Lavera-Demo.html").href;
      await p.goto(url);
      await p.waitForTimeout(650);
      await p.mouse.wheel(0, 165);
      await p.waitForTimeout(780);
      assert(await p.evaluate(() => scrollY > 190));
      await p.screenshot({ path: ".research/blind" + width + ".jpg" });
      for (let i = 0; i < 4; i++) {
        await p.evaluate((i) => {
          const m = document.querySelector(".menu");
          scrollTo(
            0,
            m.offsetTop + ((i + 0.44) * (m.offsetHeight - innerHeight)) / 4,
          );
        }, i);
        await p.waitForTimeout(550);
        assert.equal(
          await p.locator(".preview").getAttribute("data-active"),
          String(i),
        );
      }
      await p.screenshot({ path: ".research/menu" + width + ".jpg" });
      await p.locator(".menu a").last().click();
      for (const page of [
        "hizmetler",
        "hizmetler/sac",
        "hizmetler/tirnak",
        "hizmetler/cilt",
        "hizmetler/makyaj",
        "salon",
        "galeri",
        "randevu",
        "iletisim",
      ]) {
        await p.goto(url + "#/" + page);
        await p.waitForTimeout(220);
        const height = await p.evaluate(() => document.body.scrollHeight);
        assert(height > 1000);
        for (let y = 0; y < height + 400; y += 480) {
          await p.evaluate((y) => scrollTo(0, y), y);
          await p.waitForTimeout(28);
          assert(
            await p.evaluate(
              () => document.documentElement.scrollWidth <= innerWidth,
            ),
            page + width,
          );
        }
        assert(
          await p
            .locator("footer")
            .evaluate(
              (e) => e.getBoundingClientRect().bottom <= innerHeight + 2,
            ),
        );
        await p.locator("summary").first().click();
      }
      const form = p.locator(".contact form");
      for (const [key, value] of Object.entries({
        Ad: "Demo",
        Telefon: "5555555555",
        "E-posta": "test@example.org",
        Mesaj: "Uygun saatler",
      }))
        await form.locator('[name="' + key + '"]').fill(value);
      await form.locator("select").first().selectOption({ index: 1 });
      await form.locator("button").click();
      await form.getByText(/Şube — Nişantaşı/).waitFor();
      console.log(width, "passed");
    }),
  );
} finally {
  await b.close();
}
