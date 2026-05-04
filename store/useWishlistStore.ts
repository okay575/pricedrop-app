import { create } from 'zustand';
import { supabase } from '../services/supabase';
import { CircularBuffer } from '../algorithms/circularBuffer';
import { detectPriceDrop } from '../algorithms/zScoreDetector';

export interface Product {
  id: string;
  name: string;
  description: string;
  current_price: number;
  image_url: string;
  category: string;
}

export interface Alert {
  productId: string;
  productName: string;
  oldPrice: number;
  newPrice: number;
}

interface WishlistState {
  wishlist: Product[];
  alerts: Alert[];
  priceBuffers: Record<string, CircularBuffer>;
  addToWishlist: (product: Product) => void;
  removeFromWishlist: (productId: string) => void;
  isInWishlist: (productId: string) => boolean;
  checkPriceDrop: (product: Product) => void;
  dismissAlert: (productId: string) => void;
}

export const useWishlistStore = create<WishlistState>((set, get) => ({
  wishlist: [],
  alerts: [],
  priceBuffers: {},

  addToWishlist: (product) => {
    const { wishlist, priceBuffers } = get();
    if (!wishlist.find(p => p.id === product.id)) {
      // Create a circular buffer for this product
      const buffer = new CircularBuffer(10);
      buffer.push(product.current_price);
      set({
        wishlist: [...wishlist, product],
        priceBuffers: { ...priceBuffers, [product.id]: buffer },
      });
    }
  },

  removeFromWishlist: (productId) => {
    set(state => ({
      wishlist: state.wishlist.filter(p => p.id !== productId),
    }));
  },

  isInWishlist: (productId) => {
    return get().wishlist.some(p => p.id === productId);
  },

  checkPriceDrop: (product) => {
    const { priceBuffers, alerts } = get();
    const buffer = priceBuffers[product.id];
    if (!buffer) return;

    const prices = buffer.getAll();
    const hasDrop = detectPriceDrop(prices);

    if (hasDrop) {
      const oldPrice = prices[prices.length - 2];
      const newAlert: Alert = {
        productId: product.id,
        productName: product.name,
        oldPrice,
        newPrice: product.current_price,
      };
      set({ alerts: [...alerts, newAlert] });
    }

    // Push new price into buffer
    buffer.push(product.current_price);
  },

  dismissAlert: (productId) => {
    set(state => ({
      alerts: state.alerts.filter(a => a.productId !== productId),
    }));
  },
}));