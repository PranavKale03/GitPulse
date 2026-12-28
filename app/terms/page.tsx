import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "Terms of Service for GitPulse - Rules and regulations for using our website.",
};

export default function Page() {
  return (
    <LegalPage title="Terms of Service" updated="16 January 2026">
      <section>
        <h2>
          1. Agreement to Terms
        </h2>
        <p>
          By accessing our website at GitPulse, you agree to be bound by
          these terms of service, all applicable laws and regulations, and
          agree that you are responsible for compliance with any applicable
          local laws. If you do not agree with any of these terms, you are
          prohibited from using or accessing this site.
        </p>
      </section>
      <section>
        <h2>
          2. Use License
        </h2>
        <p>
          GitPulse is open-source software licensed under the MIT License.
          You are free to use, copy, modify, merge, publish, distribute,
          sublicense, and/or sell copies of the software, subject to the
          conditions stated in the license file in our repository.
        </p>
      </section>
      <section>
        <h2>
          3. Disclaimer
        </h2>
        <p>
          The materials on GitPulse are provided on an ‘as is’ basis.
          GitPulse makes no warranties, expressed or implied, and hereby
          disclaims and negates all other warranties including, without
          limitation, implied warranties or conditions of merchantability,
          fitness for a particular purpose, or non-infringement of
          intellectual property or other violation of rights.
        </p>
      </section>
      <section>
        <h2>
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
      </section>
      <section>
        <h2>
          5. Rate Limits & API Usage
        </h2>
        <p>
          You agree not to abuse the service by sending excessive requests
          that could degrade the performance for other users. We reserve the
          right to throttle or block IP addresses that demonstrate abusive
          behavior.
        </p>
      </section>
      <section>
        <h2>6. Links</h2>
        <p>
          GitPulse has not reviewed all of the sites linked to its website
          and is not responsible for the contents of any such linked site.
          The inclusion of any link does not imply endorsement by GitPulse
          of the site. Use of any such linked website is at the user’s own
          risk.
        </p>
      </section>
    </LegalPage>
  );
}
