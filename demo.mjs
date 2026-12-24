import { readFileSync, writeFileSync } from "node:fs";
const read = (path) => readFileSync("dist" + path, "utf8");
const html = read("/index.html")
  .replace(
    /<script [^>]*src="([^"]+)"><\/script>/,
    (_, path) =>
      '<script type="module">' +
      read(path).replace(/<\/script/gi, "<\\/script") +
      "</script>",
  )
  .replace(/<link rel="stylesheet" [^>]*href="([^"]+)">/, (_, path) => {
    const css = read(path).replace(
      /url\(["']?(\/[^"')]+?\.(webp|woff2))["']?\)/g,
      (_, file, ext) => {
        const mime = ext === "webp" ? "image/webp" : "font/woff2";
        return (
          "url(data:" +
          mime +
          ";base64," +
          readFileSync("dist" + file).toString("base64") +
          ")"
        );
      },
    );
    return "<style>" + css + "</style>";
  });
writeFileSync("Lavera-Demo.html", html);
