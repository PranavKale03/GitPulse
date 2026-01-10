
"use client";

import { useState } from 'react';
import { ArrowRight, Github } from 'lucide-react';
import { cn } from '@/lib/utils';
import Image from 'next/image';

export function Hero({ onUserUpdate }: { onUserUpdate: (username: string) => void }) {
    const [username, setUsername] = useState('pranavkale');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onUserUpdate(username);
        // Scroll to preview
        const preview = document.getElementById('preview');
        preview?.scrollIntoView({ behavior: 'smooth' });
    };

    return (
        <section className="relative pt-32 pb-20 lg:pt-48 overflow-hidden">
            {/* Background gradients */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] bg-[var(--electric-blue)]/20 rounded-full blur-[120px] -z-10" />
            <div className="absolute top-20 right-0 w-[800px] h-[400px] bg-[var(--neon-purple)]/10 rounded-full blur-[100px] -z-10" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-sm text-gray-400 mb-6">
                        <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                        Live Preview Available
                    </div>

                    <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6 bg-clip-text text-transparent bg-gradient-to-b from-white to-gray-500">
                        Visualize the Pulse of Your GitHub.
                    </h1>

                    <p className="text-lg md:text-xl text-gray-400 mb-10 max-w-2xl mx-auto">
                        Generate beautiful GitHub stats, streaks, and badges for your profile README in seconds. Open source and free forever.
                    </p>

                    <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
                        <input
                            type="text"
                            placeholder="Enter GitHub Username..."
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            className="px-6 py-4 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[var(--electric-blue)] transition-all flex-1"
                        />
                        <button
                            type="submit"
                            className="px-8 py-4 rounded-xl bg-[var(--electric-blue)] hover:bg-[var(--electric-blue)]/90 text-white font-semibold transition-all shadow-[0_0_20px_rgba(37,99,235,0.5)] flex items-center justify-center gap-2 group"
                        >
                            Generate
                            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                        </button>
                    </form>
                </div>
            </div>
        </section>
    );
}
