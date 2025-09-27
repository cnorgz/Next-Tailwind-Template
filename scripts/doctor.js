#!/usr/bin/env node
/* eslint-disable @typescript-eslint/no-require-imports */
const fs = require("fs");
const path = require("path");

const ROOT = path.resolve(__dirname, "..");
const issues = [];
const warnings = [];

// Helpers
const parseVersion = value => {
  const [major = 0, minor = 0, patch = 0] = value
    .trim()
    .replace(/^v/, "")
    .split(".")
    .map(part => Number(part.replace(/[^0-9]/g, "")) || 0);
  return { major, minor, patch };
};

const compareVersions = (a, b) => {
  if (a.major !== b.major) return a.major - b.major;
  if (a.minor !== b.minor) return a.minor - b.minor;
  return a.patch - b.patch;
};

// 1) Node version vs .nvmrc (fallback to package engines)
const nvmrcPath = path.join(ROOT, ".nvmrc");
let minimumVersion = null;
if (fs.existsSync(nvmrcPath)) {
  const raw = fs.readFileSync(nvmrcPath, "utf8").trim();
  if (raw) minimumVersion = parseVersion(raw);
}
if (!minimumVersion) {
  const pkg = JSON.parse(fs.readFileSync(path.join(ROOT, "package.json"), "utf8"));
  const engine = pkg?.engines?.node;
  if (engine) {
    const match = engine.match(/([0-9]+\.[0-9]+\.[0-9]+)/);
    if (match) minimumVersion = parseVersion(match[1]);
  }
}

if (minimumVersion) {
  const current = parseVersion(process.version);
  if (compareVersions(current, minimumVersion) < 0) {
    issues.push(
      `Node ${process.version} is lower than required ${minimumVersion.major}.${minimumVersion.minor}.${minimumVersion.patch}`
    );
  }
}

// 2) Required deps present
const pkgJson = JSON.parse(fs.readFileSync(path.join(ROOT, "package.json"), "utf8"));
const deps = { ...(pkgJson.dependencies || {}), ...(pkgJson.devDependencies || {}) };
const requiredDeps = [
  "sortablejs",
  "@types/sortablejs",
  "zod",
  "file-saver",
  "html2pdf.js",
  "mermaid",
];
const missingDeps = requiredDeps.filter(dep => !deps[dep]);
if (missingDeps.length) {
  issues.push(`Missing dependencies: ${missingDeps.join(", ")}`);
}

// 3) Canonical docs exist
const canonicalDocs = [
  "AGENTS.md",
  "docs/WEBSITE_DRAFTING_SPEC.md",
  "docs/WEBSITE_DRAFTING_PROJECT_PLAN.md",
];
canonicalDocs.forEach(relPath => {
  if (!fs.existsSync(path.join(ROOT, relPath))) {
    issues.push(`Canonical doc missing: ${relPath}`);
  }
});

// 4) Ignored files outside archive
const ignoredFiles = [
  "AI_GUIDANCE_OPTIMIZATION_PLAN.md",
  "REFINEMENT_PLAN_TRACKING.md",
  "docs/AI_PROMPTING_EXAMPLES.md",
];
ignoredFiles.forEach(relPath => {
  const candidate = path.join(ROOT, relPath);
  if (fs.existsSync(candidate)) {
    warnings.push(`Ignored file still present outside docs/archive: ${relPath}`);
  }
});

const ignoredDirs = ["docs/ai-agents"];
ignoredDirs.forEach(relPath => {
  const dirPath = path.join(ROOT, relPath);
  if (fs.existsSync(dirPath)) {
    const entries = fs.readdirSync(dirPath).filter(entry => !entry.startsWith("."));
    if (entries.length) {
      warnings.push(`Ignored directory still contains files: ${relPath}`);
    }
  }
});

// Output summary
if (issues.length === 0 && warnings.length === 0) {
  console.log("Doctor: all checks passed.\n");
  process.exit(0);
}

if (issues.length) {
  console.error("Doctor: issues found:");
  issues.forEach(item => console.error(`  - ${item}`));
}
if (warnings.length) {
  console.warn("Doctor: warnings:");
  warnings.forEach(item => console.warn(`  - ${item}`));
}

process.exit(issues.length ? 1 : 0);
