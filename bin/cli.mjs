#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const SKILLS_ROOT = path.join(__dirname, "..", "skills");
const available = fs.readdirSync(SKILLS_ROOT).filter((d) => fs.existsSync(path.join(SKILLS_ROOT, d, "SKILL.md")));

const [, , cmd, arg] = process.argv;

if (!cmd || cmd === "list" || cmd === "--help" || cmd === "-h") {
  console.log("LaunchVisualKit Free MIT Skills (" + available.length + " available):\n");
  for (const s of available) console.log("  - " + s);
  console.log("\nUsage:");
  console.log("  npx github:pinggaier3-cmyk/launchvisualkit-free-skills add <slug>");
  console.log("  npx github:pinggaier3-cmyk/launchvisualkit-free-skills add --all");
  process.exit(0);
}

if (cmd === "add") {
  const targets = arg === "--all" ? available : [arg];
  if (!arg || (arg !== "--all" && !available.includes(arg))) {
    console.error("Unknown skill slug. Run 'list' to see available skills.");
    process.exit(1);
  }
  const destRoot = path.join(process.cwd(), "skills");
  for (const slug of targets) {
    const destDir = path.join(destRoot, slug);
    fs.mkdirSync(destDir, { recursive: true });
    fs.copyFileSync(path.join(SKILLS_ROOT, slug, "SKILL.md"), path.join(destDir, "SKILL.md"));
    console.log("Installed ./skills/" + slug + "/SKILL.md");
  }
  console.log("\nFull interactive gallery + Pro skills: https://launchvisualkit.com/?utm_source=cli&utm_medium=install&utm_campaign=free_skills");
  process.exit(0);
}

console.error("Unknown command: " + cmd);
process.exit(1);
