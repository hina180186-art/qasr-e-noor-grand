/**
 * 5-Minute Rebrand & Hygiene Verification Script
 * Ensures zero hardcoded venue brand names, placeholder phone numbers, or broken external image URLs exist in src/ outside venueConfig.ts.
 */
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

const ROOT = path.resolve(import.meta.dirname, "..");
const SRC = path.join(ROOT, "src");

function walk(dir) {
  const results = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...walk(full));
    } else if (/\.(ts|tsx|css|mjs)$/.test(entry.name)) {
      results.push(full);
    }
  }
  return results;
}

const files = walk(SRC);
const violations = [];

for (const file of files) {
  const rel = path.relative(ROOT, file).replaceAll("\\", "/");
  const content = fs.readFileSync(file, "utf8");

  if (rel !== "src/config/venueConfig.ts") {
    if (/Qasr-e-Noor/i.test(content)) {
      violations.push(`${rel}: hardcoded brand name "Qasr-e-Noor"`);
    }
    if (/923000000000|\+92\s*300\s*0000000/.test(content)) {
      violations.push(`${rel}: hardcoded placeholder phone number`);
    }
    if (/junxion\.dev/i.test(content)) {
      violations.push(`${rel}: hardcoded attribution URL (should read from venueConfig.attribution)`);
    }
  }

  // Zero unconfigured external image URLs
  if (/https?:\/\/[^\s"'`)>]+\.(jpg|jpeg|png|webp|avif|gif)(\?[^\s"'`)>]*)?/i.test(content)) {
    violations.push(`${rel}: external image URL detected`);
  }

  // Zero leftover boilerplate or banned stock words in UI copy
  const banned = ["delve", "tapestry", "nestled", "unrivalled", "unparalleled", "lorem ipsum", "next.svg", "vercel.svg"];
  for (const word of banned) {
    if (new RegExp(`\\b${word}\\b`, "i").test(content)) {
      violations.push(`${rel}: banned cliché/boilerplate token "${word}"`);
    }
  }
}

// Verify zero leftover create-next-app public assets
const publicDir = path.join(ROOT, "public");
if (fs.existsSync(publicDir)) {
  const boilerplate = ["next.svg", "vercel.svg", "globe.svg", "file.svg", "window.svg"];
  for (const name of boilerplate) {
    if (fs.existsSync(path.join(publicDir, name))) {
      violations.push(`public/${name}: leftover create-next-app boilerplate`);
    }
  }
}

assert.equal(violations.length, 0, `Hygiene violations:\n- ${violations.join("\n- ")}`);
console.log(`PASS: Scanned ${files.length} source files — zero hardcoded brand leaks, zero external image URLs, zero boilerplate.`);
