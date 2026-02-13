import React from 'react';
import { motion } from 'framer-motion';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs) {
    return twMerge(clsx(inputs));
}

const GlassCard = ({ children, className, hover = true }) => {
    return (
        <motion.div
            whileHover={hover ? { y: -8, scale: 1.02 } : {}}
            transition={{ type: "spring", stiffness: 300 }}
            className={cn(
                "glass rounded-3xl p-6 relative overflow-hidden",
                hover && "hover-lift cursor-default",
                className
            )}
        >
            <div className="relative z-10 h-full flex flex-col">{children}</div>
            {/* Subtle shine effect */}
            <div className="absolute inset-0 bg-gradient-to-tr from-white/5 to-transparent pointer-events-none" />
        </motion.div>
    );
};

export default GlassCard;
