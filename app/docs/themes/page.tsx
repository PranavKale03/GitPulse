import Link from "next/link";
import { CodeBlock } from "@/components/copy";
import { CARDS, cardMarkdown, cardPath } from "@/lib/cards";
import { DocsBreadcrumb, pageMeta } from "@/lib/seo";
import { DEFAULT_USER, SITE_URL } from "@/lib/site";
import { themes } from "@/lib/themes";

export const metadata = pageMeta(
  "/docs/themes",
  "Card themes and colours",
  "Seven designs for GitHub stats, streak and trophy cards: Route, Skyline, Ledger, Blueprint, dark, light and neon. Copy one or set your own colours.",
);

const ABOUT: Record<string, string> = {
  dark: "The default. Made for GitHub’s dark page.",
  light: "The same card for GitHub’s light page.",
  neon: "The same card in blue and purple on black.",
  route: "Your numbers are stops on a line. Trophies show how far along each route you are.",
  skyline: "Each building is a week or a day, as tall as its contributions.",
  ledger: "A plain book of accounts. Trophies show exactly how many you have to go.",
  blueprint: "Your year as an engineering drawing. Dashed means not reached yet.",
};

export default function ThemesPage() {
  return (
    <>
      <DocsBreadcrumb name="Themes" path="/docs/themes" />
      <h1>Themes</h1>
      <p className="lede">Seven designs, each for all three cards. Route, Skyline, Ledger and Blueprint are drawn from your own GitHub activity.</p>

      {Object.keys(themes).sort((a, b) => Number(!themes[a].design) - Number(!themes[b].design)).map((name) => (
        <section key={name} className="theme">
          <h2>{name}</h2>
          <p>{ABOUT[name]}</p>
          <div className="theme-cards">
            {CARDS.map(({ id }) => (
              // eslint-disable-next-line @next/next/no-img-element -- an SVG from our own API; nothing to optimise
              <img key={id} src={cardPath(id, DEFAULT_USER, name)} alt={`GitHub ${id} card in the ${name} design`} width={420} height={id === "trophies" ? 250 : 190} loading="lazy" />
            ))}
          </div>
          <CodeBlock code={CARDS.map(({ id }) => cardMarkdown(SITE_URL, id, "yourname", cardPath(id, "yourname", name))).join("\n")} />
        </section>
      ))}

      <h2>Your own colours</h2>
      <p>
        Add any colour from the <Link href="/docs/api">API reference</Link> to override part of a theme. Leave out the{" "}
        <code>#</code>. You can also pick colours and preview them on the <Link href="/">homepage</Link>.
      </p>
      <CodeBlock code={`![GitHub stats](${SITE_URL}/api/cards/stats?username=yourname&bg=11161d&title=ffffff&accent=e8461e)`} />
    </>
  );
}
