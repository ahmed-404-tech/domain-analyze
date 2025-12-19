'use client';

import { motion } from 'framer-motion';

export function LoadingSpinner({ text = "Analyzing..." }: { text?: string }) {
    return (
        <div className="flex flex-col items-center justify-center gap-4 p-8">
            <div className="relative w-16 h-16">
                <motion.div
                    className="absolute inset-0 border-4 border-t-primary border-r-transparent border-b-transparent border-l-transparent rounded-full"
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                />
                <motion.div
                    className="absolute inset-2 border-4 border-t-secondary border-r-transparent border-b-transparent border-l-transparent rounded-full opacity-70"
                    animate={{ rotate: -360 }}
                    transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
                />
            </div>
            <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5, repeat: Infinity, repeatType: "reverse" }}
                className="text-muted-foreground text-sm font-medium animate-pulse"
            >
                {text}
            </motion.p>
        </div>
    );
}
