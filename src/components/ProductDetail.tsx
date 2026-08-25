import React, { useState } from 'react';
import { 
  Star, 
  ShoppingCart, 
  Heart, 
  Share2, 
  CheckCircle2, 
  ShieldCheck, 
  Truck, 
  ArrowLeft, 
  ArrowRight,
  ChevronRight,
  ChevronLeft,
  Wrench,
  Car,
  AlertCircle
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatPrice } from '../data/translations';
import { PRODUCTS } from '../data/products';
import { ProductCard } from './ProductCard';

export const ProductDetail: React.FC = () => {
  const { 
    language, 
    currency, 
    t, 
    selectedProduct, 
    addToCart, 
    setActiveView, 
    isInWishlist, 
    toggleWishlist,
    selectedVehicle,
    setIsVehicleModalOpen,
    showToast
  } = useStore();

  const isRtl = language === 'ar';
  const product = selectedProduct || PRODUCTS[0];
  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<'description' | 'specifications' | 'reviews' | 'compatibility'>('description');
  const [newReviewComment, setNewReviewComment] = useState('');
  const [newReviewRating, setNewReviewRating] = useState(5);

  const isLiked = isInWishlist(product.id);
  const isArabic = language === 'ar';
  const name = isArabic ? product.nameAr : product.nameEn;
  const description = isArabic ? product.descriptionAr : product.descriptionEn;

  // Vehicle match status
  const isCompatible = selectedVehicle ? product.compatibleVehicles.some(
    v => v.make.toLowerCase() === selectedVehicle.make.toLowerCase() &&
         (v.model.toLowerCase().includes(selectedVehicle.model.toLowerCase()) || selectedVehicle.model.toLowerCase().includes(v.model.toLowerCase()))
  ) : null;

  const handleShare = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      showToast(language === 'ar' ? 'تم نسخ رابط القطعة للمشاركة' : 'Product link copied to clipboard');
    }
  };

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newReviewComment.trim()) return;
    showToast(language === 'ar' ? 'شكراً لتقييمك! تم إرسال المراجعة بنجاح' : 'Thank you! Your review has been submitted.');
    setNewReviewComment('');
  };

  return (
    <div className="space-y-8 text-start">
      {/* Main Product Showcase Section */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Gallery Column (6 Cols) */}
        <div className="lg:col-span-6 space-y-4">
          {/* Main Hero Product Image Stage */}
          <div className="w-full h-[380px] sm:h-[460px] bg-white dark:bg-[#13161c] border border-slate-200/90 dark:border-zinc-800/90 rounded-3xl p-6 flex items-center justify-center relative overflow-hidden shadow-sm dark:shadow-2xl group">
            <img
              src={product.images[activeImageIdx] || product.images[0]}
              alt={name}
              className="max-h-full max-w-full object-contain transform group-hover:scale-105 transition-transform duration-300"
            />
            {product.isDeal && (
              <span className="absolute top-4 start-4 bg-red-600 text-white text-xs font-black px-3 py-1 rounded-full shadow-lg shadow-red-600/30">
                {product.discountPercentage ? `-${product.discountPercentage}% OFF` : 'DEAL'}
              </span>
            )}
          </div>

          {/* Gallery Thumbnails List */}
          <div className="flex items-center gap-3 overflow-x-auto pb-2">
            {product.images.map((img, idx) => (
              <button
                key={idx}
                onClick={() => setActiveImageIdx(idx)}
                className={`w-20 h-20 rounded-2xl bg-white dark:bg-[#13161c] border p-2 flex-shrink-0 transition-all ${
                  activeImageIdx === idx 
                    ? 'border-red-600 ring-2 ring-red-600/30' 
                    : 'border-slate-200 dark:border-zinc-800 hover:border-slate-300 opacity-70 hover:opacity-100'
                }`}
              >
                <img src={img} alt="thumbnail" className="w-full h-full object-contain" />
              </button>
            ))}
          </div>
        </div>

        {/* Right Details Column (6 Cols) */}
        <div className="lg:col-span-6 space-y-6 text-start">
          {/* Title & Brand */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-sm font-black text-red-600 dark:text-red-400 uppercase tracking-widest">
                {t.brand} {product.brand}
              </span>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => toggleWishlist(product.id)}
                  className={`p-2 rounded-2xl border transition-colors ${
                    isLiked 
                      ? 'bg-red-500/10 border-red-500 text-red-500' 
                      : 'bg-white dark:bg-zinc-800 border-slate-200 dark:border-zinc-700 text-slate-500 dark:text-zinc-400 hover:text-slate-900 dark:hover:text-white'
                  }`}
                  title="Wishlist"
                >
                  <Heart className={`w-4 h-4 ${isLiked ? 'fill-red-500' : ''}`} />
                </button>
                <button
                  onClick={handleShare}
                  className="p-2 rounded-2xl bg-white dark:bg-zinc-800 border border-slate-200 dark:border-zinc-700 text-slate-500 dark:text-zinc-400 hover:text-slate-900 dark:hover:text-white transition-colors"
                  title="Share"
                >
                  <Share2 className="w-4 h-4" />
                </button>
              </div>
            </div>

            <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight leading-tight">
              {name}
            </h1>

            {/* Part Number / OEM Codes */}
            <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-slate-500 dark:text-zinc-400 pt-1">
              <div>{t.partNumber} <span className="text-slate-800 dark:text-zinc-200 font-bold">{product.partNumber}</span></div>
              <span>•</span>
              <div>{t.oemNumber} <span className="text-slate-800 dark:text-zinc-200 font-bold">{product.oemNumber}</span></div>
            </div>

            {/* Rating Stars & Count */}
            <div className="flex items-center gap-2 text-sm text-amber-500 pt-1">
              <div className="flex items-center">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`w-4 h-4 ${
                      i < Math.floor(product.rating) 
                        ? 'fill-amber-400 text-amber-400' 
                        : 'text-slate-200 dark:text-zinc-700'
                    }`}
                  />
                ))}
              </div>
              <span className="text-slate-500 dark:text-zinc-400 text-xs font-bold">
                ({product.reviewsCount}) {t.reviewsWord}
              </span>
            </div>
          </div>

          {/* Price & Stock status */}
          <div className="flex items-baseline gap-4 py-3 border-y border-slate-100 dark:border-zinc-800">
            <span className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white">
              {formatPrice(product.priceUSD, currency, isArabic)}
            </span>
            {product.originalPriceUSD && (
              <span className="text-base text-slate-400 dark:text-zinc-500 line-through">
                {formatPrice(product.originalPriceUSD, currency, isArabic)}
              </span>
            )}
            <span className="ms-auto inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
              <CheckCircle2 className="w-3.5 h-3.5" />
              {product.inStock ? t.inStock : t.outOfStock}
            </span>
          </div>

          {/* Vehicle Compatibility Banner */}
          <div className="p-4 rounded-3xl bg-white dark:bg-[#13161c] border border-slate-200/90 dark:border-zinc-800/90 flex items-center justify-between gap-3 shadow-xs">
            <div className="flex items-center gap-3">
              <div className={`w-10 h-10 rounded-2xl flex items-center justify-center ${
                selectedVehicle 
                  ? (isCompatible ? 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400' : 'bg-amber-500/15 text-amber-600 dark:text-amber-400')
                  : 'bg-slate-100 dark:bg-zinc-800 text-slate-500 dark:text-zinc-400'
              }`}>
                <Car className="w-5 h-5" />
              </div>
              <div>
                <div className="text-xs font-bold text-slate-900 dark:text-white">
                  {selectedVehicle 
                    ? (isCompatible ? t.guaranteedFit : 'تأكد من توافق المقاس مع سيارتك') 
                    : t.checkFitment}
                </div>
                <div className="text-[11px] text-slate-500 dark:text-zinc-400 font-medium">
                  {selectedVehicle 
                    ? `${selectedVehicle.year} ${selectedVehicle.make} ${selectedVehicle.model}` 
                    : 'حدد موديل سيارتك لفحص المطابقة الفورية'}
                </div>
              </div>
            </div>

            <button
              onClick={() => setIsVehicleModalOpen(true)}
              className="text-xs font-extrabold text-red-600 dark:text-red-400 hover:underline"
            >
              {selectedVehicle ? t.changeVehicle : t.selectVehicle}
            </button>
          </div>

          {/* Quantity Stepper & Add to Cart Button */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-600 dark:text-zinc-400">
              {t.quantity}
            </label>
            <div className="flex flex-col sm:flex-row items-stretch gap-4">
              {/* Stepper */}
              <div className="flex items-center justify-between bg-white dark:bg-[#13161c] border border-slate-200 dark:border-zinc-700 rounded-2xl px-4 py-2.5 w-full sm:w-36 shadow-xs">
                <button
                  onClick={() => setQuantity(prev => Math.max(prev - 1, 1))}
                  className="text-lg font-bold text-slate-400 hover:text-slate-900 dark:text-zinc-400 dark:hover:text-white px-2"
                >
                  -
                </button>
                <span className="text-base font-bold text-slate-900 dark:text-white font-mono">
                  {quantity}
                </span>
                <button
                  onClick={() => setQuantity(prev => Math.min(prev + 1, product.stockQuantity))}
                  className="text-lg font-bold text-slate-400 hover:text-slate-900 dark:text-zinc-400 dark:hover:text-white px-2"
                >
                  +
                </button>
              </div>

              {/* Add to Cart Red CTA Button */}
              <button
                onClick={() => addToCart(product, quantity)}
                className="flex-1 flex items-center justify-center gap-2 py-3.5 px-8 rounded-2xl bg-red-600 hover:bg-red-700 text-white font-black text-sm shadow-xl shadow-red-600/30 transition-all transform active:scale-98"
              >
                <ShoppingCart className="w-4 h-4" />
                <span>{t.addToCart}</span>
              </button>
            </div>
          </div>

          {/* Trust Guarantees */}
          <div className="grid grid-cols-2 gap-3 pt-2">
            <div className="flex items-center gap-2.5 text-xs font-bold text-slate-700 dark:text-zinc-300 bg-white dark:bg-[#13161c] border border-slate-200/90 dark:border-zinc-800/90 p-3 rounded-2xl shadow-xs">
              <Truck className="w-4 h-4 text-red-500 flex-shrink-0" />
              <span>{language === 'ar' ? 'شحن فوري مع تتبع مباشر' : 'Express shipping with tracking'}</span>
            </div>
            <div className="flex items-center gap-2.5 text-xs font-bold text-slate-700 dark:text-zinc-300 bg-white dark:bg-[#13161c] border border-slate-200/90 dark:border-zinc-800/90 p-3 rounded-2xl shadow-xs">
              <ShieldCheck className="w-4 h-4 text-emerald-500 flex-shrink-0" />
              <span>{language === 'ar' ? 'ضمان أصلي لمدة عامين' : '2-Year certified warranty'}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs: Description, Specifications, Reviews */}
      <div className="bg-white dark:bg-[#13161c] border border-slate-200/90 dark:border-zinc-800/90 rounded-3xl p-6 sm:p-8 space-y-6 shadow-sm dark:shadow-xl text-start">
        {/* Tab Headers */}
        <div className="flex items-center gap-8 border-b border-slate-100 dark:border-zinc-800 pb-3 overflow-x-auto">
          <button
            onClick={() => setActiveTab('description')}
            className={`text-xs sm:text-sm font-black pb-3 -mb-3 transition-colors relative whitespace-nowrap ${
              activeTab === 'description'
                ? 'text-red-600 dark:text-red-400 border-b-2 border-red-600'
                : 'text-slate-500 dark:text-zinc-400 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            {t.description}
          </button>

          <button
            onClick={() => setActiveTab('specifications')}
            className={`text-xs sm:text-sm font-black pb-3 -mb-3 transition-colors relative whitespace-nowrap ${
              activeTab === 'specifications'
                ? 'text-red-600 dark:text-red-400 border-b-2 border-red-600'
                : 'text-slate-500 dark:text-zinc-400 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            {t.specifications}
          </button>

          <button
            onClick={() => setActiveTab('compatibility')}
            className={`text-xs sm:text-sm font-black pb-3 -mb-3 transition-colors relative whitespace-nowrap ${
              activeTab === 'compatibility'
                ? 'text-red-600 dark:text-red-400 border-b-2 border-red-600'
                : 'text-slate-500 dark:text-zinc-400 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            {t.compatibleVehicles}
          </button>

          <button
            onClick={() => setActiveTab('reviews')}
            className={`text-xs sm:text-sm font-black pb-3 -mb-3 transition-colors relative whitespace-nowrap ${
              activeTab === 'reviews'
                ? 'text-red-600 dark:text-red-400 border-b-2 border-red-600'
                : 'text-slate-500 dark:text-zinc-400 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            {t.customerReviews} ({product.reviewsCount})
          </button>
        </div>

        {/* Tab 1: Description */}
        {activeTab === 'description' && (
          <div className="space-y-4 text-xs sm:text-sm text-slate-700 dark:text-zinc-300 leading-relaxed font-medium">
            <p>{description}</p>
            <p>
              {language === 'ar'
                ? 'تم تصنيع هذه القطعة وفقاً لأعلى المعايير الهندسية الألمانية واليابانية لضمان أقصى قدر من التحمل الميكانيكي ومقاومة التآكل في ظروف التشغيل الشاقة ودرجات الحرارة المرتفعة.'
                : 'Engineered in strict accordance with international OEM specifications to ensure optimal thermal performance, structural rigidity, and corrosion prevention.'}
            </p>
          </div>
        )}

        {/* Tab 2: Specifications */}
        {activeTab === 'specifications' && (
          <div className="overflow-x-auto">
            <table className="w-full text-xs sm:text-sm text-start">
              <tbody className="divide-y divide-slate-100 dark:divide-zinc-800">
                {product.specifications.map((spec, i) => (
                  <tr key={i} className="hover:bg-slate-50 dark:hover:bg-zinc-800/40">
                    <td className="py-3 px-4 text-slate-500 dark:text-zinc-400 font-bold w-1/3 bg-slate-50/50 dark:bg-zinc-900/30">
                      {isArabic ? spec.labelAr : spec.labelEn}
                    </td>
                    <td className="py-3 px-4 text-slate-900 dark:text-white font-semibold">
                      {isArabic ? spec.valueAr : spec.valueEn}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Tab 3: Compatible Vehicles */}
        {activeTab === 'compatibility' && (
          <div className="space-y-3">
            <p className="text-xs text-slate-500 dark:text-zinc-400 font-semibold">
              {language === 'ar' 
                ? 'قائمة السيارات التي تتوافق مع هذه القطعة توافقاً كاملاً بنسبة 100%:' 
                : 'Vehicles verified 100% compatible with this OEM part:'}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
              {product.compatibleVehicles.map((v, i) => (
                <div key={i} className="p-3 rounded-2xl bg-slate-50 dark:bg-[#0e1015] border border-slate-200 dark:border-zinc-800 flex items-center justify-between">
                  <div>
                    <div className="text-xs font-black text-slate-900 dark:text-white">{v.make} {v.model}</div>
                    <div className="text-[11px] text-slate-500 dark:text-zinc-400 font-medium">{v.years}</div>
                  </div>
                  <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab 4: Reviews */}
        {activeTab === 'reviews' && (
          <div className="space-y-6">
            {/* Add Review Form */}
            <form onSubmit={handleReviewSubmit} className="bg-slate-50 dark:bg-[#0e1015] border border-slate-200 dark:border-zinc-800 p-5 rounded-3xl space-y-3">
              <h4 className="text-xs font-black text-slate-900 dark:text-white uppercase tracking-wider">
                {language === 'ar' ? 'أضف تقييمك وتجربتك للقطعة' : 'Write a Product Review'}
              </h4>
              <div className="flex items-center gap-2">
                <span className="text-xs text-slate-500 dark:text-zinc-400 font-bold">{t.rating}:</span>
                <div className="flex items-center gap-1">
                  {[1, 2, 3, 4, 5].map(s => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => setNewReviewRating(s)}
                      className="text-amber-400"
                    >
                      <Star className={`w-4 h-4 ${s <= newReviewRating ? 'fill-amber-400' : 'text-slate-300 dark:text-zinc-700'}`} />
                    </button>
                  ))}
                </div>
              </div>
              <textarea
                value={newReviewComment}
                onChange={(e) => setNewReviewComment(e.target.value)}
                rows={3}
                placeholder={language === 'ar' ? 'اكتب رأيك وتجربتك بعد تركيب القطعة...' : 'Share your installation experience and product feedback...'}
                className="w-full bg-white dark:bg-[#13161c] border border-slate-200 dark:border-zinc-700 rounded-2xl p-3 text-xs text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-zinc-500 focus:outline-none focus:border-red-500 font-medium"
              />
              <button
                type="submit"
                className="px-6 py-2.5 rounded-2xl bg-red-600 hover:bg-red-700 text-white text-xs font-black transition-colors shadow-md shadow-red-600/20"
              >
                {language === 'ar' ? 'إرسال التقييم' : 'Submit Review'}
              </button>
            </form>
          </div>
        )}
      </div>

      {/* Related Products */}
      <section className="space-y-4">
        <h3 className="text-lg font-black text-slate-900 dark:text-white text-start">
          {language === 'ar' ? 'قطع غيار يشتريها العملاء معاً' : 'Frequently Bought Together'}
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
          {PRODUCTS.filter(p => p.id !== product.id).slice(0, 4).map(p => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>
    </div>
  );
};
