import Link from "next/link";
import { CodeBlock } from "@/components/copy";
import { cardPath } from "@/lib/cards";
import { DocsBreadcrumb, pageMeta } from "@/lib/seo";
import { DEFAULT_USER, SITE_URL } from "@/lib/site";
import { themes } from "@/lib/themes";

export const metadata = pageMeta(
  "/docs/themes",
  "Card themes and colours",
  "See the dark, light and neon themes for GitPulse GitHub cards, and set your own background, border, title, text and accent colours.",
);

export default function ThemesPage() {
  return (
    <>
      <DocsBreadcrumb name="Themes" path="/docs/themes" />
      <h1>Themes</h1>
      <p className="lede">Three built-in themes for the stats and streak cards. Dark is the default.</p>

      {Object.keys(themes).map((name) => (
        <section key={name} className="theme">
          <h2>{name}</h2>
          {/* eslint-disable-next-line @next/next/no-img-element -- an SVG from our own API; nothing to optimise */}
          <img src={cardPath("stats", DEFAULT_USER, name)} alt={`Stats card in the ${name} theme`} width={420} height={190} />
          <CodeBlock code={`![GitHub stats](${SITE_URL}/api/cards/stats?username=yourname&theme=${name})`} />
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
