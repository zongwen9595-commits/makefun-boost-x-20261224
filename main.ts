import { readFileSync, mkdirSync, writeFileSync } from "node:fs";

const raw = readFileSync(new URL("./POSTS.json", import.meta.url), "utf8");
const data = JSON.parse(raw) as { posts?: unknown };
const seen = new Set<string>();
const posts: string[] = [];
if (Array.isArray(data.posts)) {
  for (const p of data.posts) {
    if (typeof p === "string" && p.startsWith("https://x.com/") && !seen.has(p)) {
      seen.add(p);
      posts.push(p);
    }
  }
}

mkdirSync(new URL("./output", import.meta.url), { recursive: true });
writeFileSync(new URL("./output/posts.txt", import.meta.url), posts.join("\n") + (posts.length ? "\n" : ""));
console.log(`posts: ${posts.length}`);
