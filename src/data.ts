/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { MenuItem } from './types';

export const MENU_ITEMS: MenuItem[] = [
  {
    id: 'espresso-single-origin',
    name: 'Misty Origin Espresso',
    description: 'Double shot of single-origin beans grown at 1,200m altitude. Clean acidity, notes of sweet stone fruit, wild berries, and a chocolate finish.',
    price: 3.50,
    category: 'coffee',
    image: 'https://images.unsplash.com/photo-1510972527409-cef19031740a?auto=format&fit=crop&w=600&q=80',
    badge: 'Plateau Single-Origin',
    altitude: '1,200m',
    notes: 'Stone fruit & Chocolate'
  },
  {
    id: 'highland-cappuccino',
    name: 'Jos Highland Cappuccino',
    description: 'Rich espresso folded with perfectly steamed, silky-textured microfoam milk. Accented with a light dusting of freshly ground cocoa.',
    price: 4.50,
    category: 'coffee',
    image: 'https://images.unsplash.com/photo-1572442388796-11668a720689?auto=format&fit=crop&w=600&q=80',
    badge: 'Staff Favorite',
    altitude: '1,200m',
    notes: 'Rich & Velvety'
  },
  {
    id: 'plateau-cold-brew',
    name: 'Misty Cold Drip',
    description: 'Steeped for 18 hours in cold highland spring water. Exceptionally smooth body, zero bitterness, with natural honey sweetness.',
    price: 4.80,
    category: 'coffee',
    image: 'https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&w=600&q=80',
    badge: 'Slow Brewed',
    altitude: '1,200m',
    notes: 'Smooth, Honey-like'
  },
  {
    id: 'mountain-pour-over',
    name: 'Misty Mountain Pour-Over',
    description: 'Artisanal V60 precision pour-over using our highest grade light-roast beans. Reveals complex floral jasmine, tea-like clarity, and bright citrus.',
    price: 5.00,
    category: 'signature',
    image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=600&q=80',
    badge: 'Connoisseur’s Choice',
    altitude: '1,350m',
    notes: 'Jasmine & Bergamot'
  },
  {
    id: 'spiced-jos-latte',
    name: 'Jos Spiced Honey Latte',
    description: 'Our signature espresso with organic locally-harvested Plateau wildflower honey, double-steamed milk, and a delicate blend of warm highland cardamom and nutmeg.',
    price: 5.20,
    category: 'signature',
    image: 'https://images.unsplash.com/photo-1541167760496-1628856ab772?auto=format&fit=crop&w=600&q=80',
    badge: 'House Signature',
    altitude: '1,200m',
    notes: 'Plateau Honey & Spices'
  },
  {
    id: 'butter-croissant',
    name: 'Hand-Rolled Butter Croissant',
    description: 'Leavened French-style pastry laminated with rich, cultured butter. Baked fresh at 5:00 AM for maximum flakiness, crispy outer layers, and warm pillowy interior.',
    price: 3.80,
    category: 'bakery',
    image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=600&q=80',
    badge: 'Baked Fresh Daily'
  },
  {
    id: 'cardamom-bun',
    name: 'Swedish-Style Cardamom Twist',
    description: 'Enriched soft dough twisted with cardamom sugar and spiced butter, baked until perfectly caramelized. Infused with freshly crushed cardamom seeds.',
    price: 4.20,
    category: 'bakery',
    image: 'https://images.unsplash.com/photo-1608686207856-001b95cf60ca?auto=format&fit=crop&w=600&q=80',
    badge: 'Best Seller'
  },
  {
    id: 'honey-cake',
    name: 'Plateau Mountain Honey Cake',
    description: 'Moist multi-layered spiced cake crafted with wild highland organic honey, separated by layers of sweetened sour cream frosting and finished with toasted honeycomb crumbs.',
    price: 5.50,
    category: 'bakery',
    image: 'https://images.unsplash.com/photo-1588195538326-c5b1e9f80a1b?auto=format&fit=crop&w=600&q=80',
    badge: 'Specialty Pastry'
  }
];
