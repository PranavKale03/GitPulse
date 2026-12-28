import { DocsNav, DocsNext } from "@/components/docs-nav";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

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
