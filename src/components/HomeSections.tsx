import React from 'react';
import { 
  ChevronRight, 
  ChevronLeft, 
  ArrowRight, 
  ArrowLeft, 
  Disc, 
  Wrench, 
  Activity, 
  Zap, 
  Filter, 
  Droplet, 
  Flame, 
  Sun, 
  Wind, 
  Sliders, 
  Sparkles, 
  ShieldCheck,
  Globe2,
  Award,
  Truck,
  Layers
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { CATEGORIES, BRANDS, PRODUCTS } from '../data/products';
import { ProductCard } from './ProductCard';

export const HomeSections: React.FC = () => {
  const { language, t, setFilters, setActiveView, setIsVehicleModalOpen } = useStore();
  const isRtl = language === 'ar';

  const handleCategoryClick = (catId: string) => {
    setFilters(prev => ({ ...prev, category: catId, searchQuery: '' }));
    setActiveView('shop');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBrandClick = (brandName: string) => {
    setFilters(prev => ({ ...prev, brands: [brandName], category: 'all', searchQuery: '' }));
    setActiveView('shop');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const getCategoryIcon = (iconName: string) => {
    switch (iconName) {
      case 'Disc': return <Disc className="w-7 h-7 text-red-500" />;
      case 'Wrench': return <Wrench className="w-7 h-7 text-red-500" />;
      case 'Activity': return <Activity className="w-7 h-7 text-red-500" />;
      case 'Filter': return <Filter className="w-7 h-7 text-red-500" />;
      case 'Zap': return <Zap className="w-7 h-7 text-red-500" />;
      case 'Droplet': return <Droplet className="w-7 h-7 text-red-500" />;
      case 'Flame': return <Flame className="w-7 h-7 text-red-500" />;
      case 'Sun': return <Sun className="w-7 h-7 text-red-500" />;
      case 'Wind': return <Wind className="w-7 h-7 text-red-500" />;
      default: return <Sliders className="w-7 h-7 text-red-500" />;
    }
  };

  return (
    <div className="space-y-14 text-start">
      {/* 1. International Regional Hubs & Logistics Strip */}
      <section className="bg-gradient-to-r from-slate-900 via-[#131722] to-[#0c0f16] border border-slate-700/60 rounded-3xl p-5 sm:p-6 text-white shadow-xl">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3.5">
            <div className="w-12 h-12 rounded-2xl bg-red-600/20 border border-red-500/30 flex items-center justify-center text-red-400 flex-shrink-0">
              <Globe2 className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-black uppercase tracking-wider text-red-400">
                  {isRtl ? 'الشبكة اللوجستية الدولية' : 'Global Logistics Network'}
                </span>
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
              </div>
              <h3 className="text-sm sm:text-base font-black text-white">
                {isRtl ? 'مستودعات شحن سريعة تغطي الخليج، الشرق الأوسط، وأوروبا' : 'Regional Express Hubs: GCC, Middle East & Europe'}
              </h3>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 text-xs font-bold text-slate-300">
            <span className="bg-white/10 px-3 py-1 rounded-xl border border-white/10">🇸🇦 Riyadh Hub</span>
            <span className="bg-white/10 px-3 py-1 rounded-xl border border-white/10">🇦🇪 Dubai Hub</span>
            <span className="bg-white/10 px-3 py-1 rounded-xl border border-white/10">🇹🇷 Istanbul Hub</span>
            <span className="bg-white/10 px-3 py-1 rounded-xl border border-white/10">🇩🇪 Frankfurt Hub</span>
          </div>
        </div>
      </section>

      {/* 2. Shop By Category Grid */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white tracking-tight">
              {t.shopByCategory}
            </h2>
            <p className="text-xs text-slate-500 dark:text-zinc-400 mt-0.5">
              {language === 'ar' ? 'تصفح قطع الغيار الأصلية المعتمدة لجميع أنظمة ومكونات السيارة' : 'Explore OEM & performance components grouped by automotive system'}
            </p>
          </div>

          <button
            onClick={() => {
              setFilters(prev => ({ ...prev, category: 'all', searchQuery: '' }));
              setActiveView('shop');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="text-xs font-extrabold text-red-600 hover:text-red-700 dark:text-red-500 dark:hover:text-red-400 flex items-center gap-1 transition-colors px-3 py-1.5 rounded-xl hover:bg-red-50 dark:hover:bg-red-500/10"
          >
            <span>{t.viewAllParts}</span>
            {isRtl ? <ChevronLeft className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3.5 sm:gap-4">
          {CATEGORIES.map((category) => (
            <div
              key={category.id}
              onClick={() => handleCategoryClick(category.id)}
              className="bg-white dark:bg-[#13161c] border border-slate-200/90 dark:border-zinc-800/90 hover:border-red-500/60 rounded-3xl p-5 text-center cursor-pointer transition-all duration-200 hover:-translate-y-1 group shadow-sm hover:shadow-md dark:shadow-lg flex flex-col items-center justify-between"
            >
              <div className="w-16 h-16 rounded-2xl bg-slate-50 dark:bg-[#0c0e13] border border-slate-100 dark:border-zinc-800 flex items-center justify-center group-hover:bg-red-500/10 group-hover:border-red-500/30 transition-colors my-2">
                {getCategoryIcon(category.iconName)}
              </div>
              <div className="space-y-1 mt-1">
                <h3 className="text-xs sm:text-sm font-extrabold text-slate-900 dark:text-white group-hover:text-red-600 dark:group-hover:text-red-400 transition-colors">
                  {language === 'ar' ? category.nameAr : category.nameEn}
                </h3>
                <p className="text-[11px] text-slate-500 dark:text-zinc-400 font-medium">
                  {category.count} {t.productsCount}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. Featured Certified Global Brands Carousel/Grid */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Award className="w-5 h-5 text-red-500" />
            <div>
              <h2 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white tracking-tight">
                {t.exploreBrands}
              </h2>
              <p className="text-xs text-slate-500 dark:text-zinc-400 mt-0.5">
                {isRtl ? 'نوزع حصرياً منتجات الشركات المعتمدة والمطابقة للمواصفات الألمانية واليابانية' : 'Authorised OEM distributors for German, Japanese & Italian engineering leaders'}
              </p>
            </div>
          </div>

          <button
            onClick={() => setActiveView('brands')}
            className="text-xs font-bold text-red-600 dark:text-red-400 hover:underline flex items-center gap-1"
          >
            <span>{isRtl ? 'جميع الماركات' : 'All Brands'}</span>
            {isRtl ? <ChevronLeft className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-8 gap-3">
          {BRANDS.map((brand) => (
            <button
              key={brand.id}
              onClick={() => handleBrandClick(brand.name)}
              className="bg-white dark:bg-[#13161c] border border-slate-200/90 dark:border-zinc-800/90 hover:border-red-500/50 rounded-2xl p-4 flex flex-col items-center justify-center gap-1.5 transition-all hover:-translate-y-0.5 shadow-xs group"
            >
              <span className="text-xs font-black text-slate-900 dark:text-white group-hover:text-red-500 transition-colors">
                {brand.name}
              </span>
              <span className="text-[10px] text-slate-400 dark:text-zinc-500 font-medium">
                {brand.country}
              </span>
            </button>
          ))}
        </div>
      </section>

      {/* 4. Best Selling Parts Showcase */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white tracking-tight flex items-center gap-2">
              <span>{t.bestSellingParts}</span>
              <span className="w-2 h-2 rounded-full bg-red-500 animate-ping" />
            </h2>
            <p className="text-xs text-slate-500 dark:text-zinc-400 mt-0.5">
              {language === 'ar' ? 'القطع الأكثر طلباً ومطابقة لمواصفات المصنع الأصلية' : 'Top verified OEM & performance parts with highest reviews'}
            </p>
          </div>

          <button
            onClick={() => {
              setActiveView('shop');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="hidden sm:flex items-center gap-1.5 px-4 py-2 rounded-2xl bg-white dark:bg-zinc-800 hover:bg-slate-50 dark:hover:bg-zinc-700 text-xs font-bold text-slate-800 dark:text-zinc-200 border border-slate-200 dark:border-zinc-700 transition-colors shadow-xs"
          >
            <span>{t.viewAllParts}</span>
            {isRtl ? <ArrowLeft className="w-3.5 h-3.5" /> : <ArrowRight className="w-3.5 h-3.5" />}
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-4">
          {PRODUCTS.slice(0, 6).map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* 5. Featured Vehicle Garage Matcher Callout */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-slate-900 via-[#161a24] to-[#0f1219] text-white border border-slate-700/50 p-6 sm:p-10 shadow-2xl">
        <div className="max-w-2xl space-y-4 relative z-10 text-start">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-red-600/30 border border-red-500/40 text-red-300 text-xs font-black">
            <Sparkles className="w-3.5 h-3.5 text-red-400" />
            <span>{language === 'ar' ? 'نظام التوافق المضمون 100%' : '100% Guaranteed Vehicle Fitment'}</span>
          </div>

          <h3 className="text-xl sm:text-3xl font-black text-white leading-tight">
            {language === 'ar' 
              ? 'هل تبحث عن قطع غيار مخصصة لسيارتك بالتحديد؟' 
              : 'Looking for the exact OEM parts tailored to your vehicle?'}
          </h3>

          <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
            {language === 'ar'
              ? 'استخدم محرك مطابقة السيارات الذكي لدينا لإدخال موديل وسنة سيارتك واستعراض القطع المطابقة فوراً بدون أي أخطاء في المقاس أو التركيب.'
              : 'Use our smart vehicle fitment matcher to filter thousands of engine, brake, and suspension parts built specifically for your car.'}
          </p>

          <div className="pt-2">
            <button
              onClick={() => setIsVehicleModalOpen(true)}
              className="px-6 py-3 rounded-2xl bg-red-600 hover:bg-red-700 text-white font-extrabold text-xs sm:text-sm transition-all shadow-xl shadow-red-600/30 flex items-center gap-2"
            >
              <ShieldCheck className="w-4 h-4" />
              <span>{language === 'ar' ? 'افتح مرآب اختيار السيارة الآن' : 'Open Garage Selector'}</span>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

