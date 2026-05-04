import { create } from 'zustand';
import { saveToWishlist, removeFromWishlistDb, getWishlistFromDb } from '../database/localDb';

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

import { CircularBuffer } from '../algorithms/circularBuffer';
import { detectPriceDrop } from '../algorithms/zScoreDetector';

interface WishlistState {
  wishlist: Product[];
  alerts: Alert[];
  priceBuffers: Record<string, CircularBuffer>;
  loadWishlist: () => void;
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

  loadWishlist: () => {
    const saved = getWishlistFromDb() as Product[];
    const buffers: Record<string, CircularBuffer> = {};
    saved.forEach(p => {
      const buf = new CircularBuffer(10);
      buf.push(p.current_price);
      buffers[p.id] = buf;
    });
    set({ wishlist: saved, priceBuffers: buffers });
  },

  addToWishlist: (product) => {
    const { wishlist, priceBuffers } = get();
    if (!wishlist.find(p => p.id === product.id)) {
      saveToWishlist(product);
      const buffer = new CircularBuffer(10);
      buffer.push(product.current_price);
      set({
        wishlist: [...wishlist, product],
        priceBuffers: { ...priceBuffers, [product.id]: buffer },
      });
    }
  },

  removeFromWishlist: (productId) => {
    removeFromWishlistDb(productId);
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

    buffer.push(product.current_price);
  },

  dismissAlert: (productId) => {
    set(state => ({
      alerts: state.alerts.filter(a => a.productId !== productId),
    }));
  },
}));