"use client";

import Link from 'next/link';
import { Github } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';

export function Navbar() {
    return (
        <motion.nav
            initial={{ y: -100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="fixed top-8 left-0 right-0 z-50 mx-auto max-w-6xl w-[90%] rounded-full border border-white/5 backdrop-blur-md"
        >
            <div className="px-6">
                <div className="flex items-center justify-between h-16">
                    <div className="flex items-center gap-8">
                        <Link href="/" className="flex items-center gap-2">
                            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[var(--electric-blue)] to-[var(--neon-purple)] flex items-center justify-center">
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-white">
                                    <path d="M2 12h5" />
                                    <path d="M17 12h5" />
                                    <path d="M7 12a5 5 0 0 1 5-5" />
                                    <path d="M12 17a5 5 0 0 1-5-5" />
                                </svg>
                            </div>
                            <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400">
                                GitPulse
                            </span>
                        </Link>
                    </div>

                    <div className="flex items-center gap-4">
                        <Button asChild variant="outline">
                            <Link href="/docs">Docs</Link>
                        </Button>
                        <Button asChild variant="default">
                            <Link
                                href="https://github.com/PranavKale03/GitPulse"
                                target="_blank"
                            >
                                <Github className="w-4 h-4" />
                                <span className='hidden md:inline'>Star on GitHub</span>
                            </Link>
                        </Button>
                    </div>
                </div>
            </div>
        </motion.nav>
    );
}
