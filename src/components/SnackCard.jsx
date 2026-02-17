import React from 'react';
import { motion } from 'framer-motion';
import { Plus } from 'lucide-react';

export default function SnackCard({ snack, onAdd }) {
    return (
        <motion.div
            whileHover={{ y: -5 }}
            whileTap={{ scale: 0.98 }}
            className="bg-brand-gray border border-white/5 rounded-xl p-5 flex flex-col justify-between h-full group hover:border-brand-yellow/30 transition-all"
        >
            <div>
                <div className="flex justify-between items-start mb-2">
                    <h3 className="text-xl font-bold text-white group-hover:text-brand-yellow transition-colors">{snack.name}</h3>
                    <span className="font-display text-brand-orange text-lg">${snack.price}</span>
                </div>
                <p className="text-gray-400 text-sm mb-6">{snack.description}</p>
            </div>

            <button
                onClick={() => onAdd(snack)}
                className="w-full py-2 rounded-lg bg-white/5 border border-white/10 text-sm font-bold uppercase tracking-wider hover:bg-brand-yellow hover:text-black hover:border-transparent transition-all flex items-center justify-center gap-2"
            >
                <Plus size={16} />
                Agregar
            </button>
        </motion.div>
    );
}
