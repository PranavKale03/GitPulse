"use client";

import { motion } from "framer-motion";

export default function ApiReferencePage() {
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1,
                delayChildren: 0.2
            }
        }
    };

    const itemVariants = {
        hidden: { y: 20, opacity: 0 },
        visible: {
            y: 0,
            opacity: 1,
            transition: {
                duration: 0.5
            }
        }
    };

    return (
        <motion.div
            className="space-y-8"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
        >
            <motion.div variants={itemVariants}>
                <h1 className="text-4xl font-bold mb-4 text-white">API Reference</h1>
                <p className="text-xl text-muted-foreground">
                    Detailed guide to GitPulse API endpoints and parameters.
                </p>
            </motion.div>

            <motion.section variants={itemVariants}>
                <h2 className="text-2xl font-bold mb-4 text-white flex items-center gap-2">
                    <span className="px-2 py-1 bg-green-500/10 text-green-500 text-sm rounded border border-green-500/20">GET</span>
                    /api/cards/stats
                </h2>
                <p className="text-gray-400 mb-4">Generates a comprehensive stats card including repos, stars, commits, and account age.</p>

                <div className="overflow-x-auto border border-white/10 rounded-lg">
                    <table className="w-full text-left text-sm">
                        <thead className="bg-white/5 text-gray-200">
                            <tr>
                                <th className="p-4 font-semibold">Parameter</th>
                                <th className="p-4 font-semibold">Type</th>
                                <th className="p-4 font-semibold">Required</th>
                                <th className="p-4 font-semibold">Description</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-white/5 text-gray-400">
                            <tr>
                                <td className="p-4 font-mono text-[var(--electric-blue)]">username</td>
                                <td className="p-4">string</td>
                                <td className="p-4 text-red-400">Yes</td>
                                <td className="p-4">Your GitHub username.</td>
                            </tr>
                            <tr>
                                <td className="p-4 font-mono text-[var(--electric-blue)]">theme</td>
                                <td className="p-4">string</td>
                                <td className="p-4">No</td>
                                <td className="p-4">Preset name: <code>dark</code>, <code>light</code>, or <code>neon</code>. Defaults to dark.</td>
                            </tr>
                            <tr>
                                <td className="p-4 font-mono text-[var(--electric-blue)]">bg</td>
                                <td className="p-4">hex</td>
                                <td className="p-4">No</td>
                                <td className="p-4">Override background color (e.g. <code>000000</code>). Do not include #.</td>
                            </tr>
                            <tr>
                                <td className="p-4 font-mono text-[var(--electric-blue)]">accent</td>
                                <td className="p-4">hex</td>
                                <td className="p-4">No</td>
                                <td className="p-4">Override accent color for highlights.</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </motion.section>

            <motion.section className="pt-8 border-t border-white/5" variants={itemVariants}>
                <h2 className="text-2xl font-bold mb-4 text-white flex items-center gap-2">
                    <span className="px-2 py-1 bg-green-500/10 text-green-500 text-sm rounded border border-green-500/20">GET</span>
                    /api/cards/streak
                </h2>
                <p className="text-gray-400 mb-4">Generates a streak card showing current contribution streak.</p>

                <div className="bg-black border border-white/10 rounded-lg p-4">
                    <p className="font-mono text-sm text-[var(--electric-blue)]">
                        GET https://gitpulse.vercel.app/api/cards/streak?username=PranavKale03
                    </p>
                </div>
            </motion.section>
        </motion.div>
    );
}
