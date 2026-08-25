import React, { useState } from 'react';
import { 
  Wrench, 
  Mail, 
  Phone, 
  MapPin, 
  ShieldCheck, 
  Send, 
  Heart, 
  Globe, 
  Award, 
  Flame, 
  Car, 
  CheckCircle2,
  ChevronRight,
  Truck,
  RotateCcw,
  Headphones,
  Lock,
  ExternalLink
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { CATEGORIES, BRANDS } from '../data/products';
import { ActiveView } from '../types';
import { Logo } from './Logo';

export const Footer: React.FC = () => {
  const { language, t, setActiveView, setFilters, addToast } = useStore();
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const isRtl = language === 'ar';

  const handleNewsletter = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail.trim()) return;
    addToast(
      isRtl
        ? 'تم اشتراكك في النشرة الإخبارية بنجاح! كود خصم 10% (APEX10) أرسل لبريدك' 
        : 'Subscribed successfully! Use code APEX10 for 10% off your next order.',
      'success'
    );
    setNewsletterEmail('');
  };

  const handleCategoryNav = (cat: string) => {
    setFilters(prev => ({ ...prev, category: cat, searchQuery: '' }));
    setActiveView('shop');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBrandNav = (brandName: string) => {
    setFilters(prev => ({ ...prev, brands: [brandName], category: 'all', searchQuery: '' }));
    setActiveView('shop');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handlePageNav = (view: ActiveView) => {
    setActiveView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="mt-20 border-t border-slate-200/90 dark:border-zinc-800/90 bg-white dark:bg-[#07090d] text-start transition-colors">
      {/* 1. Global Trust & Quality Assurance Strip */}
      <div className="border-b border-slate-200/80 dark:border-zinc-800/80 bg-slate-50/90 dark:bg-[#0c0f15] py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Feature 1 */}
            <div className="flex items-center gap-3.5 bg-white dark:bg-[#141820] p-4 rounded-2xl border border-slate-200/80 dark:border-zinc-800/80 shadow-xs">
              <div className="w-11 h-11 rounded-xl bg-red-500/10 border border-red-500/20 flex items-center justify-center text-red-600 dark:text-red-400 flex-shrink-0">
                <Truck className="w-5 h-5" />
              </div>
              <div className="space-y-0.5">
                <h4 className="text-xs font-black text-slate-900 dark:text-white">
                  {isRtl ? 'شحن وتوزيع عالمي مباشر' : 'Global Express Fulfillment'}
                </h4>
                <p className="text-[11px] text-slate-500 dark:text-zinc-400 font-medium">
                  {isRtl ? 'تجهيز سريع من مراكزنا اللوجستية' : 'Direct dispatch from certified regional hubs'}
                </p>
              </div>
            </div>

            {/* Feature 2 */}
            <div className="flex items-center gap-3.5 bg-white dark:bg-[#141820] p-4 rounded-2xl border border-slate-200/80 dark:border-zinc-800/80 shadow-xs">
              <div className="w-11 h-11 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-600 dark:text-emerald-400 flex-shrink-0">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div className="space-y-0.5">
                <h4 className="text-xs font-black text-slate-900 dark:text-white">
                  {isRtl ? 'ضمان التوافق والأصالة 100%' : '100% Guaranteed OEM Fitment'}
                </h4>
                <p className="text-[11px] text-slate-500 dark:text-zinc-400 font-medium">
                  {isRtl ? 'مطابقة هندسية دقيقة للمصنع' : 'Precision engineering & vehicle matching'}
                </p>
              </div>
            </div>

            {/* Feature 3 */}
            <div className="flex items-center gap-3.5 bg-white dark:bg-[#141820] p-4 rounded-2xl border border-slate-200/80 dark:border-zinc-800/80 shadow-xs">
              <div className="w-11 h-11 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-600 dark:text-blue-400 flex-shrink-0">
                <RotateCcw className="w-5 h-5" />
              </div>
              <div className="space-y-0.5">
                <h4 className="text-xs font-black text-slate-900 dark:text-white">
                  {isRtl ? 'إرجاع واستبدال مرن خلال 30 يوماً' : '30-Day Hassle-Free Returns'}
                </h4>
                <p className="text-[11px] text-slate-500 dark:text-zinc-400 font-medium">
                  {isRtl ? 'ضمان استرداد كامل وسلس' : 'Money-back satisfaction guarantee'}
                </p>
              </div>
            </div>

            {/* Feature 4 */}
            <div className="flex items-center gap-3.5 bg-white dark:bg-[#141820] p-4 rounded-2xl border border-slate-200/80 dark:border-zinc-800/80 shadow-xs">
              <div className="w-11 h-11 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-600 dark:text-amber-400 flex-shrink-0">
                <Headphones className="w-5 h-5" />
              </div>
              <div className="space-y-0.5">
                <h4 className="text-xs font-black text-slate-900 dark:text-white">
                  {isRtl ? 'استشارات فنية وميكانيكية' : 'Expert Mechanical Support'}
                </h4>
                <p className="text-[11px] text-slate-500 dark:text-zinc-400 font-medium">
                  {isRtl ? 'فريق مهندسين متخصص للمساعدة' : 'Assistance by certified auto specialists'}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 2. Top Newsletter Bar */}
      <div className="border-b border-slate-100 dark:border-zinc-800/80 py-10 bg-slate-50/50 dark:bg-[#0a0d12]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="space-y-1 text-center md:text-start">
              <h2 className="text-lg sm:text-xl font-black text-slate-900 dark:text-white">
                {t.newsletterTitle}
              </h2>
              <p className="text-xs text-slate-500 dark:text-zinc-400 max-w-lg font-medium">
                {t.newsletterSubtitle}
              </p>
            </div>

            <form onSubmit={handleNewsletter} className="flex w-full md:w-auto max-w-md gap-2">
              <input
                type="email"
                required
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                placeholder={t.newsletterPlaceholder}
                className="flex-1 bg-white dark:bg-[#151922] border border-slate-200 dark:border-zinc-700 rounded-2xl px-4 py-3 text-xs text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-zinc-500 focus:outline-none focus:border-red-500 min-w-[220px] shadow-xs"
              />
              <button
                type="submit"
                className="px-6 py-3 bg-red-600 hover:bg-red-700 text-white text-xs font-black rounded-2xl shadow-lg shadow-red-600/30 transition-colors flex items-center gap-2 flex-shrink-0"
              >
                <span>{t.subscribe}</span>
                <Send className="w-3.5 h-3.5" />
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* 3. Main Footer Multi-Column Navigation */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          {/* Col 1: Brand & Identity */}
          <div className="lg:col-span-2 space-y-4">
            <button 
              onClick={() => handlePageNav('home')} 
              className="focus:outline-none text-start"
            >
              <Logo size="md" />
            </button>

            <p className="text-xs text-slate-600 dark:text-zinc-400 leading-relaxed max-w-sm font-medium">
              {isRtl 
                ? 'المنصة العالمية الرائدة لتوريد وتوزيع قطع غيار السيارات الأصلية وأنظمة الأداء الرياضي بضمان المصنع المعتمد، وفحص التوافق الإلكتروني التام برقم الشاسيه ورقم القطعة OEM.'
                : 'The premier global platform for certified OEM replacement components, high-performance tuning parts, and guaranteed precision vehicle fitment.'}
            </p>

            {/* International Distribution Network */}
            <div className="space-y-2 text-xs text-slate-600 dark:text-zinc-400 pt-2 font-semibold">
              <div className="flex items-center gap-2.5">
                <Mail className="w-3.5 h-3.5 text-red-500 flex-shrink-0" />
                <span className="text-slate-800 dark:text-zinc-200">contact@apexdrive-global.com</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Globe className="w-3.5 h-3.5 text-red-500 flex-shrink-0" />
                <span className="text-slate-800 dark:text-zinc-200">
                  {isRtl ? 'مستودعات شحن إقليمية: الرياض | دبي | إسطنبول | فرانكفورت' : 'Regional Hubs: Riyadh | Dubai | Istanbul | Frankfurt'}
                </span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-3.5 h-3.5 text-red-500 flex-shrink-0" />
                <span className="text-slate-800 dark:text-zinc-200 font-mono">+1 (800) 555-APEX</span>
              </div>
            </div>
          </div>

          {/* Col 2: Platform Navigation */}
          <div className="space-y-3">
            <h3 className="text-xs font-black uppercase tracking-wider text-slate-900 dark:text-white border-b border-slate-100 dark:border-zinc-800 pb-2">
              {isRtl ? 'أقسام المنصة' : 'Platform Navigation'}
            </h3>
            <ul className="space-y-2 text-xs text-slate-600 dark:text-zinc-400 font-bold">
              <li>
                <button onClick={() => handlePageNav('home')} className="hover:text-red-600 dark:hover:text-red-400 transition-colors">
                  {t.home}
                </button>
              </li>
              <li>
                <button onClick={() => handlePageNav('shop')} className="hover:text-red-600 dark:hover:text-red-400 transition-colors">
                  {t.shop}
                </button>
              </li>
              <li>
                <button onClick={() => handlePageNav('brands')} className="hover:text-red-600 dark:hover:text-red-400 transition-colors flex items-center gap-1">
                  <span>{t.brands}</span>
                  <span className="text-[9px] bg-red-500/10 text-red-500 dark:text-red-400 font-black px-1.5 py-0.2 rounded-md">OEM</span>
                </button>
              </li>
              <li>
                <button onClick={() => handlePageNav('deals')} className="hover:text-amber-500 transition-colors flex items-center gap-1 text-amber-600 dark:text-amber-400">
                  <Flame className="w-3 h-3" />
                  <span>{t.deals}</span>
                  <span className="text-[9px] bg-amber-500/10 text-amber-600 dark:text-amber-400 font-black px-1.5 py-0.2 rounded-md">Sale</span>
                </button>
              </li>
              <li>
                <button onClick={() => handlePageNav('about')} className="hover:text-red-600 dark:hover:text-red-400 transition-colors">
                  {t.aboutUs}
                </button>
              </li>
              <li>
                <button onClick={() => handlePageNav('contact')} className="hover:text-red-600 dark:hover:text-red-400 transition-colors">
                  {t.contact}
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Parts Categories */}
          <div className="space-y-3">
            <h3 className="text-xs font-black uppercase tracking-wider text-slate-900 dark:text-white border-b border-slate-100 dark:border-zinc-800 pb-2">
              {t.categories}
            </h3>
            <ul className="space-y-2 text-xs text-slate-600 dark:text-zinc-400 font-bold">
              {CATEGORIES.slice(0, 6).map(cat => (
                <li key={cat.id}>
                  <button 
                    onClick={() => handleCategoryNav(cat.id)}
                    className="hover:text-red-600 dark:hover:text-red-400 transition-colors truncate max-w-[180px] text-start"
                  >
                    {isRtl ? cat.nameAr : cat.nameEn}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Top International Brands */}
          <div className="space-y-3">
            <h3 className="text-xs font-black uppercase tracking-wider text-slate-900 dark:text-white border-b border-slate-100 dark:border-zinc-800 pb-2">
              {isRtl ? 'الماركات العالمية' : 'Global Brands'}
            </h3>
            <ul className="space-y-2 text-xs text-slate-600 dark:text-zinc-400 font-bold">
              {BRANDS.slice(0, 6).map(brand => (
                <li key={brand.id}>
                  <button 
                    onClick={() => handleBrandNav(brand.name)}
                    className="hover:text-red-600 dark:hover:text-red-400 transition-colors flex items-center justify-between w-full max-w-[180px] text-start"
                  >
                    <span>{brand.name}</span>
                    <span className="text-[10px] text-slate-400 dark:text-zinc-500 font-normal">{brand.country}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* 4. Bottom Row: Security & Payment Certifications */}
        <div className="mt-12 pt-6 border-t border-slate-100 dark:border-zinc-800/80 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-500 dark:text-zinc-400 font-medium">
          <div className="flex items-center gap-2">
            <Lock className="w-3.5 h-3.5 text-emerald-500" />
            <p>© {new Date().getFullYear()} APEXDRIVE GLOBAL AUTO PARTS. All Rights Reserved.</p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2 text-[10px] font-black">
            <span className="bg-slate-100 dark:bg-[#151922] border border-slate-200 dark:border-zinc-800 text-slate-700 dark:text-zinc-300 px-3 py-1 rounded-xl shadow-2xs">VISA</span>
            <span className="bg-slate-100 dark:bg-[#151922] border border-slate-200 dark:border-zinc-800 text-slate-700 dark:text-zinc-300 px-3 py-1 rounded-xl shadow-2xs">MASTERCARD</span>
            <span className="bg-slate-100 dark:bg-[#151922] border border-slate-200 dark:border-zinc-800 text-slate-700 dark:text-zinc-300 px-3 py-1 rounded-xl shadow-2xs">MADA</span>
            <span className="bg-slate-100 dark:bg-[#151922] border border-slate-200 dark:border-zinc-800 text-slate-700 dark:text-zinc-300 px-3 py-1 rounded-xl shadow-2xs">APPLE PAY</span>
            <span className="bg-slate-100 dark:bg-[#151922] border border-slate-200 dark:border-zinc-800 text-slate-700 dark:text-zinc-300 px-3 py-1 rounded-xl shadow-2xs">CASH ON DELIVERY</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

