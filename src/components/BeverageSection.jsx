import React from 'react';
import { motion } from 'framer-motion';
import SectionTitle from './ui/SectionTitle';

export default function BeverageSection({ data, selected, onSelect }) {

    return (
        <section>
            <SectionTitle>Elige tu bebida</SectionTitle>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {data.map((item) => {
                    const isSelected = selected?.id === item.id;
                    // Show "Desde $X" or the range if available
                    // Show "Desde $X" or the range if available
                    let priceDisplay;
                    if (item.prices.medium && item.prices.large) {
                        priceDisplay = `$${item.prices.medium} - $${item.prices.large}`;
                    } else if (item.prices.medium) {
                        priceDisplay = `$${item.prices.medium}`;
                    } else {
                        priceDisplay = `$${item.prices.large}`;
                    }

                    return (
                        <motion.div
                            key={item.id}
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            onClick={() => onSelect(item)}
                            className={`
                relative p-5 rounded-xl border-2 cursor-pointer transition-all overflow-hidden group
                ${isSelected
                                    ? 'border-brand-yellow bg-brand-gray/80 shadow-[0_0_20px_rgba(253,197,0,0.2)]'
                                    : 'border-white/5 bg-brand-gray/40 hover:border-brand-orange/50'}
              `}
                        >
                            <div className="flex justify-between items-start relative z-10">
                                <div>
                                    <h3 className={`font-bold text-lg ${isSelected ? 'text-brand-yellow' : 'text-white'}`}>
                                        {item.name}
                                    </h3>
                                    <p className="text-sm text-gray-400 mt-1">{item.description}</p>
                                </div>
                                <div className="text-lg font-display text-brand-orange">
                                    {priceDisplay}
                                </div>
                            </div>

                            {/* Selection Indicator */}
                            {isSelected && (
                                <motion.div
                                    layoutId="selection-ring"
                                    className="absolute inset-0 bg-gradient-to-r from-brand-yellow/5 to-transparent pointer-events-none"
                                />
                            )}
                        </motion.div>
                    );
                })}
            </div>
        </section>
    );
}
