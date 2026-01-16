import { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { AnimatedView } from "@/components/animated-view";

export const metadata: Metadata = {
  title: "Privacy Policy - GitPulse",
  description:
    "Privacy Policy for GitPulse - Understand how we handle your data.",
};

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-[#0a0a0a]">
      {/* Header Section */}
      <AnimatedView className="relative w-full py-24 md:py-32 flex flex-col items-center justify-center overflow-hidden border-b border-white/10">
        <div className="absolute top-6 left-6 z-20">
          <Link
            href="/"
            className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors group"
          >
            <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
            <span>Back to Home</span>
          </Link>
        </div>

        {/* Background background (Base) */}
        <div className="absolute inset-0 z-0 h-full w-full bg-[#000000] bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(120,119,198,0.3),rgba(255,255,255,0))]" />

        {/* Blobs (above background) */}
        <div className="absolute inset-0 z-0 w-full h-full overflow-hidden pointer-events-none">
          {/* Bottom Left Gradient Blob */}
          <div className="absolute -bottom-[20%] -left-[10%] w-[600px] h-[600px] rounded-full blur-[100px] opacity-30 bg-gradient-to-tr from-[#3b82f6] to-[#8b5cf6]" />
          {/* Bottom Right Gradient Blob */}
          <div className="absolute -bottom-[20%] -right-[10%] w-[600px] h-[600px] rounded-full blur-[100px] opacity-30 bg-gradient-to-tl from-[#8b5cf6] to-[#3b82f6]" />
        </div>

        {/* Grid (Overlay, above blobs) */}
        <div className="absolute inset-0 z-0 h-full w-full bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none"></div>

        <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 text-transparent bg-clip-text bg-gradient-to-b from-white to-gray-500">
            Privacy Policy
          </h1>
          <p className="text-gray-400 text-lg">
            Last updated: {new Date().toLocaleDateString()}
          </p>
        </div>
      </AnimatedView>

      {/* Content Section */}
      <div className="max-w-4xl mx-auto px-6 py-16">
        <div className="prose prose-invert max-w-none text-gray-300">
          <AnimatedView className="mb-8" delay={0.05}>
            <h2 className="text-2xl font-semibold text-white mb-4">
              1. Introduction
            </h2>
            <p>
              Welcome to GitPulse. We respect your privacy and are committed to
              protecting your personal data. This privacy policy will inform you
              as to how we look after your personal data when you visit our
              website and tell you about your privacy rights and how the law
              protects you.
            </p>
          </AnimatedView>

          <AnimatedView className="mb-8" delay={0.1}>
            <h2 className="text-2xl font-semibold text-white mb-4">
              2. Data We Collect
            </h2>
            <p>
              GitPulse is an open-source tool that visualizes public GitHub
              data. We intentionally limit the data we collect:
            </p>
            <ul className="list-disc pl-6 space-y-2 mt-2">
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
          </AnimatedView>

          <AnimatedView className="mb-8" delay={0.15}>
            <h2 className="text-2xl font-semibold text-white mb-4">
              3. How We Use Your Data
            </h2>
            <p>
              We use the data we collect solely for the purpose of maintaining
              and improving the GitPulse service. We do not sell, trade, or
              otherwise transfer your personally identifiable information to
              outside parties.
            </p>
          </AnimatedView>

          <AnimatedView className="mb-8" delay={0.2}>
            <h2 className="text-2xl font-semibold text-white mb-4">
              4. Third-Party Services
            </h2>
            <p>
              Our service relies on the GitHub API. By using GitPulse, you are
              also subject to
              <a
                href="https://docs.github.com/en/site-policy/privacy-policies/github-privacy-statement"
                target="_blank"
                rel="noreferrer"
                className="text-[var(--electric-blue)] hover:underline ml-1"
              >
                GitHub's Privacy Statement
              </a>
              .
            </p>
          </AnimatedView>

          <AnimatedView className="mb-8" delay={0.25}>
            <h2 className="text-2xl font-semibold text-white mb-4">
              5. Contact Us
            </h2>
            <p>
              If you have any questions about this Privacy Policy, please
              contact us by opening an issue on our
              <a
                href="https://github.com/PranavKale03/GitPulse"
                target="_blank"
                rel="noreferrer"
                className="text-[var(--electric-blue)] hover:underline ml-1"
              >
                GitHub repository
              </a>
              .
            </p>
          </AnimatedView>
        </div>
      </div>
    </div>
  );
}
