import React, { useState, useEffect } from 'react';
import { 
  Flame, 
  Tag, 
  Clock, 
  Copy, 
  Check, 
  Sparkles, 
  ArrowRight, 
  ArrowLeft, 
  ShieldCheck, 
  Percent, 
  Wrench,
  PackageCheck
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { ProductCard } from './ProductCard';
import { PRODUCTS } from '../data/products';
import { formatPrice } from '../data/translations';

interface PromoCoupon {
  code: string;
  discount: string;
  minOrder: number;
  titleAr: string;
  titleEn: string;
  descAr: string;
  descEn: string;
}

const COUPONS: PromoCoupon[] = [
  {
    code: 'APEX15',
    discount: '15% OFF',
    minOrder: 100,
    titleAr: 'خصم أداء أبيكس 15%',
    titleEn: 'Apex 15% Performance Discount',
    descAr: 'خصم 15% على جميع أنظمة الفرامل والمساعدين الرياضية للطلبات فوق $100',
    descEn: 'Get 15% off all brake and suspension components on orders over $100'
  },
  {
    code: 'PROAUTO',
    discount: '10% OFF',
    minOrder: 50,
    titleAr: 'خصم الصيانة الدورية 10%',
    titleEn: '10% Routine Maintenance Saver',
    descAr: 'خصم 10% على كافة الفلاتر، الزيوت، وشمعات الاحتراق NGK و Bosch',
    descEn: 'Save 10% on all engine filters, synthetic oils, and spark plugs'
  },
  {
    code: 'FREESHIP',
    discount: 'FREE EXP.',
    minOrder: 150,
    titleAr: 'شحن سريع ممتاز مجاناً',
    titleEn: 'Free Express Global Delivery',
    descAr: 'شحن فائق السرعة مجاني لكافة الوجهات عند الشراء بقيمة $150 أو أكثر',
    descEn: 'Enjoy zero express shipping fees on any order over $150'
  }
];

export const DealsView: React.FC = () => {
  const { language, t, currency, setActiveView, setFilters, addToast } = useStore();
  const [copiedCode, setCopiedCode] = useState<string | null>(null);
  const [timeLeft, setTimeLeft] = useState({ hours: 18, minutes: 42, seconds: 15 });
  const isRtl = language === 'ar';

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 };
        if (prev.minutes > 0) return { ...prev, minutes: 59, seconds: 59 };
        if (prev.hours > 0) return { ...prev, hours: prev.hours - 1, minutes: 59, seconds: 59 };
        return { hours: 23, minutes: 59, seconds: 59 };
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const handleCopyCode = (code: string) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(code);
    addToast(isRtl ? `تم نسخ الكود ${code} بنجاح!` : `Coupon ${code} copied to clipboard!`, 'success');
    setTimeout(() => setCopiedCode(null), 3000);
  };

  // Products with discounts or featured as deals
  const dealProducts = PRODUCTS.filter(p => (p.originalPriceUSD && p.originalPriceUSD > p.priceUSD) || p.isBestSeller);

  return (
    <div className="space-y-10 animate-in fade-in duration-200 text-start">
      {/* Hero Deals Banner with Live Timer */}
      <div className="relative rounded-3xl bg-gradient-to-r from-red-950 via-slate-900 to-slate-950 border border-red-500/30 p-6 sm:p-10 shadow-2xl overflow-hidden text-start">
        {/* Glow */}
        <div className="absolute top-0 end-0 w-80 h-80 bg-red-600/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
          <div className="max-w-xl space-y-3">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-red-600 text-white text-xs font-black uppercase tracking-wider shadow-lg shadow-red-600/40">
              <Flame className="w-4 h-4 fill-current text-amber-300" />
              <span>{isRtl ? 'عروض الفلاش الأسبوعية' : 'Flash Sale Deals'}</span>
            </div>

            <h1 className="text-2xl sm:text-4xl font-black text-white tracking-tight leading-tight">
              {isRtl ? 'خصومات تصل حتى 40% على قطع الغيار المعتمدة' : 'Up to 40% OFF Certified Performance Parts'}
            </h1>

            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-medium">
              {isRtl
                ? 'استفد من تخفيضاتنا الحصرية المحدودة على أفضل أطقم الفرامل، المساعدين، والفلاتر الأصلية مع ضمان التوافق التام.'
                : 'Take advantage of limited-time savings on premium braking systems, suspension struts, and maintenance kits.'}
            </p>
          </div>

          {/* Countdown Clock */}
          <div className="bg-[#121418]/90 border border-red-500/30 rounded-3xl p-5 sm:p-6 shadow-xl flex flex-col items-center gap-3 backdrop-blur-md">
            <div className="flex items-center gap-2 text-xs font-black text-red-400">
              <Clock className="w-4 h-4" />
              <span>{isRtl ? 'ينتهي هذا العرض خلال:' : 'Offer Ends In:'}</span>
            </div>

            <div className="flex items-center gap-2 text-white">
              <div className="flex flex-col items-center bg-[#1c202a] px-3.5 py-2 rounded-2xl border border-zinc-700 min-w-[56px]">
                <span className="text-2xl font-black font-mono text-red-400">{String(timeLeft.hours).padStart(2, '0')}</span>
                <span className="text-[10px] text-zinc-400 uppercase font-bold">{isRtl ? 'ساعة' : 'Hrs'}</span>
              </div>
              <span className="text-xl font-black text-red-500">:</span>
              <div className="flex flex-col items-center bg-[#1c202a] px-3.5 py-2 rounded-2xl border border-zinc-700 min-w-[56px]">
                <span className="text-2xl font-black font-mono text-white">{String(timeLeft.minutes).padStart(2, '0')}</span>
                <span className="text-[10px] text-zinc-400 uppercase font-bold">{isRtl ? 'دقيقة' : 'Min'}</span>
              </div>
              <span className="text-xl font-black text-red-500">:</span>
              <div className="flex flex-col items-center bg-[#1c202a] px-3.5 py-2 rounded-2xl border border-zinc-700 min-w-[56px]">
                <span className="text-2xl font-black font-mono text-amber-400">{String(timeLeft.seconds).padStart(2, '0')}</span>
                <span className="text-[10px] text-zinc-400 uppercase font-bold">{isRtl ? 'ثانية' : 'Sec'}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Active Promo Coupons Grid */}
      <div className="space-y-4">
        <div className="flex items-center gap-2">
          <Tag className="w-5 h-5 text-red-500" />
          <h2 className="text-lg sm:text-xl font-black text-slate-900 dark:text-white">
            {isRtl ? 'كوبونات الخصم الترويجية الفعالة' : 'Active Promo Discount Codes'}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {COUPONS.map((coupon) => {
            const isCopied = copiedCode === coupon.code;
            return (
              <div
                key={coupon.code}
                className="bg-white dark:bg-[#13161c] border border-slate-200/90 dark:border-zinc-800/90 rounded-3xl p-5 sm:p-6 flex flex-col justify-between gap-4 relative overflow-hidden group hover:border-red-500/40 transition-all shadow-sm dark:shadow-xl"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="px-3 py-1 rounded-full text-xs font-black bg-red-500/10 border border-red-500/20 text-red-600 dark:text-red-400">
                      {coupon.discount}
                    </span>
                    <span className="text-[11px] text-slate-500 dark:text-zinc-400 font-bold">
                      {isRtl ? `الحد الأدنى: $${coupon.minOrder}` : `Min. order: $${coupon.minOrder}`}
                    </span>
                  </div>

                  <h3 className="text-sm font-black text-slate-900 dark:text-white">
                    {isRtl ? coupon.titleAr : coupon.titleEn}
                  </h3>

                  <p className="text-xs text-slate-600 dark:text-zinc-400 leading-relaxed font-medium">
                    {isRtl ? coupon.descAr : coupon.descEn}
                  </p>
                </div>

                {/* Copy coupon button */}
                <button
                  onClick={() => handleCopyCode(coupon.code)}
                  className={`w-full flex items-center justify-between px-4 py-2.5 rounded-2xl border text-xs font-mono font-bold transition-all ${
                    isCopied
                      ? 'bg-emerald-500/15 border-emerald-500/30 text-emerald-600 dark:text-emerald-400'
                      : 'bg-slate-50 dark:bg-[#181b22] border-slate-200 dark:border-zinc-700 hover:border-red-500 text-slate-800 dark:text-zinc-200 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  <span className="tracking-widest font-black">{coupon.code}</span>
                  <div className="flex items-center gap-1 text-[11px] font-sans font-bold text-slate-500 dark:text-zinc-400">
                    {isCopied ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-500" />
                        <span>{isRtl ? 'تم النسخ' : 'Copied'}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>{isRtl ? 'نسخ الكود' : 'Copy Code'}</span>
                      </>
                    )}
                  </div>
                </button>
              </div>
            );
          })}
        </div>
      </div>

      {/* Discounted Auto Parts Showcase */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Percent className="w-5 h-5 text-red-500" />
            <h2 className="text-lg sm:text-xl font-black text-slate-900 dark:text-white">
              {isRtl ? 'قطع غيار خاضعة للتخفيض المباشر' : 'Discounted Genuine Auto Parts'}
            </h2>
          </div>

          <button
            onClick={() => setActiveView('shop')}
            className="text-xs font-black text-red-600 dark:text-red-400 hover:underline flex items-center gap-1"
          >
            <span>{t.viewAllParts}</span>
            {isRtl ? <ArrowLeft className="w-3.5 h-3.5" /> : <ArrowRight className="w-3.5 h-3.5" />}
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {dealProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>

      {/* Bundled Maintenance Kits Card */}
      <div className="bg-white dark:bg-[#13161c] border border-slate-200/90 dark:border-zinc-800/90 rounded-3xl p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6 shadow-sm dark:shadow-xl">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 rounded-2xl bg-red-500/10 border border-red-500/20 flex items-center justify-center text-red-600 dark:text-red-400 flex-shrink-0">
            <PackageCheck className="w-6 h-6" />
          </div>
          <div className="space-y-1">
            <h3 className="text-base sm:text-lg font-black text-slate-900 dark:text-white">
              {isRtl ? 'باقات الصيانة الدورية المتكاملة' : 'Complete Routine Maintenance Packages'}
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-zinc-400 leading-relaxed max-w-xl font-medium">
              {isRtl
                ? 'وفّر حتى 25% عند شراء باقة الصيانة الشاملة (طقم فلاتر Mann + زيت Castrol التخليقي + شمعات Bosch) مصممة خصيصاً لموديل سيارتك.'
                : 'Save up to 25% by bundling certified Mann filters, Castrol synthetic fluid, and Bosch spark plugs customized for your car.'}
            </p>
          </div>
        </div>

        <button
          onClick={() => {
            setFilters(prev => ({ ...prev, category: 'filtration' }));
            setActiveView('shop');
          }}
          className="w-full md:w-auto px-6 py-3 rounded-2xl bg-red-600 hover:bg-red-700 text-white font-black text-xs shadow-lg shadow-red-600/30 transition-all flex items-center justify-center gap-2 flex-shrink-0"
        >
          <span>{isRtl ? 'استعرض باقات الصيانة' : 'Explore Service Kits'}</span>
          {isRtl ? <ArrowLeft className="w-4 h-4" /> : <ArrowRight className="w-4 h-4" />}
        </button>
      </div>
    </div>
  );
};
