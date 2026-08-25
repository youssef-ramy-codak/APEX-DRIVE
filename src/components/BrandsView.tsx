import React, { useState } from 'react';
import { 
  ShieldCheck, 
  Award, 
  ArrowRight, 
  ArrowLeft, 
  Search, 
  Sparkles, 
  Wrench, 
  ChevronRight,
  ExternalLink
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { ProductCard } from './ProductCard';
import { PRODUCTS } from '../data/products';

interface BrandInfo {
  id: string;
  name: string;
  country: string;
  founded: string;
  specialtyAr: string;
  specialtyEn: string;
  descAr: string;
  descEn: string;
  logoText: string;
  color: string;
  tier: 'Ultra' | 'OEM' | 'Performance';
}

const GLOBAL_BRANDS: BrandInfo[] = [
  {
    id: 'Brembo',
    name: 'Brembo',
    country: 'Italy',
    founded: '1961',
    specialtyAr: 'أنظمة الفرامل الرياضية وأقراص الكاربون سيراميك',
    specialtyEn: 'High Performance Brakes & Ceramic Rotors',
    descAr: 'الشركة الرائدة عالمياً في تصميم وتطوير وتصنيع أنظمة الكبح المتطورة لسيارات السباق والسيارات الفاخرة.',
    descEn: 'The world leader in design, development, and production of advanced braking systems for sports and luxury cars.',
    logoText: 'BREMBO',
    color: 'from-red-600 to-rose-700',
    tier: 'Performance'
  },
  {
    id: 'Bosch',
    name: 'Bosch',
    country: 'Germany',
    founded: '1886',
    specialtyAr: 'أنظمة الحقن الإلكتروني، الحساسات، والكهرباء',
    specialtyEn: 'Fuel Injection, Sensors, Electricals & Wipers',
    descAr: 'المورد الهندسي الأضخم في العالم لقطع غيار التجهيز الأصلي (OEM)، ومبتكر أنظمة حقن الوقود وإلكترونيات السيارات.',
    descEn: 'The world largest engineering OEM supplier, innovating ignition, electronic sensors, and vehicle management.',
    logoText: 'BOSCH',
    color: 'from-blue-600 to-cyan-700',
    tier: 'OEM'
  },
  {
    id: 'Mann Filter',
    name: 'Mann Filter',
    country: 'Germany',
    founded: '1941',
    specialtyAr: 'فلاتر الزيت، الهواء، الوقود، ومقصورة الركاب',
    specialtyEn: 'Premium Filtration (Oil, Air, Fuel, Cabin)',
    descAr: 'المعيار الذهبي لتنقية الهواء والسوائل داخل المحركات الحديثة بحماية تتجاوز 99.9% من الشوائب الدقيقة.',
    descEn: 'The benchmark in automotive filtration, safeguarding engines against 99.9% of harmful microscopic particles.',
    logoText: 'MANN-FILTER',
    color: 'from-amber-600 to-yellow-600',
    tier: 'OEM'
  },
  {
    id: 'KYB',
    name: 'KYB (Kayaba)',
    country: 'Japan',
    founded: '1919',
    specialtyAr: 'المساعدين الهيدروليكية وأنظمة التوجيه الذكية',
    specialtyEn: 'Shock Absorbers, Struts & Steering',
    descAr: 'أكبر مصنع للمساعدين الهيدروليكية وأنظمة التعليق في اليابان مع تزويد 1 من كل 5 سيارات حول العالم.',
    descEn: 'Japan leading manufacturer of hydraulic shock absorbers and suspension components equipped on 1 in 5 vehicles globally.',
    logoText: 'KYB',
    color: 'from-red-700 to-zinc-900',
    tier: 'Performance'
  },
  {
    id: 'NGK',
    name: 'NGK Spark Plugs',
    country: 'Japan',
    founded: '1936',
    specialtyAr: 'بواجي الليزر إيريديوم وحساسات الأكسجين',
    specialtyEn: 'Laser Iridium Spark Plugs & O2 Sensors',
    descAr: 'الخيار الأول لفرق الفورمولا 1 ومصنعي المحركات عالية الكفاءة مع عمر تشغيلي فائق واشتعال دقيق.',
    descEn: 'The premier choice for Formula 1 and high-efficiency engines delivering precision ignition and longevity.',
    logoText: 'NGK',
    color: 'from-emerald-600 to-teal-700',
    tier: 'OEM'
  },
  {
    id: 'Bilstein',
    name: 'Bilstein',
    country: 'Germany',
    founded: '1873',
    specialtyAr: 'مساعدين الغاز الرياضية ونظام Coilovers',
    specialtyEn: 'Monotube Gas Shock Absorbers & Coilovers',
    descAr: 'قمة هندسة التعليق الرياضي الألماني لثبات استثنائي وتحكم فائق على المنعطفات والسرعات العالية.',
    descEn: 'The pinnacle of German suspension engineering providing unmatched damping stability at high speeds.',
    logoText: 'BILSTEIN',
    color: 'from-yellow-500 to-blue-700',
    tier: 'Performance'
  },
  {
    id: 'Castrol',
    name: 'Castrol',
    country: 'United Kingdom',
    founded: '1899',
    specialtyAr: 'زيوت المحركات التخليقية والسوائل عالية اللزوجة',
    specialtyEn: 'Fully Synthetic Engine Oils & Fluids',
    descAr: 'تكنولوجيا السائل التيتانيوم المضغوط لتقليل الاحتكاك المعدني ومضاعفة عمر المحرك في أصعب الظروف.',
    descEn: 'Fluid TITANIUM technology engineered to reduce friction and withstand extreme engine pressures.',
    logoText: 'CASTROL',
    color: 'from-green-600 to-red-600',
    tier: 'Ultra'
  },
  {
    id: 'Denso',
    name: 'Denso',
    country: 'Japan',
    founded: '1949',
    specialtyAr: 'الكمبروسرات، الدينامو، والرادياتير',
    specialtyEn: 'AC Compressors, Alternators & Radiators',
    descAr: 'شريك تويوتا الاستراتيجي الأول والمصنع العالمي الرائد لكهرباء السيارات وأنظمة التبريد والتكييف.',
    descEn: 'Toyota strategic manufacturing partner and a premier supplier of vehicle thermal management.',
    logoText: 'DENSO',
    color: 'from-red-600 to-zinc-800',
    tier: 'OEM'
  }
];

export const BrandsView: React.FC = () => {
  const { language, t, setFilters, setActiveView } = useStore();
  const [searchBrand, setSearchBrand] = useState('');
  const [selectedTier, setSelectedTier] = useState<string>('all');
  const isRtl = language === 'ar';

  const filteredBrands = GLOBAL_BRANDS.filter(b => {
    const matchesSearch = b.name.toLowerCase().includes(searchBrand.toLowerCase()) ||
                          b.specialtyAr.includes(searchBrand) ||
                          b.specialtyEn.toLowerCase().includes(searchBrand.toLowerCase());
    const matchesTier = selectedTier === 'all' || b.tier === selectedTier;
    return matchesSearch && matchesTier;
  });

  const handleBrandSelect = (brandName: string) => {
    setFilters(prev => ({
      ...prev,
      category: 'all',
      brands: [brandName],
      searchQuery: ''
    }));
    setActiveView('shop');
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-200 text-start">
      {/* Header Banner */}
      <div className="relative rounded-3xl bg-white dark:bg-[#13161c] border border-slate-200/90 dark:border-zinc-800/90 p-6 sm:p-10 overflow-hidden shadow-sm dark:shadow-2xl">
        <div className="relative z-10 max-w-2xl space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-red-500/10 border border-red-500/20 text-red-600 dark:text-red-400 text-xs font-black">
            <Award className="w-4 h-4" />
            <span>{isRtl ? 'الماركات الأصلية 100%' : '100% Certified OEM Brands'}</span>
          </div>

          <h1 className="text-2xl sm:text-4xl font-black text-slate-900 dark:text-white tracking-tight">
            {isRtl ? 'الماركات المصنعة العالمية المعتمدة' : 'World-Class OEM Automotive Brands'}
          </h1>

          <p className="text-xs sm:text-sm text-slate-600 dark:text-zinc-400 leading-relaxed font-medium">
            {isRtl
              ? 'نتعامل حصرياً مع كبرى الشركات الهندسية ومصنعي قطع الغيار الأصلية لضمان أعلى مستويات الأمان والأداء الرياضي والمطابقة التامة لمواصفات سيارتك.'
              : 'We partner directly with tier-1 global engineering manufacturers to provide verified genuine parts backed by certified warranty.'}
          </p>
        </div>

        {/* Search & Tier Filters */}
        <div className="mt-8 flex flex-col sm:flex-row gap-3 items-center justify-between">
          <div className="relative w-full sm:w-80">
            <input
              type="text"
              value={searchBrand}
              onChange={(e) => setSearchBrand(e.target.value)}
              placeholder={isRtl ? 'ابحث عن اسم الماركة...' : 'Search brand name...'}
              className="w-full bg-slate-50 dark:bg-[#181b22] border border-slate-200 dark:border-zinc-700 rounded-2xl px-4 py-2.5 ps-10 text-xs text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-zinc-500 focus:outline-none focus:border-red-500 font-medium shadow-xs"
            />
            <Search className="w-4 h-4 text-slate-400 dark:text-zinc-400 absolute start-3.5 top-1/2 -translate-y-1/2" />
          </div>

          {/* Tier buttons */}
          <div className="flex items-center gap-1.5 bg-slate-50 dark:bg-[#181b22] p-1.5 rounded-2xl border border-slate-200 dark:border-zinc-700/80 self-stretch sm:self-auto justify-center shadow-xs">
            {['all', 'Performance', 'OEM', 'Ultra'].map((tier) => (
              <button
                key={tier}
                onClick={() => setSelectedTier(tier)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                  selectedTier === tier
                    ? 'bg-red-600 text-white shadow'
                    : 'text-slate-600 dark:text-zinc-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                {tier === 'all' ? (isRtl ? 'الكل' : 'All') : tier}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Brands Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredBrands.map((brand) => {
          const partsCount = PRODUCTS.filter(p => p.brand.toLowerCase() === brand.name.toLowerCase()).length;
          
          return (
            <div
              key={brand.id}
              className="bg-white dark:bg-[#13161c] border border-slate-200/90 dark:border-zinc-800/90 rounded-3xl p-6 flex flex-col justify-between gap-5 hover:border-slate-300 dark:hover:border-zinc-700 hover:shadow-xl transition-all group shadow-sm"
            >
              <div>
                {/* Brand Header */}
                <div className="flex items-center justify-between gap-3 mb-4">
                  <div className={`px-4 py-2 rounded-2xl bg-gradient-to-r ${brand.color} text-white font-black tracking-widest text-sm shadow-md`}>
                    {brand.logoText}
                  </div>

                  <span className="px-3 py-1 rounded-full text-[11px] font-black bg-slate-100 dark:bg-zinc-800 border border-slate-200 dark:border-zinc-700 text-slate-700 dark:text-zinc-300">
                    {brand.tier}
                  </span>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs text-slate-500 dark:text-zinc-400 font-semibold">
                    <span>{brand.country} • Est. {brand.founded}</span>
                    <span className="text-red-600 dark:text-red-400 font-bold">{partsCount > 0 ? `${partsCount} ${isRtl ? 'قطع متوفرة' : 'parts'}` : (isRtl ? 'متوفر حسب الطلب' : 'Available on request')}</span>
                  </div>

                  <h3 className="text-base font-black text-slate-900 dark:text-white group-hover:text-red-600 dark:group-hover:text-red-400 transition-colors">
                    {brand.name}
                  </h3>

                  <p className="text-xs font-bold text-slate-700 dark:text-zinc-300">
                    {isRtl ? brand.specialtyAr : brand.specialtyEn}
                  </p>

                  <p className="text-xs text-slate-500 dark:text-zinc-400 leading-relaxed line-clamp-3 font-medium">
                    {isRtl ? brand.descAr : brand.descEn}
                  </p>
                </div>
              </div>

              {/* Action Button */}
              <button
                onClick={() => handleBrandSelect(brand.name)}
                className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-2xl bg-slate-100 dark:bg-zinc-800/90 hover:bg-red-600 hover:text-white text-slate-800 dark:text-zinc-200 font-bold text-xs transition-all shadow-xs"
              >
                <span>{isRtl ? `تصفح قطع ${brand.name}` : `View ${brand.name} Catalog`}</span>
                {isRtl ? <ArrowLeft className="w-3.5 h-3.5" /> : <ArrowRight className="w-3.5 h-3.5" />}
              </button>
            </div>
          );
        })}
      </div>

      {/* Featured Sample Products from Top Brands */}
      <div className="mt-12 space-y-5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <Sparkles className="w-5 h-5 text-red-500" />
            <h2 className="text-lg sm:text-xl font-black text-slate-900 dark:text-white">
              {isRtl ? 'أبرز قطع الغيار المختارة من هذه الماركات' : 'Featured Genuine Parts from Top Brands'}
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
          {PRODUCTS.slice(0, 4).map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </div>
  );
};
