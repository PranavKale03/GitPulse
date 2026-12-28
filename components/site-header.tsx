import Link from "next/link";
import { LogoMark } from "@/components/logo";
import { REPO_URL } from "@/lib/site";

export function SiteHeader() {
  return (
    <header className="shell site-header">
      <a className="skip" href="#main">Skip to content</a>
      <Link href="/" className="logo">
        <LogoMark />
        GitPulse
      </Link>
      <nav aria-label="Main">
        <Link href="/docs">Docs</Link>
        <Link href="/docs/themes">Themes</Link>
        <Link href="/#contribute" className="wide-only">Contribute</Link>
        <a href={REPO_URL}>GitHub</a>
      </nav>
    </header>
  );
}
