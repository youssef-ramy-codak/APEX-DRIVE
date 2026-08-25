import React, { useEffect } from 'react';
import { useStore } from './context/StoreContext';
import { Header } from './components/Header';
import { Breadcrumbs } from './components/Breadcrumbs';
import { CategoriesSidebar } from './components/CategoriesSidebar';
import { HeroBanner } from './components/HeroBanner';
import { HomeSections } from './components/HomeSections';
import { ShopCatalog } from './components/ShopCatalog';
import { ProductDetail } from './components/ProductDetail';
import { ShoppingCart } from './components/ShoppingCart';
import { Checkout } from './components/Checkout';
import { AccountDashboard } from './components/AccountDashboard';
import { WishlistView } from './components/WishlistView';
import { BrandsView } from './components/BrandsView';
import { DealsView } from './components/DealsView';
import { AboutView } from './components/AboutView';
import { ContactView } from './components/ContactView';
import { OrderSuccessView } from './components/OrderSuccessView';
import { VehicleModal } from './components/VehicleModal';
import { AuthModal } from './components/AuthModal';
import { Footer } from './components/Footer';
import { CheckCircle2, AlertCircle, Info, X } from 'lucide-react';

export function App() {
  const { 
    activeView, 
    language, 
    toasts, 
    removeToast 
  } = useStore();

  // Scroll to top on view changes
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [activeView]);

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#0e1015] text-slate-900 dark:text-zinc-100 flex flex-col font-sans selection:bg-red-600 selection:text-white transition-colors duration-200">
      {/* Sticky Top Nav & Search Bar */}
      <Header />

      {/* Main Container Content */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        {/* Navigation Breadcrumbs & Current Location Tracker */}
        <Breadcrumbs />

        {/* VIEW: HOME */}
        {activeView === 'home' && (
          <div className="space-y-12">
            {/* Top Row: Left Categories Sidebar + Right Hero Slider & 4 Value Props */}
            <div className="flex flex-col lg:flex-row gap-6 items-start">
              {/* Left Categories Sidebar */}
              <CategoriesSidebar />

              {/* Right Hero Slider & 4 Feature Boxes */}
              <div className="flex-1 w-full min-w-0">
                <HeroBanner />
              </div>
            </div>

            {/* Bottom Sections: Shop By Category & Best Selling Parts */}
            <HomeSections />
          </div>
        )}

        {/* VIEW: SHOP CATALOG */}
        {activeView === 'shop' && <ShopCatalog />}

        {/* VIEW: PRODUCT DETAIL */}
        {(activeView === 'product' || activeView === 'product-detail') && <ProductDetail />}

        {/* VIEW: SHOPPING CART */}
        {activeView === 'cart' && <ShoppingCart />}

        {/* VIEW: CHECKOUT & SHIPPING */}
        {activeView === 'checkout' && <Checkout />}

        {/* VIEW: USER ACCOUNT & ORDERS */}
        {activeView === 'account' && <AccountDashboard />}

        {/* VIEW: WISHLIST */}
        {activeView === 'wishlist' && <WishlistView />}

        {/* VIEW: GLOBAL BRANDS */}
        {activeView === 'brands' && <BrandsView />}

        {/* VIEW: FLASH DEALS & PROMOS */}
        {activeView === 'deals' && <DealsView />}

        {/* VIEW: ABOUT & QUALITY ASSURANCE */}
        {activeView === 'about' && <AboutView />}

        {/* VIEW: CONTACT & TECHNICAL SUPPORT */}
        {activeView === 'contact' && <ContactView />}

        {/* VIEW: ORDER SUCCESS & TRACKING */}
        {activeView === 'order-success' && <OrderSuccessView />}
      </main>

      {/* Global Modals */}
      <VehicleModal />
      <AuthModal />

      {/* Global Floating Toast Notifications */}
      <div className="fixed bottom-6 end-6 z-50 flex flex-col gap-2 max-w-sm w-full pointer-events-none">
        {toasts.map((toast) => (
          <div
            key={toast.id}
            className={`pointer-events-auto p-4 rounded-2xl border shadow-2xl flex items-center justify-between gap-3 text-xs font-semibold animate-in slide-in-from-bottom-5 duration-200 ${
              toast.type === 'success'
                ? 'bg-white dark:bg-[#181b22] border-emerald-500/40 text-emerald-700 dark:text-emerald-300'
                : toast.type === 'error'
                ? 'bg-white dark:bg-[#181b22] border-red-500/40 text-red-700 dark:text-red-300'
                : 'bg-white dark:bg-[#181b22] border-cyan-500/40 text-cyan-700 dark:text-cyan-300'
            }`}
          >
            <div className="flex items-center gap-2.5">
              {toast.type === 'success' && <CheckCircle2 className="w-4 h-4 text-emerald-500 flex-shrink-0" />}
              {toast.type === 'error' && <AlertCircle className="w-4 h-4 text-red-500 flex-shrink-0" />}
              {toast.type === 'info' && <Info className="w-4 h-4 text-cyan-500 flex-shrink-0" />}
              <span>{toast.message}</span>
            </div>

            <button
              onClick={() => removeToast(toast.id)}
              className="p-1 rounded-lg text-slate-400 hover:text-slate-700 dark:text-zinc-400 dark:hover:text-white"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        ))}
      </div>

      {/* Footer */}
      <Footer />
    </div>
  );
}

export default App;
