const fs = require("node:fs");
const path = require("node:path");

const root = path.resolve(__dirname, "..");
const requiredFiles = [
  "index.html",
  "styles.css",
  "script.js",
  "manifest.webmanifest",
  "icon.svg",
  "sw.js",
];

for (const file of requiredFiles) {
  const filePath = path.join(root, file);
  if (!fs.existsSync(filePath) || fs.statSync(filePath).size === 0) {
    throw new Error(`Required production file missing or empty: ${file}`);
  }
}

const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
for (const reference of ["styles.css", "script.js", "manifest.webmanifest", "icon.svg", "sw.js"]) {
  if (!html.includes(reference)) {
    throw new Error(`index.html does not reference ${reference}`);
  }
}

if (!html.includes('<html lang="de">')) {
  throw new Error("index.html must declare German language");
}

console.log("Production file validation passed.");
