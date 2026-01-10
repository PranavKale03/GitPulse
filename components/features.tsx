"use client";

import { Zap, Palette, Puzzle, Github, LayoutGrid, Heart } from "lucide-react";
import { motion } from "framer-motion";

const features = [
  {
    icon: Zap,
    title: "Real-time Data",
    description:
      "Stats update automatically with every commit and contribution you make.",
  },
  {
    icon: Palette,
    title: "Beautiful Themes",
    description:
      "Choose from curated themes that look great in both light and dark modes.",
  },
  {
    icon: Puzzle,
    title: "Easy Integration",
    description:
      "Just copy one line of markdown into your README and you're good to go.",
  },
  {
    icon: Github,
    title: "Open Source",
    description:
      "Fully transparent code. Self-host it or contribute to make it better.",
  },
  {
    icon: LayoutGrid,
    title: "Modular Cards",
    description:
      "Mix and match Stats, Streaks, and Trophies to build your perfect profile.",
  },
  {
    icon: Heart,
    title: "Built for Devs",
    description:
      "Optimized for performance and designed to showcase your actual work.",
  },
];

export function Features() {
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 },
  };

  return (
    <section className="py-20 bg-black/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4 leading-tight bg-clip-text text-transparent bg-gradient-to-b from-white to-gray-500">
            Everything you need.
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Powerful features to make your GitHub profile stand out from the
            crowd.
          </p>
        </motion.div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {features.map((feature, i) => (
            <motion.div
              key={i}
              variants={item}
              className="p-6 rounded-2xl bg-black/10 hover:bg-white/1 border border-white/5 hover:border-white/10 transition-colors group"
            >
              <div className="w-12 h-12 rounded-lg bg-[var(--electric-blue)]/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <feature.icon className="w-6 h-6 text-[var(--electric-blue)]" />
              </div>
              <h3 className="text-xl font-semibold mb-2 text-white">
                {feature.title}
              </h3>
              <p className="text-gray-400">{feature.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
