
"use client";

import { useState } from 'react';
import { Copy, Check, ExternalLink } from 'lucide-react';
import { cn } from '@/lib/utils';
import Image from 'next/image';

interface PreviewProps {
    username: string;
}

export function LivePreview({ username }: PreviewProps) {
    const [activeTab, setActiveTab] = useState<'stats' | 'streak' | 'trophies'>('stats');
    const [copied, setCopied] = useState(false);

    // Update these URLs to match your deployed domain or localhost
    const baseUrl = "https://git-state.vercel.app/api";
    // const baseUrl = "http://localhost:3000/api";

    const getImageUrl = (type: string) => `${baseUrl}/${type}?user=${username}`;

    const copyMarkdown = () => {
        const markdown = `[![GitHub ${activeTab}](${getImageUrl(activeTab)})](https://github.com/${username})`;
        navigator.clipboard.writeText(markdown);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <section id="preview" className="py-20 relative">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col items-center gap-8">
                    <div className="flex gap-2 p-1 rounded-lg bg-white/5 border border-white/10">
                        {['stats', 'streak', 'trophies'].map((tab) => (
                            <button
                                key={tab}
                                onClick={() => setActiveTab(tab as any)}
                                className={cn(
                                    "px-4 py-2 rounded-md text-sm font-medium capitalize transition-all",
                                    activeTab === tab
                                        ? "bg-[var(--electric-blue)] text-white shadow-lg"
                                        : "text-gray-400 hover:text-white hover:bg-white/5"
                                )}
                            >
                                {tab}
                            </button>
                        ))}
                    </div>

                    <div className="relative group w-full max-w-2xl mx-auto">
                        {/* Glass Card Container */}
                        <div className="glass-card p-8 rounded-2xl flex items-center justify-center min-h-[300px] relative overflow-hidden">
                            <div className="absolute inset-0 bg-grid-pattern opacity-20 pointer-events-none" />

                            {/* Image Preview */}
                            <div className="relative z-10 transition-transform duration-300 group-hover:scale-[1.02]">
                                {/* Use standard img tag for SVG from API to avoid next/image complexity with external non-configured domains initially, though local works */}
                                <img
                                    src={getImageUrl(activeTab)}
                                    alt={`${username} ${activeTab}`}
                                    className="rounded-lg shadow-2xl max-w-full"
                                />
                            </div>

                            {/* Actions */}
                            <div className="absolute top-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                <button
                                    onClick={copyMarkdown}
                                    className="p-2 rounded-lg bg-black/50 hover:bg-black/70 text-white backdrop-blur-md border border-white/10 transition-colors"
                                    title="Copy Markdown"
                                >
                                    {copied ? <Check className="w-4 h-4 text-green-400" /> : <Copy className="w-4 h-4" />}
                                </button>
                                <a
                                    href={`https://github.com/${username}`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="p-2 rounded-lg bg-black/50 hover:bg-black/70 text-white backdrop-blur-md border border-white/10 transition-colors"
                                >
                                    <ExternalLink className="w-4 h-4" />
                                </a>
                            </div>
                        </div>
                    </div>

                    <div className="max-w-xl mx-auto w-full">
                        <div className="bg-[#0d1117] rounded-lg p-4 font-mono text-sm text-gray-400 border border-white/10 overflow-x-auto relative group/code">
                            <code className="text-nowrap block">
                                [![GHz {activeTab}]({getImageUrl(activeTab)})](https://github.com/{username})
                            </code>
                            <button
                                onClick={copyMarkdown}
                                className="absolute top-2 right-2 p-1.5 rounded-md bg-white/10 hover:bg-white/20 text-white transition-colors opacity-0 group-hover/code:opacity-100"
                            >
                                {copied ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
