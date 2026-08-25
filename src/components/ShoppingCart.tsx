import React, { useState } from 'react';
import { 
  Trash2, 
  ArrowRight, 
  ArrowLeft, 
  ShoppingBag, 
  Tag, 
  ShieldCheck, 
  Check, 
  ChevronRight,
  ChevronLeft
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatPrice } from '../data/translations';

export const ShoppingCart: React.FC = () => {
  const { 
    language, 
    currency, 
    t, 
    cart, 
    updateCartQuantity, 
    removeFromCart, 
    cartSubtotalUSD, 
    cartTotalCount, 
    setActiveView,
    discountCode,
    discountPercentage,
    applyDiscountCode
  } = useStore();

  const [inputCode, setInputCode] = useState('');
  const isRtl = language === 'ar';
  const isArabic = language === 'ar';

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputCode) return;
    applyDiscountCode(inputCode);
  };

  if (cart.length === 0) {
    return (
      <div className="bg-white dark:bg-[#13161c] border border-slate-200/90 dark:border-zinc-800/90 rounded-3xl p-12 text-center max-w-2xl mx-auto space-y-6 shadow-sm dark:shadow-2xl">
        <div className="w-20 h-20 rounded-full bg-slate-100 dark:bg-zinc-800/80 border border-slate-200 dark:border-zinc-700 flex items-center justify-center mx-auto text-slate-400 dark:text-zinc-500">
          <ShoppingBag className="w-10 h-10" />
        </div>
        <div className="space-y-2">
          <h2 className="text-2xl font-black text-slate-900 dark:text-white">
            {t.cartEmpty}
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-zinc-400 font-medium">
            {t.cartEmptySubtitle}
          </p>
        </div>
        <button
          onClick={() => setActiveView('shop')}
          className="px-8 py-3.5 bg-red-600 hover:bg-red-700 text-white font-black text-xs rounded-2xl shadow-xl shadow-red-600/30 transition-all inline-flex items-center gap-2"
        >
          <span>{t.startShoppingNow}</span>
          {isRtl ? <ArrowLeft className="w-4 h-4" /> : <ArrowRight className="w-4 h-4" />}
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-8 text-start">
      {/* Title with item count */}
      <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight">
        {t.shoppingCart} ({cartTotalCount} {t.itemsCount})
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Cart Items List */}
        <div className="lg:col-span-8 space-y-4">
          {cart.map(({ product, quantity }) => {
            const itemSubtotal = product.priceUSD * quantity;
            const name = isArabic ? product.nameAr : product.nameEn;

            return (
              <div 
                key={product.id}
                className="bg-white dark:bg-[#13161c] border border-slate-200/90 dark:border-zinc-800/90 rounded-3xl p-4 sm:p-5 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-sm hover:border-slate-300 dark:hover:border-zinc-700 transition-colors"
              >
                {/* Image + Info */}
                <div className="flex items-center gap-4 w-full sm:w-auto">
                  <div className="w-20 h-20 rounded-2xl bg-slate-50 dark:bg-[#12141a] p-2 flex items-center justify-center flex-shrink-0 border border-slate-200 dark:border-zinc-800">
                    <img 
                      src={product.images[0]} 
                      alt={name} 
                      className="max-h-full max-w-full object-contain"
                    />
                  </div>
                  <div className="space-y-1">
                    <h3 className="text-sm sm:text-base font-black text-slate-900 dark:text-white leading-snug line-clamp-1">
                      {name}
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-zinc-400 font-mono">
                      {t.partNumber} {product.partNumber}
                    </p>
                    <div className="text-xs text-red-600 dark:text-red-400 font-bold sm:hidden">
                      {formatPrice(product.priceUSD, currency, isArabic)}
                    </div>
                  </div>
                </div>

                {/* Right controls */}
                <div className="flex items-center justify-between sm:justify-end gap-5 w-full sm:w-auto border-t sm:border-t-0 border-slate-100 dark:border-zinc-800 pt-3 sm:pt-0">
                  {/* Stepper */}
                  <div className="flex items-center bg-slate-50 dark:bg-[#12141a] border border-slate-200 dark:border-zinc-700 rounded-2xl px-2.5 py-1 shadow-xs">
                    <button
                      onClick={() => updateCartQuantity(product.id, quantity - 1)}
                      className="text-sm font-bold text-slate-400 hover:text-slate-900 dark:text-zinc-400 dark:hover:text-white px-2 py-0.5"
                    >
                      -
                    </button>
                    <span className="text-xs font-black text-slate-900 dark:text-white font-mono px-2">
                      {quantity}
                    </span>
                    <button
                      onClick={() => updateCartQuantity(product.id, quantity + 1)}
                      className="text-sm font-bold text-slate-400 hover:text-slate-900 dark:text-zinc-400 dark:hover:text-white px-2 py-0.5"
                    >
                      +
                    </button>
                  </div>

                  {/* Price */}
                  <div className="hidden sm:block text-start sm:text-end min-w-[70px]">
                    <div className="text-[11px] text-slate-400 dark:text-zinc-500 font-bold">{language === 'ar' ? 'السعر' : 'Price'}</div>
                    <div className="text-xs font-bold text-slate-700 dark:text-zinc-300">
                      {formatPrice(product.priceUSD, currency, isArabic)}
                    </div>
                  </div>

                  {/* Subtotal */}
                  <div className="text-start sm:text-end min-w-[80px]">
                    <div className="text-[11px] text-slate-400 dark:text-zinc-500 font-bold">{t.subtotal}</div>
                    <div className="text-sm font-black text-slate-900 dark:text-white">
                      {formatPrice(itemSubtotal, currency, isArabic)}
                    </div>
                  </div>

                  {/* Delete Trash Button */}
                  <button
                    onClick={() => removeFromCart(product.id)}
                    className="p-2 rounded-xl text-slate-400 hover:text-red-600 hover:bg-slate-100 dark:text-zinc-500 dark:hover:text-red-400 dark:hover:bg-zinc-800 transition-colors"
                    title="Remove item"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })}

          {/* Continue Shopping Link */}
          <div className="pt-2">
            <button
              onClick={() => setActiveView('shop')}
              className="inline-flex items-center gap-2 text-xs sm:text-sm font-black text-red-600 dark:text-red-400 hover:underline transition-colors"
            >
              <span>{t.continueShopping}</span>
              {isRtl ? <ArrowLeft className="w-4 h-4" /> : <ArrowRight className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Right Column: Order Summary */}
        <div className="lg:col-span-4 bg-white dark:bg-[#13161c] border border-slate-200/90 dark:border-zinc-800/90 rounded-3xl p-6 space-y-6 shadow-sm dark:shadow-xl">
          <h2 className="text-lg font-black text-slate-900 dark:text-white tracking-tight border-b border-slate-100 dark:border-zinc-800 pb-3">
            {t.orderSummary}
          </h2>

          <div className="space-y-3 text-xs sm:text-sm">
            <div className="flex items-center justify-between text-slate-600 dark:text-zinc-400 font-medium">
              <span>{t.subtotal}</span>
              <span className="font-bold text-slate-900 dark:text-white">
                {formatPrice(cartSubtotalUSD, currency, isArabic)}
              </span>
            </div>

            {discountPercentage > 0 && (
              <div className="flex items-center justify-between text-emerald-600 dark:text-emerald-400 text-xs font-bold">
                <span>{language === 'ar' ? `كوبون خصم (${discountPercentage}%)` : `Discount Coupon (${discountPercentage}%)`}</span>
                <span>-{discountPercentage}%</span>
              </div>
            )}

            <div className="flex items-center justify-between text-slate-600 dark:text-zinc-400 font-medium">
              <span>{t.shipping}</span>
              <span className="font-bold text-emerald-600 dark:text-emerald-400">{t.free}</span>
            </div>

            <div className="border-t border-slate-100 dark:border-zinc-800 pt-3 flex items-center justify-between text-base font-black text-slate-900 dark:text-white">
              <span>{t.total}</span>
              <span className="text-xl text-red-600 dark:text-red-500 font-black">
                {formatPrice(cartSubtotalUSD, currency, isArabic)}
              </span>
            </div>
          </div>

          {/* Proceed to Checkout Red CTA */}
          <button
            onClick={() => setActiveView('checkout')}
            className="w-full flex items-center justify-center gap-2.5 py-3.5 rounded-2xl bg-red-600 hover:bg-red-700 text-white font-black text-xs shadow-xl shadow-red-600/30 transition-all transform active:scale-98"
          >
            <span>{t.proceedToCheckout}</span>
            {isRtl ? <ArrowLeft className="w-4 h-4" /> : <ArrowRight className="w-4 h-4" />}
          </button>

          {/* Coupon Code Input */}
          <div className="space-y-2 pt-2 border-t border-slate-100 dark:border-zinc-800">
            <label className="text-xs font-bold text-slate-600 dark:text-zinc-400">
              {t.haveDiscount}
            </label>
            <form onSubmit={handleApplyCoupon} className="flex gap-2">
              <input
                type="text"
                value={inputCode}
                onChange={(e) => setInputCode(e.target.value)}
                placeholder={language === 'ar' ? 'ادخل كود الخصم (مثل APEX15)' : 'e.g. APEX15'}
                className="flex-1 bg-slate-50 dark:bg-[#12141a] border border-slate-200 dark:border-zinc-700 rounded-2xl px-3 py-2 text-xs text-slate-900 dark:text-white uppercase placeholder-slate-400 dark:placeholder-zinc-500 focus:outline-none focus:border-red-500 font-mono shadow-xs"
              />
              <button
                type="submit"
                className="px-4 py-2 bg-slate-100 dark:bg-zinc-800 hover:bg-slate-200 dark:hover:bg-zinc-700 text-slate-800 dark:text-white text-xs font-bold rounded-2xl transition-colors shadow-xs"
              >
                {t.applyCode}
              </button>
            </form>
          </div>

          {/* Accepted Payment Methods */}
          <div className="space-y-2 pt-2 border-t border-slate-100 dark:border-zinc-800">
            <div className="text-xs font-bold text-slate-600 dark:text-zinc-400">
              {t.acceptedPayments}
            </div>
            <div className="flex items-center gap-2">
              <span className="px-3 py-1 bg-slate-100 dark:bg-zinc-800 text-slate-800 dark:text-white border border-slate-200 dark:border-zinc-700 rounded-xl font-bold text-xs">
                VISA
              </span>
              <span className="px-3 py-1 bg-slate-100 dark:bg-zinc-800 text-slate-800 dark:text-white border border-slate-200 dark:border-zinc-700 rounded-xl font-bold text-xs">
                MasterCard
              </span>
              <span className="px-3 py-1 bg-slate-100 dark:bg-zinc-800 text-slate-800 dark:text-white border border-slate-200 dark:border-zinc-700 rounded-xl font-bold text-xs">
                Mada / Apple Pay
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
