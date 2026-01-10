"use client";

import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { FlipWords } from './ui/flip-words';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { motion } from 'framer-motion';

export function Hero({ onUserUpdate }: { onUserUpdate: (username: string) => void }) {
    const [username, setUsername] = useState('PranavKale03');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onUserUpdate(username);
        // Scroll to preview
        const preview = document.getElementById('preview');
        preview?.scrollIntoView({ behavior: 'smooth' });
    };

    const words = [
        { text: "Stats 📊", className: "text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500" },
        { text: "Streak 🔥", className: "text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-red-600" },
        { text: "Trophies 🏆", className: "text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 to-amber-500" },
        { text: "Identity 🆔", className: "text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-500" }
    ];

    return (
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
            {/* Background gradients */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] bg-[var(--electric-blue)]/20 rounded-full blur-[120px] -z-10" />
            <div className="absolute top-20 right-0 w-[800px] h-[400px] bg-[var(--neon-purple)]/10 rounded-full blur-[100px] -z-10" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full pt-20">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                        className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-sm text-gray-400 mb-6"
                    >
                        <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                        Live Preview Available
                    </motion.div>

                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.3 }}
                        className="text-5xl md:text-7xl font-bold tracking-tight mb-6 bg-clip-text text-transparent bg-gradient-to-b from-white to-gray-500"
                    >
                        Visualize the Pulse of Your GitHub.
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.4 }}
                        className="text-lg md:text-xl text-gray-400 mb-10 max-w-2xl mx-auto"
                    >
                        Generate beautiful GitHub stats, streaks, and badges for your profile README in seconds. Open source and free forever.
                    </motion.p>

                    <motion.form
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.5 }}
                        onSubmit={handleSubmit}
                        className="relative max-w-xs md:max-w-md mx-auto w-full"
                    >
                        <div className="relative">
                            <Input
                                type="text"
                                className="w-full px-6 py-4 h-14 rounded-full bg-white/1 border border-white/5 text-white placeholder:text-gray-500 pr-36 focus-visible:ring-1 focus-visible:ring-[var(--electric-blue)] focus-visible:border-[var(--electric-blue)]"
                                placeholder="Enter GitHub Username..."
                                value={username}
                                onChange={(e: React.ChangeEvent<HTMLInputElement>) => setUsername(e.target.value)}
                            />
                            <Button
                                type="submit"
                                className="absolute right-1.5 top-1.5 bottom-1.5 rounded-full bg-[var(--electric-blue)] hover:bg-[var(--electric-blue)]/80 text-white shadow-[0_0_15px_rgba(37,99,235,0.4)] backdrop-blur-md border border-white/20 px-6 h-auto"
                            >
                                Generate
                                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                            </Button>
                        </div>
                    </motion.form>
                </div>
            </div>
        </section>
    );
}
