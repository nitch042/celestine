// Copies the web app into ./www for Capacitor. Works from the repo root (GitHub) or from the release kit (../web).
const fs = require("fs"), path = require("path");
const here = __dirname;
const src = fs.existsSync(path.join(here, "..", "index.html")) ? path.join(here, "..") : path.join(here, "..", "web");
const dst = path.join(here, "www");
fs.rmSync(dst, { recursive: true, force: true });
fs.mkdirSync(dst, { recursive: true });
for (const name of ["index.html", "manifest.webmanifest", "cards", "icons"]) {
  fs.cpSync(path.join(src, name), path.join(dst, name), { recursive: true });
}
console.log("www ready from", src, "->", fs.readdirSync(dst).join(", "));
