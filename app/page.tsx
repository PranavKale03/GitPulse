
"use client";

import { useState } from 'react';
import { Navbar } from '@/components/navbar';
import { Hero } from '@/components/hero';
import { LivePreview } from '@/components/live-preview';
import { Features } from '@/components/features';
import { Footer } from '@/components/footer';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

import { motion } from 'framer-motion';

export default function Home() {
  const [username, setUsername] = useState('PranavKale03');

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-[#ededed] font-sans selection:bg-[var(--electric-blue)] selection:text-white">
      <Navbar />

      <main>
        <Hero onUserUpdate={setUsername} />
        <LivePreview username={username} />
        <Features />

        {/* Open Source Callout */}
        <motion.section
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="py-20 text-center"
        >
          <div className="max-w-3xl mx-auto px-4">
            <div className="inline-block p-4 rounded-full bg-white/5 border border-white/10 mb-6">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-yellow-400">
                <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
              </svg>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Built by developers, for developers.</h2>
            <p className="text-gray-400 text-lg mb-8">
              GitPulse is fully open source. Feature requests, bug reports, and pull requests are welcome.
            </p>
            <Button asChild className='px-6 py-6 text-md'>
              <Link
                href="https://github.com/PranavKale03/GitPulse"
                target="_blank"
              >
                Contribute on GitHub
              </Link>
            </Button>
          </div>
        </motion.section>
      </main>

      <Footer />
    </div>
  );
}
