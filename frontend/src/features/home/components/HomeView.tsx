import React from 'react';
import { ArrowRight, Eye, Heart, ShoppingBag, Sparkles } from 'lucide-react';
import { PerfumeItem, ScentFamily, ScentOrigin } from '../../../shared/data/perfumes';
import { HeroBanner } from './HeroBanner';
import { FragranceFamiliesGrid } from './FragranceFamiliesGrid';
import { DealsCountdown } from './DealsCountdown';
import { ReviewsCarousel } from './ReviewsCarousel';
import { ScrollingPrivilegesMarquee } from './ScrollingPrivilegesMarquee';
import { VisualCatalogGallery } from './VisualCatalogGallery';

interface HomeViewProps {
  perfumes: PerfumeItem[];
  deals: PerfumeItem[];
  trending: PerfumeItem[];
  isWishlisted: (id: string) => boolean;
  onSelectPerfume: (p: PerfumeItem) => void;
  onAddToCart: (p: PerfumeItem, volume?: '30ml' | '50ml' | '100ml') => void;
  onToggleWishlist: (p: PerfumeItem) => void;
  onQuickView: (p: PerfumeItem) => void;
  onExploreCatalog: () => void;
  onExploreFrench: () => void;
  onExploreArabic: () => void;
  onOpenQuiz: () => void;
  onNavigateCategory: (category: { origin?: ScentOrigin; family?: ScentFamily; isDeals?: boolean }) => void;
  onCopyPromo: (code: string) => void;
}

export const HomeView: React.FC<HomeViewProps> = ({
  perfumes, deals, trending, isWishlisted, onSelectPerfume, onAddToCart, onToggleWishlist,
  onQuickView, onExploreCatalog, onExploreFrench, onExploreArabic, onOpenQuiz, onNavigateCategory, onCopyPromo,
}) => (
  <main className="space-y-4">
    <HeroBanner
      onExploreCollection={onExploreCatalog}
      onExploreFrench={onExploreFrench}
      onExploreArabic={onExploreArabic}
      onOpenQuiz={onOpenQuiz}
      onSelectPerfume={onSelectPerfume}
      featuredPerfumes={perfumes}
    />

    <FragranceFamiliesGrid onSelectFilter={({ origin, family }) => onNavigateCategory({ origin, family })} />

    <DealsCountdown
      deals={deals}
      onSelectPerfume={onSelectPerfume}
      onAddToCart={(perfume) => onAddToCart(perfume, '50ml')}
      onToggleWishlist={onToggleWishlist}
      isWishlisted={isWishlisted}
    />

    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-pink-100 pb-4">
        <div>
          <div className="flex items-center gap-1.5 text-xs font-mono uppercase tracking-widest text-rose-600 font-semibold mb-1">
            <Sparkles className="w-4 h-4 text-rose-500" />
            <span>Curated Palaces of Scent</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-heading text-rose-800">
            Trending French &amp; Arabian Extraits
          </h2>
        </div>
        <button
          onClick={onExploreCatalog}
          className="text-xs font-body uppercase font-bold text-rose-700 hover:text-pink-600 flex items-center gap-1.5 transition-colors self-start sm:self-auto"
        >
          <span>Explore Complete Catalog ({perfumes.length})</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {trending.map((perfume) => (
          <div key={perfume.id} className="bg-white border border-pink-200 rounded-3xl overflow-hidden shadow-sm hover:shadow-xl hover:border-rose-400 transition-all flex flex-col justify-between group">
            <div onClick={() => onSelectPerfume(perfume)} className="relative aspect-4/3 bg-gradient-to-b from-[#fff5f8] to-pink-50/30 overflow-hidden cursor-pointer">
              <img src={perfume.image} alt={perfume.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              {perfume.badge && (
                <span className="absolute top-3 left-3 text-[10px] font-mono uppercase tracking-wider bg-white/95 text-rose-700 px-2.5 py-0.5 rounded-full border border-pink-200 font-bold shadow-xs">{perfume.badge}</span>
              )}
              <button
                onClick={(e) => { e.stopPropagation(); onToggleWishlist(perfume); }}
                className="absolute top-3 right-3 p-2 rounded-full bg-white/90 hover:bg-white text-slate-400 hover:text-rose-600 border border-pink-200 transition-all shadow-xs"
              >
                <Heart className={`w-3.5 h-3.5 ${isWishlisted(perfume.id) ? 'fill-rose-600 text-rose-600' : 'text-slate-400'}`} />
              </button>
            </div>
            <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
              <div>
                <div className="flex items-center gap-2 text-[10px] font-mono text-slate-500">
                  <span className="text-rose-600 font-semibold">{perfume.origin === 'Arabian Royal' ? 'Arabian Oud' : 'French Atelier'}</span>
                  <span>&bull;</span>
                  <span>{perfume.concentrationPct}% Pure Oil</span>
                </div>
                <h3 onClick={() => onSelectPerfume(perfume)} className="font-heading text-2xl text-rose-800 hover:text-pink-600 transition-colors cursor-pointer mt-1">{perfume.name}</h3>
                <p className="text-xs text-slate-600 font-body line-clamp-2 mt-1">{perfume.subtitle}</p>
              </div>
              <div className="pt-3 border-t border-pink-100 flex items-center justify-between">
                <div>
                  <span className="font-heading text-2xl font-bold text-rose-800 tabular-nums">${perfume.price}</span>
                  <span className="text-[10px] text-slate-400 font-mono ml-1">/ 50ml</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <button onClick={() => onQuickView(perfume)} className="p-2 rounded-xl border border-pink-200 bg-white hover:bg-rose-50 text-slate-600 hover:text-rose-700 transition-colors" title="Quick View">
                    <Eye className="w-3.5 h-3.5" />
                  </button>
                  <button onClick={() => onAddToCart(perfume, '50ml')} className="px-3 py-2 bg-gradient-to-r from-rose-500 via-pink-500 to-rose-400 hover:from-rose-600 hover:to-pink-600 text-white rounded-xl text-xs font-body font-bold uppercase tracking-wider transition-all shadow-md shadow-rose-200 active:scale-95 flex items-center gap-1">
                    <ShoppingBag className="w-3 h-3" />
                    <span>Add</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>

    <ScrollingPrivilegesMarquee onCopyPromo={onCopyPromo} />
    <VisualCatalogGallery onSelectPerfume={onSelectPerfume} onExploreCatalog={onExploreCatalog} />
    <ReviewsCarousel />

    <section className="bg-gradient-to-b from-[#fffbfc] via-rose-50/20 to-white border-t border-pink-100 py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-12">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="text-xs font-mono uppercase tracking-widest text-rose-600 font-bold">Dual Heritage &bull; Palais-Royal &amp; Dubai</span>
          <h2 className="text-4xl md:text-5xl font-heading text-rose-800">Two Continents, One Uncompromising Standard</h2>
          <p className="text-xs md:text-sm text-slate-600 font-body leading-relaxed">
            AURELIA unites the delicate centuries-old maceration of Grasse floristry with the majestic, smokey depth of Arabian wild agarwoods.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { n: '01', t: 'Grasse Botanical Terroir', d: 'Centifolia May roses and white jasmines are plucked by hand before dawn, yielding the highest floral oil purity in the Mediterranean basin.' },
            { n: '02', t: '18-Year Cured Cambodian Oud', d: 'Sustainably harvested aged heartwood distilled in copper alembics, delivering an intoxicating balsamic sillage revered in the royal majlis.' },
            { n: '03', t: '2 Free Testing Vials Included', d: 'Every order includes matching 2ml discovery vials. Spray on your skin first; if the harmony is not sublime, return the unopened full flacon.' },
          ].map((c) => (
            <div key={c.n} className="p-8 bg-white rounded-3xl border border-pink-200 shadow-sm space-y-3 text-center hover:border-rose-300 transition-colors">
              <div className="w-14 h-14 rounded-2xl bg-rose-50 border border-pink-200 mx-auto flex items-center justify-center text-rose-600 font-heading text-3xl font-bold">{c.n}</div>
              <h3 className="font-heading text-2xl text-rose-800">{c.t}</h3>
              <p className="text-xs text-slate-600 font-body leading-relaxed">{c.d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  </main>
);
