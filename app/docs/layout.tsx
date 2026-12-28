import type { Metadata } from "next";
import { DocsNav, DocsNext } from "@/components/docs-nav";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

export const metadata: Metadata = {
  title: "Documentation",
  description: "How to add GitPulse cards to your GitHub profile README, theme them, and host them yourself.",
};

export default function DocsLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <SiteHeader />
      <div className="shell docs">
        <DocsNav />
        <main id="main" className="prose">
          {children}
          <DocsNext />
        </main>
      </div>
      <SiteFooter />
    </>
  );
}
