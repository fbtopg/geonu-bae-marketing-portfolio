import { existsSync, readFileSync, statSync } from "node:fs";

const requiredFiles = [
  "index.html",
  "styles.css",
  "scripts/main.js",
  "assets/hero-dashboard.png",
  "assets/favicon.svg"
];

const requiredSnippets = [
  "<main id=\"main-content\">",
  "id=\"about\"",
  "id=\"experience\"",
  "id=\"skills\"",
  "id=\"projects\"",
  "id=\"education\"",
  "id=\"contact\"",
  "aria-label=\"Primary\"",
  "application/ld+json",
  "Geonu Bae",
  "13,000",
  "KRW 47 million",
  "prefers-reduced-motion"
];

const failures = [];

for (const file of requiredFiles) {
  if (!existsSync(file)) {
    failures.push(`Missing ${file}`);
    continue;
  }

  if (statSync(file).size === 0) {
    failures.push(`${file} is empty`);
  }
}

const html = existsSync("index.html") ? readFileSync("index.html", "utf8") : "";
const css = existsSync("styles.css") ? readFileSync("styles.css", "utf8") : "";
const combined = `${html}\n${css}`;

for (const snippet of requiredSnippets) {
  if (!combined.includes(snippet)) {
    failures.push(`Missing required snippet: ${snippet}`);
  }
}

if (failures.length > 0) {
  console.error(failures.join("\n"));
  process.exit(1);
}

console.log("Static portfolio checks passed.");
