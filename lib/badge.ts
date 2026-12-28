import { num } from "./designs.ts";
import type { Theme } from "./themes";

export type Badge = "followers" | "views";

const FONT = "-apple-system,BlinkMacSystemFont,'Segoe UI','Noto Sans',Helvetica,Arial,sans-serif";
const ICONS: Record<Badge, string> = {
  followers: `<circle cx="8" cy="6.5" r="3.5"/><path d="M1.5 18c0-3.6 2.7-6 6.5-6s6.5 2.4 6.5 6"/><path class="join" d="M13.5 3.2a3.5 3.5 0 0 1 0 6.6M16 12.6c1.6.9 2.5 2.7 2.5 5.4"/>`,
  views: `<path d="M1 10s3.3-6 9-6 9 6 9 6-3.3 6-9 6-9-6-9-6Z"/><circle cx="10" cy="10" r="2.6"/>`,
};

// ponytail: average glyph widths, not font metrics; textLength makes the text fit the pill exactly.
const width = (s: string, size: number) =>
  [...s].reduce((w, c) => w + (/[,.\sil]/.test(c) ? 0.26 : /[rf]/.test(c) ? 0.35 : c === "w" ? 0.74 : /[\dA-Z]/.test(c) ? 0.62 : 0.54), 0) * size;

/** A pill with one figure. `value` is null when the number can't be read: the label then stands alone. */
export function generateBadgeSVG(type: Badge, value: number | null, t: Theme) {
  const figure = value === null ? "" : num(value);
  const label = `${type.slice(0, -1)}${value === 1 ? "" : "s"}`;
  const a = width(figure, 17), b = width(label, 15), x = 48 + (figure ? a + 6 : 0), w = Math.ceil(x + b + 20);
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="44" viewBox="0 0 ${w} 44" fill="none" role="img" aria-label="${`${figure} ${type === "views" ? "profile " : ""}${label}`.trim()}">
<style>text{font-family:${FONT}}.eye{transform-box:fill-box;transform-origin:center;animation:b 6s infinite}@keyframes b{0%,94%,100%{transform:none}97%{transform:scaleY(.1)}}.join{animation:j 6s infinite}@keyframes j{0%,40%,56%,100%{transform:none;opacity:1}44%,47%{transform:translateX(-6px);opacity:0}52%{transform:translateX(1.5px);opacity:1}}@media(prefers-reduced-motion:reduce){.eye,.join{animation:none}}</style>
<rect x="1" y="1" width="${w - 2}" height="42" rx="21" fill="${t.bg}" stroke="${t.borderColor}" stroke-width="2"/>
<g transform="translate(18 12)"><g${type === "views" ? ` class="eye"` : ""} stroke="${t.accentColor}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${ICONS[type]}</g></g>
${figure && `<text x="48" y="28" font-size="17" font-weight="700" fill="${t.titleColor}" textLength="${a.toFixed(1)}">${figure}</text>`}
<text x="${x.toFixed(1)}" y="28" font-size="15" fill="${t.textColor}" textLength="${b.toFixed(1)}">${label}</text>
</svg>`;
}

/** Reads the figure out of a komarev.com counter image. */
export const parseViews = (svg: string) => {
  const found = [...svg.matchAll(/>([\d,]+)<\/text>/g)].at(-1)?.[1];
  return found ? Number(found.replaceAll(",", "")) : null;
};
