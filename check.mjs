import { mkdirSync } from "node:fs";
mkdirSync(".research", { recursive: true });
import { chromium } from "playwright";
import sharp from "sharp";
import { pathToFileURL } from "node:url";
const b = await chromium.launch({ channel: "chrome" });
try {
  await Promise.all(
    [390, 1440].map(async (width) => {
      const p = await b.newPage({
        viewport: { width, height: 844 },
        deviceScaleFactor: 0.35,
        isMobile: width < 500,
        hasTouch: width < 500,
      });
      p.on("pageerror", (e) => console.log(e.message));
      await p.goto(process.argv[2] || pathToFileURL("Lavera-Demo.html").href);
      await p.waitForTimeout(1200);
      const size = await p.evaluate(() => [
        document.body.scrollHeight,
        document.body.scrollWidth,
        ...Array.from(document.querySelectorAll("main>section")).map(
          (el) => el.offsetHeight,
        ),
      ]);
      console.log(width, size);
      let frames = [],
        w = width === 390 ? 95 : 206,
        h = Math.round((w * 844) / width),
        cols = width === 390 ? 9 : 5;
      for (let y = 0; y < size[0]; y += 520) {
        await p.evaluate((y) => window.scrollTo(0, y), y);
        await p.waitForTimeout(150);
        const input = await sharp(await p.screenshot())
          .resize(w, h)
          .png()
          .toBuffer();
        frames.push({
          input,
          left: (frames.length % cols) * w,
          top: Math.floor(frames.length / cols) * h,
        });
      }
      await sharp({
        create: {
          width: cols * w,
          height: Math.ceil(frames.length / cols) * h,
          channels: 3,
          background: "white",
        },
      })
        .composite(frames)
        .jpeg()
        .toFile(".research/" + width + "test.jpg");
    }),
  );
} finally {
  await b.close();
}
