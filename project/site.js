import fs from "node:fs";
import http from "node:http";
import path from "node:path";
import { fileURLToPath } from "node:url";
process.chdir(fileURLToPath(new URL(".", import.meta.url)));
const mode = process.argv[2],
  root = mode === "dev" ? "src" : "dist";
function page(file) {
  return fs
    .readFileSync("src/" + file, "utf8")
    .replace(/<!--(fa.css|en.css)-->/, (_, css) =>
      fs.readFileSync("src/" + css, "utf8"),
    );
}
if (mode === "build") {
  fs.cpSync("src", "dist", { recursive: true });
  for (let file of ["index.html", "en/index.html"])
    fs.writeFileSync("dist/" + file, page(file));
  console.log("Built dist/");
} else {
  const types = {
    html: "text/html; charset=utf-8",
    js: "text/javascript",
    css: "text/css",
    woff2: "font/woff2",
    avif: "image/avif",
    webp: "image/webp",
    jpg: "image/jpeg",
    json: "application/json",
    xml: "application/xml",
    txt: "text/plain",
    wasm: "application/wasm",
  };
  http
    .createServer((req, res) => {
      let file = new URL(req.url, "http://localhost").pathname.slice(1);
      if (file === "en") return res.writeHead(308, { Location: "/en/" }).end();
      if (file.endsWith("/") || !file) file += "index.html";
      const src = path.resolve(root, file);
      if (
        !src.startsWith(path.resolve(root) + path.sep) ||
        !fs.statSync(src, { throwIfNoEntry: false })?.isFile()
      )
        return res.writeHead(404).end("Unavailable");
      res.writeHead(200, {
        "Content-Type":
          types[file.split(".").pop()] || "application/octet-stream",
        "Cache-Control": "no-store",
      });
      if (mode === "dev" && file.endsWith(".html")) return res.end(page(file));
      fs.createReadStream(src).pipe(res);
    })
    .listen(Number(process.env.PORT || 4188), "127.0.0.1", () =>
      console.log("http://127.0.0.1:" + (process.env.PORT || 4188)),
    );
}
