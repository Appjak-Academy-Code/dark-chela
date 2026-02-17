import React, { useState } from 'react';
import { MENU_DATA } from './data/MenuData';
import BeverageSection from './components/BeverageSection';
import SectionTitle from './components/ui/SectionTitle';
import ProductModal from './components/ProductModal';
import CartDrawer from './components/CartDrawer';
import CartFloatingButton from './components/CartFloatingButton';
import SnackCard from './components/SnackCard';

import BackgroundEffects from './components/ui/BackgroundEffects';

function App() {
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [cart, setCart] = useState([]);

  // Beverage Flow
  const handleSelectBeverage = (product) => {
    setSelectedProduct(product);
    setIsModalOpen(true);
  };

  // Helper to compare arrays of objects (modifiers)
  const areModifiersEqual = (mods1, mods2) => {
    if (mods1.length !== mods2.length) return false;
    const sorted1 = [...mods1].sort((a, b) => a.id.localeCompare(b.id));
    const sorted2 = [...mods2].sort((a, b) => a.id.localeCompare(b.id));
    return sorted1.every((mod, index) => mod.id === sorted2[index].id);
  };

  const handleAddBeverageToCart = (config) => {
    // config: { product, size, chamoy, polvo, selectedModifiers, quantity, selectedOption }
    const basePrice = config.product.prices[config.size] || config.product.prices.large;
    const modsPrice = config.selectedModifiers.reduce((acc, m) => acc + m.price, 0);
    const unitPrice = basePrice + modsPrice;

    setCart(prevCart => {
      // Check for existing identical item
      const existingIndex = prevCart.findIndex(item =>
        item.type === 'beverage' &&
        item.productId === config.product.id &&
        item.size === config.size &&
        item.chamoy?.id === config.chamoy?.id &&
        item.polvo?.id === config.polvo?.id &&
        item.selectedOption?.id === config.selectedOption?.id &&
        areModifiersEqual(item.modifiers, config.selectedModifiers)
      );

      if (existingIndex >= 0) {
        const newCart = [...prevCart];
        const existingItem = newCart[existingIndex];
        const newQuantity = existingItem.quantity + config.quantity;

        newCart[existingIndex] = {
          ...existingItem,
          quantity: newQuantity,
          totalPrice: unitPrice * newQuantity
        };
        return newCart;
      }

      // Add new item
      return [...prevCart, {
        type: 'beverage',
        id: `${config.product.id}-${Date.now()}`,
        productId: config.product.id,
        name: config.product.name,
        size: config.size,
        chamoy: config.chamoy,
        polvo: config.polvo,
        modifiers: config.selectedModifiers,
        selectedOption: config.selectedOption,
        unitPrice,
        quantity: config.quantity,
        totalPrice: unitPrice * config.quantity
      }];
    });
  };

  // Snack Flow
  const handleAddSnack = (snack) => {
    setCart(prevCart => {
      const existingIndex = prevCart.findIndex(item =>
        item.type === 'snack' && item.productId === snack.id
      );

      if (existingIndex >= 0) {
        const newCart = [...prevCart];
        const existingItem = newCart[existingIndex];
        const newQuantity = existingItem.quantity + 1;

        newCart[existingIndex] = {
          ...existingItem,
          quantity: newQuantity,
          totalPrice: existingItem.unitPrice * newQuantity
        };
        return newCart;
      }

      return [...prevCart, {
        type: 'snack',
        id: `${snack.id}-${Date.now()}`,
        productId: snack.id,
        name: snack.name,
        description: snack.description,
        unitPrice: snack.price,
        quantity: 1,
        totalPrice: snack.price
      }];
    });
  };

  const handleRemoveFromCart = (index) => {
    const newCart = [...cart];
    newCart.splice(index, 1);
    setCart(newCart);
  };

  return (
    <div className="min-h-screen text-white pb-32 font-body selection:bg-brand-red selection:text-white relative">
      <BackgroundEffects />

      <header className="p-6 text-center sticky top-0 z-30 bg-brand-dark/20 backdrop-blur-md border-b border-white/5">
        <h1 className="text-4xl md:text-6xl text-brand-orange drop-shadow-lg tracking-wider font-display">
          DARK CHELA
        </h1>
        <p className="text-brand-yellow font-bold uppercase tracking-widest text-xs mt-2">
          Micheladas & Drinks
        </p>
      </header>

      <main className="max-w-4xl mx-auto p-4 space-y-16 mt-8">

        {/* Beverages */}
        <div>
          <BeverageSection
            data={MENU_DATA.beverages}
            selected={null}
            onSelect={handleSelectBeverage}
          // Size selector removed from grid view
          />
        </div>

        {/* Snacks Grid */}
        <section>
          <SectionTitle>Snacks & Munchies</SectionTitle>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {MENU_DATA.snacks.map(snack => (
              <SnackCard key={snack.id} snack={snack} onAdd={handleAddSnack} />
            ))}
          </div>
        </section>

      </main>

      <ProductModal
        product={selectedProduct}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onAddToCart={handleAddBeverageToCart}
        modifiersData={MENU_DATA.modifiers}
        escarchadoData={MENU_DATA.escarchados}
      />

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cart}
        onRemoveItem={handleRemoveFromCart}
      />

      <CartFloatingButton
        cartItems={cart}
        onClick={() => setIsCartOpen(true)}
      />
    </div>
  );
}

export default App;
