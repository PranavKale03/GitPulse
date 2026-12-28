import Link from "next/link";
import { Plus } from "lucide-react";
import { DocsBreadcrumb, JsonLd, pageMeta } from "@/lib/seo";
import { REPO_URL } from "@/lib/site";

export const metadata = pageMeta(
  "/docs/faq",
  "FAQ: GitHub README cards",
  "Answers about GitPulse cards: what they cost, how often they update, what Total Commits counts, and how to host them yourself.",
);

// Plain text, so the page and its structured data always say the same thing.
const FAQ: { q: string; a: string; link?: [string, string] }[] = [
  { q: "What is GitPulse?", a: "GitPulse turns a GitHub username into SVG cards for your profile README. There are three: stats, streak and trophies." },
  { q: "How do I add GitHub stats to my profile README?", a: "Enter your username on the GitPulse homepage, copy the markdown, and paste it into the README.md of the public repository named after your username.", link: ["Follow the steps", "/docs/getting-started"] },
  { q: "Is GitPulse free?", a: "Yes. It’s free to use and open source under the MIT License. There’s no account to create and no key to set up." },
  { q: "How often do cards update?", a: "GitPulse keeps GitHub data for one hour. If you just pushed a commit, it can take about an hour to appear. GitHub also keeps its own copy of README images, which can add a further delay." },
  { q: "What does “Total Commits” count?", a: "The contribution total GitHub shows on your profile for the last year. That includes pull requests, issues and reviews as well as commits." },
  { q: "Can I change the colours?", a: "Yes, on the stats and streak cards. Choose the dark, light or neon theme, or set your own colours. The trophies card has a single style.", link: ["See the themes", "/docs/themes"] },
  { q: "Can I use the cards outside GitHub?", a: "Yes. Each card is an ordinary SVG image, so it works anywhere that can show an image from a URL." },
  { q: "Can I host this myself?", a: "Yes. Fork the GitHub repository, deploy it to Vercel or any Node.js host, and add your own GitHub token. The README has the steps.", link: ["Open the repository", REPO_URL] },
];

const faqData = {
  "@type": "FAQPage",
  mainEntity: FAQ.map(({ q, a }) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
};

export default function FAQPage() {
  return (
    <>
      <DocsBreadcrumb name="FAQ" path="/docs/faq" />
      <JsonLd data={faqData} />
      <h1>FAQ</h1>
      <p className="lede">Common questions about updates, numbers and hosting.</p>
      <div className="faq">
        {FAQ.map(({ q, a, link }) => (
          <details key={q}>
            <summary><h2>{q}</h2><Plus aria-hidden size={22} /></summary>
            <p>{a}{link && <> <Link href={link[1]}>{link[0]}</Link>.</>}</p>
          </details>
        ))}
      </div>
    </>
  );
}
