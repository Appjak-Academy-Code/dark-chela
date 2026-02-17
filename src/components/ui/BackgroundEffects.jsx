import React from 'react';
import { motion } from 'framer-motion';

export default function BackgroundEffects() {
    return (
        <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none bg-brand-dark">
            {/* Primary Red Glow - Top Left */}
            <motion.div
                animate={{
                    scale: [1, 1.2, 1],
                    opacity: [0.3, 0.5, 0.3],
                    x: [0, 50, 0],
                    y: [0, -30, 0],
                }}
                transition={{
                    duration: 10,
                    repeat: Infinity,
                    ease: "easeInOut"
                }}
                className="absolute -top-[20%] -left-[10%] w-[70vw] h-[70vw] rounded-full bg-brand-red/20 blur-[100px]"
            />

            {/* Secondary Orange Glow - Bottom Right */}
            <motion.div
                animate={{
                    scale: [1, 1.1, 1],
                    opacity: [0.2, 0.4, 0.2],
                    x: [0, -40, 0],
                    y: [0, 50, 0],
                }}
                transition={{
                    duration: 15,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: 2
                }}
                className="absolute -bottom-[20%] -right-[10%] w-[60vw] h-[60vw] rounded-full bg-brand-orange/10 blur-[120px]"
            />

            {/* Accent Yellow Glow - Center/Random */}
            <motion.div
                animate={{
                    opacity: [0.1, 0.2, 0.1],
                    x: [-100, 100, -100],
                    y: [-50, 50, -50],
                }}
                transition={{
                    duration: 20,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: 5
                }}
                className="absolute top-1/2 left-1/2 w-[40vw] h-[40vw] rounded-full bg-brand-yellow/5 blur-[80px] transform -translate-x-1/2 -translate-y-1/2"
            />

            {/* Floating Sparkles/Particles */}
            <div className="absolute inset-0 opacity-30">
                {[...Array(5)].map((_, i) => (
                    <motion.div
                        key={i}
                        initial={{
                            opactiy: 0,
                            x: Math.random() * 100 + "vw",
                            y: Math.random() * 100 + "vh",
                            scale: 0
                        }}
                        animate={{
                            opacity: [0, 1, 0],
                            y: [null, Math.random() * -100], // Move up
                            scale: [0, 1.5, 0]
                        }}
                        transition={{
                            duration: Math.random() * 5 + 5,
                            repeat: Infinity,
                            delay: Math.random() * 5,
                            ease: "easeInOut"
                        }}
                        className="absolute w-2 h-2 bg-brand-yellow rounded-full blur-[1px]"
                    />
                ))}
            </div>

            {/* Noise Texture Overlay for "Glass/Film" feel (Optional, creates texture) */}
            <div className="absolute inset-0 opacity-[0.03] bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />
        </div>
    );
}
