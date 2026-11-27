import React, { useState } from 'react';
import { PERFUMES_LIST, PerfumeItem, ScentFamily, ScentOrigin } from './shared/data/perfumes';
import { QuizProfile } from './shared/utils/scentMatch';
import { useToast } from './shared/hooks/useToast';
import { useCart } from './features/cart/hooks/useCart';
import { useWishlist } from './features/wishlist/hooks/useWishlist';
import { Header } from './features/layout/components/Header';
import { HomeView } from './features/home/components/HomeView';
import { CatalogPLP } from './features/catalog/components/CatalogPLP';
import { ProductDetailPage } from './features/product/components/ProductDetailPage';
import { QuickViewModal } from './features/product/components/QuickViewModal';
import { SlideOutCart } from './features/cart/components/SlideOutCart';
import { FullCartPage } from './features/cart/components/FullCartPage';
import { CheckoutFlow, CompletedOrder } from './features/checkout/components/CheckoutFlow';
import { OrderSuccessView } from './features/checkout/components/OrderSuccessView';
import { UserAccountModal } from './features/account/components/UserAccountModal';
import { WishlistDrawer } from './features/wishlist/components/WishlistDrawer';
import { ScentFinderQuiz } from './features/quiz/components/ScentFinderQuiz';
import { ToastContainer } from './shared/components/ToastContainer';
import { ReferoFrame, DeviceModel, DeviceFinish } from './shared/components/ReferoFrame';
import { MobileBoutiqueApp } from './shared/components/MobileBoutiqueApp';

type ActiveView = 'home' | 'catalog' | 'pdp' | 'cart' | 'checkout' | 'order-success' | 'quiz' | 'mobile_frame';

export default function App() {
  const { toasts, addToast, dismissToast } = useToast();
  const cart = useCart(addToast);
  const wishlist = useWishlist(addToast);

  const [activeView, setActiveView] = useState<ActiveView>('home');
  const [activeNav, setActiveNav] = useState<string>('all');
  const [selectedPerfume, setSelectedPerfume] = useState<PerfumeItem | null>(PERFUMES_LIST[0]);
  const [quickViewPerfume, setQuickViewPerfume] = useState<PerfumeItem | null>(null);
  const [quizProfile, setQuizProfile] = useState<QuizProfile | null>({
    world: 'woody', aura: 'intimate', season: 'autumn', recommendedId: 'santal-mystique',
  });

  const [selectedOrigin, setSelectedOrigin] = useState<'All' | ScentOrigin>('All');
  const [selectedFamily, setSelectedFamily] = useState<'All' | ScentFamily>('All');
  const [selectedGender, setSelectedGender] = useState<'All' | 'Unisex' | 'Women' | 'Men'>('All');
  const [maxPrice, setMaxPrice] = useState<number>(500);
  const [minRating, setMinRating] = useState<number>(0);
  const [sortBy, setSortBy] = useState<'featured' | 'price_asc' | 'price_desc' | 'rating' | 'reviews'>('featured');
  const [inStockOnly, setInStockOnly] = useState<boolean>(false);

  const [isSlideCartOpen, setIsSlideCartOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [isAccountOpen, setIsAccountOpen] = useState(false);

  const [orderHistory, setOrderHistory] = useState<CompletedOrder[]>([{
    orderId: 'AUR-782419-FR', date: 'Oct 18, 2026',
    items: [{ id: 'prev-1', perfumeId: 'santal-mystique', name: 'Santal Mystique Extrait', volume: '50ml', price: 260, quantity: 1, image: '/src/assets/images/perfume_santal_flacon_1792865209822.jpg', engraving: 'G.L.' }],
    subtotal: 260, discount: 39, shippingFee: 0, total: 221,
    shippingAddress: { fullName: 'Lady Genevieve Laurent', email: 'genevieve.laurent@aureliaparfum.com', phone: '+33 6 42 19 88 00', addressLine1: '16 Rue de la Paix', addressLine2: 'Appartement 4B', city: 'Paris', country: 'France', postalCode: '75002' },
    deliveryOption: { id: 'standard', name: 'Complimentary Worldwide Courier', description: 'Climate-controlled insured shipping', estimatedTime: 'Delivered', price: 0 },
    paymentMethod: { type: 'card', last4: '7892', brand: 'Visa' },
    giftWrapped: true, selectedSamples: ['Cambodian Agarwood Raw Extrait', 'Centifolia Rose de Grasse'],
  }]);
  const [lastCompletedOrder, setLastCompletedOrder] = useState<CompletedOrder | null>(null);

  const [device, setDevice] = useState<DeviceModel>('iphone');
  const [finish, setFinish] = useState<DeviceFinish>('titanium');
  const [showFrame, setShowFrame] = useState(true);
  const [zoom, setZoom] = useState(0.92);

  const scrollTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  const handleAddToCart = (perfume: PerfumeItem, volume: '30ml' | '50ml' | '100ml' = '50ml', engraving = '') => {
    cart.addToCart(perfume, volume, engraving);
    setIsSlideCartOpen(true);
  };

  const handleAddBundleToCart = (items: { name: string; price: number; volume?: string }[]) => {
    items.forEach((item) => {
      const perf = PERFUMES_LIST.find((p) => item.name.includes(p.name)) || PERFUMES_LIST[0];
      cart.addToCart(perf, (item.volume as any) || '50ml');
    });
    addToast('success', 'Bespoke Pair Added to Bag', `${items.length} items added with VIP bundle privilege.`);
    setIsSlideCartOpen(true);
  };

  const handleNavigateCategory = (category: { origin?: ScentOrigin; family?: ScentFamily; isDeals?: boolean }) => {
    setSelectedOrigin(category.origin ?? 'All');
    setSelectedFamily(category.family ?? 'All');
    if (category.origin) setActiveNav(category.origin === 'French Atelier' ? 'french' : 'arabic');
    if (category.isDeals) { setActiveNav('deals'); setSortBy('price_asc'); } else { setActiveView('catalog'); }
    setActiveView('catalog');
    scrollTop();
  };

  const handleSelectPerfume = (perfume: PerfumeItem) => { setSelectedPerfume(perfume); setActiveView('pdp'); scrollTop(); };
  const handleResetFilters = () => { setSelectedOrigin('All'); setSelectedFamily('All'); setSelectedGender('All'); setMaxPrice(500); setMinRating(0); setSortBy('featured'); setInStockOnly(false); };
  const handleStartCheckout = () => { setIsSlideCartOpen(false); setActiveView('checkout'); scrollTop(); };
  const handleOrderCompleted = (order: CompletedOrder) => {
    setLastCompletedOrder(order); setOrderHistory((prev) => [order, ...prev]); cart.clearCart(); setActiveView('order-success');
    addToast('success', 'Order Confirmed!', `Order #${order.orderId} is being prepared in Grasse & Dubai.`); scrollTop();
  };

  const filteredPerfumes = PERFUMES_LIST.filter((p) => {
    const matchesOrigin = selectedOrigin === 'All' || p.origin === selectedOrigin;
    const matchesFamily = selectedFamily === 'All' || p.family === selectedFamily;
    const matchesGender = selectedGender === 'All' || p.gender === selectedGender || p.gender === 'Unisex';
    return matchesOrigin && matchesFamily && matchesGender && p.price <= maxPrice && p.rating >= minRating && (!inStockOnly || p.inStock);
  }).sort((a, b) => {
    if (sortBy === 'price_asc') return a.price - b.price;
    if (sortBy === 'price_desc') return b.price - a.price;
    if (sortBy === 'rating') return b.rating - a.rating;
    if (sortBy === 'reviews') return b.reviewsCount - a.reviewsCount;
    return 0;
  });

  const dealsPerfumes = PERFUMES_LIST.filter((p) => p.dealOfTheDay);
  const trendingPerfumes = PERFUMES_LIST.slice(0, 4);

  return (
    <div className="min-h-screen bg-white text-slate-800 flex flex-col font-body selection:bg-rose-200 selection:text-rose-900">
      <Header
        cartCount={cart.cartCount}
        cartSubtotal={cart.cartSubtotal}
        wishlistCount={wishlist.wishlistIds.length}
        onOpenCart={() => setIsSlideCartOpen(true)}
        onOpenWishlist={() => setIsWishlistOpen(true)}
        onOpenAccount={() => setIsAccountOpen(true)}
        onSelectPerfume={handleSelectPerfume}
        onNavigateCategory={handleNavigateCategory}
        onNavigateHome={() => { setActiveView('home'); setActiveNav('all'); scrollTop(); }}
        onOpenQuiz={() => { setActiveView('quiz'); scrollTop(); }}
        onOpenMobileFrame={() => { setActiveView('mobile_frame'); scrollTop(); }}
        activeNav={activeNav}
      />

      <div className="flex-1">
        {activeView === 'home' && (
          <HomeView
            perfumes={PERFUMES_LIST}
            deals={dealsPerfumes}
            trending={trendingPerfumes}
            isWishlisted={wishlist.isWishlisted}
            onSelectPerfume={handleSelectPerfume}
            onAddToCart={(p, v) => handleAddToCart(p, v || '50ml')}
            onToggleWishlist={wishlist.toggleWishlist}
            onQuickView={setQuickViewPerfume}
            onExploreCatalog={() => { setActiveView('catalog'); setSelectedOrigin('All'); setActiveNav('all'); }}
            onExploreFrench={() => handleNavigateCategory({ origin: 'French Atelier' })}
            onExploreArabic={() => handleNavigateCategory({ origin: 'Arabian Royal' })}
            onOpenQuiz={() => setActiveView('quiz')}
            onNavigateCategory={handleNavigateCategory}
            onCopyPromo={(code) => { cart.setPromoCode(code); cart.setPromoApplied(true); addToast('success', 'VIP Promo Applied', `Code ${code} activated for 15% discount`); }}
          />
        )}

        {activeView === 'catalog' && (
          <CatalogPLP
            perfumes={filteredPerfumes}
            selectedOrigin={selectedOrigin} setSelectedOrigin={setSelectedOrigin}
            selectedFamily={selectedFamily} setSelectedFamily={setSelectedFamily}
            selectedGender={selectedGender} setSelectedGender={setSelectedGender}
            maxPrice={maxPrice} setMaxPrice={setMaxPrice}
            minRating={minRating} setMinRating={setMinRating}
            sortBy={sortBy} setSortBy={setSortBy}
            inStockOnly={inStockOnly} setInStockOnly={setInStockOnly}
            onResetFilters={handleResetFilters}
            onSelectPerfume={handleSelectPerfume}
            onQuickView={setQuickViewPerfume}
            onAddToCart={(p, vol) => handleAddToCart(p, vol || '50ml')}
            onToggleWishlist={wishlist.toggleWishlist}
            isWishlisted={wishlist.isWishlisted}
          />
        )}

        {activeView === 'pdp' && selectedPerfume && (
          <ProductDetailPage
            perfume={selectedPerfume}
            onBack={() => setActiveView('catalog')}
            onAddToCart={handleAddToCart}
            onAddBundleToCart={handleAddBundleToCart}
            onToggleWishlist={wishlist.toggleWishlist}
            isWishlisted={wishlist.isWishlisted(selectedPerfume.id)}
          />
        )}

        {activeView === 'cart' && (
          <FullCartPage
            items={cart.cartItems}
            onUpdateQuantity={cart.updateQuantity}
            onRemoveItem={cart.removeItem}
            onProceedToCheckout={handleStartCheckout}
            onContinueShopping={() => setActiveView('catalog')}
            promoCode={cart.promoCode} setPromoCode={cart.setPromoCode}
            promoApplied={cart.promoApplied} setPromoApplied={cart.setPromoApplied}
            selectedSamples={cart.selectedSamples} setSelectedSamples={cart.setSelectedSamples}
            isGiftWrapped={cart.isGiftWrapped} setIsGiftWrapped={cart.setIsGiftWrapped}
            subtotal={cart.cartSubtotal} discount={cart.discountAmount} shipping={cart.shippingFee} total={cart.cartTotal}
            onAddToCart={(p, v) => handleAddToCart(p, v || '50ml')}
          />
        )}

        {activeView === 'checkout' && (
          <CheckoutFlow
            items={cart.cartItems}
            subtotal={cart.cartSubtotal}
            discount={cart.discountAmount}
            promoCode={cart.promoCode}
            selectedSamples={cart.selectedSamples}
            isGiftWrapped={cart.isGiftWrapped}
            onBackToCart={() => setActiveView('cart')}
            onOrderCompleted={handleOrderCompleted}
          />
        )}

        {activeView === 'order-success' && lastCompletedOrder && (
          <OrderSuccessView
            order={lastCompletedOrder}
            onContinueShopping={() => setActiveView('catalog')}
            onViewAccount={() => setIsAccountOpen(true)}
          />
        )}

        {activeView === 'quiz' && (
          <div className="max-w-4xl mx-auto px-4 py-12">
            <button onClick={() => setActiveView('home')} className="mb-6 text-xs font-body font-semibold uppercase tracking-wider text-rose-700 hover:text-pink-600 flex items-center gap-1.5 transition-colors">
              &larr; Return to Boutique
            </button>
            <ScentFinderQuiz
              onSelectPerfume={handleSelectPerfume}
              onAddToCart={(p) => handleAddToCart(p, '50ml')}
              onQuizComplete={(profile) => { setQuizProfile(profile); addToast('success', 'Olfactory Signature Saved', `${profile.world} \u2022 ${profile.aura}`); }}
              onResetQuiz={() => setQuizProfile(null)}
            />
          </div>
        )}

        {activeView === 'mobile_frame' && (
          <div className="flex flex-col bg-gradient-to-b from-[#fffbfc] to-rose-50/40 min-h-[calc(100vh-120px)]">
            <div className="px-6 py-3 bg-white border-b border-pink-100 flex flex-wrap items-center justify-between gap-4 text-xs shadow-xs">
              <div className="flex items-center gap-3">
                <span className="text-[11px] font-mono uppercase text-slate-500 tracking-wider">Mobile Device Simulator:</span>
                <div className="flex items-center gap-1 p-0.5 bg-rose-50 rounded-xl border border-pink-200">
                  <button onClick={() => { setDevice('iphone'); setShowFrame(true); }} className={`px-3 py-1 rounded-lg text-[11px] font-medium transition-all ${device === 'iphone' && showFrame ? 'bg-gradient-to-r from-rose-500 to-pink-500 text-white shadow-xs font-semibold' : 'text-slate-600 hover:text-rose-700'}`}>iPhone 16 Pro</button>
                  <button onClick={() => { setDevice('pixel'); setShowFrame(true); }} className={`px-3 py-1 rounded-lg text-[11px] font-medium transition-all ${device === 'pixel' && showFrame ? 'bg-gradient-to-r from-rose-500 to-pink-500 text-white shadow-xs font-semibold' : 'text-slate-600 hover:text-rose-700'}`}>Pixel 9</button>
                  <button onClick={() => { setDevice('desktop'); setShowFrame(false); }} className={`px-3 py-1 rounded-lg text-[11px] font-medium transition-all ${!showFrame ? 'bg-gradient-to-r from-rose-500 to-pink-500 text-white shadow-xs font-semibold' : 'text-slate-600 hover:text-rose-700'}`}>Full Canvas</button>
                </div>
              </div>
              <button onClick={() => setActiveView('home')} className="text-xs font-semibold text-rose-700 hover:text-pink-600 uppercase tracking-wider">&larr; Return to Web Store</button>
            </div>
            <div className="flex-1 flex items-center justify-center p-4">
              <ReferoFrame device={device} onDeviceChange={setDevice} finish={finish} onFinishChange={setFinish} showFrame={showFrame} onToggleFrame={() => setShowFrame(!showFrame)} zoom={zoom} onZoomChange={setZoom}>
                <MobileBoutiqueApp onSelectPerfume={handleSelectPerfume} onAddToCart={(p) => handleAddToCart(p, '50ml')} cartCount={cart.cartCount} onOpenCart={() => setIsSlideCartOpen(true)} quizProfile={quizProfile} onUpdateQuizProfile={setQuizProfile} />
              </ReferoFrame>
            </div>
          </div>
        )}
      </div>

      <SlideOutCart
        isOpen={isSlideCartOpen} onClose={() => setIsSlideCartOpen(false)}
        items={cart.cartItems} onUpdateQuantity={cart.updateQuantity} onRemoveItem={cart.removeItem}
        onCheckout={handleStartCheckout}
        onViewFullCart={() => { setIsSlideCartOpen(false); setActiveView('cart'); scrollTop(); }}
        promoCode={cart.promoCode} setPromoCode={cart.setPromoCode}
        promoApplied={cart.promoApplied} setPromoApplied={cart.setPromoApplied}
        selectedSamples={cart.selectedSamples} setSelectedSamples={cart.setSelectedSamples}
        isGiftWrapped={cart.isGiftWrapped} setIsGiftWrapped={cart.setIsGiftWrapped}
        subtotal={cart.cartSubtotal} discount={cart.discountAmount} shipping={cart.shippingFee} total={cart.cartTotal}
      />

      <WishlistDrawer
        isOpen={isWishlistOpen} onClose={() => setIsWishlistOpen(false)}
        wishlistIds={wishlist.wishlistIds} onRemoveFromWishlist={wishlist.removeFromWishlist}
        onAddToCart={(p, v) => handleAddToCart(p, v || '50ml')} onSelectPerfume={handleSelectPerfume}
      />

      <UserAccountModal
        isOpen={isAccountOpen} onClose={() => setIsAccountOpen(false)}
        orderHistory={orderHistory} wishlistIds={wishlist.wishlistIds}
        onSelectPerfume={handleSelectPerfume} onAddToCart={(p) => handleAddToCart(p, '50ml')}
      />

      <QuickViewModal
        perfume={quickViewPerfume}
        onClose={() => setQuickViewPerfume(null)}
        onAddToCart={(p, v) => handleAddToCart(p, v)}
        onViewFullPDP={(p) => { setQuickViewPerfume(null); handleSelectPerfume(p); }}
      />

      <ToastContainer toasts={toasts} onDismiss={dismissToast} />

      <footer className="border-t border-pink-100 bg-white text-slate-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="space-y-3">
              <span className="text-3xl font-brand font-semibold text-rose-800 tracking-[0.2em]">AURELIA</span>
              <p className="text-xs text-slate-600 font-body leading-relaxed">Maison de Haute Parfumerie &amp; Royal Arabian Oud Extraits. Bottled under the Palais-Royal colonnade, Paris, and Qasr Al-Aroma, Dubai.</p>
              <div className="flex items-center gap-3 text-xs font-mono text-rose-600 font-semibold pt-1"><span>Paris</span><span>&bull;</span><span>Grasse</span><span>&bull;</span><span>Dubai</span><span>&bull;</span><span>Muscat</span></div>
            </div>
            <div className="space-y-2.5">
              <h4 className="text-sm font-heading font-bold text-rose-800 uppercase tracking-wider">French Haute Parfumerie</h4>
              <ul className="text-xs space-y-1.5 text-slate-600 font-body">
                <li><button onClick={() => handleNavigateCategory({ origin: 'French Atelier' })} className="hover:text-rose-700">Rose de Mai Imp&eacute;riale</button></li>
                <li><button onClick={() => handleNavigateCategory({ origin: 'French Atelier' })} className="hover:text-rose-700">Aurore Dor&eacute;e Extrait</button></li>
                <li><button onClick={() => handleNavigateCategory({ origin: 'French Atelier' })} className="hover:text-rose-700">Santal Mystique Grasse</button></li>
                <li><button onClick={() => handleNavigateCategory({ origin: 'French Atelier' })} className="hover:text-rose-700">Neroli Blanc de Riviera</button></li>
              </ul>
            </div>
            <div className="space-y-2.5">
              <h4 className="text-sm font-heading font-bold text-rose-800 uppercase tracking-wider">Royal Arabian Oud &amp; Attar</h4>
              <ul className="text-xs space-y-1.5 text-slate-600 font-body">
                <li><button onClick={() => handleNavigateCategory({ origin: 'Arabian Royal' })} className="hover:text-rose-700">Oud Imp&eacute;rial Al-Malaki</button></li>
                <li><button onClick={() => handleNavigateCategory({ origin: 'Arabian Royal' })} className="hover:text-rose-700">Ambre Royal Al-Andalus</button></li>
                <li><button onClick={() => handleNavigateCategory({ origin: 'Arabian Royal' })} className="hover:text-rose-700">Taif Rose Distillations</button></li>
                <li><button onClick={() => handleNavigateCategory({ origin: 'Arabian Royal' })} className="hover:text-rose-700">Hojari Frankincense Extraits</button></li>
              </ul>
            </div>
            <div className="space-y-2.5">
              <h4 className="text-sm font-heading font-bold text-rose-800 uppercase tracking-wider">Boutique Services</h4>
              <ul className="text-xs space-y-1.5 text-slate-600 font-body">
                <li><button onClick={() => setIsAccountOpen(true)} className="hover:text-rose-700">VIP Cercle d&apos;Or Tier</button></li>
                <li><button onClick={() => setIsSlideCartOpen(true)} className="hover:text-rose-700">Complimentary 2ml Testing Vials</button></li>
                <li><button onClick={() => setActiveView('quiz')} className="hover:text-rose-700">Bespoke Olfactory Quiz</button></li>
                <li><span className="text-slate-500">Concierge: contact@aureliaparfum.com</span></li>
              </ul>
            </div>
          </div>
          <div className="pt-8 border-t border-pink-100 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500 font-body">
            <p>&copy; 2026 AURELIA Parfumerie Internationale. All rights reserved.</p>
            <div className="flex items-center gap-6 font-mono text-[11px]"><span>Complimentary Worldwide Courier</span><span>&bull;</span><span>100% Authentic Botanical Extracts</span><span>&bull;</span><span>Complimentary Flacon Engraving</span></div>
          </div>
        </div>
      </footer>
    </div>
  );
}
