"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export default function ThemesPage() {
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
                <h1 className="text-4xl font-bold mb-4 text-white">Themes Gallery</h1>
                <p className="text-xl text-muted-foreground">
                    Explore the built-in themes available in GitPulse.
                </p>
            </motion.div>

            <div className="grid grid-cols-1 gap-8">
                {/* Dark Theme */}
                <motion.div variants={itemVariants} className="border border-white/10 rounded-xl overflow-hidden bg-black/50">
                    <div className="p-4 border-b border-white/10 bg-white/5 flex justify-between items-center">
                        <h3 className="font-semibold text-white">Dark (Default)</h3>
                        <span className="text-xs font-mono bg-black px-2 py-1 rounded text-gray-400">theme=dark</span>
                    </div>
                    <div className="p-8 flex justify-center bg-[#0d1117]">
                        {/* Placeholder for visual representation or actual img tag */}
                        <img
                            src="/api/cards/stats?username=PranavKale03&theme=dark"
                            alt="Dark Theme Preview"
                            className="shadow-2xl rounded-lg"
                        />
                    </div>
                </motion.div>

                {/* Neon Theme */}
                <motion.div variants={itemVariants} className="border border-white/10 rounded-xl overflow-hidden bg-black/50">
                    <div className="p-4 border-b border-white/10 bg-white/5 flex justify-between items-center">
                        <h3 className="font-semibold text-white">Neon</h3>
                        <span className="text-xs font-mono bg-black px-2 py-1 rounded text-gray-400">theme=neon</span>
                    </div>
                    <div className="p-8 flex justify-center bg-black">
                        <img
                            src="/api/cards/stats?username=PranavKale03&theme=neon"
                            alt="Neon Theme Preview"
                            className="shadow-2xl rounded-lg shadow-purple-500/20"
                        />
                    </div>
                </motion.div>

                {/* Light Theme */}
                <motion.div variants={itemVariants} className="border border-white/10 rounded-xl overflow-hidden bg-black/50">
                    <div className="p-4 border-b border-white/10 bg-white/5 flex justify-between items-center">
                        <h3 className="font-semibold text-white">Light</h3>
                        <span className="text-xs font-mono bg-black px-2 py-1 rounded text-gray-400">theme=light</span>
                    </div>
                    <div className="p-8 flex justify-center bg-white">
                        <img
                            src="/api/cards/stats?username=PranavKale03&theme=light"
                            alt="Light Theme Preview"
                            className="shadow-2xl rounded-lg border border-gray-200"
                        />
                    </div>
                </motion.div>
            </div>
        </motion.div>
    );
}
