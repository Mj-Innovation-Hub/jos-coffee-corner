/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Clock, Coffee, CheckCircle, RefreshCcw, Compass, ArrowRight,
  Sparkles, Calendar, Receipt, ChevronRight, AlertCircle, HelpCircle
} from 'lucide-react';
import { Order, CartItem } from '../types';

interface OrderTrackerProps {
  activeOrders: Order[];
  pastOrders: Order[];
  onBackToMenuClick: () => void;
  onClearHistoryClick: () => void;
}

export default function OrderTracker({
  activeOrders,
  pastOrders,
  onBackToMenuClick,
  onClearHistoryClick
}: OrderTrackerProps) {

  // Function to get the description text based on time left
  const getBrewingStep = (timeLeft: number, totalTime: number) => {
    if (timeLeft <= 0) return {
      title: 'Ready for Enjoyment',
      desc: 'Your highland specialty is served! Head to the bar counter or expect table service.',
      percent: 100
    };

    const ratio = timeLeft / totalTime;
    if (ratio > 0.75) {
      return {
        title: 'Grinding Single-Origin Beans',
        desc: 'Barista is measuring and freshly grinding your Misty origin coffee beans at 1,200m profile...',
        percent: 20
      };
    } else if (ratio > 0.50) {
      return {
        title: 'Water Infusion & Pre-brew',
        desc: 'Water is precisely heated to 92°C, initiating pre-infusion to unlock natural stone fruit acidity...',
        percent: 50
      };
    } else if (ratio > 0.25) {
      return {
        title: 'Microfoam Crafting & Extraction',
        desc: 'Pulling espresso shots with golden crema, and steaming smooth microfoam for your cup...',
        percent: 75
      };
    } else {
      return {
        title: 'Assembling Serving Tray',
        desc: 'Assembling pastries onto warm slate trays, finishing your cup with cardamom or honey accents...',
        percent: 90
      };
    }
  };

  return (
    <div className="min-h-screen bg-soft-bg text-charcoal pb-24 font-sans">
      
      {/* Tracker Banner */}
      <div className="bg-primary text-cream py-10 px-6 md:px-16 relative overflow-hidden border-b border-brand-gold/20">
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none select-none bg-repeat" style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M30 15c-8.284 0-15 6.716-15 15s6.716 15 15 15 15-6.716 15-15-6.716-15-15-15zm0 28c-7.18 0-13-5.82-13-13s5.82-13 13-13 13 5.82 13 13-5.82 13-13 13z' fill='%23C9933A' fill-rule='evenodd'/%3E%3C/svg%3E")` }} />
        
        <div className="max-w-[1140px] mx-auto flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div className="space-y-1">
            <h1 className="font-serif text-3xl md:text-4xl font-bold tracking-tight text-white">
              The Brewing Station
            </h1>
            <p className="text-sm text-cream/75 max-w-xl font-light">
              Watch real-time status as our experienced baristas craft, bake, and prepare your highland breakfast in the gallery room.
            </p>
          </div>
          
          <button
            onClick={onBackToMenuClick}
            className="bg-brand-gold text-white px-8 py-3.5 hover:bg-brand-gold/90 transition-all font-semibold text-xs uppercase tracking-wider self-stretch md:self-auto text-center"
          >
            Order Something Else
          </button>
        </div>
      </div>

      {/* Main Grid */}
      <div className="max-w-[1140px] mx-auto px-6 md:px-16 mt-12 grid grid-cols-1 lg:grid-cols-3 gap-10">
        
        {/* Left 2 Columns: Active Brewing Orders */}
        <div className="lg:col-span-2 space-y-8">
          <div className="flex items-center gap-2 pb-2 border-b border-primary/10">
            <Clock className="w-5 h-5 text-brand-gold" />
            <h2 className="font-serif text-xl font-bold text-primary">Live Preparation</h2>
            {activeOrders.length > 0 && (
              <span className="ml-auto bg-brand-gold/10 text-brand-gold font-mono text-[10px] uppercase tracking-wider font-semibold px-2 py-0.5 rounded-sm">
                {activeOrders.length} Order(s) Preparing
              </span>
            )}
          </div>

          {activeOrders.length === 0 ? (
            <div className="bg-white border border-primary/5 p-12 text-center space-y-5">
              <div className="w-16 h-16 rounded-full bg-primary/5 flex items-center justify-center mx-auto">
                <Coffee className="w-8 h-8 text-taupe/30" />
              </div>
              <div className="max-w-md mx-auto">
                <h4 className="font-serif text-lg font-bold">No live orders in progress</h4>
                <p className="text-xs text-taupe mt-1.5 leading-relaxed">
                  Head over to our specialty menu to order fresh, single-origin coffees and warm laminated pastries.
                </p>
              </div>
              <button
                onClick={onBackToMenuClick}
                className="bg-primary text-cream px-8 py-3 text-xs font-bold uppercase tracking-widest inline-block"
              >
                Go to Specialty Menu
              </button>
            </div>
          ) : (
            <div className="space-y-6">
              {activeOrders.map(order => {
                const step = getBrewingStep(order.estimatedBrewTimeLeft, order.totalEstimatedBrewTime);
                return (
                  <div key={order.id} className="bg-white border border-primary/10 shadow-lg shadow-primary/5 p-6 md:p-8 space-y-6 relative overflow-hidden">
                    
                    {/* Tiny visual bar accent */}
                    <div className="absolute top-0 left-0 w-full h-1 bg-brand-gold/35" />
                    {order.status !== 'READY' && (
                      <div 
                        className="absolute top-0 left-0 h-1 bg-brand-gold transition-all duration-1000 ease-out" 
                        style={{ width: `${step.percent}%` }}
                      />
                    )}

                    {/* Order Meta Header */}
                    <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-4 pb-4 border-b border-primary/5">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-xs font-bold text-brand-gold bg-brand-gold/10 px-2 py-0.5">
                            ID: {order.id.slice(-6).toUpperCase()}
                          </span>
                          <span className="font-sans text-xs text-taupe">
                            Placed at {new Date(order.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                          </span>
                        </div>
                        <h3 className="font-serif text-lg font-bold mt-1 text-primary">
                          Crafted for {order.customerName}
                        </h3>
                        <span className="text-[10px] uppercase font-bold tracking-widest text-brand-gold/80 block mt-1">
                          {order.orderType === 'pickup' ? 'カウンター受取 / Pickup at Main Bar' : `テーブル配送 / Served at Table: ${order.tableNumber}`}
                        </span>
                      </div>

                      <div className="text-left sm:text-right">
                        <div className="text-xs text-taupe uppercase tracking-wider font-semibold">Estimated Brew Time</div>
                        <div className="font-mono text-2xl font-bold text-primary mt-1">
                          {order.estimatedBrewTimeLeft > 0 ? (
                            `${Math.floor(order.estimatedBrewTimeLeft / 60)}:${String(order.estimatedBrewTimeLeft % 60).padStart(2, '0')}`
                          ) : (
                            'Ready!'
                          )}
                        </div>
                        {order.status !== 'READY' && (
                          <span className="inline-block text-[9px] uppercase font-bold tracking-widest bg-yellow-100 text-yellow-800 px-2 py-0.5 rounded-sm mt-1 animate-pulse">
                            Brewing Live
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Brewing Status Progress Card */}
                    <div className="bg-cream/40 border border-primary/5 p-5 md:p-6 space-y-4">
                      <div className="flex justify-between items-center">
                        <div className="space-y-1">
                          <span className="text-[10px] uppercase font-bold tracking-widest text-brand-gold font-mono block">
                            Barista Progress
                          </span>
                          <h4 className="font-serif text-base font-bold text-primary flex items-center gap-2">
                            {order.status === 'READY' ? (
                              <>
                                <CheckCircle className="w-5 h-5 text-green-600 fill-green-100" />
                                Order Crafted & Ready!
                              </>
                            ) : (
                              <>
                                <RefreshCcw className="w-4 h-4 text-brand-gold animate-spin stroke-[2.5]" />
                                {step.title}
                              </>
                            )}
                          </h4>
                        </div>
                        
                        <div className="font-mono text-sm font-bold text-brand-gold">
                          {order.status === 'READY' ? '100%' : `${step.percent}%`}
                        </div>
                      </div>

                      <p className="text-xs text-taupe leading-relaxed font-sans max-w-xl">
                        {order.status === 'READY' ? (
                          order.orderType === 'pickup' 
                            ? "Your coffee and baked goods are assembled on our premium walnut wood trays at the bar. Please show your order ID at the counter."
                            : `Our server is bringing your fresh order to Gallery Table "${order.tableNumber}" right now. Enjoy your calm morning!`
                        ) : (
                          step.desc
                        )}
                      </p>

                      {/* Barista Progress Line */}
                      <div className="relative pt-4">
                        <div className="h-2 w-full bg-primary/5 rounded-full overflow-hidden">
                          <div 
                            className="h-full bg-brand-gold transition-all duration-1000 ease-out rounded-full"
                            style={{ width: order.status === 'READY' ? '100%' : `${step.percent}%` }}
                          />
                        </div>
                        <div className="flex justify-between text-[9px] font-mono text-taupe/60 pt-2 uppercase">
                          <span>Grind</span>
                          <span>Tamp & Pour</span>
                          <span>Serve</span>
                        </div>
                      </div>
                    </div>

                    {/* Order Items Receipt Summary */}
                    <div className="space-y-3">
                      <h4 className="text-[10px] font-bold uppercase tracking-widest text-taupe/60 pb-1 border-b border-primary/5">
                        Items Receipt
                      </h4>
                      <div className="divide-y divide-primary/5">
                        {order.items.map(item => (
                          <div key={item.id} className="py-3 flex justify-between gap-4 text-xs">
                            <div>
                              <span className="font-serif font-bold text-primary">
                                {item.quantity}x {item.menuItem.name}
                              </span>
                              
                              {/* Option tags */}
                              <div className="text-[9px] text-taupe/70 font-mono flex flex-wrap gap-x-2 mt-0.5 uppercase">
                                {item.coffeeOptions && (
                                  <>
                                    <span>[Milk: {item.coffeeOptions.milk}]</span>
                                    <span>[Grind: {item.coffeeOptions.grind}]</span>
                                    <span>[Sweet: {item.coffeeOptions.sweetness}]</span>
                                  </>
                                )}
                                {item.bakeryOptions && (
                                  <>
                                    <span>[Warm: {item.bakeryOptions.warmed ? 'Yes' : 'No'}]</span>
                                    <span>[Butter: {item.bakeryOptions.extraButter ? 'Yes' : 'No'}]</span>
                                  </>
                                )}
                              </div>
                            </div>
                            <span className="font-mono text-primary/80 font-semibold ml-auto">
                              ${(item.menuItem.price * item.quantity).toFixed(2)}
                            </span>
                          </div>
                        ))}
                      </div>

                      {order.specialInstructions && (
                        <div className="bg-yellow-50 border border-yellow-200/50 p-3 mt-1 text-[10px] text-yellow-800 leading-relaxed font-sans">
                          <strong>Barista Note:</strong> "{order.specialInstructions}"
                        </div>
                      )}

                      <div className="pt-3 border-t border-primary/5 flex justify-between font-serif text-sm font-bold text-primary">
                        <span>Paid Total Amount</span>
                        <span className="text-brand-gold">${order.totalAmount.toFixed(2)}</span>
                      </div>
                    </div>

                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Right 1 Column: Past Orders & History */}
        <div className="space-y-8">
          <div className="flex items-center justify-between pb-2 border-b border-primary/10">
            <div className="flex items-center gap-2">
              <Calendar className="w-5 h-5 text-brand-gold" />
              <h2 className="font-serif text-xl font-bold text-primary">Order Archive</h2>
            </div>
            {pastOrders.length > 0 && (
              <button
                onClick={onClearHistoryClick}
                className="text-[10px] text-red-500 uppercase font-bold tracking-widest hover:text-red-700 transition-colors"
              >
                Clear
              </button>
            )}
          </div>

          {pastOrders.length === 0 ? (
            <div className="bg-white border border-primary/5 p-8 text-center space-y-3">
              <Receipt className="w-6 h-6 text-taupe/30 mx-auto" />
              <p className="text-xs text-taupe leading-relaxed">
                Your past orders will appear here once brewed and picked up.
              </p>
            </div>
          ) : (
            <div className="space-y-4 max-h-[600px] overflow-y-auto pr-2">
              {pastOrders.map(order => (
                <div key={order.id} className="bg-white border border-primary/5 p-4 space-y-3">
                  <div className="flex justify-between items-start">
                    <div>
                      <span className="font-mono text-[9px] font-bold text-taupe/60 bg-primary/5 px-1.5 py-0.5 rounded-sm">
                        #{order.id.slice(-4).toUpperCase()}
                      </span>
                      <h4 className="font-serif text-sm font-bold text-primary mt-1">
                        Order for {order.customerName}
                      </h4>
                      <p className="text-[9px] text-taupe/80 uppercase font-semibold font-mono tracking-wider mt-0.5">
                        {new Date(order.createdAt).toLocaleDateString([], { month: 'short', day: 'numeric' })} • {order.orderType === 'pickup' ? 'Bar' : `Table ${order.tableNumber}`}
                      </p>
                    </div>
                    <span className="font-mono text-xs font-bold text-brand-gold">
                      ${order.totalAmount.toFixed(2)}
                    </span>
                  </div>

                  {/* Tiny Item Summary */}
                  <div className="text-[10px] text-taupe font-sans space-y-0.5 bg-soft-bg/60 p-2 border border-primary/5">
                    {order.items.map(it => (
                      <div key={it.id} className="flex justify-between">
                        <span className="truncate max-w-[150px]">{it.quantity}x {it.menuItem.name}</span>
                        <span className="font-mono text-primary/75">${it.menuItem.price.toFixed(2)}</span>
                      </div>
                    ))}
                  </div>

                  <div className="flex items-center text-[10px] text-green-600 font-semibold uppercase tracking-wider gap-1">
                    <CheckCircle className="w-3.5 h-3.5" />
                    Served & Enjoyed
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* About Gallery Column Card */}
          <div className="bg-primary text-cream p-6 border border-brand-gold/10 space-y-3 relative overflow-hidden">
            <div className="absolute inset-0 opacity-[0.02] pointer-events-none select-none bg-repeat" style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg width='30' height='30' viewBox='0 0 30 30' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M15 0c8.284 0 15 6.716 15 15s-6.716 15-15 15S0 23.284 0 15 6.716 0 15 0zm0 2c-7.18 0-13 5.82-13 13s5.82 13 13 13 13-5.82 13-13S22.18 2 15 2z' fill='%23C9933A'/%3E%3C/svg%3E")` }} />
            <h4 className="font-serif text-base font-bold text-white flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-brand-gold" />
              Highland Specialty Bar
            </h4>
            <p className="text-xs text-cream/75 leading-relaxed font-sans">
              Our coffee beans are responsibly sourced from high-altitude smallholder farms in Plateau State. Undergoing unique washed processing, the cool mountain nights produce slow-ripening beans rich in flavor density.
            </p>
            <div className="pt-2 border-t border-cream/10 text-[10px] text-brand-gold font-mono uppercase tracking-widest flex items-center gap-1">
              <Compass className="w-3.5 h-3.5" />
              Jos Plateau • 1,200m+ Altitude
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
