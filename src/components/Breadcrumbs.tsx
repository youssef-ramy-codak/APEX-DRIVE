import React from 'react';
import { ChevronRight, ChevronLeft, ArrowLeft, ArrowRight, Car, CheckCircle2 } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { ActiveView } from '../types';
import { CATEGORIES } from '../data/products';

interface BreadcrumbsProps {
  customItems?: { label: string; view?: ActiveView; action?: () => void }[];
}

export const Breadcrumbs: React.FC<BreadcrumbsProps> = ({ customItems }) => {
  const { 
    language, 
    activeView, 
    setActiveView, 
    selectedProduct, 
    filters, 
    setFilters,
    selectedVehicle,
    setIsVehicleModalOpen,
    t 
  } = useStore();
  
  const isRtl = language === 'ar';
  const SepIcon = isRtl ? ChevronLeft : ChevronRight;

  // Build the breadcrumb path automatically
  let items: { label: string; view?: ActiveView; action?: () => void }[] = [
    { label: t.home, view: 'home' }
  ];

  if (customItems) {
    items = [{ label: t.home, view: 'home' }, ...customItems];
  } else if (activeView === 'shop') {
    items.push({ label: t.shop, view: 'shop' });
    if (filters.category && filters.category !== 'all') {
      const cat = CATEGORIES.find(c => c.id === filters.category);
      if (cat) {
        items.push({ 
          label: isRtl ? cat.nameAr : cat.nameEn,
          action: () => setFilters(prev => ({ ...prev, category: cat.id }))
        });
      }
    }
  } else if (activeView === 'product' || activeView === 'product-detail') {
    items.push({ label: t.shop, view: 'shop' });
    if (selectedProduct) {
      const cat = CATEGORIES.find(c => c.id === selectedProduct.category);
      if (cat) {
        items.push({ 
          label: isRtl ? cat.nameAr : cat.nameEn,
          action: () => {
            setFilters(prev => ({ ...prev, category: cat.id }));
            setActiveView('shop');
          }
        });
      }
      items.push({ 
        label: isRtl ? selectedProduct.nameAr : selectedProduct.nameEn 
      });
    }
  } else if (activeView === 'cart') {
    items.push({ label: t.cart });
  } else if (activeView === 'checkout') {
    items.push({ label: t.cart, view: 'cart' });
    items.push({ label: t.shippingInformation });
  } else if (activeView === 'account') {
    items.push({ label: t.myAccount });
  } else if (activeView === 'wishlist') {
    items.push({ label: t.wishlist });
  } else if (activeView === 'brands') {
    items.push({ label: t.brands });
  } else if (activeView === 'deals') {
    items.push({ label: t.deals });
  } else if (activeView === 'about') {
    items.push({ label: t.aboutUs });
  } else if (activeView === 'contact') {
    items.push({ label: t.contact });
  } else if (activeView === 'order-success') {
    items.push({ label: t.orderSuccessTitle });
  }

  // Handle go back logic
  const handleGoBack = () => {
    if (activeView === 'product' || activeView === 'product-detail') {
      setActiveView('shop');
    } else if (activeView === 'checkout') {
      setActiveView('cart');
    } else if (activeView === 'cart' || activeView === 'wishlist' || activeView === 'brands' || activeView === 'deals' || activeView === 'about' || activeView === 'contact') {
      setActiveView('shop');
    } else {
      setActiveView('home');
    }
  };

  if (activeView === 'home') {
    return null; // No breadcrumbs on home
  }

  return (
    <div className="w-full bg-white dark:bg-[#13161c] border border-slate-200/90 dark:border-zinc-800/90 rounded-2xl px-4 py-2.5 mb-6 flex flex-wrap items-center justify-between gap-3 text-xs shadow-sm">
      {/* Navigation Trail */}
      <div className="flex items-center gap-1.5 flex-wrap text-slate-600 dark:text-zinc-400">
        <button
          onClick={handleGoBack}
          className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-slate-100 dark:bg-zinc-800 hover:bg-slate-200 dark:hover:bg-zinc-700 text-slate-800 dark:text-zinc-200 transition-colors me-2 font-bold"
          title={t.backButton}
        >
          {isRtl ? <ArrowRight className="w-3.5 h-3.5" /> : <ArrowLeft className="w-3.5 h-3.5" />}
          <span>{t.backButton}</span>
        </button>

        <span className="text-slate-400 dark:text-zinc-500 font-bold hidden sm:inline">{t.youAreHere}</span>

        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          return (
            <React.Fragment key={idx}>
              {idx > 0 && <SepIcon className="w-3.5 h-3.5 text-slate-400 dark:text-zinc-600 flex-shrink-0" />}
              {isLast ? (
                <span className="text-red-600 dark:text-red-400 font-extrabold truncate max-w-[200px] sm:max-w-[320px]">
                  {item.label}
                </span>
              ) : (
                <button
                  onClick={() => {
                    if (item.action) {
                      item.action();
                    } else if (item.view) {
                      setActiveView(item.view);
                    }
                  }}
                  className="hover:text-slate-900 dark:hover:text-zinc-100 transition-colors truncate max-w-[140px] sm:max-w-[200px] font-bold"
                >
                  {item.label}
                </button>
              )}
            </React.Fragment>
          );
        })}
      </div>

      {/* Vehicle Context Indicator */}
      <div className="flex items-center gap-2">
        <button
          onClick={() => setIsVehicleModalOpen(true)}
          className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-xl text-xs font-bold transition-all ${
            selectedVehicle 
              ? 'bg-emerald-500/10 border border-emerald-500/30 text-emerald-600 dark:text-emerald-400 hover:bg-emerald-500/20' 
              : 'bg-slate-100 dark:bg-zinc-800/80 border border-slate-200 dark:border-zinc-700 hover:bg-slate-200 dark:hover:bg-zinc-700 text-slate-700 dark:text-zinc-300'
          }`}
        >
          <Car className="w-3.5 h-3.5 text-red-500 flex-shrink-0" />
          <span className="truncate max-w-[180px]">
            {selectedVehicle 
              ? `${selectedVehicle.year} ${selectedVehicle.make} ${selectedVehicle.model}` 
              : t.vehicleMatcher}
          </span>
          {selectedVehicle && <CheckCircle2 className="w-3 h-3 text-emerald-500 ms-1 flex-shrink-0" />}
        </button>
      </div>
    </div>
  );
};
