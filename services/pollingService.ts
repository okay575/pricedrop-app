import { supabase } from './supabase';
import { useWishlistStore } from '../store/useWishlistStore';

let pollingInterval: ReturnType<typeof setInterval> | null = null;

export function startPolling() {
  if (pollingInterval) return; // already running

  pollingInterval = setInterval(async () => {
    const { wishlist, checkPriceDrop } = useWishlistStore.getState();

    if (wishlist.length === 0) return;

    for (const product of wishlist) {
      // Fetch latest price from Supabase
      const { data } = await supabase
        .from('products')
        .select('current_price')
        .eq('id', product.id)
        .single();

      if (data) {
        const updatedProduct = { ...product, current_price: data.current_price };
        checkPriceDrop(updatedProduct);
      }
    }
  }, 60000); // check every 60 seconds
}

export function stopPolling() {
  if (pollingInterval) {
    clearInterval(pollingInterval);
    pollingInterval = null;
  }
}