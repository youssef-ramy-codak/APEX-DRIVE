import React, { useState, useEffect } from 'react';
import { 
  ArrowRight, 
  ArrowLeft, 
  Grid, 
  Tag, 
  ShieldCheck, 
  Truck, 
  Flame, 
  Sparkles,
  Zap,
  Award,
  ChevronRight,
  ChevronLeft
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { carEngineTurbo, carBrakeDisc, carShockStrut } from '../assets/images';

const HERO_SLIDES = [
  {
    id: 1,
    titleAr: 'قطع غيار سيارات فائقة الجودة والمواصفات',
    subtitleAr: 'لكل مستوى من الأداء والسرعة',
    descAr: 'تشكيلة مختارة من أفضل ماركات المحركات، الفرامل، والمساعدين الرياضية لأداء أقصى وأمان كامل معتمد.',
    titleEn: 'High Quality Precision Auto Parts',
    subtitleEn: 'Engineered For Peak Performance',
    descEn: 'Premium OEM and high-performance replacement components engineered for extreme endurance and road safety.',
    badgeAr: 'جديد ومميز 2026',
    badgeEn: 'New & Featured 2026',
    image: carEngineTurbo,
    targetCat: 'all'
  },
  {
    id: 2,
    titleAr: 'أنظمة فرامل بريمبو الإيطالية الأصلية',
    subtitleAr: 'قوة كبح فورية وتحكم لا يضاهى',
    descAr: 'أقراص فرامل سيراميك مهواة ومخرمة تخفض مسافة التوقف وتتحمل درجات الحرارة القصوى بدون تراجع في الأداء.',
    titleEn: 'Brembo High Performance Brakes',
    subtitleEn: 'Ultimate Stopping Power & Control',
    descEn: 'Vented high-carbon discs and ceramic pads engineered for exceptional thermal endurance and zero brake fade.',
    badgeAr: 'الأكثر طلباً',
    badgeEn: 'Top Rated Choice',
    image: carBrakeDisc,
    targetCat: 'brakes'
  },
  {
    id: 3,
    titleAr: 'مساعدين بيلشتاين الألمانية B8 الرياضية',
    subtitleAr: 'ثبات ديناميكي خارق في المنعطفات',
    descAr: 'تقنية الغاز أحادي الأنبوب المتطورة تمنحك استجابة فورية وثباتاً رياضياً صارماً على السرعات العالية.',
    titleEn: 'Bilstein Performance Dampers',
    subtitleEn: 'Master Every Corner & Highway',
    descEn: 'Advanced monotube gas technology delivering unparalleled chassis stability and precision road feedback.',
    badgeAr: 'تقنية ألمانية',
    badgeEn: 'German Engineering',
    image: carShockStrut,
    targetCat: 'suspension'
  }
];

export const HeroBanner: React.FC = () => {
  const { language, t, setActiveView, setFilters, setIsVehicleModalOpen } = useStore();
  const [currentSlide, setCurrentSlide] = useState(0);
  const isRtl = language === 'ar';

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide(prev => (prev + 1) % HERO_SLIDES.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const slide = HERO_SLIDES[currentSlide];

  return (
    <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-stretch">
      {/* Left / Main Banner (8 Cols) */}
      <div className="xl:col-span-8 relative overflow-hidden rounded-3xl bg-slate-900 border border-slate-200/80 dark:border-zinc-800/80 shadow-lg dark:shadow-2xl min-h-[380px] sm:min-h-[420px] flex items-center group">
        {/* Background Composite Image */}
        <div 
          className="absolute inset-0 bg-cover bg-center transition-all duration-1000 transform scale-105 group-hover:scale-100"
          style={{ backgroundImage: `url(${slide.image})` }}
        />
        {/* Deep Gradient Overlays for High Legibility */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#0b0e14] via-[#0f131c]/90 to-transparent/40 dark:from-[#07090d] dark:via-[#0c0f16]/95" />
        
        {/* Inner Content */}
        <div className="relative z-10 p-6 sm:p-10 max-w-xl flex flex-col justify-center space-y-4 text-start">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-red-600/25 border border-red-500/40 text-red-400 text-xs font-extrabold w-fit shadow-xs">
            <Sparkles className="w-3.5 h-3.5 text-red-400" />
            <span>{language === 'ar' ? slide.badgeAr : slide.badgeEn}</span>
          </div>

          <div className="space-y-1.5">
            <h1 className="text-2xl sm:text-4xl font-black text-white tracking-tight leading-tight">
              {language === 'ar' ? slide.titleAr : slide.titleEn}
            </h1>
            <h2 className="text-lg sm:text-2xl font-bold text-zinc-300">
              {language === 'ar' ? slide.subtitleAr : slide.subtitleEn}
            </h2>
          </div>

          <p className="text-xs sm:text-sm text-zinc-300/90 leading-relaxed line-clamp-2">
            {language === 'ar' ? slide.descAr : slide.descEn}
          </p>

          <div className="pt-2 flex flex-wrap items-center gap-3">
            <button
              onClick={() => {
                if (slide.targetCat && slide.targetCat !== 'all') {
                  setFilters(prev => ({ ...prev, category: slide.targetCat, searchQuery: '' }));
                }
                setActiveView('shop');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-2xl bg-gradient-to-r from-red-600 to-rose-600 hover:from-red-500 hover:to-rose-500 text-white font-extrabold text-xs sm:text-sm shadow-xl shadow-red-600/30 transition-all transform hover:-translate-y-0.5 active:translate-y-0"
            >
              <span>{t.shopNow}</span>
              {isRtl ? <ArrowLeft className="w-4 h-4" /> : <ArrowRight className="w-4 h-4" />}
            </button>

            <button
              onClick={() => {
                setActiveView('deals');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="px-5 py-3.5 rounded-2xl bg-white/10 hover:bg-white/20 backdrop-blur-md text-white text-xs sm:text-sm font-bold border border-white/20 transition-colors flex items-center gap-2"
            >
              <Flame className="w-4 h-4 text-amber-400" />
              <span>{language === 'ar' ? 'عروض الفلاش' : 'Flash Deals'}</span>
            </button>
          </div>

          {/* Carousel Pagination Dots */}
          <div className="pt-4 flex items-center gap-2">
            {HERO_SLIDES.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentSlide(idx)}
                aria-label={`Slide ${idx + 1}`}
                className={`h-2 rounded-full transition-all duration-300 ${
                  currentSlide === idx ? 'w-8 bg-red-600' : 'w-2 bg-zinc-500/60 hover:bg-zinc-300'
                }`}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Right / 4 Value Proposition Cards (4 Cols) */}
      <div className="xl:col-span-4 grid grid-cols-2 gap-3.5 sm:gap-4">
        {/* Card 1: Wide Range */}
        <div 
          onClick={() => {
            setActiveView('shop');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="bg-white dark:bg-[#13161c] border border-slate-200/90 dark:border-zinc-800/90 rounded-3xl p-4 sm:p-5 flex flex-col justify-between hover:border-red-500/50 hover:shadow-md dark:hover:bg-[#171b24] transition-all cursor-pointer group shadow-sm text-start"
        >
          <div className="w-10 h-10 rounded-2xl bg-red-500/10 dark:bg-zinc-800 group-hover:bg-red-600 text-red-600 group-hover:text-white flex items-center justify-center transition-colors">
            <Grid className="w-5 h-5" />
          </div>
          <div className="mt-3">
            <h3 className="text-xs sm:text-sm font-extrabold text-slate-900 dark:text-white group-hover:text-red-600 dark:group-hover:text-red-400 transition-colors">
              {t.wideRange}
            </h3>
            <p className="text-[11px] text-slate-500 dark:text-zinc-400 mt-1 line-clamp-2 leading-relaxed">
              {t.wideRangeDesc}
            </p>
          </div>
        </div>

        {/* Card 2: Flash Deals & Best Prices */}
        <div 
          onClick={() => {
            setActiveView('deals');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="bg-white dark:bg-[#13161c] border border-slate-200/90 dark:border-zinc-800/90 rounded-3xl p-4 sm:p-5 flex flex-col justify-between hover:border-amber-500/50 hover:shadow-md dark:hover:bg-[#171b24] transition-all cursor-pointer group shadow-sm text-start"
        >
          <div className="w-10 h-10 rounded-2xl bg-amber-500/10 dark:bg-zinc-800 group-hover:bg-amber-500 text-amber-500 group-hover:text-white flex items-center justify-center transition-colors">
            <Tag className="w-5 h-5" />
          </div>
          <div className="mt-3">
            <h3 className="text-xs sm:text-sm font-extrabold text-slate-900 dark:text-white group-hover:text-amber-500 transition-colors">
              {t.bestPrices}
            </h3>
            <p className="text-[11px] text-slate-500 dark:text-zinc-400 mt-1 line-clamp-2 leading-relaxed">
              {t.bestPricesDesc}
            </p>
          </div>
        </div>

        {/* Card 3: Quality & Fitment Guarantee */}
        <div 
          onClick={() => {
            setActiveView('about');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="bg-white dark:bg-[#13161c] border border-slate-200/90 dark:border-zinc-800/90 rounded-3xl p-4 sm:p-5 flex flex-col justify-between hover:border-emerald-500/50 hover:shadow-md dark:hover:bg-[#171b24] transition-all cursor-pointer group shadow-sm text-start"
        >
          <div className="w-10 h-10 rounded-2xl bg-emerald-500/10 dark:bg-zinc-800 group-hover:bg-emerald-500 text-emerald-500 group-hover:text-white flex items-center justify-center transition-colors">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <div className="mt-3">
            <h3 className="text-xs sm:text-sm font-extrabold text-slate-900 dark:text-white group-hover:text-emerald-500 transition-colors">
              {t.securePayment}
            </h3>
            <p className="text-[11px] text-slate-500 dark:text-zinc-400 mt-1 line-clamp-2 leading-relaxed">
              {t.securePaymentDesc}
            </p>
          </div>
        </div>

        {/* Card 4: Vehicle Garage Matcher */}
        <div 
          onClick={() => setIsVehicleModalOpen(true)}
          className="bg-white dark:bg-[#13161c] border border-slate-200/90 dark:border-zinc-800/90 rounded-3xl p-4 sm:p-5 flex flex-col justify-between hover:border-blue-500/50 hover:shadow-md dark:hover:bg-[#171b24] transition-all cursor-pointer group shadow-sm text-start"
        >
          <div className="w-10 h-10 rounded-2xl bg-blue-500/10 dark:bg-zinc-800 group-hover:bg-blue-600 text-blue-500 group-hover:text-white flex items-center justify-center transition-colors">
            <Award className="w-5 h-5" />
          </div>
          <div className="mt-3">
            <h3 className="text-xs sm:text-sm font-extrabold text-slate-900 dark:text-white group-hover:text-blue-500 transition-colors">
              {language === 'ar' ? 'فحص رقم الشاسيه' : 'VIN & Car Matcher'}
            </h3>
            <p className="text-[11px] text-slate-500 dark:text-zinc-400 mt-1 line-clamp-2 leading-relaxed">
              {language === 'ar' ? 'تطابق إلكتروني مضمون بنسبة 100%' : 'Guaranteed 100% precision fitment'}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
