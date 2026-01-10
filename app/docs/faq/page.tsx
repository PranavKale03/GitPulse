"use client";

import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "@/components/ui/accordion"
import { motion } from "framer-motion";

export default function FAQPage() {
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
                <h1 className="text-4xl font-bold mb-4 text-white">Frequently Asked Questions</h1>
                <p className="text-xl text-muted-foreground">
                    Common questions about usage, limits, and behavior.
                </p>
            </motion.div>

            <motion.div variants={itemVariants}>
                <Accordion type="single" collapsible className="w-full">
                    <AccordionItem value="item-1" className="border-b border-white/10">
                        <AccordionTrigger className="text-white hover:text-[var(--electric-blue)]">How often does the data update?</AccordionTrigger>
                        <AccordionContent className="text-gray-400">
                            We cache GitHub data for <strong>1 hour</strong> to ensure fast load times and prevent hitting GitHub's API limits.
                            If you just pushed a commit, it might take up to an hour to appear on your card.
                        </AccordionContent>
                    </AccordionItem>

                    <AccordionItem value="item-2" className="border-b border-white/10">
                        <AccordionTrigger className="text-white hover:text-[var(--electric-blue)]">What is the rate limit?</AccordionTrigger>
                        <AccordionContent className="text-gray-400">
                            To prevent abuse, we limit requests to <strong>60 per hour per IP address</strong>.
                            However, since GitHub caches readme images on their side via camo.githubusercontent.com, regular profile views rarely hit our server directly after the first load.
                        </AccordionContent>
                    </AccordionItem>

                    <AccordionItem value="item-3" className="border-b border-white/10">
                        <AccordionTrigger className="text-white hover:text-[var(--electric-blue)]">Can I host this myself?</AccordionTrigger>
                        <AccordionContent className="text-gray-400">
                            Yes! GitPulse is open source. You can fork the repository, set up your own Vercel project, and add your own GitHub Token.
                            Check the <a href="https://github.com/PranavKale03/GitPulse" className="underline text-white">GitHub repo</a> for instructions.
                        </AccordionContent>
                    </AccordionItem>
                </Accordion>
            </motion.div>
        </motion.div>
    );
}
