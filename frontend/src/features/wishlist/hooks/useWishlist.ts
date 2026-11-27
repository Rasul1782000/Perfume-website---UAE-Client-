import { useCallback, useState } from 'react';
import { PerfumeItem } from '../../../shared/data/perfumes';

type ToastFn = (type: 'success' | 'info' | 'wishlist' | 'error', title: string, description?: string) => void;

export function useWishlist(addToast: ToastFn) {
  const [wishlistIds, setWishlistIds] = useState<string[]>([
    'aurore-doree',
    'ambre-royal',
    'santal-mystique',
  ]);

  const isWishlisted = useCallback((id: string) => wishlistIds.includes(id), [wishlistIds]);

  const toggleWishlist = useCallback((perfume: PerfumeItem) => {
    setWishlistIds((prev) => {
      const saved = prev.includes(perfume.id);
      if (saved) {
        addToast('info', 'Removed from Wishlist', `${perfume.name} removed from your saved list.`);
        return prev.filter((id) => id !== perfume.id);
      }
      addToast('wishlist', 'Saved to Wishlist', `${perfume.name} added to your private collection.`);
      return [...prev, perfume.id];
    });
  }, [addToast]);

  const removeFromWishlist = useCallback((id: string) => {
    setWishlistIds((prev) => prev.filter((i) => i !== id));
  }, []);

  return { wishlistIds, isWishlisted, toggleWishlist, removeFromWishlist };
}
