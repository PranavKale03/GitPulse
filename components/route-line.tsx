"use client";

import { useCallback, useEffect, useImperativeHandle, useRef, useState, type Ref } from "react";

type Point = [number, number];
export type Stop = "start" | "card" | "end";
export type RouteHandle = { travel: (from: Stop, to: Stop) => Promise<void> };

/** Turns right-angled waypoints into a path whose corners are 45 degree cuts with softened joints. */
function toPath(points: Point[], cut: number) {
  const cornered: Point[] = [points[0]];
  for (let i = 1; i < points.length - 1; i++) {
    const [px, py] = points[i - 1], [x, y] = points[i], [nx, ny] = points[i + 1];
    const before = Math.hypot(x - px, y - py), after = Math.hypot(nx - x, ny - y);
    const c = Math.min(cut, before / 2, after / 2);
    if (c < 1) continue;
    cornered.push([x + ((px - x) / before) * c, y + ((py - y) / before) * c]);
    cornered.push([x + ((nx - x) / after) * c, y + ((ny - y) / after) * c]);
  }
  cornered.push(points[points.length - 1]);

  let d = `M${cornered[0]}`;
  for (let i = 1; i < cornered.length - 1; i++) {
    const [px, py] = cornered[i - 1], [x, y] = cornered[i], [nx, ny] = cornered[i + 1];
    const before = Math.hypot(x - px, y - py) || 1, after = Math.hypot(nx - x, ny - y) || 1;
    const r = Math.min(9, before / 2, after / 2);
    d += `L${x + ((px - x) / before) * r} ${y + ((py - y) / before) * r}`;
    d += `Q${x} ${y} ${x + ((nx - x) / after) * r} ${y + ((ny - y) / after) * r}`;
  }
  return `${d}L${cornered[cornered.length - 1]}`;
}

/**
 * Draws the line through whatever its parent lays out. The parent marks elements with
 * data-route="input | card | bar"; positions are measured, never hardcoded. The line goes behind the card and
 * the Route design carries it across, so `enter` and `leave` say how far down the card its own line meets each side.
 */
export function RouteLine({ ref, enter, leave }: { ref: Ref<RouteHandle>; enter: number; leave: number }) {
  const svg = useRef<SVGSVGElement>(null);
  const path = useRef<SVGPathElement>(null);
  const pulse = useRef<SVGCircleElement>(null);
  const [d, setD] = useState("");

  const measure = useCallback(() => {
    const root = svg.current?.parentElement;
    if (!root) return;
    const origin = root.getBoundingClientRect();
    const box = (name: string) => {
      const r = root.querySelector(`[data-route="${name}"]`)!.getBoundingClientRect();
      return {
        left: r.left - origin.left, right: r.right - origin.left,
        top: r.top - origin.top, bottom: r.bottom - origin.top,
        midX: (r.left + r.right) / 2 - origin.left, midY: (r.top + r.bottom) / 2 - origin.top,
      };
    };
    const input = box("input"), card = box("card"), bar = box("bar");
    const style = getComputedStyle(root);
    const spine = parseFloat(style.paddingLeft) + parseFloat(style.getPropertyValue("--spine"));
    const beside = card.left > input.right;
    const y = (part: number) => card.top + (card.bottom - card.top) * part;

    // Beside the card the line returns under the form too, so leave room for its error message.
    const low = Math.max(card.bottom, beside ? input.bottom + 44 : 0);
    const returnY = (low + bar.top) / 2;

    const points: Point[] = beside
      ? [
          [input.right - 4, input.midY],
          [(input.right + card.left) / 2 - 4, input.midY],
          [(input.right + card.left) / 2 - 4, y(enter)],
          [card.midX, y(enter)],
          [card.midX, y(leave)],
          [bar.right - 6, y(leave)],
          [bar.right - 6, returnY],
          [spine, returnY],
          [spine, bar.top + 4],
        ]
      : [
          [spine, input.bottom - 4],
          [spine, bar.top + 4],
        ];
    setD(toPath(points, beside ? 30 : 14));
  }, [enter, leave]);

  useEffect(() => {
    const root = svg.current!.parentElement!;
    const observer = new ResizeObserver(measure);
    observer.observe(root);
    root.querySelectorAll("[data-route]").forEach((el) => observer.observe(el));
    document.fonts.ready.then(measure);
    return () => observer.disconnect();
  }, [measure]);

  useImperativeHandle(ref, () => ({
    travel(from, to) {
      const line = path.current, dot = pulse.current, root = svg.current?.parentElement;
      if (!line || !dot || !root || !d || matchMedia("(prefers-reduced-motion: reduce)").matches) return Promise.resolve();

      const total = line.getTotalLength();
      const at = (name: Stop) => {
        if (name === "start") return 0;
        if (name === "end") return total;
        const origin = root.getBoundingClientRect();
        const r = root.querySelector('[data-route="card"]')!.getBoundingClientRect();
        const x = r.left + r.width / 2 - origin.left, y = r.top + r.height / 2 - origin.top;
        let best = 0, nearest = Infinity;
        for (let l = 0; l <= total; l += 4) {
          const p = line.getPointAtLength(l), gap = Math.hypot(p.x - x, p.y - y);
          if (gap < nearest) [nearest, best] = [gap, l];
        }
        return best;
      };

      const a = at(from), b = at(to);
      const duration = Math.min(1000, 420 + Math.abs(b - a) * 0.45);
      const began = performance.now();
      dot.style.opacity = "1";
      return new Promise<void>((done) => {
        const step = (now: number) => {
          const t = Math.min(1, Math.max(0, (now - began) / duration));
          const eased = t < 0.5 ? 8 * t ** 4 : 1 - (-2 * t + 2) ** 4 / 2;
          const p = line.getPointAtLength(a + (b - a) * eased);
          dot.setAttribute("cx", `${p.x}`);
          dot.setAttribute("cy", `${p.y}`);
          if (t < 1) return requestAnimationFrame(step);
          dot.style.opacity = "0";
          done();
        };
        requestAnimationFrame(step);
      });
    },
  }), [d]);

  return (
    <svg ref={svg} className="route-line" aria-hidden="true">
      {d && <path ref={path} d={d} pathLength={1} />}
      <circle ref={pulse} r="10" />
    </svg>
  );
}
