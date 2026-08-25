import React, { useState } from 'react';
import { 
  User, 
  History, 
  MapPin, 
  CreditCard, 
  LogOut, 
  CheckCircle2, 
  Clock, 
  Truck, 
  Eye, 
  X,
  ShieldCheck
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatPrice } from '../data/translations';
import { Order } from '../types';

export const AccountDashboard: React.FC = () => {
  const { 
    language, 
    currency, 
    t, 
    user, 
    setUser, 
    orders, 
    setActiveView, 
    showToast 
  } = useStore();

  const [activeTab, setActiveTab] = useState<'profile' | 'orders' | 'addresses' | 'payments'>('profile');
  const [selectedOrderDetails, setSelectedOrderDetails] = useState<Order | null>(null);

  const [profileForm, setProfileForm] = useState({
    fullName: user?.fullName || 'Tariq Al-Mansoor',
    email: user?.email || 'tariq.mansoor@example.com',
    phone: user?.phone || '+966 50 123 4567',
    address: user?.address || '742 King Fahd Road, Suite 100, Riyadh'
  });

  const isArabic = language === 'ar';

  const handleProfileSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (user) {
      setUser({
        ...user,
        fullName: profileForm.fullName,
        email: profileForm.email,
        phone: profileForm.phone,
        address: profileForm.address
      });
    }
    showToast(language === 'ar' ? 'تم حفظ التعديلات بنجاح' : 'Profile updated successfully');
  };

  const handleLogout = () => {
    setUser(null);
    showToast(language === 'ar' ? 'تم تسجيل الخروج' : 'Logged out successfully', 'info');
    setActiveView('home');
  };

  const getStatusBadge = (status: Order['status'], statusAr: string) => {
    if (status === 'Delivered') {
      return (
        <span className="px-2.5 py-1 rounded-full bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 font-black text-[11px] inline-flex items-center gap-1">
          <CheckCircle2 className="w-3 h-3" />
          {isArabic ? statusAr || 'تم التوصيل' : 'Delivered'}
        </span>
      );
    }
    if (status === 'Shipped') {
      return (
        <span className="px-2.5 py-1 rounded-full bg-cyan-500/15 text-cyan-600 dark:text-cyan-400 font-black text-[11px] inline-flex items-center gap-1">
          <Truck className="w-3 h-3" />
          {isArabic ? statusAr || 'تم الشحن' : 'Shipped'}
        </span>
      );
    }
    return (
      <span className="px-2.5 py-1 rounded-full bg-amber-500/15 text-amber-600 dark:text-amber-300 font-black text-[11px] inline-flex items-center gap-1">
        <Clock className="w-3 h-3" />
        {isArabic ? statusAr || 'قيد التجهيز' : 'Processing'}
      </span>
    );
  };

  return (
    <div className="space-y-6 text-start">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Navigation Sidebar */}
        <aside className="lg:col-span-3 bg-white dark:bg-[#13161c] border border-slate-200/90 dark:border-zinc-800/90 rounded-3xl p-3 space-y-1.5 shadow-sm dark:shadow-xl">
          <button
            onClick={() => setActiveTab('profile')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-2xl text-xs font-black transition-all text-start ${
              activeTab === 'profile'
                ? 'bg-red-600 text-white shadow-lg shadow-red-600/30'
                : 'text-slate-600 dark:text-zinc-400 hover:bg-slate-100 dark:hover:bg-zinc-800/80 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            <User className="w-4 h-4" />
            <span>{t.profile}</span>
          </button>

          <button
            onClick={() => setActiveTab('orders')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-2xl text-xs font-black transition-all text-start ${
              activeTab === 'orders'
                ? 'bg-red-600 text-white shadow-lg shadow-red-600/30'
                : 'text-slate-600 dark:text-zinc-400 hover:bg-slate-100 dark:hover:bg-zinc-800/80 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            <History className="w-4 h-4" />
            <span>{t.orderHistory}</span>
          </button>

          <button
            onClick={() => setActiveTab('addresses')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-2xl text-xs font-black transition-all text-start ${
              activeTab === 'addresses'
                ? 'bg-red-600 text-white shadow-lg shadow-red-600/30'
                : 'text-slate-600 dark:text-zinc-400 hover:bg-slate-100 dark:hover:bg-zinc-800/80 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            <MapPin className="w-4 h-4" />
            <span>{t.addresses}</span>
          </button>

          <button
            onClick={() => setActiveTab('payments')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-2xl text-xs font-black transition-all text-start ${
              activeTab === 'payments'
                ? 'bg-red-600 text-white shadow-lg shadow-red-600/30'
                : 'text-slate-600 dark:text-zinc-400 hover:bg-slate-100 dark:hover:bg-zinc-800/80 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            <CreditCard className="w-4 h-4" />
            <span>{t.paymentMethods}</span>
          </button>

          <div className="pt-2 border-t border-slate-100 dark:border-zinc-800">
            <button
              onClick={handleLogout}
              className="w-full flex items-center gap-3 px-4 py-3 rounded-2xl text-xs font-bold text-slate-500 dark:text-zinc-400 hover:bg-red-50 dark:hover:bg-red-950/40 hover:text-red-600 dark:hover:text-red-400 transition-colors text-start"
            >
              <LogOut className="w-4 h-4" />
              <span>{t.logout}</span>
            </button>
          </div>
        </aside>

        {/* Right Dashboard Area */}
        <main className="lg:col-span-9 space-y-6">
          {/* 1. Personal Profile Info Card */}
          <div className="bg-white dark:bg-[#13161c] border border-slate-200/90 dark:border-zinc-800/90 rounded-3xl p-6 sm:p-8 space-y-6 shadow-sm dark:shadow-xl">
            <h2 className="text-xl font-black text-slate-900 dark:text-white tracking-tight border-b border-slate-100 dark:border-zinc-800 pb-3">
              {t.personalProfileInfo}
            </h2>

            <form onSubmit={handleProfileSave} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs text-slate-600 dark:text-zinc-400 block mb-1.5 font-bold">
                    {t.fullName}
                  </label>
                  <input
                    type="text"
                    value={profileForm.fullName}
                    onChange={(e) => setProfileForm(p => ({ ...p, fullName: e.target.value }))}
                    className="w-full bg-slate-50 dark:bg-[#12141a] border border-slate-200 dark:border-zinc-700 rounded-2xl px-4 py-2.5 text-xs text-slate-900 dark:text-white focus:outline-none focus:border-red-500 font-medium shadow-xs"
                  />
                </div>

                <div>
                  <label className="text-xs text-slate-600 dark:text-zinc-400 block mb-1.5 font-bold">
                    {t.emailAddress}
                  </label>
                  <input
                    type="email"
                    value={profileForm.email}
                    onChange={(e) => setProfileForm(p => ({ ...p, email: e.target.value }))}
                    className="w-full bg-slate-50 dark:bg-[#12141a] border border-slate-200 dark:border-zinc-700 rounded-2xl px-4 py-2.5 text-xs text-slate-900 dark:text-white focus:outline-none focus:border-red-500 font-medium shadow-xs"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs text-slate-600 dark:text-zinc-400 block mb-1.5 font-bold">
                    {t.phoneNumber}
                  </label>
                  <input
                    type="text"
                    value={profileForm.phone}
                    onChange={(e) => setProfileForm(p => ({ ...p, phone: e.target.value }))}
                    className="w-full bg-slate-50 dark:bg-[#12141a] border border-slate-200 dark:border-zinc-700 rounded-2xl px-4 py-2.5 text-xs text-slate-900 dark:text-white focus:outline-none focus:border-red-500 font-medium shadow-xs"
                  />
                </div>

                <div>
                  <label className="text-xs text-slate-600 dark:text-zinc-400 block mb-1.5 font-bold">
                    {t.shippingAddress}
                  </label>
                  <input
                    type="text"
                    value={profileForm.address}
                    onChange={(e) => setProfileForm(p => ({ ...p, address: e.target.value }))}
                    className="w-full bg-slate-50 dark:bg-[#12141a] border border-slate-200 dark:border-zinc-700 rounded-2xl px-4 py-2.5 text-xs text-slate-900 dark:text-white focus:outline-none focus:border-red-500 font-medium shadow-xs"
                  />
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => showToast(language === 'ar' ? 'تم إرسال رابط تغيير كلمة المرور لبريدك الإلكتروني' : 'Password reset link sent to your email')}
                  className="px-4 py-2 bg-slate-100 dark:bg-zinc-800 hover:bg-slate-200 dark:hover:bg-zinc-700 text-slate-700 dark:text-zinc-200 text-xs font-bold rounded-2xl transition-colors shadow-xs"
                >
                  {t.changePassword}
                </button>

                <button
                  type="submit"
                  className="px-6 py-2.5 bg-red-600 hover:bg-red-700 text-white text-xs font-black rounded-2xl shadow-lg transition-colors"
                >
                  {t.saveChanges}
                </button>
              </div>
            </form>
          </div>

          {/* 2. Past Orders Table */}
          <div className="bg-white dark:bg-[#13161c] border border-slate-200/90 dark:border-zinc-800/90 rounded-3xl p-6 sm:p-8 space-y-4 shadow-sm dark:shadow-xl">
            <h2 className="text-xl font-black text-slate-900 dark:text-white tracking-tight border-b border-slate-100 dark:border-zinc-800 pb-3">
              {t.pastOrders}
            </h2>

            <div className="overflow-x-auto">
              <table className="w-full text-xs text-start">
                <thead>
                  <tr className="border-b border-slate-100 dark:border-zinc-800 text-slate-500 dark:text-zinc-400 font-bold">
                    <th className="py-3 px-4">{t.orderId}</th>
                    <th className="py-3 px-4">{t.date}</th>
                    <th className="py-3 px-4">{t.status}</th>
                    <th className="py-3 px-4">{t.total}</th>
                    <th className="py-3 px-4 text-end">{t.action}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-zinc-800/60">
                  {orders.map((ord) => (
                    <tr key={ord.id} className="hover:bg-slate-50 dark:hover:bg-zinc-800/30 transition-colors">
                      <td className="py-3.5 px-4 font-mono font-black text-slate-900 dark:text-white">
                        {ord.id}
                      </td>
                      <td className="py-3.5 px-4 text-slate-600 dark:text-zinc-300 font-medium">
                        {ord.date}
                      </td>
                      <td className="py-3.5 px-4">
                        {getStatusBadge(ord.status, ord.statusAr)}
                      </td>
                      <td className="py-3.5 px-4 font-black text-slate-900 dark:text-white">
                        {formatPrice(ord.total, currency, isArabic)}
                      </td>
                      <td className="py-3.5 px-4 text-end">
                        <button
                          onClick={() => setSelectedOrderDetails(ord)}
                          className="text-red-600 dark:text-red-400 hover:underline font-black transition-colors"
                        >
                          {t.viewDetails}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </main>
      </div>

      {/* Order Details Modal */}
      {selectedOrderDetails && (
        <div className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center p-4 animate-in fade-in">
          <div className="bg-white dark:bg-[#181b22] border border-slate-200 dark:border-zinc-800 rounded-3xl p-6 sm:p-8 max-w-lg w-full space-y-5 shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-zinc-800 pb-3">
              <h3 className="text-base font-black text-slate-900 dark:text-white flex items-center gap-2">
                <span>{language === 'ar' ? 'تفاصيل الطلب' : 'Order Details'}: {selectedOrderDetails.id}</span>
              </h3>
              <button 
                onClick={() => setSelectedOrderDetails(null)}
                className="p-1.5 rounded-xl text-slate-400 dark:text-zinc-400 hover:bg-slate-100 dark:hover:bg-zinc-800 text-slate-600 dark:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3 max-h-60 overflow-y-auto pe-1 divide-y divide-slate-100 dark:divide-zinc-800">
              {selectedOrderDetails.items.map((item, idx) => (
                <div key={idx} className="pt-2.5 first:pt-0 flex items-center justify-between gap-3 text-xs">
                  <div className="flex items-center gap-3">
                    <img src={item.image} alt={item.nameEn} className="w-10 h-10 rounded-xl object-contain bg-slate-50 dark:bg-[#12141a] p-1 border border-slate-200 dark:border-zinc-800" />
                    <div>
                      <div className="font-bold text-slate-900 dark:text-white">{isArabic ? item.nameAr : item.nameEn}</div>
                      <div className="text-slate-400 dark:text-zinc-500 font-mono text-[10px]">Qty: {item.quantity}</div>
                    </div>
                  </div>
                  <div className="font-black text-slate-900 dark:text-white">
                    {formatPrice(item.price * item.quantity, currency, isArabic)}
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-3 border-t border-slate-100 dark:border-zinc-800 space-y-1.5 text-xs">
              <div className="flex justify-between text-slate-600 dark:text-zinc-400 font-medium">
                <span>{t.subtotal}</span>
                <span className="font-bold text-slate-900 dark:text-white">{formatPrice(selectedOrderDetails.subtotal, currency, isArabic)}</span>
              </div>
              <div className="flex justify-between text-slate-600 dark:text-zinc-400 font-medium">
                <span>{t.shipping}</span>
                <span className="font-bold text-emerald-600 dark:text-emerald-400">{t.free}</span>
              </div>
              <div className="flex justify-between text-base font-black text-slate-900 dark:text-white pt-2 border-t border-slate-100 dark:border-zinc-800">
                <span>{t.total}</span>
                <span className="text-red-600 dark:text-red-500 font-black">{formatPrice(selectedOrderDetails.total, currency, isArabic)}</span>
              </div>
            </div>

            <button
              onClick={() => setSelectedOrderDetails(null)}
              className="w-full py-3 bg-red-600 hover:bg-red-700 text-white font-black text-xs rounded-2xl shadow-lg"
            >
              {language === 'ar' ? 'إغلاق' : 'Close'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
