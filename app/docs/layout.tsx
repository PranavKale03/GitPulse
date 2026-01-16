import type { Metadata } from "next";
import { DocsSidebar } from "@/components/docs-sidebar";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";

export const metadata: Metadata = {
  title: "Documentation - GitPulse",
  description: "Learn how to use GitPulse to generate beautiful GitHub stats, streaks, and trophies for your profile.",
  openGraph: {
    title: "Documentation - GitPulse",
    description: "Learn how to use GitPulse to generate beautiful GitHub stats, streaks, and trophies for your profile.",
    url: "https://gitpulse.vercel.app/docs",
    siteName: "GitPulse Docs",
    images: [
      {
        url: "/Logo.png",
        width: 1200,
        height: 630,
        alt: "GitPulse Docs",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Documentation - GitPulse",
    description: "Learn how to use GitPulse to generate beautiful GitHub stats, streaks, and trophies for your profile.",
    images: ["/Logo.png"],
  },
};

export default function DocsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-[var(--background)] flex flex-col mt-8">
      <Navbar />

      <div className="flex-1 max-w-7xl mx-auto w-full px-4 md:px-6 lg:px-8 pt-24 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-[240px_1fr] gap-10">
          <aside className="hidden md:block sticky top-24 h-[calc(100vh-8rem)] self-start overflow-y-auto">
            <DocsSidebar />
          </aside>

          <main className="min-w-0 py-6 prose prose-invert max-w-none">
            {children}
          </main>
        </div>
      </div>

      <Footer />
    </div>
  );
}
