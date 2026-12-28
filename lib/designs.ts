import type { Theme } from "./themes";
import type { Trophy } from "./trophies";

export type Day = { date: string; count: number };
export type StatsData = { user: string; repos: number; stars: number; followers: number; total: number; days: Day[] };
export type StreakData = { user: string; streak: number; days: Day[] };
/** `value` is the person's number for what the trophy measures. */
export type TrophyData = { user: string; trophies: (Trophy & { value: number })[] };

type Design = {
  stats: (d: StatsData, t: Theme) => string;
  streak: (d: StreakData, t: Theme) => string;
  trophies: (d: TrophyData, t: Theme) => string;
};

/** Anything typed by a visitor or returned by GitHub goes through here before it reaches the SVG. */
export const esc = (s: unknown) =>
  String(s ?? "").replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
export const clip = (s: string, max: number) => esc(s.length > max ? `${s.slice(0, max - 1)}…` : s);

/** A card never prints "undefined" or "NaN": no value means 0. */
export const num = (n: unknown) => {
  const v = Number(n) || 0;
  return v < 100_000
    ? v.toLocaleString("en-US")
    : new Intl.NumberFormat("en-US", { notation: "compact", maximumFractionDigits: 1 }).format(v);
};

const SANS = "-apple-system,BlinkMacSystemFont,'Segoe UI','Noto Sans',Helvetica,Arial,sans-serif";
const SERIF = "Charter,'Bitstream Charter','Iowan Old Style',Cambria,Georgia,serif";
const MONO = "ui-monospace,SFMono-Regular,'SF Mono',Menlo,Consolas,'Liberation Mono',monospace";

const sum = (days: Day[]) => days.reduce((n, d) => n + d.count, 0);
const byWeek = (days: Day[]) => {
  const weeks: number[] = [];
  for (let end = days.length; end > 0; end -= 7) weeks.unshift(sum(days.slice(Math.max(0, end - 7), end)));
  return weeks.slice(-52);
};
const plural = (n: number, word: string) => `${num(n)} ${word}${n === 1 ? "" : "s"}`;
const dateOf = (iso: string, opts: Intl.DateTimeFormatOptions) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", { ...opts, timeZone: "UTC" });

/** Three figures side by side: long ones shrink together so they never touch. */
const figureSize = (figures: string[], size: number) => (figures.some((f) => f.length > 5) ? size * 0.76 : size);

/** The last `n` days, each marked if it belongs to the current streak. Today may still be empty. */
function recent({ days, streak }: StreakData, n: number) {
  const pending = days.at(-1)?.count === 0 ? 1 : 0;
  const last = days.slice(-n);
  return last.map((d, i) => {
    const age = last.length - 1 - i;
    return { ...d, on: age >= pending && age < streak + pending };
  });
}

const groups = (d: TrophyData) =>
  (["stars", "commits", "followers"] as const).map((of) => {
    const all = d.trophies.filter((t) => t.of === of);
    const earned = all.filter((t) => t.value >= t.at);
    return { label: { stars: "Stars", commits: "Contributions", followers: "Followers" }[of], all, earned, value: all[0]?.value ?? 0 };
  });
const earnedCount = (d: TrophyData) => d.trophies.filter((t) => t.value >= t.at).length;

/** Motion is a flourish: the first frame and the still version must both read as a finished card. */
function frame(t: Theme, font: string, h: number, title: string, css: string, body: string) {
  return `<svg width="420" height="${h}" viewBox="0 0 420 ${h}" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${title}">
<title>${title}</title>
<style>text{font-family:${font};font-size:12px;fill:${t.textColor}}.h{font-size:15px;font-weight:600;fill:${t.titleColor}}.n{font-weight:700;fill:${t.titleColor};font-variant-numeric:tabular-nums}.m{text-anchor:middle}.e{text-anchor:end}.s{font-size:11px}
${css}
@media (prefers-reduced-motion:reduce){*{animation:none!important}}</style>
<clipPath id="card"><rect width="420" height="${h}" rx="12"/></clipPath>
<g clip-path="url(#card)"><rect width="420" height="${h}" fill="${t.bg}"/>
<rect x=".5" y=".5" width="419" height="${h - 1}" rx="11.5" stroke="${t.borderColor}"/>
${body}</g>
</svg>`;
}

/* Route: the GitPulse line. Each number is a stop; the year's contributions are the climb.
   Lines overshoot the card so its edge stays solid orange where the homepage line joins it. */
const stop = (x: number, y: number, on: boolean, t: Theme, r = 7) =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${on ? t.accentColor : t.bg}" stroke="${on ? t.iconColor : t.borderColor}" stroke-width="3"/>`;
const routeCss = ".l{stroke-dasharray:1;animation:l .9s cubic-bezier(.16,1,.3,1)}@keyframes l{from{stroke-dashoffset:1}}";
const route: Design = {
  stats: (d, t) => frame(t, SANS, 190, `GitHub stats for ${esc(d.user)}`, routeCss, `
<text x="24" y="33" class="h">${clip(d.user, 38)}</text>
<path class="l" pathLength="1" d="M-5 130H236L272 94H425" stroke="${t.accentColor}" stroke-width="8.5" stroke-linejoin="round"/>
${[[62, 130, num(d.repos), "Repositories"], [176, 130, num(d.stars), "Stars"], [330, 94, num(d.total), "Contributions"]].map(([x, y, n, label]) => `
${stop(+x, +y, true, t, 8)}<text x="${x}" y="${+y - 23}" class="n m" style="font-size:${figureSize([num(d.repos), num(d.stars), num(d.total)], 30)}px">${n}</text><text x="${x}" y="${+y + 30}" class="m">${label}</text>`).join("")}
<text x="330" y="141" class="m">in the last year</text>`),

  streak: (d, t) => {
    const days = recent(d, 14);
    const x = (i: number) => 28 + i * 28;
    const first = days.findIndex((s) => s.on);
    const last = days.findLastIndex((s) => s.on);
    const n = num(d.streak);
    return frame(t, SANS, 190, `${plural(d.streak, "day")} current streak for ${esc(d.user)}`, routeCss, `
<text x="24" y="33" class="h">${clip(d.user, 38)}</text>
<text x="22" y="108" class="n" style="font-size:60px">${n}</text>
<g transform="translate(${36 + n.length * 38})"><text y="82" class="h">${d.streak ? `${d.streak === 1 ? "day" : "days"} in a row` : "No streak right now"}</text>
<text y="102">${d.streak ? "Current streak" : "Contribute today to start one"}</text></g>
<path d="M-5 144H425" stroke="${t.borderColor}" stroke-width="8.5"/>
${first < 0 ? "" : `<path class="l" pathLength="1" d="M${d.streak > days.length ? -5 : x(first)} 144H${x(last)}" stroke="${t.accentColor}" stroke-width="8.5"/>`}
${days.map((s, i) => `${stop(x(i), 144, s.on, t, 6)}<text x="${x(i)}" y="171" class="m s">${dateOf(s.date, { weekday: "narrow" })}</text>`).join("")}`);
  },

  trophies: (d, t) => frame(t, SANS, 250, `${earnedCount(d)} of ${d.trophies.length} trophies for ${esc(d.user)}`, routeCss, `
<text x="24" y="33" class="h">${clip(d.user, 30)}</text><text x="396" y="33" class="e">${earnedCount(d)} of ${d.trophies.length} trophies</text>
${groups(d).map((g, row) => {
    const y = 86 + row * 64;
    const x = (i: number) => 156 + i * (g.all.length === 4 ? 72 : 108);
    return `<text x="24" y="${y - 1}" class="n" style="font-size:18px">${num(g.value)}</text><text x="24" y="${y + 16}" class="s">${g.label}</text>
<path d="M118 ${y}H${x(g.all.length - 1)}" stroke="${t.borderColor}" stroke-width="6"/>
${g.earned.length ? `<path class="l" pathLength="1" d="M118 ${y}H${x(g.earned.length - 1)}" stroke="${t.accentColor}" stroke-width="6"/>` : ""}
${g.all.map((s, i) => `${stop(x(i), y, i < g.earned.length, t)}<text x="${x(i)}" y="${y - 15}" class="m s">${num(s.at)}</text><text x="${x(i)}" y="${y + 24}" class="m s"${i < g.earned.length ? ` style="font-weight:600;fill:${t.titleColor}"` : ""}>${s.name}</text>`).join("")}`;
  }).join("")}`),
};

/* Skyline: every week is a building, as tall as its contributions. Lit means yours. */
const skyCss = ".b{transform-box:fill-box;transform-origin:50% 100%;animation:b .8s cubic-bezier(.16,1,.3,1) backwards}@keyframes b{from{transform:scaleY(.4)}}";
const windows = (t: Theme) =>
  `<pattern id="w" width="8.08" height="7" patternUnits="userSpaceOnUse"><path d="M2 2h1.4v2.4H2zM4.6 2H6v2.4H4.6z" fill="${t.bg}" opacity=".55"/></pattern>`;
const skyline: Design = {
  stats: (d, t) => {
    const weeks = byWeek(d.days);
    const best = Math.max(0, ...weeks);
    const w = 420 / Math.max(1, weeks.length);
    return frame(t, SANS, 190, `GitHub stats for ${esc(d.user)}`, skyCss, `${windows(t)}
<text x="24" y="33" class="h">${clip(d.user, best ? 26 : 38)}</text>
${best ? `<text x="396" y="33" class="e" style="fill:${t.accentColor}">Best week: ${num(best)}</text>` : ""}
${[[24, num(d.repos), "Repositories"], [150, num(d.stars), "Stars"], [262, num(d.total), "Contributions in a year"]].map(([x, n, label]) => `<text x="${x}" y="77" class="n" style="font-size:${figureSize([num(d.repos), num(d.stars), num(d.total)], 28)}px">${n}</text><text x="${x}" y="96">${label}</text>`).join("")}
${weeks.map((n, i) => {
      const h = best ? 3 + (n / best) * 68 : 3;
      const box = `x="${(i * w).toFixed(1)}" y="${(190 - h).toFixed(1)}" width="${(w - 0.9).toFixed(1)}" height="${h.toFixed(1)}"`;
      return `<g class="b" style="animation-delay:${i * 8}ms"><rect ${box} fill="${n && n === best ? t.accentColor : t.iconColor}"/>${h > 9 ? `<rect ${box} fill="url(#w)"/>` : ""}</g>`;
    }).join("")}`);
  },

  streak: (d, t) => {
    const days = recent(d, 30);
    const best = Math.max(1, ...days.map((s) => s.count));
    const n = num(d.streak);
    return frame(t, SANS, 190, `${plural(d.streak, "day")} current streak for ${esc(d.user)}`, skyCss, `${windows(t)}
<text x="24" y="33" class="h">${clip(d.user, 26)}</text><text x="396" y="33" class="e">Last ${days.length} days</text>
<text x="22" y="100" class="n" style="font-size:56px${d.streak ? `;fill:${t.accentColor}` : ""}">${n}</text>
<g transform="translate(${34 + n.length * 36})"><text y="76" class="h">${d.streak ? `${d.streak === 1 ? "day" : "days"} in a row` : "No streak right now"}</text>
<text y="96">${d.streak ? "Current streak" : "Contribute today to start one"}</text></g>
${days.map((s, i) => {
      const h = 4 + Math.sqrt(s.count / best) * 60;
      const box = `x="${i * 14 + 0.5}" y="${(190 - h).toFixed(1)}" width="13" height="${h.toFixed(1)}"`;
      return `<g class="b" style="animation-delay:${i * 14}ms"><rect ${box} fill="${s.on ? t.accentColor : t.iconColor}"/>${h > 11 ? `<rect ${box} fill="url(#w)"/>` : ""}</g>`;
    }).join("")}`);
  },

  trophies: (d, t) => frame(t, SANS, 240, `${earnedCount(d)} of ${d.trophies.length} trophies for ${esc(d.user)}`, skyCss, `${windows(t)}
<text x="24" y="33" class="h">${clip(d.user, 30)}</text><text x="396" y="33" class="e">${earnedCount(d)} of ${d.trophies.length} trophies</text>
<path d="M0 170.5H420" stroke="${t.borderColor}"/>
${groups(d).map((g, col) => {
    const x = [24, 164, 300][col];
    const next = g.all[g.earned.length];
    return `${g.all.map((_, i) => {
      const h = 34 + i * (g.all.length === 4 ? 22 : 33);
      const on = i < g.earned.length;
      const box = `x="${x + i * 27 + 0.5}" y="${170.5 - h}" width="23" height="${h}"`;
      return `<g class="b" style="animation-delay:${(col * 3 + i) * 50}ms"><rect ${box} ${on ? `fill="${t.accentColor}"` : `stroke="${t.iconColor}"`}/>${on ? `<rect ${box} fill="url(#w)"/>` : ""}</g>`;
    }).join("")}
<text x="${x}" y="191">${num(g.value)} ${g.label.toLowerCase()}</text><text x="${x}" y="208" class="n">${g.earned.at(-1)?.name ?? "None yet"}</text><text x="${x}" y="224" class="s">${next ? `Next at ${num(next.at)}` : "All reached"}</text>`;
  }).join("")}`),
};

/* Ledger: activity set like a book of accounts. The figures do the work. */
const LEDGER_ROW = 25;
const ledgerRows = (rows: [string, string, boolean?][], t: Theme, top: number, gap = LEDGER_ROW) =>
  rows.map(([label, value, muted], i) => `<text x="24" y="${top + i * gap}" style="font-size:13.5px${muted ? "" : `;fill:${t.titleColor}`}">${label}</text><text x="396" y="${top + i * gap}" class="n e" style="font-size:14px${muted ? `;font-weight:400;fill:${t.textColor}` : ""}">${value}</text><path d="M24 ${top + 7.5 + i * gap}H396" stroke="${t.borderColor}"/>`).join("");
const ledgerHead = (title: string, user: string, t: Theme) =>
  `<text x="24" y="35" class="h" style="font-size:18px">${title}</text><text x="396" y="35" class="e" style="font-size:13px">${clip(user, 28)}</text><path d="M24 48.5H396" stroke="${t.titleColor}" stroke-width="1.5"/>`;
const closing = (y: number, t: Theme) => `<path d="M24 ${y}H396M24 ${y + 3}H396" stroke="${t.titleColor}"/>`;
const ledger: Design = {
  stats: (d, t) => frame(t, SERIF, 190, `GitHub stats for ${esc(d.user)}`, "", `
${ledgerHead("GitHub account", d.user, t)}
${ledgerRows([["Public repositories", num(d.repos)], ["Stars received", num(d.stars)], ["Followers", num(d.followers)]], t, 72, 26)}
<text x="24" y="157" class="h">Contributions in the last year</text><text x="396" y="158" class="n e" style="font-size:20px;fill:${t.accentColor}">${num(d.total)}</text>${closing(168.5, t)}`),

  streak: (d, t) => frame(t, SERIF, 190, `${plural(d.streak, "day")} current streak for ${esc(d.user)}`, "", `
${ledgerHead("Daily contributions", d.user, t)}
${ledgerRows(d.days.slice(-3).reverse().map((s) => [dateOf(s.date, { weekday: "long", day: "numeric", month: "long" }), num(s.count), !s.count]), t, 72, 26)}
<text x="24" y="157" class="h">Current streak</text><text x="396" y="158" class="n e" style="font-size:20px;fill:${t.accentColor}">${plural(d.streak, "day")}</text>${closing(168.5, t)}`),

  trophies: (d, t) => frame(t, SERIF, 356, `${earnedCount(d)} of ${d.trophies.length} trophies for ${esc(d.user)}`, "", `
${ledgerHead("Trophies", d.user, t)}
${ledgerRows(d.trophies.map((s) => [
    `${s.name}<tspan dx="8" style="font-size:12px;fill:${t.textColor}">${num(s.at)} ${s.at === 1 ? "star" : s.of === "commits" ? "contributions" : s.of}</tspan>`,
    s.value >= s.at ? "Earned" : `${num(s.at - s.value)} to go`, s.value < s.at]), t, 71)}
<text x="24" y="329" class="h">Total earned</text><text x="396" y="330" class="n e" style="font-size:20px;fill:${t.accentColor}">${earnedCount(d)} of ${d.trophies.length}</text>${closing(340.5, t)}`),
};

/* Blueprint: an engineering drawing. Lengths carry dimensions, hidden lines are dashed, and there is a title block. */
const sheet = (t: Theme) =>
  `<defs><pattern id="g" width="10" height="10" patternUnits="userSpaceOnUse"><path d="M10 0H0V10" stroke="${t.borderColor}" stroke-width=".5" opacity=".45"/></pattern>
<pattern id="x" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0V5" stroke="${t.accentColor}" opacity=".6"/></pattern>
<marker id="a" viewBox="0 0 8 6" refX="8" refY="3" markerWidth="8" markerHeight="6" orient="auto-start-reverse"><path d="M8 3 0 .8V5.2Z" fill="${t.accentColor}"/></marker></defs>
<rect width="420" height="100%" fill="url(#g)"/>`;
const block = (y: number, cells: [number, string, string][], t: Theme) =>
  `<rect x="16.5" y="${y + 0.5}" width="387" height="42" fill="${t.bg}" stroke="${t.borderColor}"/>${cells.map(([x, label, value], i) => `${i ? `<path d="M${x - 9.5} ${y + 0.5}v42" stroke="${t.borderColor}"/>` : ""}<text x="${x}" y="${y + 16}" class="s">${label}</text><text x="${x}" y="${y + 34}" class="n" style="font-size:14px">${value}</text>`).join("")}`;
const dim = (d: string, t: Theme) => `<path d="${d}" stroke="${t.accentColor}" marker-start="url(#a)" marker-end="url(#a)"/>`;
const blueprint: Design = {
  stats: (d, t) => {
    const weeks = byWeek(d.days);
    const best = Math.max(0, ...weeks);
    const w = 336 / Math.max(1, weeks.length);
    const outline = weeks.map((n, i) => `V${(100 - (best ? (n / best) * 74 : 0)).toFixed(1)}H${(20 + (i + 1) * w).toFixed(1)}`).join("");
    return frame(t, MONO, 190, `GitHub stats for ${esc(d.user)}`, "", `${sheet(t)}
<path d="M20 100${outline}V100Z" fill="url(#x)" stroke="${t.accentColor}" stroke-width="1.2" stroke-linejoin="round"/>
<path d="M20 104V122M356 104V122${best ? "M360 100H376M360 26H376" : ""}" stroke="${t.borderColor}"/>
${dim("M21 116H355", t)}<rect x="146" y="107" width="84" height="18" fill="${t.bg}"/><text x="188" y="120" class="m s">${weeks.length} weeks</text>
${best ? `${dim("M370 27V99", t)}<text x="379" y="60" class="n">${num(best)}</text><text x="379" y="74" style="font-size:10px">max</text>` : ""}
${block(134, [[26, "Repos", num(d.repos)], [98, "Stars", num(d.stars)], [172, "Contributions", num(d.total)], [286, "Drawn for", clip(d.user, 13)]], t)}`);
  },

  streak: (d, t) => {
    const days = recent(d, 21);
    const first = days.findIndex((s) => s.on);
    const last = days.findLastIndex((s) => s.on);
    const x = (i: number) => 21 + i * 18;
    const from = first < 0 ? 0 : x(first);
    const to = x(last) + 14;
    const mid = Math.min(368, Math.max(52, (from + to) / 2));
    return frame(t, MONO, 190, `${plural(d.streak, "day")} current streak for ${esc(d.user)}`, "", `${sheet(t)}
${first < 0
      ? `<text x="210" y="46" class="m">No streak to measure. Contribute today to start one.</text>`
      : `<path d="M${from} 54V84M${to} 54V84" stroke="${t.borderColor}"/>${to - from > 30 ? dim(`M${from} 62H${to}`, t) : `<path d="M${from} 62H${to}" stroke="${t.accentColor}"/>`}<text x="${mid}" y="46" class="n m" style="font-size:22px">${plural(d.streak, "day")}</text>`}
${days.map((s, i) => `<rect x="${x(i)}" y="84" width="14" height="30" ${s.count ? `fill="${s.on ? "url(#x)" : "none"}" stroke="${t.accentColor}"` : `stroke="${t.textColor}" stroke-dasharray="3 2"`}/>`).join("")}
${block(134, [[26, "Current streak", plural(d.streak, "day")], [156, "Shown", `${days.length} days`], [246, "Drawn for", clip(d.user, 17)]], t)}`);
  },

  trophies: (d, t) => frame(t, MONO, 250, `${earnedCount(d)} of ${d.trophies.length} trophies for ${esc(d.user)}`, "", `${sheet(t)}
${d.trophies.map((s, i) => {
    const x = 54 + (i % 5) * 78;
    const y = 48 + Math.floor(i / 5) * 84;
    const on = s.value >= s.at;
    return on
      ? `<path d="M${x - 29} ${y}H${x + 29}M${x} ${y - 29}V${y + 29}" stroke="${t.borderColor}" stroke-dasharray="8 2 2 2"/><circle cx="${x}" cy="${y}" r="24" fill="${t.bg}"/><circle cx="${x}" cy="${y}" r="24" fill="url(#x)" stroke="${t.accentColor}" stroke-width="1.5"/><circle cx="${x}" cy="${y}" r="17" fill="${t.bg}" stroke="${t.accentColor}"/><text x="${x}" y="${y + 4}" class="n m">${s.at === 1000 ? "1k" : s.at}</text><text x="${x}" y="${y + 44}" class="m" style="font-size:10px;font-weight:700;fill:${t.titleColor}">${s.name}</text>`
      : `<circle cx="${x}" cy="${y}" r="24" stroke="${t.textColor}" stroke-dasharray="4 3"/><text x="${x}" y="${y + 4}" class="m">${s.at === 1000 ? "1k" : s.at}</text><text x="${x}" y="${y + 44}" class="m" style="font-size:10px">${s.name}</text>`;
  }).join("")}
${block(192, [[26, "Earned", `${earnedCount(d)} of ${d.trophies.length}`], [128, "Dashed", "Not yet"], [226, "Drawn for", clip(d.user, 19)]], t)}`),
};

export const designs = { route, skyline, ledger, blueprint };
export type DesignName = keyof typeof designs;
