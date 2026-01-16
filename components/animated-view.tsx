"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

interface AnimatedViewProps {
    children: ReactNode;
    className?: string;
    delay?: number;
}

export function AnimatedView({ children, className = "", delay = 0 }: AnimatedViewProps) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, delay }}
            className={className}
        >
            {children}
        </motion.div>
    );
}
