/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: 'coffee' | 'bakery' | 'signature';
  image: string;
  badge?: string;
  altitude?: string;
  notes?: string;
}

export interface CoffeeOptions {
  milk: 'none' | 'whole' | 'oat' | 'almond';
  grind: 'espresso' | 'filter' | 'whole-bean';
  sweetness: 'none' | 'low' | 'standard' | 'sweet';
}

export interface BakeryOptions {
  warmed: boolean;
  extraButter: boolean;
}

export interface CartItem {
  id: string; // Unique instance ID in the cart
  menuItem: MenuItem;
  quantity: number;
  coffeeOptions?: CoffeeOptions;
  bakeryOptions?: BakeryOptions;
  notes?: string;
}

export type OrderStatus = 'PENDING' | 'BREWING' | 'READY' | 'COMPLETED';

export interface Order {
  id: string;
  customerName: string;
  orderType: 'pickup' | 'gallery_table';
  tableNumber?: string;
  items: CartItem[];
  totalAmount: number;
  status: OrderStatus;
  createdAt: string;
  specialInstructions?: string;
  estimatedBrewTimeLeft: number; // in seconds
  totalEstimatedBrewTime: number; // in seconds
}
