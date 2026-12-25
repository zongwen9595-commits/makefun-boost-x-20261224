import { readFileSync, mkdirSync, writeFileSync } from "node:fs";

let posts: string[] = [];
try {
  const raw = readFileSync(new URL("./POSTS.json", import.meta.url), "utf8");
  const data = JSON.parse(raw) as { posts?: unknown };
  const seen = new Set<string>();
  if (Array.isArray(data.posts)) {
    for (const p of data.posts) {
      if (typeof p === "string" && p.startsWith("https://x.com/") && !seen.has(p)) {
        seen.add(p);
        posts.push(p);
      }
    }
  }
} catch {
  posts = [];
}

try {
  mkdirSync(new URL("./output", import.meta.url), { recursive: true });
  writeFileSync(new URL("./output/posts.txt", import.meta.url), posts.join("\n") + (posts.length ? "\n" : ""));
} catch {
  // Read-only checkout: printing the list below is the result.
}
for (const p of posts) console.log(p);
console.log(`posts: ${posts.length}`);
