"use client";

import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties, type FormEvent, type ReactNode } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CodeBlock, CopyButton } from "@/components/copy";
import { RouteLine, type RouteHandle } from "@/components/route-line";
import { CARDS, cardMarkdown, cardPath, isUsername, toUsername, type Card, type Overrides } from "@/lib/cards";
import { DEFAULT_USER, SITE_URL } from "@/lib/site";
import { themes } from "@/lib/themes";
import { calculateTrophies } from "@/lib/trophies";

/** Where the Route design's own line meets the left and right edge of each card, as a share of its height. */
const PORTS: Record<Card, { enter: number; leave: number }> = {
  stats: { enter: 130 / 190, leave: 94 / 190 },
  streak: { enter: 144 / 190, leave: 144 / 190 },
  trophies: { enter: 150 / 250, leave: 150 / 250 },
};
const HERO_THEME = "route";

const noop = () => () => {};
const useOrigin = () => useSyncExternalStore(noop, () => window.location.origin, () => SITE_URL);

/** Fetches a card and tells a real one from the API's error responses, which can arrive as an image with status 200. */
async function loadCard(path: string) {
  let body: string;
  try {
    const res = await fetch(path);
    body = await res.text();
    if (res.ok && !body.includes("GitPulse Error")) return body;
  } catch {
    body = "";
  }
  throw new Error(/not found|of null/i.test(body) ? "missing" : "unavailable");
}

const toSrc = (svg: string) => `data:image/svg+xml,${encodeURIComponent(svg)}`;

export function CardBuilder({ children }: { children: ReactNode }) {
  const [user, setUser] = useState(DEFAULT_USER);
  return (
    <>
      <Maker user={user} setUser={setUser} />
      <div className="shell spine">
        <ReadmePreview user={user} />
        <TrophyRoutes user={user} />
        {children}
      </div>
    </>
  );
}

function Maker({ user, setUser }: { user: string; setUser: (user: string) => void }) {
  const origin = useOrigin();
  const route = useRef<RouteHandle>(null);
  const request = useRef(0);
  const [draft, setDraft] = useState(user);
  const [card, setCard] = useState<Card>("stats");
  // The switch answers the click at once; `card` follows when the new card has arrived.
  const [picked, setPicked] = useState<Card>("stats");
  const [shown, setShown] = useState({ src: cardPath("stats", user, HERO_THEME), alt: `GitHub stats card for ${user}` });
  const [ratio, setRatio] = useState(420 / 190);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  // Everything on screen follows the field, so nobody copies the previous person's card by skipping "Show my cards".
  const name = toUsername(draft);
  const valid = isUsername(name);

  async function show(nextUser: string, nextCard: Card) {
    const id = ++request.current;
    setBusy(true);
    setPicked(nextCard);
    setError("");
    try {
      const [svg] = await Promise.all([
        loadCard(cardPath(nextCard, nextUser, HERO_THEME)),
        route.current?.travel("start", "card"),
      ]);
      if (id !== request.current) return;
      setShown({ src: toSrc(svg), alt: `GitHub ${nextCard} card for ${nextUser}` });
      setUser(nextUser);
      setCard(nextCard);
    } catch (e) {
      if (id !== request.current) return;
      setPicked(card);
      setError(
        e instanceof Error && e.message === "missing"
          ? `GitHub has no user called ${nextUser}. Check the spelling.`
          : "The card didn’t load. Wait a moment and try again.",
      );
    } finally {
      if (id === request.current) setBusy(false);
    }
  }

  function submit(e: FormEvent) {
    e.preventDefault();
    setDraft(name);
    if (!name) return setError("Enter your GitHub username.");
    if (!isUsername(name)) return setError("Usernames use only letters, numbers and single hyphens.");
    show(name, card);
  }

  const owner = valid ? name : user;
  const markdown = cardMarkdown(origin, card, owner, cardPath(card, owner, HERO_THEME));

  return (
    <section className="shell maker" aria-label="Make a card">
      <RouteLine ref={route} {...PORTS[card]} />
      <div className="maker-intro">
        <h1>Put your GitHub on your profile.</h1>
        <p>Stats, streak and trophy cards for your README. Free and open source.</p>
        <form onSubmit={submit} noValidate>
          <label htmlFor="username">GitHub username</label>
          <div className="field" data-route="input" data-invalid={!!error || undefined}>
            <input
              id="username"
              name="username"
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              onFocus={(e) => e.target.select()}
              autoComplete="username"
              autoCapitalize="none"
              autoCorrect="off"
              spellCheck={false}
              aria-invalid={!!error}
              aria-describedby="username-error"
            />
            <button type="submit">
              Show my cards
              <ArrowRight aria-hidden size={19} />
            </button>
          </div>
          <p id="username-error" className="error" role="alert">{error}</p>
        </form>
      </div>

      <div className="maker-card">
        <fieldset className="switch" style={{ "--at": CARDS.findIndex(({ id }) => id === picked) } as CSSProperties}>
          <legend className="sr-only">Card</legend>
          {CARDS.map(({ id, label }) => (
            <label key={id}>
              <input type="radio" name="card" value={id} checked={picked === id} onChange={() => show(owner, id)} />
              <span>{label}</span>
            </label>
          ))}
        </fieldset>
        <div className="card-frame" data-route="card" aria-busy={busy} style={{ aspectRatio: ratio, "--ratio": ratio } as CSSProperties}>
          {/* eslint-disable-next-line @next/next/no-img-element -- an SVG from our own API; nothing to optimise */}
          <img
            key={shown.src}
            src={shown.src}
            alt={shown.alt}
            width={420}
            height={190}
            onLoad={({ currentTarget: img }) => setRatio(img.naturalWidth / img.naturalHeight)}
          />
        </div>
      </div>

      <div className="copy-bar" data-route="bar">
        <code>{markdown}</code>
        <CopyButton
          text={markdown}
          label="Copy markdown"
          disabled={!valid}
          onCopy={() => (name === user ? route.current?.travel("card", "end") : show(name, card))}
        />
      </div>
      <p className="next-stop">
        Next stop: the README in your{" "}
        <b>{owner}/{owner}</b> repository. <Link href="/docs/getting-started">Don’t have one yet?</Link>
      </p>
    </section>
  );
}

const COLOURS = [
  ["bg", "Background", "bg"],
  ["border", "Border", "borderColor"],
  ["title", "Title", "titleColor"],
  ["text", "Text", "textColor"],
  ["accent", "Accent", "accentColor"],
  ["icon", "Icons", "iconColor"],
] as const;

function ReadmePreview({ user }: { user: string }) {
  const origin = useOrigin();
  const [page, setPage] = useState<"light" | "dark">("light");
  const [theme, setTheme] = useState("light");
  const [picked, setPicked] = useState<Overrides>({});
  const [applied, setApplied] = useState<Overrides>({});

  // Colour inputs fire on every drag step; wait for a pause before asking the API for new cards.
  useEffect(() => {
    const timer = setTimeout(() => setApplied(picked), 250);
    return () => clearTimeout(timer);
  }, [picked]);

  const paths = CARDS.map(({ id }) => ({ id, path: cardPath(id, user, theme, applied) }));
  const [which, setWhich] = useState<Card | "all">("all");
  const markdown = paths.filter(({ id }) => which === "all" || which === id).map(({ id, path }) => cardMarkdown(origin, id, user, path)).join("\n");
  const custom = Object.keys(picked).length > 0;

  return (
    <section className="station readme" aria-labelledby="readme-title">
      <h2 id="readme-title">See it where it will live</h2>
      <p className="lede">Your cards sit on a GitHub page, so check them there. Pick a design or set your own colours.</p>
      <div className="readme-grid">
        <div className="controls">
          <fieldset className="segments">
            <legend>Design</legend>
            {Object.keys(themes).map((name) => (
              <label key={name}>
                <input
                  type="radio"
                  name="theme"
                  checked={theme === name}
                  onChange={() => { setTheme(name); setPicked({}); setApplied({}); }}
                />
                <span>{name}</span>
              </label>
            ))}
          </fieldset>
          <fieldset className="colours">
            <legend>Colours</legend>
            {COLOURS.map(([key, label, field]) => (
              <label key={key}>
                <input
                  type="color"
                  value={picked[key] ?? themes[theme][field]}
                  onChange={(e) => setPicked({ ...picked, [key]: e.target.value })}
                />
                {label}
              </label>
            ))}
            <button type="button" disabled={!custom} onClick={() => setPicked({})}>Reset colours</button>
          </fieldset>
          <fieldset className="segments">
            <legend>GitHub page</legend>
            {(["light", "dark"] as const).map((name) => (
              <label key={name}>
                <input type="radio" name="page" checked={page === name} onChange={() => setPage(name)} />
                <span>{name}</span>
              </label>
            ))}
          </fieldset>
          <fieldset className="segments">
            <legend>Copy</legend>
            {[{ id: "all" as const, label: "All" }, ...CARDS].map(({ id, label }) => (
              <label key={id}>
                <input type="radio" name="which" checked={which === id} onChange={() => setWhich(id)} />
                <span>{label}</span>
              </label>
            ))}
          </fieldset>
          <CodeBlock wrap code={markdown} label={which === "all" ? "Copy all three cards" : `Copy ${which} card`} />
        </div>
        <div className="readme-page" data-page={page} role="group" aria-label="Preview of your README on GitHub">
          <p><span>{user}</span> / README.md</p>
          <div>
            {paths.map(({ id, path }) => (
              // eslint-disable-next-line @next/next/no-img-element -- an SVG from our own API; nothing to optimise
              <img key={id} src={path} alt={`GitHub ${id} card for ${user}`} width={420} height={id === "trophies" ? 240 : 190} loading="lazy" />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// Every trophy the API can award, grouped by what earns it. Descriptions read "10+ Stars".
const ALL = calculateTrophies({ stars: Infinity, commits: Infinity, followers: Infinity });
const ROUTES = [
  { unit: "Stars", label: "Stars on your repositories" },
  { unit: "Commits", label: "Contributions in the last year" },
  { unit: "Followers", label: "Followers" },
].map((route) => ({ ...route, stops: ALL.filter((t) => t.description.endsWith(route.unit)) }));

function TrophyRoutes({ user }: { user: string }) {
  const [earned, setEarned] = useState<{ user: string; svg: string }>();
  useEffect(() => {
    let current = true;
    loadCard(cardPath("trophies", user)).then(
      (svg) => { if (current) setEarned({ user, svg }); },
      () => {}, // The routes still explain themselves without a user's progress.
    );
    return () => { current = false; };
  }, [user]);
  const has = (name: string) => earned?.user === user && earned.svg.includes(name);

  return (
    <section className="station" aria-labelledby="trophies-title">
      <h2 id="trophies-title">Ten trophies, three routes</h2>
      <p className="lede">
        Every trophy has a fixed requirement.{" "}
        {earned?.user === user
          ? <>Filled stops are the ones <b>{user}</b> has reached.</>
          : "Your card shows the ones you’ve reached."}
      </p>
      <div className="routes">
        {ROUTES.map(({ unit, label, stops }) => {
          const reached = stops.filter((s) => has(s.name)).length;
          return (
            <div className="route" key={unit}>
              <h3>{label}</h3>
              <ol style={{ "--stops": stops.length, "--reached": reached } as CSSProperties}>
                {stops.map((s) => (
                  <li key={s.name} data-reached={has(s.name) || undefined}>
                    <i />
                    <b>{s.name}</b>
                    <span>{s.description.replace(` ${unit}`, "").replace("1k", "1,000")}</span>
                    {has(s.name) && <span className="sr-only">reached</span>}
                  </li>
                ))}
              </ol>
            </div>
          );
        })}
      </div>
    </section>
  );
}
