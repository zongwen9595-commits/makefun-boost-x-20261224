import { readFileSync, mkdirSync, writeFileSync } from "node:fs";

const raw = readFileSync(new URL("./POSTS.json", import.meta.url), "utf8");
const data = JSON.parse(raw) as { posts?: unknown };
const posts = Array.isArray(data.posts)
  ? data.posts.filter((p): p is string => typeof p === "string" && p.startsWith("https://x.com/"))
  : [];

mkdirSync(new URL("./output", import.meta.url), { recursive: true });
writeFileSync(new URL("./output/posts.txt", import.meta.url), posts.join("\n") + (posts.length ? "\n" : ""));
console.log(`posts: ${posts.length}`);
