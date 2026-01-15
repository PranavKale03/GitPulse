"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { motion } from "framer-motion";

export function Hero({
  onUserUpdate,
}: {
  onUserUpdate: (username: string) => void;
}) {
  const [username, setUsername] = useState("PranavKale03");
  const [isHovered, setIsHovered] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onUserUpdate(username);
    const preview = document.getElementById("preview");
    preview?.scrollIntoView({ behavior: "smooth", block: "center" });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background gradients */}
      {/* Black background (Base) */}
      <div className="absolute inset-0 z-0 h-full w-full bg-[#000000] bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(120,119,198,0.3),rgba(255,255,255,0))]" />

      {/* Grid (Overlay, above blobs) */}
      <div className="absolute inset-0 z-0 h-full w-full bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none"></div>


      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full pt-20">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-sm mb-6"
          >
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
            <motion.span
              animate={{ backgroundPosition: ["0% 0%", "-200% 0%"] }}
              transition={{ repeat: Infinity, duration: 2.5, ease: "linear" }}
              style={{
                backgroundImage: "linear-gradient(110deg, #9ca3af 45%, #ffffff 50%, #9ca3af 55%)",
                backgroundSize: "250% 100%",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
                color: "transparent",
                display: "inline-block"
              }}
            >
              Live Preview Available
            </motion.span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{
              opacity: 1,
              y: 0,
              backgroundPosition: isHovered ? ["0% 0%", "-200% 0%"] : "0% 0%"
            }}
            transition={{
              duration: 0.5,
              delay: 0.3,
              backgroundPosition: {
                duration: 2.5,
                repeat: Infinity,
                ease: "linear"
              }
            }}
            onHoverStart={() => setIsHovered(true)}
            onHoverEnd={() => setIsHovered(false)}
            style={isHovered ? {
              backgroundImage: "linear-gradient(110deg, #9ca3af 45%, #ffffff 50%, #9ca3af 55%)",
              backgroundSize: "250% 100%",
              WebkitBackgroundClip: "text",
              backgroundClip: "text",
              color: "transparent",
              display: "inline-block"
            } : {}}
            className="text-5xl md:text-7xl font-bold tracking-tight mb-6 bg-clip-text text-transparent bg-gradient-to-b from-white to-gray-500 inline-block cursor-default"
          >
            Visualize the Pulse of Your GitHub.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="text-lg md:text-xl text-gray-400 mb-10 max-w-2xl mx-auto"
          >
            Generate beautiful GitHub stats, streaks, and badges for your
            profile README in seconds. Open source and free forever.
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
                onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                  setUsername(e.target.value)
                }
              />
              <Button
                type="submit"
                className="group absolute right-1.5 top-1.5 bottom-1.5 rounded-full bg-[var(--electric-blue)] hover:bg-[var(--electric-blue)]/80 text-white backdrop-blur-md border border-white/10 h-auto cursor-pointer flex items-center gap-0 transition-all duration-300 ease-in-out"
              >
                <span>Generate</span>
                <span className="max-w-0 overflow-hidden opacity-0 -translate-x-3 group-hover:max-w-[20px] group-hover:ml-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 ease-in-out flex items-center">
                  <ArrowRight className="w-4 h-4" />
                </span>
              </Button>
            </div>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
