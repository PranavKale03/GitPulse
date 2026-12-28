import Link from "next/link";
import { CardBuilder } from "@/components/card-builder";
import { CodeBlock } from "@/components/copy";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { JsonLd, pageMeta } from "@/lib/seo";
import { REPO_URL, SITE_URL } from "@/lib/site";

const description =
  "GitPulse turns a GitHub username into stats, streak and trophy cards for your profile README. Free, open source, no account needed.";

export const metadata = pageMeta("/", "GitPulse: GitHub stats cards for your profile README", description);

const about = {
  "@graph": [
    { "@type": "WebSite", "@id": `${SITE_URL}/#website`, name: "GitPulse", url: `${SITE_URL}/`, description, inLanguage: "en" },
    {
      "@type": "SoftwareApplication",
      "@id": `${SITE_URL}/#app`,
      name: "GitPulse",
      url: `${SITE_URL}/`,
      description,
      applicationCategory: "DeveloperApplication",
      operatingSystem: "Any",
      isAccessibleForFree: true,
      offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
      license: `${REPO_URL}/blob/main/LICENSE`,
      image: `${SITE_URL}/opengraph-image.png`,
      sameAs: REPO_URL,
      author: { "@type": "Organization", name: "Beyond Zero", url: "https://beyond-zero.vercel.app" },
    },
  ],
};

const selfHost = `git clone ${REPO_URL}.git
cd GitPulse
pnpm install
echo "GITHUB_TOKEN=your_token" > .env.local
pnpm dev`;

export default function Home() {
  return (
    <>
      <JsonLd data={about} />
      <SiteHeader />
      <main id="main">
        <CardBuilder>
          <section className="station" id="contribute" aria-labelledby="contribute-title">
            <h2 id="contribute-title">Built in the open. Yours to change.</h2>
            <p className="lede">
              GitPulse is MIT licensed. Report a bug, send a pull request, or run your own copy with your own GitHub
              token.
            </p>
            <div className="contribute">
              <CodeBlock code={selfHost} />
              <ul>
                <li><a href={REPO_URL}>Star the project on GitHub</a></li>
                <li><a href={`${REPO_URL}/blob/main/CONTRIBUTING.md`}>Read the contributing guide</a></li>
                <li><a href={`${REPO_URL}/issues/new/choose`}>Report a bug or request a feature</a></li>
                <li><Link href="/docs/api">See every card option</Link></li>
              </ul>
            </div>
          </section>
        </CardBuilder>
      </main>
      <SiteFooter />
    </>
  );
}
