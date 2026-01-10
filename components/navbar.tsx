
import Link from 'next/link';
import { Github } from 'lucide-react';
import { cn } from '@/lib/utils';

export function Navbar() {
    return (
        <nav className="fixed top-0 w-full z-50 glass-card border-b border-white/5">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">
                    <div className="flex items-center gap-2">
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
                    </div>

                    <div className="flex items-center gap-4">
                        <Link
                            href="https://github.com/pranavkale/git-state"
                            target="_blank"
                            className={cn(
                                "flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors",
                                "text-gray-400 hover:text-white hover:bg-white/5"
                            )}
                        >
                            <Github className="w-4 h-4" />
                            <span>Star on GitHub</span>
                        </Link>
                    </div>
                </div>
            </div>
        </nav>
    );
}
