import React from 'react';
import { motion } from 'framer-motion';
import { ShoppingCart } from 'lucide-react';

export default function CartFloatingButton({ cartItems, onClick }) {
    if (cartItems.length === 0) return null;

    const count = cartItems.reduce((acc, item) => acc + item.quantity, 0);
    const total = cartItems.reduce((acc, item) => acc + item.totalPrice, 0);

    return (
        <motion.div
            initial={{ y: 100 }}
            animate={{ y: 0 }}
            className="fixed bottom-6 right-6 z-40"
        >
            <button
                onClick={onClick}
                className="bg-brand-yellow text-brand-dark px-6 py-4 rounded-full font-bold shadow-xl shadow-brand-yellow/30 flex items-center gap-4 hover:scale-105 active:scale-95 transition-all"
            >
                <div className="relative">
                    <ShoppingCart size={24} />
                    <span className="absolute -top-2 -right-2 bg-brand-red text-white text-xs w-5 h-5 flex items-center justify-center rounded-full">
                        {count}
                    </span>
                </div>
                <span className="font-display text-lg">${total}</span>
            </button>
        </motion.div>
    );
}
