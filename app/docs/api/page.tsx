import type { Metadata } from "next";
import { CodeBlock } from "@/components/copy";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = { title: "API reference" };

const OPTIONS = [
  ["username", "Required", "GitHub username."],
  ["theme", "dark", "dark, light or neon."],
  ["bg", "From theme", "Background colour."],
  ["border", "From theme", "Border colour."],
  ["title", "From theme", "Title colour."],
  ["text", "From theme", "Label colour."],
  ["accent", "From theme", "Colour of the numbers."],
  ["icon", "From theme", "Icon colour. Stats card only."],
];

export default function ApiReferencePage() {
  return (
    <>
      <h1>API reference</h1>
      <p className="lede">Each card is a GET request that returns an SVG image. No key is needed.</p>

      <h2>Stats card</h2>
      <p>Public repositories, stars on your own repositories, and commits.</p>
      <CodeBlock code={`${SITE_URL}/api/cards/stats?username=yourname`} />

      <h2>Streak card</h2>
      <p>Your current run of days with at least one contribution.</p>
      <CodeBlock code={`${SITE_URL}/api/cards/streak?username=yourname`} />

      <h2>Trophies card</h2>
      <p>The milestones you’ve reached. It takes only <code>username</code>.</p>
      <CodeBlock code={`${SITE_URL}/api/trophies?username=yourname`} />

      <h2>Options for stats and streak</h2>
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
