import React, { useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingCart, X, Trash2, Send } from 'lucide-react';

export default function CartDrawer({ isOpen, onClose, cartItems, onRemoveItem }) {

    const totalPrice = useMemo(() => {
        return cartItems.reduce((sum, item) => sum + item.totalPrice, 0);
    }, [cartItems]);

    const handleWhatsApp = () => {
        if (cartItems.length === 0) return;

        // Use current date
        const date = new Date().toLocaleDateString('es-MX', {
            weekday: 'long',
            day: 'numeric',
            month: 'long',
            year: 'numeric'
        });

        let message = `🍺 *PEDIDO DARK CHELA*\n` +
            `━━━━━━━━━━━━━━━━━━━━━━━\n\n` +
            `📅 *Fecha*\n` +
            `   ${date}\n\n`;

        cartItems.forEach((item, index) => {
            message += `📦 *${item.quantity}x ${item.name}*`;
            if (item.selectedOption) message += ` (${item.selectedOption.name})`;
            message += `\n`;

            if (item.type === 'beverage') {
                const sizeLabel = item.size === 'medium' ? '473ml' : '947ml';
                message += `   📝 ${sizeLabel}\n`;

                if (item.chamoy || item.polvo) {
                    message += `   🧂 ${item.chamoy?.name || 'Sin Chamoy'} / ${item.polvo?.name || 'Sin Polvo'}\n`;
                }

                if (item.modifiers && item.modifiers.length > 0) {
                    item.modifiers.forEach(mod => {
                        message += `   ➕ ${mod.name}\n`;
                    });
                }
            }

            if (item.type === 'snack') {
                message += `   🍿 ${item.description}\n`;
            }

            message += `\n`;
        });

        message += `━━━━━━━━━━━━━━━━━━━━━━━\n` +
            `💰 *Total: $${totalPrice}*`;

        const encodedMessage = encodeURIComponent(message);
        const whatsappLink = `whatsapp://send?phone=522212599369&text=${encodedMessage}`;

        window.location.href = whatsappLink;
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
                    />

                    <motion.div
                        initial={{ x: '100%' }}
                        animate={{ x: 0 }}
                        exit={{ x: '100%' }}
                        transition={{ type: "spring", stiffness: 300, damping: 30 }}
                        className="fixed inset-y-0 right-0 w-full max-w-md bg-brand-dark z-50 border-l border-white/10 shadow-2xl flex flex-col"
                    >
                        <div className="p-6 border-b border-white/10 flex justify-between items-center bg-brand-gray/20">
                            <h2 className="text-2xl font-display text-brand-yellow uppercase">Tu Pedido</h2>
                            <button onClick={onClose} className="p-2 hover:bg-white/10 rounded-full">
                                <X size={24} />
                            </button>
                        </div>

                        <div className="flex-1 overflow-y-auto p-6 space-y-4">
                            {cartItems.length === 0 ? (
                                <div className="text-center py-20 opacity-50 space-y-4">
                                    <ShoppingCart size={48} className="mx-auto" />
                                    <p>Tu carrito está vacío</p>
                                </div>
                            ) : (
                                cartItems.map((item, idx) => (
                                    <div key={idx} className="bg-white/5 rounded-xl p-4 border border-white/5 flex gap-4">
                                        {/* Quantity badge */}
                                        <div className="flex flex-col items-center gap-1 shrink-0">
                                            <div className="w-12 h-12 rounded-lg bg-brand-gray border border-white/10 flex items-center justify-center text-xl font-display text-brand-yellow">
                                                x{item.quantity}
                                            </div>
                                        </div>

                                        {/* Content */}
                                        <div className="flex-1 min-w-0">
                                            <div className="flex justify-between items-start">
                                                <h3 className="font-bold text-lg leading-tight text-white mb-1 truncate pr-2">
                                                    {item.name}
                                                </h3>
                                                <span className="font-bold text-brand-yellow whitespace-nowrap">
                                                    ${item.totalPrice}
                                                </span>
                                            </div>

                                            {item.type === 'beverage' && (
                                                <div className="text-xs text-gray-400 space-y-1">
                                                    <div className="flex flex-wrap gap-2 mt-1">
                                                        <span className="inline-block px-1.5 py-0.5 rounded bg-white/10 text-white font-bold">{item.size === 'medium' ? '473ml' : '947ml'}</span>
                                                        {item.selectedOption && (
                                                            <span className="inline-block px-1.5 py-0.5 rounded bg-brand-yellow/20 text-brand-yellow font-bold">{item.selectedOption.name}</span>
                                                        )}
                                                    </div>

                                                    {(item.chamoy || item.polvo) && (
                                                        <p className="mt-1 line-clamp-1">
                                                            <span className="text-brand-orange">{item.chamoy?.name}</span> + <span className="text-brand-orange">{item.polvo?.name}</span>
                                                        </p>
                                                    )}
                                                    {item.modifiers?.map(m => (
                                                        <p key={m.id} className="text-brand-yellow">+ {m.name}</p>
                                                    ))}
                                                </div>
                                            )}
                                            {item.type === 'snack' && (
                                                <p className="text-xs text-gray-400 mt-1">{item.description}</p>
                                            )}
                                        </div>

                                        {/* New Delete Button Layout: vertical aligned right */}
                                        <div className="flex items-center shrink-0">
                                            <button
                                                onClick={() => onRemoveItem(idx)}
                                                className="w-10 h-10 rounded-full flex items-center justify-center bg-white/5 hover:bg-red-500/20 text-red-500 transition-colors"
                                            >
                                                <Trash2 size={18} />
                                            </button>
                                        </div>
                                    </div>
                                ))
                            )}
                        </div>

                        <div className="p-6 bg-brand-gray border-t border-white/10 safe-area-bottom">
                            <div className="flex justify-between items-end mb-6">
                                <span className="text-gray-400 text-sm uppercase tracking-widest">Total</span>
                                <span className="text-4xl font-display text-white">${totalPrice}</span>
                            </div>

                            <button
                                onClick={handleWhatsApp}
                                disabled={cartItems.length === 0}
                                className="w-full py-4 bg-lime-500 hover:bg-lime-400 text-black font-black uppercase text-lg rounded-xl flex items-center justify-center gap-2 transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-lime-500/20"
                            >
                                <Send size={20} />
                                Pedir por WhatsApp
                            </button>
                        </div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
}
