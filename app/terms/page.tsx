import { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { AnimatedView } from "@/components/animated-view";

export const metadata: Metadata = {
  title: "Terms of Service - GitPulse",
  description:
    "Terms of Service for GitPulse - Rules and regulations for using our website.",
};

export default function TermsPage() {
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
            Terms of Service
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
              1. Agreement to Terms
            </h2>
            <p>
              By accessing our website at GitPulse, you agree to be bound by
              these terms of service, all applicable laws and regulations, and
              agree that you are responsible for compliance with any applicable
              local laws. If you do not agree with any of these terms, you are
              prohibited from using or accessing this site.
            </p>
          </AnimatedView>

          <AnimatedView className="mb-8" delay={0.1}>
            <h2 className="text-2xl font-semibold text-white mb-4">
              2. Use License
            </h2>
            <p>
              GitPulse is open-source software licensed under the MIT License.
              You are free to use, copy, modify, merge, publish, distribute,
              sublicense, and/or sell copies of the software, subject to the
              conditions stated in the license file in our repository.
            </p>
          </AnimatedView>

          <AnimatedView className="mb-8" delay={0.15}>
            <h2 className="text-2xl font-semibold text-white mb-4">
              3. Disclaimer
            </h2>
            <p>
              The materials on GitPulse are provided on an 'as is' basis.
              GitPulse makes no warranties, expressed or implied, and hereby
              disclaims and negates all other warranties including, without
              limitation, implied warranties or conditions of merchantability,
              fitness for a particular purpose, or non-infringement of
              intellectual property or other violation of rights.
            </p>
          </AnimatedView>

          <AnimatedView className="mb-8" delay={0.2}>
            <h2 className="text-2xl font-semibold text-white mb-4">
              4. Limitations
            </h2>
            <p>
              In no event shall GitPulse or its suppliers be liable for any
              damages (including, without limitation, damages for loss of data
              or profit, or due to business interruption) arising out of the use
              or inability to use the materials on GitPulse, even if GitPulse or
              a GitPulse authorized representative has been notified orally or
              in writing of the possibility of such damage.
            </p>
          </AnimatedView>

          <AnimatedView className="mb-8" delay={0.25}>
            <h2 className="text-2xl font-semibold text-white mb-4">
              5. Rate Limits & API Usage
            </h2>
            <p>
              You agree not to abuse the service by sending excessive requests
              that could degrade the performance for other users. We reserve the
              right to throttle or block IP addresses that demonstrate abusive
              behavior.
            </p>
          </AnimatedView>

          <AnimatedView className="mb-8" delay={0.3}>
            <h2 className="text-2xl font-semibold text-white mb-4">6. Links</h2>
            <p>
              GitPulse has not reviewed all of the sites linked to its website
              and is not responsible for the contents of any such linked site.
              The inclusion of any link does not imply endorsement by GitPulse
              of the site. Use of any such linked website is at the user's own
              risk.
            </p>
          </AnimatedView>
        </div>
      </div>
    </div>
  );
}
