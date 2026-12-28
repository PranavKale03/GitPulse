import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Privacy Policy for GitPulse - Understand how we handle your data.",
};

export default function Page() {
  return (
    <LegalPage title="Privacy Policy" updated="16 January 2026">
      <section>
        <h2>
          1. Introduction
        </h2>
        <p>
          Welcome to GitPulse. We respect your privacy and are committed to
          protecting your personal data. This privacy policy will inform you
          as to how we look after your personal data when you visit our
          website and tell you about your privacy rights and how the law
          protects you.
        </p>
      </section>
      <section>
        <h2>
          2. Data We Collect
        </h2>
        <p>
          GitPulse is an open-source tool that visualizes public GitHub
          data. We intentionally limit the data we collect:
        </p>
        <ul>
          <li>
            <strong>Public GitHub Data:</strong> We fetch public profile
            information, repositories, and contribution data via the GitHub
            API to generate your stats. We do not store this data
            persistently; it is fetched in real-time.
          </li>
          <li>
            <strong>Usage Data:</strong> We may collect anonymous usage data
            to help us improve the performance and usability of our service.
          </li>
        </ul>
      </section>
      <section>
        <h2>
          3. How We Use Your Data
        </h2>
        <p>
          We use the data we collect solely for the purpose of maintaining
          and improving the GitPulse service. We do not sell, trade, or
          otherwise transfer your personally identifiable information to
          outside parties.
        </p>
      </section>
      <section>
        <h2>
          4. Third-Party Services
        </h2>
        <p>
          Our service relies on the GitHub API. By using GitPulse, you are
          also subject to{" "}
          <a
            href="https://docs.github.com/en/site-policy/privacy-policies/github-privacy-statement"
          >
            GitHub’s Privacy Statement
          </a>
          .
        </p>
      </section>
      <section>
        <h2>
          5. Contact Us
        </h2>
        <p>
          If you have any questions about this Privacy Policy, please
          contact us by opening an issue on our{" "}
          <a
            href="https://github.com/PranavKale03/GitPulse"
          >
            GitHub repository
          </a>
          .
        </p>
      </section>
    </LegalPage>
  );
}
