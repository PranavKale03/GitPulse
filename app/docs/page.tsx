
"use client";

import { motion } from "framer-motion";

export default function DocsPage() {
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
                <h1 className="text-4xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400">
                    Welcome to GitPulse Docs
                </h1>
                <p className="text-xl text-muted-foreground">
                    Everything you need to showcase your GitHub profile stats with style.
                </p>
            </motion.div>

            <motion.section variants={itemVariants}>
                <h2 className="text-2xl font-semibold mb-4 text-white">What is GitPulse?</h2>
                <p className="text-gray-400 leading-relaxed mb-4">
                    GitPulse is a developer-first tool that generates dynamic, beautiful SVG cards for your GitHub profile README.
                    Unlike other stats generators, we prioritize aesthetics, performance, and simplicity.
                    Our cards are designed to look premium in both dark and light modes.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 my-8">
                    <div className="p-6 rounded-lg bg-white/5 border border-white/10 hover:bg-white/10 transition-colors">
                        <h3 className="font-semibold text-white mb-2">⚡ Real-time Stats</h3>
                        <p className="text-sm text-gray-400">Fetches fresh data from GitHub API on every request (cached for performance).</p>
                    </div>
                    <div className="p-6 rounded-lg bg-white/5 border border-white/10 hover:bg-white/10 transition-colors">
                        <h3 className="font-semibold text-white mb-2">🎨 Themeable</h3>
                        <p className="text-sm text-gray-400">Choose from built-in themes or customize every color via query parameters.</p>
                    </div>
                </div>
            </motion.section>

            <motion.section variants={itemVariants}>
                <h2 className="text-2xl font-semibold mb-4 text-white">Quick Example</h2>
                <div className="bg-black border border-white/10 rounded-lg p-4 overflow-x-auto">
                    <code className="text-sm text-[var(--electric-blue)]">
                        ![GitPulse Stats](https://gitpulse.io/api/cards/stats?username=yourname&theme=neon)
                    </code>
                </div>
                <p className="mt-4 text-gray-400">
                    Copy the line above, replace <code>yourname</code> with your GitHub username, and paste it into your profile README.
                </p>
            </motion.section>
        </motion.div>
    );
}
