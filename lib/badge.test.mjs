// Run with: pnpm test
import assert from "node:assert/strict";
import { generateBadgeSVG, parseViews } from "./badge.ts";

const t = { name: "x", bg: "#000", borderColor: "#111", titleColor: "#fff", textColor: "#aaa", accentColor: "#f50", iconColor: "#fff" };
const label = (type, value) => generateBadgeSVG(type, value, t).match(/aria-label="([^"]*)"/)[1];

assert.equal(parseViews(`<text x="4">Profile views</text><text y="15">1,407</text><text y="14">1,407</text>`), 1407);
assert.equal(parseViews("<html>down</html>"), null);
assert.equal(label("views", 1407), "1,407 profile views");
assert.equal(label("followers", 0), "0 followers");
assert.equal(label("followers", 1), "1 follower");
assert.equal(label("views", null), "profile views");
assert.doesNotMatch(generateBadgeSVG("views", null, t), /undefined|NaN|null/);
console.log("badge: ok");
