"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

const sidebarItems = [
    { title: "Overview", href: "/docs" },
    { title: "Getting Started", href: "/docs/getting-started" },
    { title: "API Reference", href: "/docs/api" },
    { title: "Themes", href: "/docs/themes" },
    { title: "FAQ", href: "/docs/faq" },
];

export function DocsSidebar() {
    const pathname = usePathname();

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.05,
                delayChildren: 0.1
            }
        }
    };

    const itemVariants = {
        hidden: { x: -20, opacity: 0 },
        visible: {
            x: 0,
            opacity: 1,
            transition: {
                duration: 0.3
            }
        }
    };

    return (
        <motion.div
            className="w-full h-full py-6 pr-6"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
        >
            <div className="flex flex-col gap-1">
                <motion.h4
                    variants={itemVariants}
                    className="px-4 py-2 text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-2"
                >
                    Documentation
                </motion.h4>
                {sidebarItems.map((item) => (
                    <motion.div key={item.href} variants={itemVariants}>
                        <Link
                            href={item.href}
                            className={cn(
                                "block px-4 py-2 text-sm font-medium rounded-md transition-colors",
                                pathname === item.href
                                    ? "bg-[var(--electric-blue)] text-white"
                                    : "text-muted-foreground hover:text-foreground hover:bg-white/5"
                            )}
                        >
                            {item.title}
                        </Link>
                    </motion.div>
                ))}
            </div>

            <motion.div variants={itemVariants} className="mt-8 px-4">
                <div className="p-4 rounded-lg bg-white/5 border border-white/10 text-xs text-muted-foreground">
                    <p>GitPulse v1.0.0</p>
                    <p className="mt-1">Open Source</p>
                </div>
            </motion.div>
        </motion.div>
    );
}
