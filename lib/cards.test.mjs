// Run with: pnpm test
import assert from "node:assert/strict";
import { cardMarkdown, cardPath, isUsername, toUsername } from "./cards.ts";

for (const ok of ["PranavKale03", "a", "a-b-c", "x".repeat(39)]) assert.ok(isUsername(ok), ok);
for (const bad of ["", "-a", "a-", "a--b", "a b", "a/b", "<svg>", "x".repeat(40)]) assert.ok(!isUsername(bad), bad);

for (const s of ["octocat", " @octocat ", "github.com/octocat", "https://www.github.com/octocat/"]) assert.equal(toUsername(s), "octocat");

assert.equal(cardPath("stats", "octocat"), "/api/cards/stats?username=octocat");
assert.equal(
  cardPath("streak", "octocat", "light", { bg: "#ffffff" }),
  "/api/cards/streak?username=octocat&theme=light&bg=ffffff",
);
assert.equal(cardPath("trophies", "octocat", "neon", { bg: "#000000" }), "/api/trophies?username=octocat&theme=neon&bg=000000");
assert.equal(
  cardMarkdown("https://x.dev", "stats", "octocat"),
  "[![GitHub stats](https://x.dev/api/cards/stats?username=octocat)](https://github.com/octocat)",
);
console.log("cards: ok");
