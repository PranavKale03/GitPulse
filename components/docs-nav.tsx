"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight } from "lucide-react";

const PAGES = [
  { title: "Overview", href: "/docs" },
  { title: "Getting started", href: "/docs/getting-started" },
  { title: "Themes", href: "/docs/themes" },
  { title: "API reference", href: "/docs/api" },
  { title: "FAQ", href: "/docs/faq" },
];

export function DocsNav() {
  const pathname = usePathname();
  return (
    <nav className="docs-nav" aria-label="Documentation">
      {PAGES.map(({ title, href }) => (
        <Link key={href} href={href} aria-current={pathname === href ? "page" : undefined}>
          <i />
          {title}
        </Link>
      ))}
    </nav>
  );
}

export function DocsNext() {
  const pathname = usePathname();
  const next = PAGES[PAGES.findIndex(({ href }) => href === pathname) + 1];
  if (!next) return null;
  return (
    <Link className="docs-next" href={next.href}>
      Next: {next.title}
      <ArrowRight aria-hidden size={20} />
    </Link>
  );
}
