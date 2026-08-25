import React, { useState } from 'react';
import { 
  Search, 
  ShoppingCart, 
  User, 
  Menu, 
  X, 
  ChevronDown, 
  Globe, 
  Car, 
  Flame, 
  Heart,
  ShieldCheck,
  ChevronRight,
  Package,
  Layers,
  Sparkles,
  Award
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { CATEGORIES } from '../data/products';
import { CurrencyCode, Language, ActiveView } from '../types';
import { formatPrice } from '../data/translations';
import { Logo } from './Logo';

export const Header: React.FC = () => {
  const {
    language,
    setLanguage,
    currency,
    setCurrency,
    t,
    activeView,
    setActiveView,
    cartTotalCount,
    cartSubtotalUSD,
    wishlistProductIds,
    user,
    setIsAuthModalOpen,
    selectedVehicle,
    setIsVehicleModalOpen,
    filters,
    setFilters
  } = useStore();

  const [isCategoryMenuOpen, setIsCategoryMenuOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [searchCategory, setSearchCategory] = useState('all');
  const [searchInput, setSearchInput] = useState(filters.searchQuery);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFilters(prev => ({
      ...prev,
      category: searchCategory,
      searchQuery: searchInput
    }));
    setActiveView('shop');
  };

  const handleCategorySelect = (categoryId: string) => {
    setFilters(prev => ({
      ...prev,
      category: categoryId,
      searchQuery: ''
    }));
    setIsCategoryMenuOpen(false);
    setIsMobileMenuOpen(false);
    setActiveView('shop');
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-white/95 dark:bg-[#0d1015]/95 backdrop-blur-md text-slate-800 dark:text-zinc-100 border-b border-slate-200/80 dark:border-zinc-800/80 shadow-sm dark:shadow-2xl transition-colors duration-200">
      {/* Top Utility Bar - Clean, Ultra-Professional */}
      <div className="border-b border-slate-200/60 dark:border-zinc-800/80 bg-slate-50/90 dark:bg-[#090c10]/95 py-2 px-4 text-xs backdrop-blur-sm">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
          {/* Left: Global Shipping & Genuine OEM Parts notice */}
          <div className="hidden sm:flex items-center gap-4 text-slate-500 dark:text-zinc-400 font-medium text-[11px]">
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
              <span>{language === 'ar' ? 'شحن عالمي سريع ومباشر' : 'Fast Global Direct Dispatch'}</span>
            </div>
            <span className="text-slate-300 dark:text-zinc-700">|</span>
            <div className="flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-red-500" />
              <span>{language === 'ar' ? 'ضمان قطع الغيار الأصلية 100%' : '100% Genuine Certified OEM Parts'}</span>
            </div>
          </div>

          {/* Right: Currency & Language Switcher (Refined & Luxury Design) */}
          <div className="flex items-center gap-2.5 ms-auto">
            {/* Currency Selector - Custom Luxury Badge */}
            <div className="relative flex items-center bg-white dark:bg-[#151922] border border-slate-200 dark:border-zinc-700/80 rounded-xl px-2.5 py-1 shadow-xs hover:border-red-500/50 transition-all">
              <span className="text-[11px] font-bold text-red-500 me-1.5 flex items-center">
                {currency === 'USD' && '$'}
                {currency === 'SAR' && 'ر.س'}
                {currency === 'AED' && 'د.إ'}
                {currency === 'EGP' && 'ج.م'}
                {currency === 'EUR' && '€'}
                {currency === 'TRY' && '₺'}
              </span>
              <select
                value={currency}
                onChange={(e) => setCurrency(e.target.value as CurrencyCode)}
                aria-label="Select Currency"
                className="bg-transparent text-slate-800 dark:text-zinc-200 text-xs font-bold cursor-pointer focus:outline-none pe-4 appearance-none"
              >
                <option value="USD" className="bg-white dark:bg-[#181c24] text-slate-900 dark:text-white">USD - US Dollar ($)</option>
                <option value="SAR" className="bg-white dark:bg-[#181c24] text-slate-900 dark:text-white">SAR - ريال سعودي (ر.س)</option>
                <option value="AED" className="bg-white dark:bg-[#181c24] text-slate-900 dark:text-white">AED - درهم إماراتي (د.إ)</option>
                <option value="EGP" className="bg-white dark:bg-[#181c24] text-slate-900 dark:text-white">EGP - جنيه مصري (ج.م)</option>
                <option value="EUR" className="bg-white dark:bg-[#181c24] text-slate-900 dark:text-white">EUR - Euro (€)</option>
                <option value="TRY" className="bg-white dark:bg-[#181c24] text-slate-900 dark:text-white">TRY - Türk Lirası (₺)</option>
              </select>
              <ChevronDown className="w-3 h-3 text-slate-400 dark:text-zinc-400 absolute end-2 top-1/2 -translate-y-1/2 pointer-events-none" />
            </div>

            {/* Language Switcher - Segmented Pill */}
            <div className="flex items-center bg-white dark:bg-[#151922] border border-slate-200 dark:border-zinc-700/80 rounded-xl p-0.5 shadow-xs">
              <button
                onClick={() => setLanguage('ar')}
                className={`px-3 py-1 rounded-lg text-xs font-black transition-all duration-200 ${
                  language === 'ar' 
                    ? 'bg-red-600 text-white shadow-sm shadow-red-600/30' 
                    : 'text-slate-600 dark:text-zinc-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                العربية
              </button>
              <button
                onClick={() => setLanguage('en')}
                className={`px-3 py-1 rounded-lg text-xs font-black tracking-wide transition-all duration-200 ${
                  language === 'en' 
                    ? 'bg-red-600 text-white shadow-sm shadow-red-600/30' 
                    : 'text-slate-600 dark:text-zinc-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                EN
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Header Bar */}
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between gap-4">
        {/* Brand Logo */}
        <button
          onClick={() => setActiveView('home')}
          className="focus:outline-none flex-shrink-0"
        >
          <Logo size="md" />
        </button>

        {/* Central Search Bar with Categories Dropdown */}
        <form 
          onSubmit={handleSearchSubmit} 
          className="hidden lg:flex flex-1 max-w-2xl items-center bg-slate-100 dark:bg-[#181c24] border border-slate-200 dark:border-zinc-700/80 rounded-2xl overflow-hidden focus-within:border-red-500 focus-within:ring-2 focus-within:ring-red-500/20 transition-all shadow-inner"
        >
          {/* Category Dropdown inside Search */}
          <div className="relative border-e border-slate-200 dark:border-zinc-700/80 bg-slate-200/50 dark:bg-[#13161c]">
            <select
              value={searchCategory}
              onChange={(e) => setSearchCategory(e.target.value)}
              aria-label="Search category"
              className="h-11 px-3.5 bg-transparent text-xs text-slate-700 dark:text-zinc-300 font-semibold focus:outline-none cursor-pointer pe-7 appearance-none"
            >
              <option value="all" className="bg-white dark:bg-[#1c2027] text-slate-800 dark:text-white">{t.allCategories}</option>
              {CATEGORIES.map(cat => (
                <option key={cat.id} value={cat.id} className="bg-white dark:bg-[#1c2027] text-slate-800 dark:text-white">
                  {language === 'ar' ? cat.nameAr : cat.nameEn}
                </option>
              ))}
            </select>
            <ChevronDown className="w-3.5 h-3.5 text-slate-500 dark:text-zinc-400 absolute end-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>

          {/* Search Input */}
          <input
            type="text"
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
            placeholder={t.searchPlaceholder}
            className="flex-1 bg-transparent px-4 py-2.5 text-xs sm:text-sm text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-zinc-500 focus:outline-none font-medium"
          />

          {/* Search Action Button */}
          <button
            type="submit"
            className="h-11 px-6 bg-red-600 hover:bg-red-700 text-white flex items-center justify-center transition-colors font-bold gap-1.5"
            title="Search"
          >
            <Search className="w-4 h-4" />
            <span className="text-xs hidden xl:inline">{language === 'ar' ? 'بحث' : 'Search'}</span>
          </button>
        </form>

        {/* User Account, Wishlist & Cart Action Buttons */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Wishlist Button */}
          <button
            onClick={() => setActiveView('wishlist')}
            className={`p-2 sm:px-3 sm:py-2 rounded-2xl border transition-all flex items-center gap-2 relative ${
              activeView === 'wishlist'
                ? 'bg-red-500/10 border-red-500/40 text-red-600 dark:text-red-400'
                : 'bg-white dark:bg-zinc-800/80 border-slate-200 dark:border-zinc-700/80 hover:bg-slate-50 dark:hover:bg-zinc-800 text-slate-700 dark:text-zinc-300 hover:text-slate-900 dark:hover:text-white shadow-xs'
            }`}
            title={t.wishlist}
          >
            <Heart className={`w-4 h-4 ${wishlistProductIds.length > 0 ? 'text-red-500 fill-red-500' : ''}`} />
            <span className="hidden xl:inline text-xs font-bold">{t.wishlist}</span>
            {wishlistProductIds.length > 0 && (
              <span className="w-4 h-4 rounded-full bg-red-600 text-white text-[10px] font-bold flex items-center justify-center">
                {wishlistProductIds.length}
              </span>
            )}
          </button>

          {/* Account Button */}
          <button
            onClick={() => {
              if (user) {
                setActiveView('account');
              } else {
                setIsAuthModalOpen(true);
              }
            }}
            className={`flex items-center gap-2 p-1.5 sm:px-3 sm:py-2 rounded-2xl border transition-all ${
              activeView === 'account'
                ? 'bg-red-500/10 border-red-500/40 text-red-600 dark:text-white'
                : 'bg-white dark:bg-zinc-800/80 border-slate-200 dark:border-zinc-700/80 hover:bg-slate-50 dark:hover:bg-zinc-800 text-slate-700 dark:text-zinc-300 hover:text-slate-900 dark:hover:text-white shadow-xs'
            }`}
          >
            <div className="w-7 h-7 rounded-xl bg-slate-100 dark:bg-zinc-700 flex items-center justify-center text-slate-700 dark:text-zinc-200">
              <User className="w-4 h-4" />
            </div>
            <div className="hidden xl:block text-start">
              <div className="text-xs font-bold text-slate-900 dark:text-white leading-tight">
                {user ? user.fullName.split(' ')[0] : t.myAccount}
              </div>
              <div className="text-[10px] text-slate-500 dark:text-zinc-400 leading-tight">
                {user ? t.profile : t.signInRegister}
              </div>
            </div>
          </button>

          {/* Cart Button with Total Amount & Badge */}
          <button
            onClick={() => setActiveView('cart')}
            className={`flex items-center gap-2.5 p-1.5 sm:px-3.5 sm:py-2 rounded-2xl border transition-all group ${
              activeView === 'cart'
                ? 'bg-red-600 text-white border-red-500 shadow-md shadow-red-600/20'
                : 'bg-white dark:bg-zinc-800/90 hover:bg-slate-50 dark:hover:bg-zinc-800 border-slate-200 dark:border-zinc-700 hover:border-red-500/50 text-slate-900 dark:text-white shadow-xs'
            }`}
          >
            <div className="relative">
              <ShoppingCart className="w-5 h-5 group-hover:scale-105 transition-transform text-red-600 dark:text-red-500 group-hover:text-red-700" />
              {cartTotalCount > 0 && (
                <span className="absolute -top-2 -end-2 w-4 h-4 rounded-full bg-red-600 text-white text-[10px] font-black flex items-center justify-center ring-2 ring-white dark:ring-[#121418]">
                  {cartTotalCount}
                </span>
              )}
            </div>
            <div className="hidden sm:block text-start">
              <div className="text-[10px] text-slate-500 dark:text-zinc-400 group-hover:text-slate-700 dark:group-hover:text-zinc-200 leading-none">{t.cart}</div>
              <div className="text-xs font-extrabold leading-tight text-slate-900 dark:text-white">
                {formatPrice(cartSubtotalUSD, currency, language === 'ar')}
              </div>
            </div>
          </button>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden p-2 rounded-2xl bg-white dark:bg-zinc-800 border border-slate-200 dark:border-zinc-700 text-slate-700 dark:text-zinc-200 hover:text-slate-900 dark:hover:text-white"
          >
            {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Search Bar */}
      <div className="lg:hidden px-4 pb-3">
        <form onSubmit={handleSearchSubmit} className="flex items-center bg-slate-100 dark:bg-[#1c2027] border border-slate-200 dark:border-zinc-700 rounded-2xl overflow-hidden">
          <input
            type="text"
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
            placeholder={t.searchPlaceholder}
            className="flex-1 bg-transparent px-3.5 py-2 text-xs text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-zinc-500 focus:outline-none"
          />
          <button type="submit" className="px-4 py-2 bg-red-600 text-white font-bold">
            <Search className="w-4 h-4" />
          </button>
        </form>
      </div>

      {/* Modern Navigation Bar with Active Highlighting */}
      <div className="border-t border-slate-200/80 dark:border-zinc-800/80 bg-slate-50/90 dark:bg-[#11141b]/90 px-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
          {/* Categories Button with Dropdown */}
          <div className="relative">
            <button
              onClick={() => setIsCategoryMenuOpen(!isCategoryMenuOpen)}
              className="flex items-center gap-2.5 bg-red-600 hover:bg-red-700 text-white px-4 py-2.5 rounded-t-xl font-extrabold text-xs sm:text-sm transition-colors shadow-sm"
            >
              <Menu className="w-4 h-4" />
              <span>{t.categories}</span>
              <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${isCategoryMenuOpen ? 'rotate-180' : ''}`} />
            </button>

            {/* Dropdown Menu */}
            {isCategoryMenuOpen && (
              <div className="absolute top-full start-0 w-64 bg-white dark:bg-[#161a22] border border-slate-200 dark:border-zinc-700/80 rounded-b-2xl shadow-2xl z-50 overflow-hidden divide-y divide-slate-100 dark:divide-zinc-800/80 animate-in fade-in slide-in-from-top-2 duration-150">
                {CATEGORIES.map(cat => (
                  <button
                    key={cat.id}
                    onClick={() => handleCategorySelect(cat.id)}
                    className="w-full flex items-center justify-between px-4 py-3 text-xs sm:text-sm text-slate-700 dark:text-zinc-200 hover:bg-red-600 hover:text-white transition-colors group text-start font-medium"
                  >
                    <span>{language === 'ar' ? cat.nameAr : cat.nameEn}</span>
                    <span className="text-[10px] text-slate-500 dark:text-zinc-400 group-hover:text-white bg-slate-100 dark:bg-zinc-800 group-hover:bg-red-700 px-2 py-0.5 rounded-full font-bold">
                      {cat.count}
                    </span>
                  </button>
                ))}
                <button
                  onClick={() => handleCategorySelect('all')}
                  className="w-full flex items-center justify-between px-4 py-3 text-xs font-extrabold text-red-600 dark:text-red-400 hover:bg-slate-50 dark:hover:bg-zinc-800 text-start"
                >
                  <span>{t.viewAllParts}</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>

          {/* Desktop Nav Links with Active Route Indicators */}
          <nav className="hidden md:flex items-center gap-1.5 lg:gap-2">
            {[
              { view: 'home' as ActiveView, label: t.home },
              { view: 'shop' as ActiveView, label: t.shop },
              { view: 'brands' as ActiveView, label: t.brands },
              { view: 'deals' as ActiveView, label: t.deals, icon: <Flame className="w-3.5 h-3.5 text-amber-500 animate-pulse" /> },
              { view: 'about' as ActiveView, label: t.aboutUs },
              { view: 'contact' as ActiveView, label: t.contact }
            ].map(item => {
              const isActive = activeView === item.view;
              return (
                <button
                  key={item.view}
                  onClick={() => setActiveView(item.view)}
                  className={`px-3.5 py-2 text-xs sm:text-sm font-bold rounded-xl transition-all duration-150 flex items-center gap-1.5 ${
                    isActive
                      ? 'bg-red-600/10 text-red-600 dark:text-red-400 border border-red-500/25 shadow-xs font-black'
                      : 'text-slate-600 dark:text-zinc-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-zinc-800/70'
                  }`}
                >
                  {item.icon}
                  <span>{item.label}</span>
                </button>
              );
            })}

            {/* Vehicle Selector Direct Nav */}
            <button
              onClick={() => setIsVehicleModalOpen(true)}
              className={`px-3.5 py-2 text-xs sm:text-sm font-bold flex items-center gap-2 rounded-xl border transition-all ${
                selectedVehicle
                  ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/30'
                  : 'text-slate-700 dark:text-zinc-200 border-slate-200 dark:border-zinc-700/80 hover:bg-slate-100 dark:hover:bg-zinc-800/80'
              }`}
            >
              <Car className="w-4 h-4 text-red-500" />
              <span>{selectedVehicle ? `${selectedVehicle.year} ${selectedVehicle.make} ${selectedVehicle.model}` : t.vehicleMatcher}</span>
            </button>
          </nav>

          {/* Right Quality Assurance Indicator */}
          <div className="hidden xl:flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-100/70 dark:bg-zinc-800/60 border border-slate-200/60 dark:border-zinc-700/60 text-xs font-bold text-slate-700 dark:text-zinc-300">
            <ShieldCheck className="w-4 h-4 text-emerald-500 flex-shrink-0" />
            <span>{t.guaranteedFitment}</span>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden bg-white dark:bg-[#141720] border-t border-slate-200 dark:border-zinc-800 px-4 py-4 space-y-3 animate-in slide-in-from-top-4 duration-200">
          <div className="grid grid-cols-2 gap-2 pb-3 border-b border-slate-100 dark:border-zinc-800">
            <button
              onClick={() => { setActiveView('home'); setIsMobileMenuOpen(false); }}
              className={`p-2.5 rounded-xl text-xs font-bold text-center border ${
                activeView === 'home' ? 'bg-red-600 text-white border-red-600' : 'bg-slate-50 dark:bg-zinc-800 border-slate-200 dark:border-zinc-700 text-slate-800 dark:text-zinc-200'
              }`}
            >
              {t.home}
            </button>
            <button
              onClick={() => { setActiveView('shop'); setIsMobileMenuOpen(false); }}
              className={`p-2.5 rounded-xl text-xs font-bold text-center border ${
                activeView === 'shop' ? 'bg-red-600 text-white border-red-600' : 'bg-slate-50 dark:bg-zinc-800 border-slate-200 dark:border-zinc-700 text-slate-800 dark:text-zinc-200'
              }`}
            >
              {t.shop}
            </button>
            <button
              onClick={() => { setActiveView('brands'); setIsMobileMenuOpen(false); }}
              className={`p-2.5 rounded-xl text-xs font-bold text-center border ${
                activeView === 'brands' ? 'bg-red-600 text-white border-red-600' : 'bg-slate-50 dark:bg-zinc-800 border-slate-200 dark:border-zinc-700 text-slate-800 dark:text-zinc-200'
              }`}
            >
              {t.brands}
            </button>
            <button
              onClick={() => { setActiveView('deals'); setIsMobileMenuOpen(false); }}
              className={`p-2.5 rounded-xl text-xs font-bold text-center border ${
                activeView === 'deals' ? 'bg-red-600 text-white border-red-600' : 'bg-slate-50 dark:bg-zinc-800 border-slate-200 dark:border-zinc-700 text-amber-600 dark:text-amber-400'
              }`}
            >
              {t.deals}
            </button>
            <button
              onClick={() => { setActiveView('about'); setIsMobileMenuOpen(false); }}
              className={`p-2.5 rounded-xl text-xs font-bold text-center border ${
                activeView === 'about' ? 'bg-red-600 text-white border-red-600' : 'bg-slate-50 dark:bg-zinc-800 border-slate-200 dark:border-zinc-700 text-slate-800 dark:text-zinc-200'
              }`}
            >
              {t.aboutUs}
            </button>
            <button
              onClick={() => { setActiveView('contact'); setIsMobileMenuOpen(false); }}
              className={`p-2.5 rounded-xl text-xs font-bold text-center border ${
                activeView === 'contact' ? 'bg-red-600 text-white border-red-600' : 'bg-slate-50 dark:bg-zinc-800 border-slate-200 dark:border-zinc-700 text-slate-800 dark:text-zinc-200'
              }`}
            >
              {t.contact}
            </button>
          </div>

          <button
            onClick={() => { setIsVehicleModalOpen(true); setIsMobileMenuOpen(false); }}
            className="w-full py-2.5 px-4 bg-emerald-500/15 border border-emerald-500/30 text-emerald-600 dark:text-emerald-400 rounded-xl text-xs font-bold flex items-center justify-center gap-2"
          >
            <Car className="w-4 h-4" />
            <span>{selectedVehicle ? `${selectedVehicle.year} ${selectedVehicle.make} ${selectedVehicle.model}` : t.vehicleMatcher}</span>
          </button>
        </div>
      )}
    </header>
  );
};
