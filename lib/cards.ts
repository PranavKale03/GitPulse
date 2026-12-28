export type Card = "stats" | "streak" | "trophies";
export type Overrides = Partial<Record<"bg" | "border" | "title" | "text" | "accent" | "icon", string>>;

export const CARDS: { id: Card; label: string }[] = [
  { id: "stats", label: "Stats" },
  { id: "streak", label: "Streak" },
  { id: "trophies", label: "Trophies" },
];

// GitHub's rule: letters, digits and single inner hyphens, 39 characters at most.
export const isUsername = (s: string) => /^[a-z\d](?:[a-z\d]|-(?=[a-z\d])){0,38}$/i.test(s);

/** Accepts what people paste: a name, an @name or a profile URL. */
export const toUsername = (s: string) =>
  s.trim().replace(/^(https?:\/\/)?(www\.)?github\.com\//i, "").replace(/^@|\/$/g, "");

export function cardPath(card: Card, user: string, theme = "dark", overrides: Overrides = {}) {
  const query = new URLSearchParams({ username: user });
  // The trophies card has a single style, so it takes no theme.
  if (card !== "trophies") {
    if (theme !== "dark") query.set("theme", theme);
    for (const [key, value] of Object.entries(overrides)) query.set(key, value.replace("#", ""));
  }
  return `${card === "trophies" ? "/api/trophies" : `/api/cards/${card}`}?${query}`;
}

export const cardMarkdown = (origin: string, card: Card, user: string, path = cardPath(card, user)) =>
  `[![GitHub ${card}](${origin}${path})](https://github.com/${user})`;
