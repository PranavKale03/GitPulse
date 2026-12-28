import Link from "next/link";
import { FooterLogo } from "@/components/footer-logo";
import { REPO_URL } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="shell site-footer">
      <div className="footer-line" aria-hidden="true" />
      <div className="footer-top">
        <p>
          Open source under the <a href={`${REPO_URL}/blob/main/LICENSE`}>MIT License</a>.
          <br />
          Designed and developed by <a href="https://beyond-zero.vercel.app">Beyond Zero</a>.
        </p>
        <nav aria-label="Footer">
          <Link href="/docs">Docs</Link>
          <Link href="/docs/api">API reference</Link>
          <Link href="/docs/themes">Themes</Link>
          <Link href="/docs/faq">FAQ</Link>
          <a href={REPO_URL}>GitHub</a>
          <a href="https://www.linkedin.com/in/kale-pranav/">LinkedIn</a>
          <Link href="/privacy">Privacy</Link>
          <Link href="/terms">Terms</Link>
        </nav>
      </div>
      <FooterLogo />
    </footer>
  );
}
