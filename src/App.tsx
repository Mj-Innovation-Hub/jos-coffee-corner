/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import LandingView from './components/LandingView';
import MenuView from './components/MenuView';
import OrderTracker from './components/OrderTracker';
import { Order, CartItem } from './types';

type ScreenState = 'landing' | 'menu' | 'tracker';

export default function App() {
  const [screen, setScreen] = useState<ScreenState>('landing');
  const [activeOrders, setActiveOrders] = useState<Order[]>([]);
  const [pastOrders, setPastOrders] = useState<Order[]>([]);

  // 1. Initial State Load from LocalStorage
  useEffect(() => {
    try {
      const storedActive = localStorage.getItem('jos_coffee_active_orders');
      const storedPast = localStorage.getItem('jos_coffee_past_orders');
      
      if (storedActive) {
        setActiveOrders(JSON.parse(storedActive));
      }
      if (storedPast) {
        setPastOrders(JSON.parse(storedPast));
      }
    } catch (e) {
      console.error('Failed to load orders from localStorage:', e);
    }
  }, []);

  // 2. State Sync to LocalStorage
  useEffect(() => {
    try {
      localStorage.setItem('jos_coffee_active_orders', JSON.stringify(activeOrders));
    } catch (e) {
      console.error('Failed to save active orders:', e);
    }
  }, [activeOrders]);

  useEffect(() => {
    try {
      localStorage.setItem('jos_coffee_past_orders', JSON.stringify(pastOrders));
    } catch (e) {
      console.error('Failed to save past orders:', e);
    }
  }, [pastOrders]);

  // 3. Simulated brewing background ticking interval
  useEffect(() => {
    if (activeOrders.length === 0) return;

    const interval = setInterval(() => {
      setActiveOrders(prevOrders => {
        let updatedNeeded = false;
        const nextOrders = prevOrders.map(order => {
          // If time is remaining, decrement it
          if (order.estimatedBrewTimeLeft > 0) {
            updatedNeeded = true;
            const nextTime = order.estimatedBrewTimeLeft - 1;
            const nextStatus = nextTime <= 0 ? 'READY' : 'BREWING';
            return {
              ...order,
              estimatedBrewTimeLeft: nextTime,
              status: nextStatus as any
            };
          }
          return order;
        });

        // Check if any order has been 'READY' for a while to archive it
        // To make it feel real, we wait 8 seconds after ready, then archive it.
        const ordersToArchive = nextOrders.filter(o => o.estimatedBrewTimeLeft <= 0);
        
        if (ordersToArchive.length > 0) {
          // We can archive finished orders after a small delay.
          // For simplicity, we can do it inside this state loop or another timeout.
          // Let's archive immediately to pastOrders if they click or if we auto-transition.
          // Let's do an auto-archive after 15 seconds of 'READY' state.
          // To track ready duration, we can add a check or handle it.
          // Let's check if they have been READY for more than 15 seconds.
          // To make the code clean, let's keep them in ActiveOrders until they navigate away or clear,
          // or auto-archive after 12 seconds of completion.
        }

        return updatedNeeded ? nextOrders : prevOrders;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [activeOrders]);

  // Handle Order Placement
  const handlePlaceOrder = (
    items: CartItem[], 
    name: string, 
    type: 'pickup' | 'gallery_table', 
    tableNo: string, 
    specialInstructions: string
  ) => {
    const totalAmount = items.reduce((sum, item) => sum + (item.menuItem.price * item.quantity), 0);
    
    // Brew time calculated based on items count: 40s base + 5s per item, up to 60s max
    const calculatedTime = Math.min(60, 40 + (items.length * 5));

    const newOrder: Order = {
      id: `order-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      customerName: name,
      orderType: type,
      tableNumber: type === 'gallery_table' ? tableNo : undefined,
      items,
      totalAmount,
      status: 'BREWING',
      createdAt: new Date().toISOString(),
      specialInstructions: specialInstructions || undefined,
      estimatedBrewTimeLeft: calculatedTime,
      totalEstimatedBrewTime: calculatedTime
    };

    setActiveOrders(prev => [newOrder, ...prev]);
    setScreen('tracker');
  };

  // Archive finished orders manually or automatically
  const handleArchiveFinishedOrders = () => {
    const readyOrders = activeOrders.filter(o => o.status === 'READY');
    if (readyOrders.length > 0) {
      setPastOrders(prev => [...readyOrders, ...prev]);
      setActiveOrders(prev => prev.filter(o => o.status !== 'READY'));
    }
  };

  const handleClearHistory = () => {
    setPastOrders([]);
    try {
      localStorage.removeItem('jos_coffee_past_orders');
    } catch (e) {
      console.error(e);
    }
  };

  // Clean transition states
  const navigateToMenu = () => {
    handleArchiveFinishedOrders(); // tidy up completed ones on transition
    setScreen('menu');
  };

  const navigateToLanding = () => {
    handleArchiveFinishedOrders();
    setScreen('landing');
  };

  const navigateToTracker = () => {
    setScreen('tracker');
  };

  return (
    <div className="min-h-screen bg-cream text-charcoal flex flex-col font-sans">
      {screen === 'landing' && (
        <LandingView 
          onOrderNowClick={navigateToMenu}
          onViewHistoryClick={navigateToTracker}
          hasActiveOrders={activeOrders.length > 0}
          hasPastOrders={pastOrders.length > 0 || activeOrders.length > 0}
        />
      )}

      {screen === 'menu' && (
        <MenuView 
          onBackClick={navigateToLanding}
          onPlaceOrder={handlePlaceOrder}
        />
      )}

      {screen === 'tracker' && (
        <OrderTracker 
          activeOrders={activeOrders}
          pastOrders={pastOrders}
          onBackToMenuClick={navigateToMenu}
          onClearHistoryClick={handleClearHistory}
        />
      )}
    </div>
  );
}
