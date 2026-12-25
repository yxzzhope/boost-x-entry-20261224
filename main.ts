import { readFileSync, writeFileSync, mkdirSync, copyFileSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR;
const outputDir = process.env.MAKEFUN_OUTPUT_DIR;

if (!botDir) {
  console.error("Missing MAKEFUN_BOT_DIR");
  process.exit(1);
}
if (!outputDir) {
  console.error("Missing MAKEFUN_OUTPUT_DIR");
  process.exit(1);
}

const postsPath = join(botDir, "POSTS.json");
let raw: string;
try {
  raw = readFileSync(postsPath, "utf8");
} catch (err) {
  console.error(`Failed to read POSTS.json: ${(err as Error).message}`);
  process.exit(1);
}

let data: unknown;
try {
  data = JSON.parse(raw);
} catch (err) {
  console.error(`Invalid JSON in POSTS.json: ${(err as Error).message}`);
  process.exit(1);
}

const posts: unknown = Array.isArray(data)
  ? data
  : (data as { posts?: unknown })?.posts;

if (!Array.isArray(posts)) {
  console.error("POSTS.json must be an array or an object with a posts array");
  process.exit(1);
}

if (posts.length < 1 || posts.length > 4) {
  console.error(`Expected 1-4 posts, got ${posts.length}`);
  process.exit(1);
}

const pattern = /^https:\/\/x\.com\/yyxzzhope\/status\/\d+$/;
const seen = new Set<string>();

for (const post of posts) {
  if (typeof post !== "string" || !pattern.test(post)) {
    console.error(`Invalid post URL: ${String(post)}`);
    process.exit(1);
  }
  if (seen.has(post)) {
    console.error(`Duplicate post URL: ${post}`);
    process.exit(1);
  }
  seen.add(post);
}

mkdirSync(outputDir, { recursive: true });
copyFileSync(postsPath, join(outputDir, "POSTS.json"));

const summary = {
  count: posts.length,
  posts,
  message: "Validated posts successfully.",
};

writeFileSync(join(outputDir, "summary.json"), JSON.stringify(summary, null, 2) + "\n", "utf8");

console.log(`Boost X entry ready: ${posts.length} post(s) validated (v2).`);
process.exit(0);
