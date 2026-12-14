// Copies the web app into www/, which Capacitor bundles into the iOS app.
// The repo root stays the GitHub Pages site; www/ is generated, so don't edit it.
const fs = require("fs");
const path = require("path");
const root = path.join(__dirname, "..");
const out = path.join(root, "www");
const FILES = ["index.html", "certs.js", "manifest.webmanifest", "icon-180.png", "icon-192.png", "icon-512.png"];
fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(out);
for (const f of FILES) fs.copyFileSync(path.join(root, f), path.join(out, f));
console.log(`Copied ${FILES.length} files to www/`);
