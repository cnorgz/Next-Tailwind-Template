import { promises as fs } from "fs";
import path from "path";

type Classification = "KEEP" | "KEEP-REF" | "IGNORE";

interface DocRecord {
  path: string;
  title: string;
  headings: string[];
  summary: string;
  classification: Classification;
  conflict: boolean;
}

const ROOT = path.resolve(__dirname, "..");
const EXCLUDE_DIRS = new Set(["node_modules", ".git", ".next", "coverage", "public"]);
const OUTPUT_PATH = path.join(ROOT, "docs", "TRIAGE_REPORT.md");
const SKIP_FILES = new Set([normalizePath(path.relative(ROOT, OUTPUT_PATH))]);

const ALWAYS_KEEP = new Set([
  "AGENTS.md",
  "docs/WEBSITE_DRAFTING_SPEC.md",
  "docs/WEBSITE_DRAFTING_PROJECT_PLAN.md",
  "README.md",
  "docs/DEVELOPER_ONBOARDING.md",
  "docs/ENVIRONMENT_GUIDE.md",
  "docs/testing-patterns.md",
]);

const PREFER_IGNORE_PATTERNS: RegExp[] = [
  /AI_GUIDANCE/i,
  /V2 AI Guidance/i,
  /refinement/i,
  /docs\/ai-agents\//i,
  /docs\/AI_PROMPTING_EXAMPLES\.md/i,
];

const PREFER_KEEP_REF_PATTERNS: RegExp[] = [
  /docs\/references\//i,
  /docs\/architecture\//i,
  /docs\/REFERENCE\.md/i,
];

const CONFLICT_PATTERNS: RegExp[] = [/docs\/ai-agents\//i, /AI_GUIDANCE/i];

async function main() {
  const mdFiles = await collectMarkdown(ROOT);
  const records: DocRecord[] = [];

  for (const file of mdFiles) {
    if (SKIP_FILES.has(file)) continue;

    const fullPath = path.join(ROOT, file);
    const content = await fs.readFile(fullPath, "utf8");
    const lines = content.split(/\r?\n/);

    const title = extractTitle(lines, file);
    const headings = extractHeadings(lines);
    const summary = extractSummary(content);
    const classification = classify(file);
    const conflict = CONFLICT_PATTERNS.some(re => re.test(file));

    records.push({ path: file, title, headings, summary, classification, conflict });
  }

  records.sort((a, b) => a.path.localeCompare(b.path));

  const tableLines = [
    "| Path | Title | Class (KEEP/KEEP-REF/IGNORE) | Conflict? (Y/N) |",
    "| --- | --- | --- | --- |",
    ...records.map(
      record =>
        `| ${record.path} | ${escapePipes(record.title)} | ${record.classification} | ${record.conflict ? "Y" : "N"} |`
    ),
  ];

  const ignoreList = records
    .filter(record => record.classification === "IGNORE")
    .map(record => record.path);

  const keepRefList = records
    .filter(record => record.classification === "KEEP-REF")
    .map(record => record.path);

  const conflicts = records.filter(record => record.conflict);

  const summarySection = buildSummarySection(ignoreList, keepRefList, conflicts);
  const snapshotSection = buildSnapshotSection(records);

  const output = [
    "# Markdown Triage Report",
    "",
    ...tableLines,
    "",
    summarySection,
    "",
    snapshotSection,
    "",
  ].join("\n");

  await fs.mkdir(path.dirname(OUTPUT_PATH), { recursive: true });
  await fs.writeFile(OUTPUT_PATH, output, "utf8");

  console.log(`Triage report written to ${OUTPUT_PATH}`);
}

async function collectMarkdown(dir: string): Promise<string[]> {
  const entries = await fs.readdir(dir, { withFileTypes: true });
  const files: string[] = [];

  for (const entry of entries) {
    if (entry.name.startsWith(".")) {
      if (![".git"].includes(entry.name)) {
        // allow hidden files if explicitly included later
      }
    }

    if (entry.isDirectory()) {
      if (EXCLUDE_DIRS.has(entry.name)) continue;
      const nested = await collectMarkdown(path.join(dir, entry.name));
      files.push(...nested);
    } else if (entry.isFile() && entry.name.toLowerCase().endsWith(".md")) {
      const rel = normalizePath(path.relative(ROOT, path.join(dir, entry.name)));
      files.push(rel);
    }
  }

  return files;
}

function extractTitle(lines: string[], filename: string): string {
  for (const line of lines) {
    const match = /^#\s+(.+)/.exec(line.trim());
    if (match && typeof match[1] === "string") {
      return match[1].trim();
    }
  }
  return path.basename(filename);
}

function extractHeadings(lines: string[]): string[] {
  const headings: string[] = [];
  for (const line of lines) {
    const match = /^(#{1,6})\s+(.+)/.exec(line.trim());
    if (match && typeof match[1] === "string" && typeof match[2] === "string") {
      headings.push(`${match[1]} ${match[2].trim()}`);
      if (headings.length === 3) break;
    }
  }
  return headings;
}

function extractSummary(content: string): string {
  const withoutCode = content.replace(/```[\s\S]*?```/g, " ");
  const withoutInlineCode = withoutCode.replace(/`[^`]*`/g, " ");
  const strippedLinks = withoutInlineCode.replace(/\[([^\]]+)\]\(([^)]+)\)/g, "$1");
  const compressed = strippedLinks.replace(/#+\s*/g, "").replace(/\s+/g, " ").trim();
  if (!compressed) return "";
  const slice = compressed.slice(0, 200);
  return slice + (compressed.length > 200 ? "…" : "");
}

function classify(file: string): Classification {
  if (ALWAYS_KEEP.has(file)) return "KEEP";
  if (PREFER_IGNORE_PATTERNS.some(re => re.test(file))) return "IGNORE";
  if (PREFER_KEEP_REF_PATTERNS.some(re => re.test(file))) return "KEEP-REF";
  if (/template_archive/i.test(file)) return "IGNORE";

  return "KEEP-REF";
}

function buildSummarySection(
  ignoreList: string[],
  keepRefList: string[],
  conflicts: DocRecord[]
): string {
  const ignoreFormatted = ignoreList.length
    ? ignoreList.map(item => `  - ${item}`).join("\n")
    : "  - None";
  const keepRefFormatted = keepRefList.length
    ? keepRefList.map(item => `  - ${item}`).join("\n")
    : "  - None";
  const conflictsFormatted = conflicts.length
    ? conflicts.map(item => `  - ${item.path}`).join("\n")
    : "  - None";

  const actions = [
    "Review IGNORE candidates and move them into an archive if still needed.",
    "Keep AGENTS.md and project plans synchronized as canonical guidance.",
    "Note KEEP-REF docs for contextual lookup but avoid treating them as binding rules.",
  ];

  const actionsFormatted = actions.map((action, index) => `  ${index + 1}. ${action}`).join("\n");

  return [
    "## Analysis Notes",
    "- **Proposed IGNORE list:**",
    ignoreFormatted,
    "- **Proposed KEEP-REF list:**",
    keepRefFormatted,
    "- **Potential conflicts found:**",
    conflictsFormatted,
    "- **Actions I recommend for next step:**",
    actionsFormatted,
  ].join("\n");
}

function buildSnapshotSection(records: DocRecord[]): string {
  const lines = records.map(record => {
    const headingSummary = record.headings.length ? record.headings.join(" / ") : "(no headings)";
    return `- \`${record.path}\`: ${record.summary || "(no summary)"} | Headings: ${headingSummary}`;
  });

  return ["## File Snapshots", ...lines].join("\n");
}

function normalizePath(value: string): string {
  return value.split(path.sep).join("/");
}

function escapePipes(text: string): string {
  return text.replace(/\|/g, "\\|");
}

main().catch(error => {
  console.error(error);
  process.exit(1);
});
