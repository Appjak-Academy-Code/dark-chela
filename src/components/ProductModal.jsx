import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Plus, Minus, AlertCircle } from 'lucide-react';
import EscarchadoSection from './EscarchadoSection';

export default function ProductModal({ product, isOpen, onClose, onAddToCart, modifiersData, escarchadoData }) {
    if (!isOpen || !product) return null;

    const [preferences, setPreferences] = useState({
        size: 'large',
        chamoy: null,
        polvo: null,
        selectedModifiers: [],
        selectedOption: null
    });

    const [quantity, setQuantity] = useState(1);
    const [error, setError] = useState(null);

    useEffect(() => {
        if (product) {
            setPreferences({
                size: product.hasSizes ? 'large' : ((product.prices.large ? 'large' : 'medium')),
                chamoy: null,
                polvo: null,
                selectedModifiers: [],
                selectedOption: null
            });
            setQuantity(1);
            setError(null);
        }
    }, [product]);

    const toggleModifier = (mod) => {
        setPreferences(prev => {
            const exists = prev.selectedModifiers.find(m => m.id === mod.id);
            if (exists) {
                return { ...prev, selectedModifiers: prev.selectedModifiers.filter(m => m.id !== mod.id) };
            }
            return { ...prev, selectedModifiers: [...prev.selectedModifiers, mod] };
        });
    };

    const handleAddToCart = () => {
        // Validation
        if (!preferences.chamoy || !preferences.polvo) {
            setError("Por favor selecciona tu escarchado (Chamoy y Polvo)");
            return;
        }

        if (product.options && !preferences.selectedOption) {
            setError(`Por favor selecciona una opción (${product.options.map(o => o.name).join(' o ')})`);
            return;
        }

        onAddToCart({
            product,
            ...preferences,
            quantity
        });
        onClose();
    };

    const calculatePrice = () => {
        let base = preferences.size === 'medium' ? (product.prices.medium || product.prices.large) : (product.prices.large || product.prices.medium);
        const mods = preferences.selectedModifiers.reduce((sum, m) => sum + m.price, 0);
        return (base + mods) * quantity;
    };

    return (
        <AnimatePresence>
            <div className="fixed inset-0 z-50 flex items-end md:items-center justify-center p-4 sm:p-6">
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onClick={onClose}
                    className="absolute inset-0 bg-black/80 backdrop-blur-sm"
                />

                <motion.div
                    initial={{ y: '100%' }}
                    animate={{ y: 0 }}
                    exit={{ y: '100%' }}
                    className="relative w-full max-w-2xl bg-brand-gray rounded-3xl overflow-hidden shadow-2xl max-h-[90vh] flex flex-col"
                >
                    {/* Header */}
                    <div className="p-6 border-b border-white/10 flex justify-between items-start bg-brand-dark/50 shrink-0">
                        <div>
                            <h2 className="text-2xl font-display text-brand-yellow uppercase tracking-wide leading-none mb-2">
                                {product.name}
                            </h2>
                            <p className="text-gray-400 text-sm">{product.description}</p>
                        </div>

                        <button
                            onClick={onClose}
                            className="p-2 bg-white/10 rounded-full hover:bg-white/20 transition-colors"
                        >
                            <X size={20} />
                        </button>
                    </div>

                    <div className="overflow-y-auto p-6 space-y-10 flex-1">
                        {/* Size Selector */}
                        {product.hasSizes && (
                            <div>
                                <h3 className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-4">Tamaño</h3>
                                <div className="flex gap-4">
                                    <button
                                        onClick={() => setPreferences(p => ({ ...p, size: 'large' }))}
                                        className={`flex-1 p-4 rounded-xl border-2 transition-all text-center
                         ${preferences.size === 'large'
                                                ? 'border-brand-red bg-brand-red/10 text-white'
                                                : 'border-white/10 text-gray-500 hover:border-white/30'}
                       `}
                                    >
                                        <span className="block font-bold text-lg">947 ML</span>
                                        <span className="text-sm opacity-80">${product.prices.large}</span>
                                    </button>

                                    {product.prices.medium && (
                                        <button
                                            onClick={() => setPreferences(p => ({ ...p, size: 'medium' }))}
                                            className={`flex-1 p-4 rounded-xl border-2 transition-all text-center
                           ${preferences.size === 'medium'
                                                    ? 'border-brand-red bg-brand-red/10 text-white'
                                                    : 'border-white/10 text-gray-500 hover:border-white/30'}
                         `}
                                        >
                                            <span className="block font-bold text-lg">473 ML</span>
                                            <span className="text-sm opacity-80">${product.prices.medium}</span>
                                        </button>
                                    )}
                                </div>
                            </div>
                        )}

                        {/* Dynamic Options (e.g. for Rusa) */}
                        {product.options && (
                            <div>
                                <h3 className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-4">Elige una opción</h3>
                                <div className="flex flex-wrap gap-4">
                                    {product.options.map(opt => {
                                        const isSelected = preferences.selectedOption?.id === opt.id;
                                        return (
                                            <button
                                                key={opt.id}
                                                onClick={() => {
                                                    setPreferences(p => ({ ...p, selectedOption: opt }));
                                                    setError(null);
                                                }}
                                                className={`px-6 py-3 rounded-xl border-2 transition-all text-center font-bold
                           ${isSelected
                                                        ? 'border-brand-yellow bg-brand-yellow/10 text-brand-yellow'
                                                        : 'border-white/10 text-gray-500 hover:border-white/30 hover:text-white'}
                         `}
                                            >
                                                {opt.name}
                                            </button>
                                        );
                                    })}
                                </div>
                            </div>
                        )}

                        {/* Escarchados */}
                        <div className={`
               p-4 rounded-2xl border transition-colors
               ${error ? 'bg-red-900/10 border-red-500/50' : 'bg-black/20 border-white/5'}
             `}>
                            <EscarchadoSection
                                data={escarchadoData}
                                chamoy={preferences.chamoy}
                                polvo={preferences.polvo}
                                onSelectChamoy={(c) => {
                                    setPreferences(p => ({ ...p, chamoy: c }));
                                    setError(null);
                                }}
                                onSelectPolvo={(polvo) => {
                                    setPreferences(p => ({ ...p, polvo }));
                                    setError(null);
                                }}
                            />

                        </div>

                        {error && (
                            <motion.div
                                initial={{ opacity: 0, y: -10 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="flex items-center gap-2 text-red-500 text-sm font-bold bg-black/40 p-3 rounded-lg border border-red-500/20"
                            >
                                <AlertCircle size={16} />
                                {error}
                            </motion.div>
                        )}

                        {/* Modifiers */}
                        <div>
                            <h3 className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-4">Personaliza tu bebida</h3>
                            <div className="space-y-3">
                                {modifiersData.map(mod => {
                                    const isSelected = preferences.selectedModifiers.some(m => m.id === mod.id);
                                    return (
                                        <div
                                            key={mod.id}
                                            onClick={() => toggleModifier(mod)}
                                            className={`flex items-center justify-between p-4 rounded-xl border cursor-pointer transition-all
                          ${isSelected
                                                    ? 'bg-brand-orange/10 border-brand-orange'
                                                    : 'bg-white/5 border-transparent hover:bg-white/10'}
                        `}
                                        >
                                            <div className="flex items-center gap-3">
                                                <div className={`w-5 h-5 rounded border flex items-center justify-center
                             ${isSelected ? 'bg-brand-orange border-brand-orange text-black' : 'border-gray-500'}
                           `}>
                                                    {isSelected && <Plus size={14} strokeWidth={4} />}
                                                </div>
                                                <span className={isSelected ? 'text-white' : 'text-gray-300'}>{mod.name}</span>
                                            </div>
                                            <span className="font-bold text-brand-yellow">+${mod.price}</span>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    </div>

                    {/* Footer - Actions */}
                    <div className="p-6 border-t border-white/10 bg-brand-dark flex items-center gap-6 shrink-0 safe-area-bottom">
                        {/* Quantity */}
                        <div className="flex items-center gap-4 bg-white/5 rounded-full p-2 border border-white/10">
                            <button
                                onClick={() => setQuantity(q => Math.max(1, q - 1))}
                                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20"
                            >
                                <Minus size={18} />
                            </button>
                            <span className="font-display text-xl w-6 text-center">{quantity}</span>
                            <button
                                onClick={() => setQuantity(q => q + 1)}
                                className="w-10 h-10 rounded-full bg-brand-yellow text-black flex items-center justify-center hover:bg-white transition-colors"
                            >
                                <Plus size={18} />
                            </button>
                        </div>

                        {/* Add Button */}
                        <button
                            onClick={handleAddToCart}
                            className="flex-1 bg-brand-red text-white py-4 rounded-xl font-black uppercase tracking-widest hover:bg-red-600 transition-all shadow-lg shadow-brand-red/20 active:scale-95 flex justify-between px-6 items-center"
                        >
                            <span>Agregar</span>
                            <span>${calculatePrice()}</span>
                        </button>
                    </div>
                </motion.div>
            </div>
        </AnimatePresence>
    );
}
