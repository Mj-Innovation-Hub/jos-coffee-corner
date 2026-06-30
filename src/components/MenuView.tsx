/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Coffee, ShoppingBag, X, Plus, Minus, Check, ArrowLeft, 
  Sparkles, Clipboard, Compass, Info, Heart
} from 'lucide-react';
import { MenuItem, CartItem, CoffeeOptions, BakeryOptions } from '../types';
import { MENU_ITEMS } from '../data';

interface MenuViewProps {
  onBackClick: () => void;
  onPlaceOrder: (items: CartItem[], name: string, type: 'pickup' | 'gallery_table', tableNo: string, specialInstructions: string) => void;
}

export default function MenuView({ onBackClick, onPlaceOrder }: MenuViewProps) {
  const [activeCategory, setActiveCategory] = useState<'all' | 'coffee' | 'signature' | 'bakery'>('all');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  
  // Customization Dialog State
  const [selectedItem, setSelectedItem] = useState<MenuItem | null>(null);
  const [quantity, setQuantity] = useState(1);
  
  // Coffee options state
  const [coffeeMilk, setCoffeeMilk] = useState<CoffeeOptions['milk']>('none');
  const [coffeeGrind, setCoffeeGrind] = useState<CoffeeOptions['grind']>('espresso');
  const [coffeeSweetness, setCoffeeSweetness] = useState<CoffeeOptions['sweetness']>('standard');
  
  // Bakery options state
  const [bakeryWarmed, setBakeryWarmed] = useState(true);
  const [bakeryExtraButter, setBakeryExtraButter] = useState(false);
  const [customNotes, setCustomNotes] = useState('');

  // Checkout info state
  const [customerName, setCustomerName] = useState('');
  const [orderType, setOrderType] = useState<'pickup' | 'gallery_table'>('pickup');
  const [tableNumber, setTableNumber] = useState('');
  const [specialInstructions, setSpecialInstructions] = useState('');
  const [showError, setShowError] = useState('');

  const filteredItems = activeCategory === 'all' 
    ? MENU_ITEMS 
    : MENU_ITEMS.filter(item => item.category === activeCategory);

  const openCustomization = (item: MenuItem) => {
    setSelectedItem(item);
    setQuantity(1);
    setCoffeeMilk('none');
    setCoffeeGrind('espresso');
    setCoffeeSweetness('standard');
    setBakeryWarmed(true);
    setBakeryExtraButter(false);
    setCustomNotes('');
  };

  const closeCustomization = () => {
    setSelectedItem(null);
  };

  const addToCart = () => {
    if (!selectedItem) return;

    const newCartItem: CartItem = {
      id: `${selectedItem.id}-${Date.now()}`,
      menuItem: selectedItem,
      quantity,
      notes: customNotes.trim() || undefined,
      ...(selectedItem.category !== 'bakery' ? {
        coffeeOptions: {
          milk: coffeeMilk,
          grind: coffeeGrind,
          sweetness: coffeeSweetness,
        }
      } : {
        bakeryOptions: {
          warmed: bakeryWarmed,
          extraButter: bakeryExtraButter,
        }
      })
    };

    setCart(prev => [...prev, newCartItem]);
    closeCustomization();
    
    // Auto open cart slide over for nice feedback
    setIsCartOpen(true);
  };

  const removeFromCart = (id: string) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  const updateCartQty = (id: string, delta: number) => {
    setCart(prev => prev.map(item => {
      if (item.id === id) {
        const newQty = Math.max(1, item.quantity + delta);
        return { ...item, quantity: newQty };
      }
      return item;
    }));
  };

  const totalAmount = cart.reduce((sum, item) => sum + (item.menuItem.price * item.quantity), 0);
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  const handleCheckout = () => {
    if (cart.length === 0) {
      setShowError('Your order bag is empty.');
      return;
    }
    if (!customerName.trim()) {
      setShowError('Please tell us your name for the order.');
      return;
    }
    if (orderType === 'gallery_table' && !tableNumber.trim()) {
      setShowError('Please enter your table number.');
      return;
    }

    setShowError('');
    onPlaceOrder(cart, customerName.trim(), orderType, tableNumber.trim(), specialInstructions.trim());
  };

  return (
    <div className="min-h-screen bg-soft-bg text-charcoal pb-24 relative font-sans">
      
      {/* Top Banner with Coffee pattern background */}
      <div className="bg-primary text-cream py-10 px-6 md:px-16 relative overflow-hidden border-b border-brand-gold/20">
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none select-none bg-repeat" style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M30 15c-8.284 0-15 6.716-15 15s6.716 15 15 15 15-6.716 15-15-6.716-15-15-15zm0 28c-7.18 0-13-5.82-13-13s5.82-13 13-13 13 5.82 13 13-5.82 13-13 13z' fill='%23C9933A' fill-rule='evenodd'/%3E%3C/svg%3E")` }} />
        
        <div className="max-w-[1140px] mx-auto flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div className="space-y-2">
            <button 
              onClick={onBackClick}
              className="flex items-center gap-2 text-xs uppercase tracking-widest text-brand-gold hover:text-white transition-colors duration-200 group"
            >
              <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
              Back to Gallery
            </button>
            <h1 className="font-serif text-3xl md:text-4xl font-bold tracking-tight text-white mt-1">
              Select Your Highland Brew
            </h1>
            <p className="text-sm text-cream/75 max-w-xl font-light">
              Choose from single-origin coffees grown on the mist-shrouded hills of the Jos Plateau, paired with pastries hand-rolled before sunrise.
            </p>
          </div>
          
          <button
            onClick={() => setIsCartOpen(true)}
            className="relative bg-brand-gold text-white px-6 py-3 flex items-center gap-3 hover:bg-brand-gold/90 transition-all font-semibold text-xs uppercase tracking-wider self-stretch md:self-auto justify-center"
          >
            <ShoppingBag className="w-4 h-4" />
            My Bag
            {totalItems > 0 && (
              <span className="bg-primary text-cream text-[10px] w-5 h-5 rounded-full flex items-center justify-center font-bold">
                {totalItems}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Main Container */}
      <div className="max-w-[1140px] mx-auto px-6 md:px-16 mt-10">
        
        {/* Category Menu Tabs */}
        <div className="flex border-b border-primary/10 overflow-x-auto gap-8 pb-3 scrollbar-none">
          {[
            { id: 'all', label: 'All Specialties' },
            { id: 'coffee', label: 'Plateau Coffee' },
            { id: 'signature', label: 'Signature Blends' },
            { id: 'bakery', label: 'Artisanal Bakery' }
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveCategory(tab.id as any)}
              className={`relative pb-3 text-xs uppercase tracking-widest font-semibold transition-all duration-200 whitespace-nowrap cursor-pointer ${
                activeCategory === tab.id 
                  ? 'text-primary font-bold' 
                  : 'text-taupe/60 hover:text-primary'
              }`}
            >
              {tab.label}
              {activeCategory === tab.id && (
                <motion.div 
                  layoutId="activeCategoryBorder"
                  className="absolute bottom-0 left-0 w-full h-[2px] bg-brand-gold"
                  transition={{ duration: 0.3 }}
                />
              )}
            </button>
          ))}
        </div>

        {/* Menu Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-10">
          <AnimatePresence mode="popLayout">
            {filteredItems.map(item => (
              <motion.div
                layout
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4 }}
                key={item.id}
                className="bg-white border border-primary/5 hover:border-brand-gold/30 hover:shadow-xl hover:shadow-primary/5 transition-all duration-300 flex flex-col justify-between group h-full"
              >
                {/* Visual Header */}
                <div className="relative aspect-[16/10] overflow-hidden bg-cream border-b border-primary/5">
                  <img 
                    src={item.image} 
                    alt={item.name}
                    className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-500 ease-out"
                    referrerPolicy="no-referrer"
                  />
                  {item.badge && (
                    <span className="absolute top-3 left-3 bg-primary text-cream text-[9px] uppercase tracking-widest px-2 py-1 font-semibold">
                      {item.badge}
                    </span>
                  )}
                  {item.altitude && (
                    <span className="absolute bottom-3 right-3 bg-brand-gold/90 text-white text-[9px] uppercase tracking-widest px-2 py-0.5 font-bold font-mono">
                      {item.altitude}
                    </span>
                  )}
                </div>

                {/* Info and action */}
                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    <div className="flex justify-between items-baseline gap-2">
                      <h3 className="font-serif text-lg font-bold text-primary group-hover:text-brand-gold transition-colors duration-200">
                        {item.name}
                      </h3>
                      <span className="font-serif text-base font-bold text-primary">
                        ${item.price.toFixed(2)}
                      </span>
                    </div>
                    <p className="text-xs text-taupe leading-relaxed line-clamp-3">
                      {item.description}
                    </p>
                    
                    {item.notes && (
                      <div className="flex items-center gap-1.5 text-[10px] text-brand-gold/90 font-semibold font-mono uppercase bg-brand-gold/5 px-2 py-1 inline-block rounded-sm">
                        <Sparkles className="w-3 h-3 fill-brand-gold/20" />
                        Notes: {item.notes}
                      </div>
                    )}
                  </div>

                  <button
                    onClick={() => openCustomization(item)}
                    className="w-full border border-primary text-primary hover:bg-primary hover:text-cream transition-colors duration-300 py-3 text-[11px] font-bold uppercase tracking-wider flex items-center justify-center gap-2 mt-2"
                  >
                    Customize & Add
                  </button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>

      {/* Item Customization Modal Overlay */}
      <AnimatePresence>
        {selectedItem && (
          <div className="fixed inset-0 bg-primary/40 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              className="bg-cream border border-primary/10 max-w-lg w-full max-h-[90vh] overflow-y-auto flex flex-col text-primary"
            >
              <div className="p-6 border-b border-primary/10 flex justify-between items-center bg-white sticky top-0 z-10">
                <div className="flex items-center gap-2">
                  <Coffee className="w-4 h-4 text-brand-gold" />
                  <span className="font-sans text-xs font-semibold uppercase tracking-widest text-brand-gold">
                    Customize Specialty
                  </span>
                </div>
                <button 
                  onClick={closeCustomization}
                  className="p-1 hover:bg-soft-bg transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5 text-taupe" />
                </button>
              </div>

              <div className="p-6 space-y-6">
                {/* Mini Summary */}
                <div className="flex gap-4 items-center bg-white p-4 border border-primary/5">
                  <img 
                    src={selectedItem.image} 
                    alt={selectedItem.name} 
                    className="w-16 h-16 object-cover border border-primary/5"
                    referrerPolicy="no-referrer"
                  />
                  <div>
                    <h4 className="font-serif text-base font-bold">{selectedItem.name}</h4>
                    <p className="text-xs text-taupe">{selectedItem.description}</p>
                    <span className="text-sm font-serif font-bold text-brand-gold block mt-1">${selectedItem.price.toFixed(2)}</span>
                  </div>
                </div>

                {/* Option Groups */}
                {selectedItem.category !== 'bakery' ? (
                  /* Coffee Customizations */
                  <div className="space-y-5">
                    {/* Milk Option */}
                    <div className="space-y-2">
                      <label className="text-xs font-semibold uppercase tracking-widest text-taupe/80 block">
                        Choice of Milk
                      </label>
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                        {[
                          { id: 'none', label: 'None' },
                          { id: 'whole', label: 'Whole' },
                          { id: 'oat', label: 'Oat Milk (+$0.50)' },
                          { id: 'almond', label: 'Almond (+$0.50)' }
                        ].map(m => (
                          <button
                            key={m.id}
                            onClick={() => setCoffeeMilk(m.id as any)}
                            className={`p-3 text-[11px] font-semibold border uppercase text-center transition-all ${
                              coffeeMilk === m.id 
                                ? 'bg-primary text-cream border-primary' 
                                : 'bg-white border-primary/10 hover:border-brand-gold text-taupe/80'
                            }`}
                          >
                            {m.label}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Sweetness */}
                    <div className="space-y-2">
                      <label className="text-xs font-semibold uppercase tracking-widest text-taupe/80 block">
                        Sweetness Level
                      </label>
                      <div className="grid grid-cols-4 gap-2">
                        {[
                          { id: 'none', label: 'Unsweet' },
                          { id: 'low', label: 'Low' },
                          { id: 'standard', label: 'Regular' },
                          { id: 'sweet', label: 'Extra Sweet' }
                        ].map(s => (
                          <button
                            key={s.id}
                            onClick={() => setCoffeeSweetness(s.id as any)}
                            className={`p-3 text-[11px] font-semibold border uppercase text-center transition-all ${
                              coffeeSweetness === s.id 
                                ? 'bg-primary text-cream border-primary' 
                                : 'bg-white border-primary/10 hover:border-brand-gold text-taupe/80'
                            }`}
                          >
                            {s.label}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Grind size */}
                    <div className="space-y-2">
                      <label className="text-xs font-semibold uppercase tracking-widest text-taupe/80 block">
                        Grind Profile
                      </label>
                      <div className="grid grid-cols-3 gap-2">
                        {[
                          { id: 'espresso', label: 'Fine (Espresso)' },
                          { id: 'filter', label: 'Medium (Filter)' },
                          { id: 'whole-bean', label: 'Whole Bean' }
                        ].map(g => (
                          <button
                            key={g.id}
                            onClick={() => setCoffeeGrind(g.id as any)}
                            className={`p-3 text-[11px] font-semibold border uppercase text-center transition-all ${
                              coffeeGrind === g.id 
                                ? 'bg-primary text-cream border-primary' 
                                : 'bg-white border-primary/10 hover:border-brand-gold text-taupe/80'
                            }`}
                          >
                            {g.label}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                ) : (
                  /* Bakery Customizations */
                  <div className="space-y-5">
                    <div className="space-y-3 bg-white p-4 border border-primary/5">
                      <label className="flex items-center justify-between text-xs font-semibold uppercase tracking-widest text-taupe/80">
                        <span>Warm It Up?</span>
                        <input
                          type="checkbox"
                          checked={bakeryWarmed}
                          onChange={(e) => setBakeryWarmed(e.target.checked)}
                          className="w-4.5 h-4.5 rounded-none border-primary/20 text-brand-gold focus:ring-brand-gold accent-brand-gold"
                        />
                      </label>
                      <p className="text-[10px] text-taupe/70 leading-relaxed">
                        Highly recommended for hand-rolled laminated pastries to restore freshness and maximize buttery aroma.
                      </p>
                    </div>

                    <div className="space-y-3 bg-white p-4 border border-primary/5">
                      <label className="flex items-center justify-between text-xs font-semibold uppercase tracking-widest text-taupe/80">
                        <span>Add Gourmet Butter? (+$0.30)</span>
                        <input
                          type="checkbox"
                          checked={bakeryExtraButter}
                          onChange={(e) => setBakeryExtraButter(e.target.checked)}
                          className="w-4.5 h-4.5 rounded-none border-primary/20 text-brand-gold focus:ring-brand-gold accent-brand-gold"
                        />
                      </label>
                      <p className="text-[10px] text-taupe/70 leading-relaxed">
                        Served with a small side of salted whipped butter made fresh in the highlands.
                      </p>
                    </div>
                  </div>
                )}

                {/* Special Instructions */}
                <div className="space-y-2">
                  <label className="text-xs font-semibold uppercase tracking-widest text-taupe/80 block">
                    Special Preparation Notes
                  </label>
                  <input
                    type="text"
                    value={customNotes}
                    onChange={(e) => setCustomNotes(e.target.value)}
                    placeholder="e.g. Extra hot, splash of ice, milk on side, etc."
                    className="w-full bg-white border border-primary/10 px-4 py-3 text-sm focus:outline-none focus:border-brand-gold"
                  />
                </div>

                {/* Quantity and addition action */}
                <div className="pt-4 border-t border-primary/5 flex items-center justify-between gap-4">
                  <div className="flex items-center border border-primary/20 bg-white">
                    <button
                      onClick={() => setQuantity(prev => Math.max(1, prev - 1))}
                      className="p-3 text-taupe hover:text-primary transition-colors cursor-pointer"
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <span className="px-5 font-mono font-bold text-sm text-primary">{quantity}</span>
                    <button
                      onClick={() => setQuantity(prev => prev + 1)}
                      className="p-3 text-taupe hover:text-primary transition-colors cursor-pointer"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>

                  <button
                    onClick={addToCart}
                    className="flex-1 bg-primary text-cream py-4 text-xs font-bold uppercase tracking-widest hover:bg-cocoa transition-colors"
                  >
                    Add to Order Bag — ${(selectedItem.price * quantity).toFixed(2)}
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Cart Drawer Slide-Over */}
      <AnimatePresence>
        {isCartOpen && (
          <>
            {/* Backdrop */}
            <div 
              className="fixed inset-0 bg-primary/40 backdrop-blur-sm z-50"
              onClick={() => setIsCartOpen(false)}
            />
            {/* Drawer */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed right-0 top-0 h-screen w-full max-w-md bg-cream shadow-2xl z-50 flex flex-col border-l border-primary/10 text-primary"
            >
              {/* Drawer Header */}
              <div className="p-6 border-b border-primary/10 bg-white flex justify-between items-center sticky top-0 z-10">
                <div className="flex items-center gap-2">
                  <ShoppingBag className="w-4 h-4 text-brand-gold" />
                  <span className="font-sans text-xs font-semibold uppercase tracking-widest text-brand-gold">
                    Your Order Bag ({totalItems})
                  </span>
                </div>
                <button
                  onClick={() => setIsCartOpen(false)}
                  className="p-1 hover:bg-soft-bg transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5 text-taupe" />
                </button>
              </div>

              {/* Drawer Body - Items and Form */}
              <div className="flex-1 overflow-y-auto p-6 space-y-6">
                
                {cart.length === 0 ? (
                  <div className="py-20 flex flex-col items-center justify-center text-center space-y-4">
                    <div className="w-16 h-16 rounded-full bg-primary/5 flex items-center justify-center">
                      <Coffee className="w-8 h-8 text-taupe/40" />
                    </div>
                    <div>
                      <h4 className="font-serif text-lg font-bold">Your bag is empty</h4>
                      <p className="text-xs text-taupe max-w-[240px] mt-1 leading-relaxed">
                        Browse our highland coffees and freshly baked pastries to build your ideal morning flow.
                      </p>
                    </div>
                    <button
                      onClick={() => setIsCartOpen(false)}
                      className="bg-primary text-cream px-6 py-3 text-[10px] font-bold uppercase tracking-widest"
                    >
                      Browse Specialty Menu
                    </button>
                  </div>
                ) : (
                  <>
                    {/* Cart Items List */}
                    <div className="space-y-4">
                      <h4 className="text-[10px] font-bold uppercase tracking-widest text-taupe/60 pb-1 border-b border-primary/5">
                        Items Selected
                      </h4>
                      {cart.map(item => (
                        <div key={item.id} className="bg-white border border-primary/5 p-4 flex gap-3 justify-between items-start">
                          <img 
                            src={item.menuItem.image} 
                            alt={item.menuItem.name}
                            className="w-12 h-12 object-cover border border-primary/5"
                            referrerPolicy="no-referrer"
                          />
                          <div className="flex-1 min-w-0">
                            <div className="flex justify-between items-baseline">
                              <h5 className="font-serif text-sm font-bold text-primary truncate">
                                {item.menuItem.name}
                              </h5>
                              <span className="font-serif text-xs font-bold ml-2">
                                ${(item.menuItem.price * item.quantity).toFixed(2)}
                              </span>
                            </div>

                            {/* Option tags */}
                            <div className="text-[9px] text-taupe/70 font-mono space-y-0.5 mt-1.5 uppercase">
                              {item.coffeeOptions && (
                                <>
                                  <div className="flex justify-between">
                                    <span>Milk:</span>
                                    <span className="font-semibold text-primary">{item.coffeeOptions.milk}</span>
                                  </div>
                                  <div className="flex justify-between">
                                    <span>Grind:</span>
                                    <span className="font-semibold text-primary">{item.coffeeOptions.grind}</span>
                                  </div>
                                  <div className="flex justify-between">
                                    <span>Sweetness:</span>
                                    <span className="font-semibold text-primary">{item.coffeeOptions.sweetness}</span>
                                  </div>
                                </>
                              )}
                              {item.bakeryOptions && (
                                <>
                                  <div className="flex justify-between">
                                    <span>Warmed up:</span>
                                    <span className="font-semibold text-primary">{item.bakeryOptions.warmed ? 'Yes' : 'No'}</span>
                                  </div>
                                  <div className="flex justify-between">
                                    <span>Extra Butter:</span>
                                    <span className="font-semibold text-primary">{item.bakeryOptions.extraButter ? 'Yes' : 'No'}</span>
                                  </div>
                                </>
                              )}
                              {item.notes && (
                                <div className="text-[9px] italic text-brand-gold bg-brand-gold/5 px-2 py-0.5 mt-1 rounded-sm border border-brand-gold/10 lowercase">
                                  "{item.notes}"
                                </div>
                              )}
                            </div>

                            {/* Qty Counter and Remove */}
                            <div className="flex justify-between items-center mt-3 pt-3 border-t border-primary/5">
                              <div className="flex items-center border border-primary/10">
                                <button
                                  onClick={() => updateCartQty(item.id, -1)}
                                  className="px-2 py-1 text-taupe hover:text-primary hover:bg-soft-bg cursor-pointer"
                                >
                                  <Minus className="w-3 h-3" />
                                </button>
                                <span className="px-2 font-mono text-xs font-bold text-primary">{item.quantity}</span>
                                <button
                                  onClick={() => updateCartQty(item.id, 1)}
                                  className="px-2 py-1 text-taupe hover:text-primary hover:bg-soft-bg cursor-pointer"
                                >
                                  <Plus className="w-3 h-3" />
                                </button>
                              </div>
                              <button
                                onClick={() => removeFromCart(item.id)}
                                className="text-[10px] text-red-500 hover:text-red-700 uppercase tracking-wider font-semibold"
                              >
                                Remove
                              </button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Order Information Fields */}
                    <div className="space-y-4 pt-4 border-t border-primary/10">
                      <h4 className="text-[10px] font-bold uppercase tracking-widest text-taupe/60 pb-1 border-b border-primary/5">
                        Order Details
                      </h4>
                      
                      {/* Customer Name */}
                      <div className="space-y-1">
                        <label className="text-[10px] font-semibold uppercase tracking-widest text-taupe block">
                          Your Name *
                        </label>
                        <input
                          type="text"
                          required
                          value={customerName}
                          onChange={(e) => setCustomerName(e.target.value)}
                          placeholder="e.g. Sani, Zainab, John"
                          className="w-full bg-white border border-primary/10 px-4 py-3 text-sm focus:outline-none focus:border-brand-gold"
                        />
                      </div>

                      {/* Pickup Option */}
                      <div className="space-y-2">
                        <label className="text-[10px] font-semibold uppercase tracking-widest text-taupe block">
                          Enjoying Preference
                        </label>
                        <div className="grid grid-cols-2 gap-2">
                          <button
                            type="button"
                            onClick={() => setOrderType('pickup')}
                            className={`p-3 text-[11px] font-semibold border uppercase text-center transition-all ${
                              orderType === 'pickup' 
                                ? 'bg-primary text-cream border-primary' 
                                : 'bg-white border-primary/10 hover:border-brand-gold text-taupe/80'
                            }`}
                          >
                            Bar Pickup
                          </button>
                          <button
                            type="button"
                            onClick={() => setOrderType('gallery_table')}
                            className={`p-3 text-[11px] font-semibold border uppercase text-center transition-all ${
                              orderType === 'gallery_table' 
                                ? 'bg-primary text-cream border-primary' 
                                : 'bg-white border-primary/10 hover:border-brand-gold text-taupe/80'
                            }`}
                          >
                            At Gallery Table
                          </button>
                        </div>
                      </div>

                      {/* Table Number */}
                      {orderType === 'gallery_table' && (
                        <div className="space-y-1">
                          <label className="text-[10px] font-semibold uppercase tracking-widest text-taupe block">
                            Gallery Table Number *
                          </label>
                          <input
                            type="text"
                            required
                            value={tableNumber}
                            onChange={(e) => setTableNumber(e.target.value)}
                            placeholder="e.g. Table 03, Gallery Balcony"
                            className="w-full bg-white border border-primary/10 px-4 py-3 text-sm focus:outline-none focus:border-brand-gold"
                          />
                        </div>
                      )}

                      {/* Order notes */}
                      <div className="space-y-1">
                        <label className="text-[10px] font-semibold uppercase tracking-widest text-taupe block">
                          Note for the Barista (Optional)
                        </label>
                        <input
                          type="text"
                          value={specialInstructions}
                          onChange={(e) => setSpecialInstructions(e.target.value)}
                          placeholder="e.g. Leave room for milk, extra napkins"
                          className="w-full bg-white border border-primary/10 px-4 py-3 text-sm focus:outline-none focus:border-brand-gold"
                        />
                      </div>
                    </div>
                  </>
                )}
              </div>

              {/* Drawer Footer - Totals & Submit */}
              {cart.length > 0 && (
                <div className="p-6 border-t border-primary/10 bg-white space-y-4">
                  <div className="space-y-1.5 font-sans">
                    <div className="flex justify-between text-xs text-taupe">
                      <span>Subtotal:</span>
                      <span className="font-semibold">${totalAmount.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-xs text-taupe">
                      <span>Highland Service Tax:</span>
                      <span className="font-semibold">FREE</span>
                    </div>
                    <div className="flex justify-between text-sm font-bold text-primary pt-1.5 border-t border-dashed border-primary/10">
                      <span>Total Amount:</span>
                      <span className="text-base text-brand-gold">${totalAmount.toFixed(2)}</span>
                    </div>
                  </div>

                  {showError && (
                    <p className="text-[11px] font-semibold text-red-500 font-mono tracking-tight bg-red-50 p-2.5 border border-red-200">
                      ⚠️ {showError}
                    </p>
                  )}

                  <button
                    onClick={handleCheckout}
                    className="w-full bg-primary text-cream py-4 font-sans text-xs font-bold transition-colors hover:bg-cocoa uppercase tracking-widest flex items-center justify-center gap-2"
                  >
                    Place Brewing Order
                  </button>
                  <p className="text-[9px] text-taupe/60 text-center leading-relaxed">
                    By clicking above, your barista will receive and immediately begin grinding and crafting your fresh specialty coffee.
                  </p>
                </div>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
