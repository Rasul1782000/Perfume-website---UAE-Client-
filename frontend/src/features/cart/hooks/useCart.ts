import { useCallback, useMemo, useState } from 'react';
import { PerfumeItem } from '../../../shared/data/perfumes';
import { CartItem } from '../components/SlideOutCart';

type ToastFn = (type: 'success' | 'info' | 'wishlist' | 'error', title: string, description?: string) => void;

const INITIAL_CART: CartItem[] = [
  {
    id: 'cart-init-oud',
    perfumeId: 'oud-imperial-royal',
    name: 'Oud Imp\u00e9rial Al-Malaki',
    volume: '50ml',
    price: 360,
    quantity: 1,
    image: '/src/assets/images/perfume_santal_flacon_1792865209822.jpg',
    engraving: 'S.M.',
    origin: 'Arabian Oud',
  },
  {
    id: 'cart-init-rose',
    perfumeId: 'rose-de-mai',
    name: 'Rose de Mai Imp\u00e9riale',
    volume: '50ml',
    price: 290,
    quantity: 1,
    image: '/src/assets/images/perfume_rose_noir_flacon_1792865210916.jpg',
    origin: 'French Atelier',
  },
];

export function useCart(addToast: ToastFn) {
  const [cartItems, setCartItems] = useState<CartItem[]>(INITIAL_CART);
  const [promoCode, setPromoCode] = useState('AURELIA15');
  const [promoApplied, setPromoApplied] = useState(true);
  const [selectedSamples, setSelectedSamples] = useState<string[]>([
    'sample-oud-cambodi',
    'sample-rose-grasse',
  ]);
  const [isGiftWrapped, setIsGiftWrapped] = useState(true);

  const cartCount = useMemo(() => cartItems.reduce((acc, i) => acc + i.quantity, 0), [cartItems]);
  const cartSubtotal = useMemo(() => cartItems.reduce((acc, i) => acc + i.price * i.quantity, 0), [cartItems]);
  const discountAmount = promoApplied ? Math.round(cartSubtotal * 0.15) : 0;
  const shippingFee = cartSubtotal >= 150 || cartItems.length === 0 ? 0 : 15;
  const cartTotal = Math.max(0, cartSubtotal - discountAmount + shippingFee);

  const addToCart = useCallback((
    perfume: PerfumeItem,
    volume: '30ml' | '50ml' | '100ml' = '50ml',
    engraving: string = '',
  ) => {
    const unitPrice = perfume.volumePrices[volume];
    setCartItems((prev) => {
      const existingIndex = prev.findIndex(
        (item) => item.perfumeId === perfume.id && item.volume === volume && item.engraving === engraving,
      );
      if (existingIndex > -1) {
        return prev.map((item, idx) => (idx === existingIndex ? { ...item, quantity: item.quantity + 1 } : item));
      }
      const newItem: CartItem = {
        id: `cart-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        perfumeId: perfume.id,
        name: perfume.name,
        volume,
        price: unitPrice,
        quantity: 1,
        image: perfume.image,
        engraving: engraving || undefined,
        origin: perfume.origin === 'Arabian Royal' ? 'Arabian Oud' : 'French Atelier',
      };
      return [newItem, ...prev];
    });

    addToast('success', `Added ${perfume.name} to Bag`, `${volume} flacon (${perfume.concentration}) reserved for checkout.`);
  }, [addToast]);

  const updateQuantity = useCallback((id: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) => {
          if (item.id !== id) return item;
          const newQty = item.quantity + delta;
          return newQty > 0 ? { ...item, quantity: newQty } : null;
        })
        .filter(Boolean) as CartItem[],
    );
  }, []);

  const removeItem = useCallback((id: string) => {
    setCartItems((prev) => {
      const item = prev.find((i) => i.id === id);
      if (item) addToast('info', 'Item Removed', `${item.name} (${item.volume}) was removed from your bag.`);
      return prev.filter((i) => i.id !== id);
    });
  }, [addToast]);

  const clearCart = useCallback(() => setCartItems([]), []);

  return {
    cartItems, setCartItems, cartCount, cartSubtotal, discountAmount, shippingFee, cartTotal,
    promoCode, setPromoCode, promoApplied, setPromoApplied,
    selectedSamples, setSelectedSamples, isGiftWrapped, setIsGiftWrapped,
    addToCart, updateQuantity, removeItem, clearCart,
  };
}
