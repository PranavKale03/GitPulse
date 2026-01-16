"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import { Book, Github } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function Navbar() {
  const { scrollY } = useScroll()
  const [scrollDirection, setScrollDirection] = useState("down")

  useMotionValueEvent(scrollY, "change", (current) => {
    const diff = current - (scrollY.getPrevious() ?? 0)
    setScrollDirection(diff > 0 ? "down" : "up")
  })

  console.log("scrollY", scrollY);

  return (
    <motion.nav
      initial={{ y: -100, opacity: 0, maxWidth: "72rem" }}
      animate={{
        y: 0,
        opacity: 1,
        maxWidth: scrollDirection === "down" ? "64rem" : "72rem",
      }}
      transition={{
        duration: 0.8,
        ease: "easeOut",
        maxWidth: { duration: 0.5, ease: "easeInOut" },
      }}
      className={cn("fixed top-8 left-0 right-0 z-50 mx-auto w-[90%] rounded-full border border-white/5 backdrop-blur-md")}
    >
      <div className="px-6">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-8">
            <Link href="/" className="flex items-center gap-2">
              <div className="">
                <Image
                  src="/Logo.png"
                  alt="Logo"
                  width={30}
                  height={30}
                  className="w-8 h-8 rounded-lg"
                  loading="eager"
                  priority
                />
              </div>
              <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400">
                GitPulse
              </span>
            </Link>
          </div>

          <div className="flex items-center gap-4">
            <Button asChild variant="outline">
              <Link href="/docs">
                <Book className="w-4 h-4" />
                Docs
              </Link>
            </Button>
            <Button asChild variant="default">
              <Link
                href="https://github.com/PranavKale03/GitPulse"
                target="_blank"
              >
                <Github className="w-4 h-4" />
                <span className="hidden md:inline">Star on GitHub</span>
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </motion.nav>
  );
}
