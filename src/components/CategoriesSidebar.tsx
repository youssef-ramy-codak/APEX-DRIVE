import React from 'react';
import { 
  Wrench, 
  Disc, 
  Activity, 
  Zap, 
  Filter, 
  Droplet, 
  Flame, 
  Sun,
  Wind,
  Sliders,
  ChevronRight,
  ChevronLeft,
  Headphones, 
  ShieldCheck,
  Award
} from 'lucide-react';
import { useStore } from '../context/StoreContext';

interface SidebarCategory {
  id: string;
  nameAr: string;
  nameEn: string;
  icon: React.ReactNode;
  count?: number;
}

export const CategoriesSidebar: React.FC = () => {
  const { language, t, filters, setFilters, setActiveView } = useStore();
  const isRtl = language === 'ar';

  const SIDEBAR_ITEMS: SidebarCategory[] = [
    { id: 'brakes', nameAr: 'نظام الفرامل', nameEn: 'Brake System', icon: <Disc className="w-4 h-4 text-red-500" />, count: 28 },
    { id: 'engine', nameAr: 'المحرك والتيربو', nameEn: 'Engine & Turbo', icon: <Wrench className="w-4 h-4 text-red-500" />, count: 36 },
    { id: 'suspension', nameAr: 'المساعدين والتعليق', nameEn: 'Suspension & Shocks', icon: <Activity className="w-4 h-4 text-red-500" />, count: 24 },
    { id: 'filters', nameAr: 'الفلاتر وسحب الهواء', nameEn: 'Filters & Intake', icon: <Filter className="w-4 h-4 text-red-500" />, count: 19 },
    { id: 'electrical', nameAr: 'الكهرباء والإشعال', nameEn: 'Electrical & Spark', icon: <Zap className="w-4 h-4 text-red-500" />, count: 26 },
    { id: 'oils', nameAr: 'الزيوت وسوائل الأداء', nameEn: 'Oils & Fluids', icon: <Droplet className="w-4 h-4 text-red-500" />, count: 22 },
    { id: 'cooling', nameAr: 'التبريد والريداتير', nameEn: 'Cooling & Radiators', icon: <Flame className="w-4 h-4 text-red-500" />, count: 16 },
    { id: 'lighting', nameAr: 'الإضاءة والفوانيس', nameEn: 'Lighting & LEDs', icon: <Sun className="w-4 h-4 text-red-500" />, count: 20 },
    { id: 'exhaust', nameAr: 'العوادم والشكمانات', nameEn: 'Performance Exhaust', icon: <Wind className="w-4 h-4 text-red-500" />, count: 14 },
    { id: 'transmission', nameAr: 'ناقل الحركة والكلاتش', nameEn: 'Transmission & Clutch', icon: <Sliders className="w-4 h-4 text-red-500" />, count: 17 }
  ];

  const handleSelect = (categoryId: string) => {
    setFilters(prev => ({
      ...prev,
      category: categoryId,
      searchQuery: ''
    }));
    setActiveView('shop');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <aside className="w-full lg:w-64 flex-shrink-0 flex flex-col gap-4">
      {/* Category List Card */}
      <div className="bg-white dark:bg-[#13161c] border border-slate-200/90 dark:border-zinc-800/90 rounded-3xl p-3 shadow-sm dark:shadow-xl transition-colors">
        <div className="px-3 py-2 border-b border-slate-100 dark:border-zinc-800/80 mb-2 flex items-center justify-between">
          <span className="text-xs font-black uppercase tracking-wider text-slate-800 dark:text-zinc-200">
            {language === 'ar' ? 'أقسام قطع الغيار' : 'Parts Categories'}
          </span>
          <span className="text-[10px] font-bold bg-red-500/10 text-red-600 dark:text-red-400 px-2 py-0.5 rounded-full">
            10 {language === 'ar' ? 'أقسام' : 'Sections'}
          </span>
        </div>

        <div className="space-y-1">
          {SIDEBAR_ITEMS.map((item) => {
            const isSelected = filters.category === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleSelect(item.id)}
                className={`w-full flex items-center justify-between px-3 py-2.5 rounded-2xl text-xs font-bold transition-all group text-start ${
                  isSelected
                    ? 'bg-red-600 text-white shadow-md shadow-red-600/30 font-extrabold'
                    : 'text-slate-700 dark:text-zinc-300 hover:bg-slate-100 dark:hover:bg-zinc-800/80 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className={`p-1.5 rounded-xl transition-colors ${
                    isSelected ? 'bg-white/20 text-white' : 'bg-slate-100 dark:bg-zinc-800 group-hover:bg-slate-200 dark:group-hover:bg-zinc-700'
                  }`}>
                    {item.icon}
                  </div>
                  <span className="truncate">{language === 'ar' ? item.nameAr : item.nameEn}</span>
                </div>

                <div className="flex items-center gap-1">
                  <span className={`text-[10px] px-1.5 py-0.5 rounded-md font-semibold ${
                    isSelected 
                      ? 'bg-white/20 text-white' 
                      : 'bg-slate-100 dark:bg-zinc-800 text-slate-500 dark:text-zinc-400 group-hover:text-slate-800 dark:group-hover:text-zinc-200'
                  }`}>
                    {item.count}
                  </span>
                  {isRtl ? (
                    <ChevronLeft className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity text-slate-400 dark:text-zinc-500" />
                  ) : (
                    <ChevronRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity text-slate-400 dark:text-zinc-500" />
                  )}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* OEM Guaranteed Card */}
      <div 
        onClick={() => setActiveView('about')}
        className="bg-gradient-to-br from-white to-slate-50 dark:from-[#151921] dark:to-[#101319] border border-slate-200/90 dark:border-zinc-800/90 rounded-3xl p-4 shadow-sm dark:shadow-xl text-xs text-slate-600 dark:text-zinc-400 space-y-2 cursor-pointer hover:border-red-500/40 transition-all group"
      >
        <div className="flex items-center gap-2 text-slate-900 dark:text-white font-extrabold text-xs">
          <ShieldCheck className="w-4 h-4 text-emerald-500" />
          <span className="group-hover:text-red-500 transition-colors">
            {language === 'ar' ? 'ضمان قطع أصلية 100%' : '100% Certified OEM Quality'}
          </span>
        </div>
        <p className="text-[11px] leading-relaxed">
          {language === 'ar' 
            ? 'قطع غيار معتمدة برقم تسلسلي موثق وفحص إلكتروني دقيق للشاسيه.'
            : 'Genuine parts backed by manufacturer warranty and precision fitment verification.'}
        </p>
      </div>

      {/* Technical Support Quick CTA */}
      <div 
        onClick={() => setActiveView('contact')}
        className="bg-gradient-to-br from-red-600 to-rose-700 text-white rounded-3xl p-4 shadow-lg shadow-red-600/20 flex items-center justify-between cursor-pointer hover:scale-[1.02] transition-transform"
      >
        <div className="space-y-0.5">
          <div className="text-[10px] uppercase font-black tracking-wider opacity-80">
            {language === 'ar' ? 'استشارة مهندس مجانية' : 'Expert Consultation'}
          </div>
          <div className="text-xs font-black">
            {language === 'ar' ? 'تواصل مع الدعم الفني' : 'Contact Engineering Team'}
          </div>
        </div>
        <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center">
          <Headphones className="w-4 h-4" />
        </div>
      </div>
    </aside>
  );
};
