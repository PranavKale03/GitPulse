import { CodeBlock } from "@/components/copy";
import { DocsBreadcrumb, pageMeta } from "@/lib/seo";
import { SITE_URL } from "@/lib/site";

export const metadata = pageMeta(
  "/docs/api",
  "Card API reference",
  "Addresses and options for the GitPulse stats, streak and trophies cards. Each is a GET request that returns an SVG. No key needed.",
);

const OPTIONS = [
  ["username", "Required", "GitHub username."],
  ["theme", "dark", "dark, light, neon, route, skyline, ledger or blueprint."],
  ["bg", "From theme", "Background colour."],
  ["border", "From theme", "Border colour."],
  ["title", "From theme", "Title colour."],
  ["text", "From theme", "Label colour."],
  ["accent", "From theme", "Colour of the numbers."],
  ["icon", "From theme", "Icon colour on the stats card. Stops, buildings or outlines in some designs."],
];

export default function ApiReferencePage() {
  return (
    <>
      <DocsBreadcrumb name="API reference" path="/docs/api" />
      <h1>API reference</h1>
      <p className="lede">Each card is a GET request that returns an SVG image. No key is needed.</p>

      <h2>Stats card</h2>
      <p>Public repositories, stars on your own repositories, followers, and contributions in the last year.</p>
      <CodeBlock code={`${SITE_URL}/api/cards/stats?username=yourname`} />

      <h2>Streak card</h2>
      <p>Your current run of days with at least one contribution.</p>
      <CodeBlock code={`${SITE_URL}/api/cards/streak?username=yourname`} />

      <h2>Trophies card</h2>
      <p>The milestones you’ve reached. It takes the same options as the others.</p>
      <CodeBlock code={`${SITE_URL}/api/trophies?username=yourname`} />

      <h2>Options</h2>
      <p>Colours are hex values without the <code>#</code>, such as <code>e8461e</code>.</p>
      <div className="table" tabIndex={0} role="region" aria-label="Card options">
        <table>
          <thead>
            <tr><th>Option</th><th>Default</th><th>What it sets</th></tr>
          </thead>
          <tbody>
            {OPTIONS.map(([name, fallback, about]) => (
              <tr key={name}><td><code>{name}</code></td><td>{fallback}</td><td>{about}</td></tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
