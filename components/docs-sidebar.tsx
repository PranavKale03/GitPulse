
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

const sidebarItems = [
    { title: "Overview", href: "/docs" },
    { title: "Getting Started", href: "/docs/getting-started" },
    { title: "API Reference", href: "/docs/api" },
    { title: "Themes", href: "/docs/themes" },
    { title: "FAQ", href: "/docs/faq" },
];

export function DocsSidebar() {
    const pathname = usePathname();

    return (
        <div className="w-full h-full py-6 pr-6">
            <div className="flex flex-col gap-1">
                <h4 className="px-4 py-2 text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-2">
                    Documentation
                </h4>
                {sidebarItems.map((item) => (
                    <Link
                        key={item.href}
                        href={item.href}
                        className={cn(
                            "px-4 py-2 text-sm font-medium rounded-md transition-colors",
                            pathname === item.href
                                ? "bg-[var(--electric-blue)] text-white"
                                : "text-muted-foreground hover:text-foreground hover:bg-white/5"
                        )}
                    >
                        {item.title}
                    </Link>
                ))}
            </div>

            <div className="mt-8 px-4">
                <div className="p-4 rounded-lg bg-white/5 border border-white/10 text-xs text-muted-foreground">
                    <p>GitPulse v1.0.0</p>
                    <p className="mt-1">Open Source</p>
                </div>
            </div>
        </div>
    );
}
