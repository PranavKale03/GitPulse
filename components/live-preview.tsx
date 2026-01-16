"use client";


import { useState, useEffect, useRef } from "react";
import { Copy, ExternalLink, CheckCheck, Loader } from "lucide-react";
import confetti from "canvas-confetti";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "./ui/button";

interface PreviewProps {
  username: string;
}

export function LivePreview({ username }: PreviewProps) {
  const [activeTab, setActiveTab] = useState("stats");
  const [copied, setCopied] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);
  const [origin, setOrigin] = useState("https://gitspulse.vercel.app");
  const imgRef = useRef<HTMLImageElement>(null);
  const [timestamp, setTimestamp] = useState(0);

  // Avoid hydration mismatch by setting origin only on client side
  useEffect(() => {
    if (typeof window !== "undefined") {
      setOrigin(window.location.origin);
      setTimestamp(Date.now());
    }
  }, []);

  // Reset loading state when username or tab changes
  useEffect(() => {
    setIsLoading(true);
    setHasError(false);
  }, [username, activeTab]);

  // Check if image is already loaded (cached) on mount or update
  useEffect(() => {
    if (imgRef.current?.complete) {
      setIsLoading(false);
    }
  }, [username, activeTab]);

  const getImageUrl = (type: string) => {
    const ts = timestamp ? `&t=${timestamp}` : '';
    if (type === 'trophies') {
      return `/api/trophies?username=${username}${ts}`;
    }
    return `/api/cards/${type}?username=${username}&theme=dark${ts}`;
  };

  const copyMarkdown = () => {
    const fullUrl = `${origin}${getImageUrl(activeTab)}`;
    const markdown = `[![GitHub ${activeTab}](${fullUrl})](https://github.com/${username})`;
    navigator.clipboard.writeText(markdown);
    setCopied(true);
    confetti({
      particleCount: 100,
      spread: 80,
      origin: { y: 0.8 }
    });
    setTimeout(() => setCopied(false), 2000);
  };

  const tabs = ["stats", "streak", "trophies"];

  return (
    <section id="preview" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="flex flex-col items-center gap-8"
        >
          <Tabs
            value={activeTab}
            onValueChange={(val) => {
              setActiveTab(val);
              setIsLoading(true);
              setHasError(false);
            }}
            className="relative z-10 w-full items-center"
          >
            <TabsList className="relative h-14 items-center justify-center rounded-full bg-white/1 border border-white/5 px-2">
              {tabs.map((tab) => (
                <TabsTrigger
                  key={tab}
                  value={tab}
                  className={cn(
                    "relative h-10 px-8 rounded-full text-sm font-medium transition-colors outline-none cursor-pointer",
                    "data-[state=active]:text-white text-gray-400 hover:text-white",
                    "bg-transparent data-[state=active]:bg-transparent shadow-none"
                  )}
                >
                  <span className="relative z-10 capitalize">{tab}</span>
                  {activeTab === tab && (
                    <motion.div
                      layoutId="active-tab-indicator"
                      className="absolute inset-0 rounded-full bg-[var(--electric-blue)]"
                      transition={{
                        type: "spring",
                        bounce: 0.2,
                        duration: 0.6,
                      }}
                    />
                  )}
                </TabsTrigger>
              ))}
            </TabsList>
          </Tabs>

          <div className="relative group w-full max-w-2xl mx-auto">
            {/* Glass Card Container */}
            <div className="glass-card p-8 rounded-3xl flex items-center justify-center min-h-[300px] relative overflow-hidden border border-white/10 bg-gradient-to-b from-white/5 to-transparent backdrop-blur-xl">
              <div className="absolute inset-0 bg-grid-pattern opacity-40 pointer-events-none" />

              {/* Loading State */}
              {isLoading && (
                <div className="absolute inset-0 flex items-center justify-center z-20">
                  <Loader className="w-8 h-8 animate-spin text-[var(--electric-blue)]" />
                </div>
              )}

              {/* Error State */}
              {hasError && !isLoading && (
                <div className="absolute inset-0 flex flex-col items-center justify-center z-20 text-center p-4">
                  <p className="text-red-400 font-semibold mb-2">Failed to load preview</p>
                  <p className="text-sm text-gray-400">Check the username and try again.</p>
                </div>
              )}

              {/* Image Preview */}
              <div className={cn(
                "relative z-10 transition-transform duration-300 group-hover:scale-[1.02]",
                (isLoading || hasError) ? "opacity-0" : "opacity-100"
              )}>
                <motion.img
                  key={`${activeTab}-${username}`}
                  ref={imgRef}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.3 }}
                  src={getImageUrl(activeTab)}
                  alt={`${username} ${activeTab}`}
                  className="rounded-lg shadow-2xl max-w-full"
                  onLoad={() => setIsLoading(false)}
                  onError={() => {
                    setIsLoading(false);
                    setHasError(true);
                  }}
                />
              </div>

              {/* Actions */}
              <div className="absolute top-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity z-20">
                <button
                  onClick={copyMarkdown}
                  className="p-2 rounded-full bg-black/50 hover:bg-black/70 text-white backdrop-blur-md border border-white/10 transition-colors"
                  title="Copy Markdown"
                >
                  {copied ? (
                    <CheckCheck className="w-4 h-4 text-green-400" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                </button>
                <a
                  href={`https://github.com/${username}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-full bg-black/50 hover:bg-black/70 text-white backdrop-blur-md border border-white/10 transition-colors"
                >
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>

          <div className="max-w-xl mx-auto w-full">
            <div className="bg-black/40 backdrop-blur-md rounded-full px-2 py-2 pl-4 font-mono text-sm text-gray-400 border border-white/10 flex items-center justify-between relative group/code gap-4 shadow-lg">
              <div className="overflow-x-auto no-scrollbar mask-gradient flex-1">
                <code className="text-nowrap whitespace-nowrap">
                  [![GitHub {activeTab}]({`${origin}${getImageUrl(activeTab)}`}
                  )](https://github.com/{username})
                </code>
              </div>
              <Button
                size="icon-lg"
                variant="outline"
                onClick={copyMarkdown}
                className="rounded-full bg-white/1 hover:bg-white/5 border border-white/5 backdrop-blur-md transition-all"
              >
                {copied ? (
                  <CheckCheck className="w-4 h-4 text-green-400" />
                ) : (
                  <Copy className="w-4 h-4" />
                )}
              </Button>
            </div>
          </div>
        </motion.div>
      </div>
    </section >
  );
}
