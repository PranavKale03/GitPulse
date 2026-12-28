// Run with: pnpm test
import assert from "node:assert/strict";
import { generateStatsSVG, generateStreakSVG, generateTrophiesSVG } from "./svg.ts";
import { getTheme, themes } from "./themes.ts";
import { TROPHIES } from "./trophies.ts";

const days = (count) => Array.from({ length: 371 }, (_, i) => ({ date: new Date(Date.UTC(2026, 0, 1 + i)).toISOString().slice(0, 10), count: count(i) }));
const people = {
  zero: { n: 0, days: days(() => 0) },
  missing: { n: undefined, days: [] },
  one: { n: 1, days: days((i) => (i === 370 ? 1 : 0)) },
  huge: { n: 1234567, days: days((i) => i % 90) },
};
const hostile = `"><script>alert(1)</script>&`;

for (const theme of Object.keys(themes)) for (const [who, { n, days }] of Object.entries(people)) for (const user of ["octocat", hostile]) {
  const t = getTheme(theme, { bg: `000"/><script>` });
  for (const svg of [
    generateStatsSVG({ user, repos: n, stars: n, followers: n, total: n, days }, t),
    generateStreakSVG({ user, streak: n, days }, t),
    generateTrophiesSVG({ user, trophies: TROPHIES.map((s) => ({ ...s, value: n })) }, t),
  ]) {
    assert.doesNotMatch(svg, /undefined|NaN|Infinity|null|<script/, `${theme}, ${who}`);
    
  }
}
const half = { user: "octocat", repos: 1, stars: 2, followers: 3, total: 943, days: days((i) => i % 2) };
const classic = generateStatsSVG(half, getTheme("dark"));
assert.match(classic, />943</);
assert.match(classic, /on 183 different days|on 182 different days/);
assert.doesNotMatch(classic, /A\+\+/);
assert.equal(getTheme("constructor").name, "dark");
console.log("designs: ok");
