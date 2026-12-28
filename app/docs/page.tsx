import Link from "next/link";
import { CodeBlock } from "@/components/copy";
import { SITE_URL } from "@/lib/site";

export default function DocsPage() {
  return (
    <>
      <h1>GitPulse docs</h1>
      <p className="lede">Everything you need to show your GitHub activity on your profile.</p>

      <h2>What GitPulse does</h2>
      <p>
        GitPulse turns a GitHub username into SVG cards you can embed in a README. There are three: <b>stats</b>{" "}
        (repositories, stars and commits), <b>streak</b> (your current run of days with a contribution) and{" "}
        <b>trophies</b> (milestones you’ve reached). There’s nothing to install and no account to create.
      </p>

      <h2>Quick example</h2>
      <p>Paste this line into your profile README and replace <code>yourname</code> with your GitHub username.</p>
      <CodeBlock code={`![GitHub stats](${SITE_URL}/api/cards/stats?username=yourname)`} />

      <h2>How fresh the numbers are</h2>
      <p>
        Cards update on their own. GitPulse keeps GitHub data for an hour, so a new commit can take about that long to
        show up. See the <Link href="/docs/faq">FAQ</Link> for more.
      </p>
    </>
  );
}
