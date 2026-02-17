import React from 'react';
import { motion } from 'framer-motion';

export default function SectionTitle({ children }) {
    return (
        <motion.h2
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="text-2xl font-bold text-brand-yellow mb-6 uppercase tracking-wider relative inline-block"
        >
            {children}
            <span className="absolute -bottom-2 left-0 w-1/2 h-1 bg-brand-red rounded-full"></span>
        </motion.h2>
    );
}
