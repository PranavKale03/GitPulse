import type { ReactNode } from "react";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

export function LegalPage({ title, updated, children }: { title: string; updated: string; children: ReactNode }) {
  return (
    <>
      <SiteHeader />
      <main id="main" className="shell prose legal">
        <h1>{title}</h1>
        <p className="lede">Last updated: {updated}</p>
        {children}
      </main>
      <SiteFooter />
    </>
  );
}
