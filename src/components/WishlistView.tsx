import React from 'react';
import { Heart, ShoppingBag, ArrowLeft, ArrowRight } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { PRODUCTS } from '../data/products';
import { ProductCard } from './ProductCard';

export const WishlistView: React.FC = () => {
  const { wishlist, setActiveView, language, t } = useStore();
  const isRtl = language === 'ar';

  const wishlistProducts = PRODUCTS.filter(p => wishlist.includes(p.id));

  if (wishlistProducts.length === 0) {
    return (
      <div className="bg-white dark:bg-[#13161c] border border-slate-200/90 dark:border-zinc-800/90 rounded-3xl p-12 text-center max-w-2xl mx-auto space-y-6 shadow-sm dark:shadow-2xl">
        <div className="w-20 h-20 rounded-3xl bg-red-500/10 border border-red-500/20 text-red-600 dark:text-red-500 flex items-center justify-center mx-auto shadow-md">
          <Heart className="w-10 h-10" />
        </div>
        <div className="space-y-2">
          <h2 className="text-2xl font-black text-slate-900 dark:text-white">
            {t.wishlistEmpty}
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-zinc-400 font-medium">
            {language === 'ar' 
              ? 'احفظ قطع الغيار المفضلة لديك هنا للرجوع إليها وشرائها لاحقاً.' 
              : 'Save your favorite auto parts here to compare and purchase whenever you are ready.'}
          </p>
        </div>
        <button
          onClick={() => setActiveView('shop')}
          className="px-8 py-3.5 bg-red-600 hover:bg-red-700 text-white font-black text-xs rounded-2xl shadow-xl shadow-red-600/30 transition-all inline-flex items-center gap-2"
        >
          <span>{t.exploreParts}</span>
          {isRtl ? <ArrowLeft className="w-4 h-4" /> : <ArrowRight className="w-4 h-4" />}
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6 text-start">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-black text-slate-900 dark:text-white tracking-tight">
            {t.wishlist}
          </h1>
          <p className="text-xs text-slate-500 dark:text-zinc-400 mt-1 font-bold">
            {wishlistProducts.length} {t.productsCount} {language === 'ar' ? 'محفوظة في قائمتك' : 'saved items'}
          </p>
        </div>

        <button
          onClick={() => setActiveView('shop')}
          className="text-xs font-black text-red-600 dark:text-red-400 hover:underline"
        >
          {t.viewAllParts}
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4">
        {wishlistProducts.map(product => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
};
