import React from 'react';
import { motion } from 'framer-motion';
import SectionTitle from './ui/SectionTitle';

export default function EscarchadoSection({ data, chamoy, polvo, onSelectChamoy, onSelectPolvo }) {

    const SelectionGroup = ({ title, options, selectedId, onSelect, colorClass }) => (
        <div className="mb-8">
            <h3 className="text-lg text-white/80 mb-4 font-bold flex items-center gap-2">
                {title}
            </h3>
            <div className="flex flex-wrap gap-3">
                {options.map((opt) => {
                    const isSelected = selectedId === opt.id;
                    return (
                        <motion.button
                            key={opt.id}
                            whileTap={{ scale: 0.95 }}
                            onClick={() => onSelect(opt)}
                            className={`
                px-4 py-2 rounded-lg border text-sm font-semibold transition-all
                ${isSelected
                                    ? `${colorClass} border-transparent text-white shadow-lg`
                                    : 'bg-brand-gray/50 border-white/10 text-gray-300 hover:border-white/30'}
              `}
                        >
                            {opt.name}
                        </motion.button>
                    );
                })}
            </div>
        </div>
    );

    return (
        <section className="bg-gradient-to-br from-brand-gray/50 to-transparent p-6 rounded-2xl border border-white/5">
            <SectionTitle>Elige tu escarchado</SectionTitle>

            <div className="grid md:grid-cols-2 gap-8">
                <SelectionGroup
                    title="1. Chamoy"
                    options={data.chamoy}
                    selectedId={chamoy?.id}
                    onSelect={onSelectChamoy}
                    colorClass="bg-brand-red"
                />

                <div className="relative">
                    {/* Visual connector for desktop */}
                    <div className="hidden md:block absolute top-1/2 -left-6 transform -translate-y-1/2 text-brand-yellow text-4xl font-display">
                        +
                    </div>
                    <SelectionGroup
                        title="2. Polvo"
                        options={data.polvo}
                        selectedId={polvo?.id}
                        onSelect={onSelectPolvo}
                        colorClass="bg-brand-orange"
                    />
                </div>
            </div>
        </section>
    );
}
