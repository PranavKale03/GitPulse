
import { Github, Twitter } from 'lucide-react';
import Link from 'next/link';

export function Footer() {
    return (
        <footer className="border-t border-white/5 py-12 mt-20 bg-black">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col md:flex-row justify-between items-center gap-6">
                    <div className="flex items-center gap-2">
                        <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400">
                            GitPulse
                        </span>
                    </div>

                    <div className="flex gap-6 text-sm text-gray-400">
                        <Link href="/docs" className="hover:text-white transition-colors">Docs</Link>
                        <Link href="#" className="hover:text-white transition-colors">API</Link>
                        <Link href="https://github.com/PranavKale03/GitPulse" className="hover:text-white transition-colors">GitHub</Link>
                    </div>

                    <div className="flex gap-4">
                        <a href="https://github.com/PranavKale03/GitPulse" target="_blank" className="text-gray-400 hover:text-white transition-colors">
                            <Github className="w-5 h-5" />
                        </a>
                    </div>
                </div>

                <div className="mt-8 text-center text-sm text-gray-500">
                    <p>Designed and Developed by Beyond Zero</p>
                    <p className="mt-2">Copyright © {new Date().getFullYear()} Pranav Kale. Open Source under MIT License.</p>
                </div>
            </div>
        </footer>
    );
}
