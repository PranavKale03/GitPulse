"use client";

import { useEffect, useRef } from "react";

const LETTERS = [..."itPulse"];
const REST = 560;
const PEAK = 900;
const NODE = { x: 33, y: 32 };
const REACH = 5.5; // how far the commit may lean before it would touch the G

const LAP = 720; // one trip of the pulse around the G
const WAVE = 900; // then through the letters

/**
 * The page's line ends by becoming the logo. The commit leans towards the pointer on its branch, letters gain weight
 * as the pointer nears them, and a click sends a pulse around the G and through the name.
 */
export function FooterLogo() {
  const button = useRef<HTMLButtonElement>(null);
  const pulse = useRef<() => void>(() => {});

  useEffect(() => {
    const root = button.current!;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const letters = [...root.querySelectorAll<HTMLElement>("[data-letter] > i")];
    const node = root.querySelector<SVGGElement>("[data-node]")!;
    const branch = root.querySelector<SVGLineElement>("[data-branch]")!;
    const runner = root.querySelector<SVGPathElement>("[data-runner]")!;
    const ring = root.querySelector<SVGCircleElement>("[data-ring]")!;
    const weights = letters.map(() => REST);
    const lean = { x: 0, y: 0 };
    let pointer: { x: number; y: number } | null = null;
    let boxes: { svg: DOMRect; centres: number[]; em: number } | null = null;
    let waveFrom = -Infinity;
    let frame = 0;
    let last = 0;

    const measure = () => {
      boxes = {
        svg: root.querySelector("svg")!.getBoundingClientRect(),
        centres: letters.map((l) => { const r = l.getBoundingClientRect(); return r.left + r.width / 2; }),
        em: parseFloat(getComputedStyle(root).fontSize),
      };
    };

    const tick = (now: number) => {
      if (!boxes) measure();
      const { svg, centres, em } = boxes!;
      const follow = 1 - Math.exp(-(now - last) / 90); // same feel at any refresh rate
      last = now;
      let moving = false;

      const progress = (now - waveFrom) / WAVE;
      const crest = svg.right + (centres[centres.length - 1] + em - svg.right) * progress;
      const waving = progress < 1;

      letters.forEach((letter, i) => {
        const near = pointer ? Math.exp(-(((centres[i] - pointer.x) / (em * 0.55)) ** 2)) : 0;
        const hit = waving && progress > 0 ? Math.exp(-(((centres[i] - crest) / (em * 0.38)) ** 2)) : 0;
        const target = REST + (PEAK - REST) * Math.max(near, hit);
        weights[i] += (target - weights[i]) * (hit > near ? 0.5 : follow);
        if (Math.abs(target - weights[i]) > 1) moving = true;
        letter.style.fontWeight = `${Math.round(weights[i])}`;
        letter.style.translate = `0 ${(-0.035 * (weights[i] - REST)) / (PEAK - REST)}em`;
      });

      let tx = 0, ty = 0;
      if (pointer) {
        const dx = pointer.x - (svg.left + (NODE.x / 64) * svg.width);
        const dy = pointer.y - (svg.top + (NODE.y / 64) * svg.height);
        const distance = Math.hypot(dx, dy) || 1;
        const pull = REACH * Math.min(1, distance / (em * 0.5));
        [tx, ty] = [(dx / distance) * pull, (dy / distance) * pull];
      }
      lean.x += (tx - lean.x) * follow;
      lean.y += (ty - lean.y) * follow;
      if (Math.hypot(tx - lean.x, ty - lean.y) > 0.02) moving = true;
      node.setAttribute("transform", `translate(${lean.x} ${lean.y})`);
      branch.setAttribute("x2", `${NODE.x + 10 + lean.x}`);
      branch.setAttribute("y2", `${NODE.y + lean.y}`);

      frame = moving || waving ? requestAnimationFrame(tick) : 0;
    };
    const wake = () => {
      if (frame) return;
      last = performance.now();
      frame = requestAnimationFrame(tick);
    };

    const move = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      pointer = { x: e.clientX, y: e.clientY };
      wake();
    };
    const leave = () => { pointer = null; wake(); };
    const forget = () => { boxes = null; };

    pulse.current = () => {
      waveFrom = performance.now() + LAP;
      runner.getAnimations().forEach((a) => a.cancel());
      runner.animate(
        [{ strokeDashoffset: 0.2, opacity: 1 }, { strokeDashoffset: -1, opacity: 1 }],
        { duration: LAP, easing: "cubic-bezier(0.5, 0, 0.3, 1)" },
      );
      const beat = { delay: LAP - 60, duration: 640, easing: "cubic-bezier(0.16, 1, 0.3, 1)" };
      node.firstElementChild!.animate([{ scale: 1 }, { scale: 1.3, offset: 0.25 }, { scale: 1 }], beat);
      ring.animate([{ r: "10px", opacity: 0.9 }, { r: "30px", opacity: 0 }], beat);
      wake();
    };

    // Draw the G as the footer arrives, but never hide a logo that is already on screen.
    let seen: IntersectionObserver | undefined;
    if (root.getBoundingClientRect().top > innerHeight) {
      root.dataset.state = "waiting";
      seen = new IntersectionObserver(([entry]) => {
        if (!entry.isIntersecting) return;
        seen!.disconnect();
        root.dataset.state = "drawn";
        pulse.current();
      }, { threshold: 0.45 });
      seen.observe(root);
    }

    root.addEventListener("pointermove", move);
    root.addEventListener("pointerleave", leave);
    addEventListener("scroll", forget, { passive: true });
    addEventListener("resize", forget);
    return () => {
      cancelAnimationFrame(frame);
      seen?.disconnect();
      delete root.dataset.state;
      root.removeEventListener("pointermove", move);
      root.removeEventListener("pointerleave", leave);
      removeEventListener("scroll", forget);
      removeEventListener("resize", forget);
    };
  }, []);

  return (
    <button ref={button} type="button" className="footer-logo" aria-label="GitPulse. Send a pulse" onClick={() => pulse.current()}>
      <svg viewBox="0 0 64 64" fill="none" aria-hidden="true">
        <circle data-ring cx={NODE.x} cy={NODE.y} r="10" />
        <path className="g" pathLength={1} d="M51 19 41 9H23L9 23v18l14 14h18l14-14v-9" />
        <line className="g" data-branch x1="55" y1="32" x2="43" y2="32" />
        <path data-runner pathLength={1} d="M51 19 41 9H23L9 23v18l14 14h18l14-14v-9H43" />
        <g data-node><circle cx={NODE.x} cy={NODE.y} r="7" /></g>
      </svg>
      <span aria-hidden="true">
        {LETTERS.map((letter, i) => <b key={i} data-letter={letter}><i>{letter}</i></b>)}
      </span>
    </button>
  );
}
