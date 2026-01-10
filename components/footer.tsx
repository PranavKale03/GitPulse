"use client";

import { Github, Linkedin } from 'lucide-react';
import Link from 'next/link';
import { motion } from 'framer-motion';

export function Footer() {
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1,
                delayChildren: 0.3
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
        <motion.footer
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={containerVariants}
            className="border-t border-white/5 bg-black pt-16 pb-8 mt-20"
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col md:flex-row justify-between gap-12 mb-16">
                    <motion.div variants={itemVariants} className="md:max-w-sm">
                        <Link href="/" className="flex items-center gap-2 mb-4">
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
                        <p className="text-gray-400 text-sm leading-relaxed">
                            Visualize the Pulse of Your GitHub. Generate beautiful stats, streaks, and badges for your profile README in seconds.
                        </p>
                    </motion.div>

                    <div className="flex gap-12 sm:gap-24">
                        <motion.div variants={itemVariants}>
                            <h3 className="font-semibold text-white mb-4">Product</h3>
                            <ul className="space-y-3 text-sm text-gray-400">
                                <li><Link href="/docs" className="hover:text-[var(--electric-blue)] transition-colors">Documentation</Link></li>
                                <li><Link href="/docs/themes" className="hover:text-[var(--electric-blue)] transition-colors">Themes</Link></li>
                                <li><Link href="#" className="hover:text-[var(--electric-blue)] transition-colors">API Reference</Link></li>
                            </ul>
                        </motion.div>

                        <motion.div variants={itemVariants}>
                            <h3 className="font-semibold text-white mb-4">Legal</h3>
                            <ul className="space-y-3 text-sm text-gray-400">
                                <li><Link href="#" className="hover:text-[var(--electric-blue)] transition-colors">Privacy Policy</Link></li>
                                <li><Link href="#" className="hover:text-[var(--electric-blue)] transition-colors">Terms of Service</Link></li>
                            </ul>
                        </motion.div>
                    </div>
                </div>

                <motion.div variants={itemVariants} className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
                    <div className="text-center md:text-left">
                        <p className="text-gray-500 text-sm">© {new Date().getFullYear()} GitPulse. Open Source under MIT License.</p>
                        <p className="text-gray-600 text-xs mt-1">Designed and Developed by <span className="text-gray-400">Beyond Zero</span></p>
                    </div>

                    <div className="flex items-center gap-4">
                        <Link href="https://github.com/PranavKale03/GitPulse" target="_blank" className="text-gray-400 hover:text-white transition-colors bg-white/5 p-2 rounded-full hover:bg-white/10">
                            <Github className="w-5 h-5" />
                        </Link>

                        <Link href="https://www.linkedin.com/in/kale-pranav/" target="_blank" className="text-gray-400 hover:text-white transition-colors bg-white/5 p-2 rounded-full hover:bg-white/10">
                            <Linkedin className="w-5 h-5" />
                        </Link>
                    </div>
                </motion.div>
            </div>
        </motion.footer>
    );
}
