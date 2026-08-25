import React from 'react';
import { Star, ShoppingCart, Heart, Eye, CheckCircle2, AlertCircle } from 'lucide-react';
import { Product } from '../types';
import { useStore } from '../context/StoreContext';
import { formatPrice } from '../data/translations';

interface ProductCardProps {
  product: Product;
  viewMode?: 'grid' | 'list';
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, viewMode = 'grid' }) => {
  const { 
    language, 
    currency, 
    t, 
    addToCart, 
    navigateToProduct, 
    isInWishlist, 
    toggleWishlist,
    selectedVehicle 
  } = useStore();

  const isLiked = isInWishlist(product.id);
  const isArabic = language === 'ar';
  const name = isArabic ? product.nameAr : product.nameEn;

  // Check vehicle compatibility
  const isCompatible = selectedVehicle ? product.compatibleVehicles.some(
    v => v.make.toLowerCase() === selectedVehicle.make.toLowerCase() &&
         (v.model.toLowerCase().includes(selectedVehicle.model.toLowerCase()) || selectedVehicle.model.toLowerCase().includes(v.model.toLowerCase()))
  ) : null;

  if (viewMode === 'list') {
    return (
      <div className="bg-white dark:bg-[#13161c] border border-slate-200/90 dark:border-zinc-800/90 hover:border-red-500/50 rounded-3xl p-4 sm:p-5 flex flex-col sm:flex-row items-center gap-5 transition-all shadow-sm hover:shadow-md dark:shadow-xl group text-start">
        {/* Product Image */}
        <div 
          onClick={() => navigateToProduct(product)}
          className="w-full sm:w-48 h-44 bg-slate-50 dark:bg-[#0c0e13] rounded-2xl overflow-hidden flex items-center justify-center p-3 cursor-pointer flex-shrink-0 relative group-hover:bg-slate-100 dark:group-hover:bg-[#090b0e] transition-colors"
        >
          <img
            src={product.images[0]}
            alt={name}
            loading="lazy"
            className="max-h-full max-w-full object-contain group-hover:scale-105 transition-transform duration-300"
          />
          {product.isDeal && (
            <span className="absolute top-2.5 start-2.5 bg-red-600 text-white text-[10px] font-black px-2.5 py-0.5 rounded-full shadow-md shadow-red-600/30">
              {product.discountPercentage ? `-${product.discountPercentage}%` : 'SALE'}
            </span>
          )}
        </div>

        {/* Info Column */}
        <div className="flex-1 space-y-2 text-start w-full">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-extrabold text-red-600 dark:text-red-400 uppercase tracking-wider">
              {product.brand}
            </span>
            <div className="text-xs text-slate-500 dark:text-zinc-500 font-mono">
              {product.partNumber}
            </div>
          </div>

          <h3 
            onClick={() => navigateToProduct(product)}
            className="text-base font-extrabold text-slate-900 dark:text-white hover:text-red-600 dark:hover:text-red-400 cursor-pointer transition-colors line-clamp-2"
          >
            {name}
          </h3>

          {/* Rating */}
          <div className="flex items-center gap-1.5 text-xs text-amber-500">
            <div className="flex items-center">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`w-3.5 h-3.5 ${
                    i < Math.floor(product.rating) 
                      ? 'fill-amber-400 text-amber-400' 
                      : 'text-slate-300 dark:text-zinc-700'
                  }`}
                />
              ))}
            </div>
            <span className="text-slate-500 dark:text-zinc-400 font-semibold">
              ({product.reviewsCount} {language === 'ar' ? 'تقييم' : 'reviews'})
            </span>
          </div>

          {/* Vehicle Match Banner */}
          {selectedVehicle && (
            <div className="pt-1">
              {isCompatible ? (
                <span className="inline-flex items-center gap-1.5 text-xs text-emerald-600 dark:text-emerald-400 font-bold bg-emerald-500/10 px-2.5 py-1 rounded-xl">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  {language === 'ar' ? 'متوافق 100% مع سيارتك المحددة' : 'Guaranteed exact fit for your car'}
                </span>
              ) : (
                <span className="inline-flex items-center gap-1.5 text-xs text-slate-600 dark:text-zinc-400 bg-slate-100 dark:bg-zinc-800/80 px-2.5 py-1 rounded-xl">
                  <AlertCircle className="w-3.5 h-3.5 text-amber-500" />
                  {language === 'ar' ? 'تأكد من رقم القطعة لسيارتك' : 'Universal / check fitment'}
                </span>
              )}
            </div>
          )}
        </div>

        {/* Price & Action */}
        <div className="flex sm:flex-col items-center sm:items-end justify-between w-full sm:w-auto gap-3 pt-3 sm:pt-0 border-t sm:border-t-0 border-slate-100 dark:border-zinc-800">
          <div className="text-start sm:text-end">
            <div className="text-lg font-black text-slate-900 dark:text-white">
              {formatPrice(product.priceUSD, currency, isArabic)}
            </div>
            {product.originalPriceUSD && (
              <div className="text-xs text-slate-400 dark:text-zinc-500 line-through">
                {formatPrice(product.originalPriceUSD, currency, isArabic)}
              </div>
            )}
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => toggleWishlist(product.id)}
              className={`p-2.5 rounded-2xl border transition-colors ${
                isLiked 
                  ? 'bg-red-500/10 border-red-500 text-red-500' 
                  : 'bg-slate-100 dark:bg-zinc-800 border-slate-200 dark:border-zinc-700 text-slate-600 dark:text-zinc-400 hover:text-slate-900 dark:hover:text-white'
              }`}
              title="Wishlist"
            >
              <Heart className={`w-4 h-4 ${isLiked ? 'fill-red-500' : ''}`} />
            </button>
            <button
              onClick={() => addToCart(product)}
              className="flex items-center gap-2 px-5 py-2.5 bg-red-600 hover:bg-red-700 active:scale-95 text-white text-xs font-black rounded-2xl transition-all shadow-md shadow-red-600/20"
            >
              <ShoppingCart className="w-4 h-4" />
              <span>{t.addToCart}</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Grid View (Default)
  return (
    <div className="bg-white dark:bg-[#13161c] border border-slate-200/90 dark:border-zinc-800/90 hover:border-red-500/50 rounded-3xl p-4 flex flex-col justify-between transition-all duration-200 hover:-translate-y-1 shadow-sm hover:shadow-md dark:shadow-xl group text-start">
      <div>
        {/* Card Header: Brand, Wishlist & Deal Badge */}
        <div className="flex items-center justify-between mb-2">
          <span className="text-[11px] font-black text-slate-600 dark:text-zinc-400 group-hover:text-red-600 dark:group-hover:text-red-400 transition-colors uppercase tracking-wider">
            {product.brand}
          </span>
          <button
            onClick={() => toggleWishlist(product.id)}
            className={`p-1.5 rounded-xl transition-colors ${
              isLiked 
                ? 'text-red-500' 
                : 'text-slate-400 dark:text-zinc-500 hover:text-slate-800 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-zinc-800'
            }`}
            title="Add to Wishlist"
          >
            <Heart className={`w-4 h-4 ${isLiked ? 'fill-red-500' : ''}`} />
          </button>
        </div>

        {/* Product Image Stage */}
        <div 
          onClick={() => navigateToProduct(product)}
          className="w-full h-44 bg-slate-50 dark:bg-[#0b0e13] rounded-2xl overflow-hidden flex items-center justify-center p-3 cursor-pointer relative group-hover:bg-slate-100 dark:group-hover:bg-[#07090e] transition-colors"
        >
          <img
            src={product.images[0]}
            alt={name}
            loading="lazy"
            className="max-h-full max-w-full object-contain transform group-hover:scale-108 transition-transform duration-300"
          />
          {product.isDeal && (
            <span className="absolute top-2.5 start-2.5 bg-red-600 text-white text-[10px] font-black px-2.5 py-0.5 rounded-full shadow-md shadow-red-600/30">
              {product.discountPercentage ? `-${product.discountPercentage}%` : 'HOT'}
            </span>
          )}

          {/* Quick View Button on Hover */}
          <div className="absolute inset-0 bg-slate-900/30 dark:bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity rounded-2xl">
            <span className="px-3 py-1.5 rounded-xl bg-white/95 dark:bg-zinc-900/95 text-slate-900 dark:text-white text-xs font-bold flex items-center gap-1.5 shadow-lg">
              <Eye className="w-3.5 h-3.5" />
              {language === 'ar' ? 'عرض التفاصيل' : 'Quick View'}
            </span>
          </div>
        </div>

        {/* Product Titles & Ratings */}
        <div className="mt-3 space-y-1 text-start">
          <h3 
            onClick={() => navigateToProduct(product)}
            className="text-xs sm:text-sm font-extrabold text-slate-900 dark:text-white hover:text-red-600 dark:hover:text-red-400 cursor-pointer transition-colors line-clamp-2 leading-snug"
            title={name}
          >
            {name}
          </h3>

          <div className="text-[10px] text-slate-400 dark:text-zinc-500 font-mono">
            {product.partNumber}
          </div>

          {/* Rating stars & review count */}
          <div className="flex items-center gap-1.5 text-xs text-amber-500 pt-0.5">
            <div className="flex items-center">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`w-3 h-3 ${
                    i < Math.floor(product.rating) 
                      ? 'fill-amber-400 text-amber-400' 
                      : 'text-slate-200 dark:text-zinc-700'
                  }`}
                />
              ))}
            </div>
            <span className="text-slate-500 dark:text-zinc-400 text-[10px] font-semibold">
              ({product.reviewsCount})
            </span>
          </div>

          {/* Vehicle Match Status */}
          {selectedVehicle && (
            <div className="pt-1">
              {isCompatible ? (
                <span className="inline-flex items-center gap-1 text-[10px] text-emerald-600 dark:text-emerald-400 font-bold bg-emerald-500/10 px-2 py-0.5 rounded-lg">
                  <CheckCircle2 className="w-3 h-3" />
                  {language === 'ar' ? 'متطابق مع سيارتك' : 'Exact Fit'}
                </span>
              ) : (
                <span className="inline-flex items-center gap-1 text-[10px] text-slate-600 dark:text-zinc-400 bg-slate-100 dark:bg-zinc-800/80 px-2 py-0.5 rounded-lg">
                  <AlertCircle className="w-3 h-3 text-amber-500" />
                  {language === 'ar' ? 'تأكد من التوافق' : 'Check Fit'}
                </span>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Bottom Row: Price & Add to Cart Button */}
      <div className="mt-3 pt-3 border-t border-slate-100 dark:border-zinc-800/80 flex items-center justify-between gap-2">
        <div className="text-start">
          <div className="text-sm sm:text-base font-black text-slate-900 dark:text-white tracking-tight">
            {formatPrice(product.priceUSD, currency, isArabic)}
          </div>
          {product.originalPriceUSD && (
            <div className="text-[10px] text-slate-400 dark:text-zinc-500 line-through font-medium">
              {formatPrice(product.originalPriceUSD, currency, isArabic)}
            </div>
          )}
        </div>

        {/* Red Add to Cart Button */}
        <button
          onClick={() => addToCart(product)}
          className="flex items-center justify-center gap-1.5 px-3 py-2 bg-red-600 hover:bg-red-700 active:scale-95 text-white text-xs font-black rounded-xl transition-all shadow-md shadow-red-600/20"
          title={t.addToCart}
        >
          <ShoppingCart className="w-3.5 h-3.5" />
          <span>{t.addToCart}</span>
        </button>
      </div>
    </div>
  );
};
