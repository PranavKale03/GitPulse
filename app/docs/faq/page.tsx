import type { Metadata } from "next";
import { Plus } from "lucide-react";
import { REPO_URL } from "@/lib/site";

export const metadata: Metadata = { title: "FAQ" };

const FAQ: [string, React.ReactNode][] = [
  ["How often do cards update?", "GitPulse keeps GitHub data for one hour. If you just pushed a commit, it can take about an hour to appear. GitHub also keeps its own copy of README images, which can add a further delay."],
  ["What does “Total Commits” count?", "The contribution total GitHub shows on your profile for the last year. That includes pull requests, issues and reviews as well as commits."],
  ["Can I use the cards outside GitHub?", "Yes. Each card is an ordinary SVG image, so it works anywhere that can show an image from a URL."],
  ["Can I host this myself?", <>Yes. Fork the <a href={REPO_URL}>GitHub repository</a>, deploy it to Vercel or any Node.js host, and add your own GitHub token. The README has the steps.</>],
];

export default function FAQPage() {
  return (
    <>
      <h1>FAQ</h1>
      <p className="lede">Common questions about updates, numbers and hosting.</p>
      <div className="faq">
        {FAQ.map(([question, answer]) => (
          <details key={question}>
            <summary>{question}<Plus aria-hidden size={22} /></summary>
            <p>{answer}</p>
          </details>
        ))}
      </div>
    </>
  );
}
