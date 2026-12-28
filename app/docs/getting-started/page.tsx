import Link from "next/link";
import { CodeBlock } from "@/components/copy";
import { DocsBreadcrumb, pageMeta } from "@/lib/seo";
import { SITE_URL } from "@/lib/site";

export const metadata = pageMeta(
  "/docs/getting-started",
  "Add GitHub stats to your profile README",
  "Create your GitHub profile repository, copy a GitPulse stats, streak or trophies card, and paste it into your README. Three steps.",
);

export default function GettingStartedPage() {
  return (
    <>
      <DocsBreadcrumb name="Getting started" path="/docs/getting-started" />
      <h1>Getting started</h1>
      <p className="lede">Add a card to your GitHub profile in three steps.</p>

      <h2>1. Create your profile repository</h2>
      <p>
        On GitHub, create a public repository with the same name as your username, such as{" "}
        <code>octocat/octocat</code>, and add a <code>README.md</code>. GitHub shows that file on your profile. If you
        already have one, skip this step.
      </p>

      <h2>2. Copy your card</h2>
      <p>
        Enter your username on the <Link href="/">homepage</Link>, choose stats, streak or trophies, and copy the
        markdown. Or start from these and replace <code>yourname</code>:
      </p>
      <CodeBlock
        code={`![GitHub stats](${SITE_URL}/api/cards/stats?username=yourname)
![GitHub streak](${SITE_URL}/api/cards/streak?username=yourname)
![GitHub trophies](${SITE_URL}/api/trophies?username=yourname)`}
      />

      <h2>3. Paste it into your README</h2>
      <p>
        Edit <code>README.md</code> on GitHub, paste the markdown where you want the card, and commit. The card keeps
        itself up to date from then on.
      </p>
    </>
  );
}
