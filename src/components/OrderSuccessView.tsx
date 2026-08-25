import React from 'react';
import { 
  CheckCircle2, 
  Package, 
  Truck, 
  Download, 
  ArrowRight, 
  ArrowLeft, 
  Clock, 
  MapPin, 
  ShieldCheck, 
  User, 
  Printer,
  ChevronRight
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatPrice } from '../data/translations';

export const OrderSuccessView: React.FC = () => {
  const { language, t, currency, orders, setActiveView, user } = useStore();
  const isRtl = language === 'ar';

  // Get latest order if available, or fallback
  const latestOrder = orders.length > 0 ? orders[0] : null;
  const orderId = latestOrder ? latestOrder.id : 'APX-98241';
  const trackingNumber = 'TRK-' + Math.floor(100000000 + Math.random() * 900000000);

  const TRACKING_STEPS = [
    { titleAr: 'تم استلام وتأكيد الطلب', titleEn: 'Order Received & Confirmed', date: 'اليوم / Today', done: true },
    { titleAr: 'الفحص الفني والتجهيز بالمستودع', titleEn: 'Technical Inspection & Packing', date: 'خلال ساعتين / In 2h', done: true },
    { titleAr: 'تم تسليم الشحنة لشركة النقل', titleEn: 'Dispatched with Carrier', date: 'غداً صباحاً / Tomorrow', done: false },
    { titleAr: 'التوصيل والتسليم لباب منزلك', titleEn: 'Out for Delivery to Your Door', date: '3-4 أيام / 3-4 Days', done: false }
  ];

  return (
    <div className="max-w-3xl mx-auto space-y-8 animate-in fade-in zoom-in-95 duration-200">
      {/* Celebration Header Card */}
      <div className="bg-white dark:bg-[#13161c] border border-emerald-500/30 rounded-3xl p-6 sm:p-10 text-center relative overflow-hidden shadow-sm dark:shadow-2xl">
        <div className="w-20 h-20 rounded-3xl bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border border-emerald-500/30 flex items-center justify-center mx-auto mb-4 shadow-lg shadow-emerald-500/10">
          <CheckCircle2 className="w-12 h-12" />
        </div>

        <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight mb-2">
          {isRtl ? 'تم تأكيد طلبك بنجاح!' : 'Order Placed Successfully!'}
        </h1>

        <p className="text-xs sm:text-sm text-slate-600 dark:text-zinc-300 max-w-lg mx-auto leading-relaxed mb-6 font-medium">
          {isRtl
            ? 'شكراً لتسوقك من أبيكس درايف لقطع الغيار العالمية. تم إرسال تفاصيل الفاتورة وتأكيد الشحن إلى بريدك الإلكتروني.'
            : 'Thank you for choosing ApexDrive Global Auto Parts. Your order details and tracking receipt have been dispatched to your email.'}
        </p>

        {/* Order & Tracking Pill */}
        <div className="inline-flex flex-wrap items-center justify-center gap-4 bg-slate-50 dark:bg-[#0d1015] border border-slate-200 dark:border-zinc-800 rounded-2xl px-5 py-3 text-xs shadow-xs">
          <div>
            <span className="text-slate-500 dark:text-zinc-400 block text-[10px] uppercase font-black">{t.orderId}:</span>
            <span className="text-slate-900 dark:text-white font-mono font-black">{orderId}</span>
          </div>
          <div className="h-6 w-px bg-slate-200 dark:bg-zinc-800 hidden sm:block" />
          <div>
            <span className="text-slate-500 dark:text-zinc-400 block text-[10px] uppercase font-black">{isRtl ? 'رقم التتبع الدولي:' : 'Tracking Number:'}</span>
            <span className="text-red-600 dark:text-red-400 font-mono font-black">{trackingNumber}</span>
          </div>
        </div>
      </div>

      {/* Tracking Timeline */}
      <div className="bg-white dark:bg-[#13161c] border border-slate-200/90 dark:border-zinc-800/90 rounded-3xl p-6 sm:p-8 space-y-6 shadow-sm dark:shadow-xl">
        <div className="flex items-center justify-between pb-4 border-b border-slate-100 dark:border-zinc-800">
          <div className="flex items-center gap-2">
            <Truck className="w-5 h-5 text-red-600 dark:text-red-500" />
            <h2 className="text-sm sm:text-base font-black text-slate-900 dark:text-white">
              {isRtl ? 'مراحل شحن وتجهيز الطلب' : 'Real-Time Delivery Progress'}
            </h2>
          </div>
          <span className="text-xs font-black text-emerald-600 dark:text-emerald-400 bg-emerald-500/15 px-3 py-1 rounded-full border border-emerald-500/20">
            {isRtl ? 'قيد التجهيز السريع' : 'In Fulfillment'}
          </span>
        </div>

        <div className="space-y-6">
          {TRACKING_STEPS.map((step, idx) => (
            <div key={idx} className="flex items-start gap-4 relative">
              {idx < TRACKING_STEPS.length - 1 && (
                <div 
                  className={`absolute top-6 ${isRtl ? 'right-3.5' : 'left-3.5'} w-0.5 h-10 ${
                    step.done ? 'bg-emerald-500' : 'bg-slate-200 dark:bg-zinc-700'
                  }`} 
                />
              )}

              <div className={`w-7 h-7 rounded-2xl flex items-center justify-center text-xs flex-shrink-0 z-10 ${
                step.done 
                  ? 'bg-emerald-500 text-white font-black shadow-xs' 
                  : 'bg-slate-100 dark:bg-zinc-800 text-slate-400 dark:text-zinc-500 border border-slate-200 dark:border-zinc-700'
              }`}>
                {step.done ? '✓' : idx + 1}
              </div>

              <div className="flex-1 flex flex-col sm:flex-row sm:items-center justify-between gap-1 text-xs">
                <span className={`font-bold ${step.done ? 'text-slate-900 dark:text-white' : 'text-slate-500 dark:text-zinc-400'}`}>
                  {isRtl ? step.titleAr : step.titleEn}
                </span>
                <span className="text-[11px] text-slate-400 dark:text-zinc-500 font-mono">
                  {step.date}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Action Buttons: Return to Shop, View in Account, Print */}
      <div className="flex flex-col sm:flex-row gap-3 pt-2">
        <button
          onClick={() => setActiveView('shop')}
          className="flex-1 py-3.5 px-6 rounded-2xl bg-red-600 hover:bg-red-700 text-white font-black text-xs shadow-lg shadow-red-600/30 transition-all flex items-center justify-center gap-2"
        >
          <span>{t.continueShopping}</span>
          {isRtl ? <ArrowLeft className="w-4 h-4" /> : <ArrowRight className="w-4 h-4" />}
        </button>

        <button
          onClick={() => setActiveView('account')}
          className="flex-1 py-3.5 px-6 rounded-2xl bg-slate-100 dark:bg-zinc-800 hover:bg-slate-200 dark:hover:bg-zinc-700 text-slate-800 dark:text-zinc-200 hover:text-slate-900 dark:hover:text-white font-bold text-xs border border-slate-200 dark:border-zinc-700 transition-all flex items-center justify-center gap-2 shadow-xs"
        >
          <User className="w-4 h-4" />
          <span>{isRtl ? 'عرض سجل طلباتي' : 'View in My Orders'}</span>
        </button>

        <button
          onClick={() => window.print()}
          className="py-3.5 px-4 rounded-2xl bg-slate-100 dark:bg-zinc-800 hover:bg-slate-200 dark:hover:bg-zinc-700 text-slate-700 dark:text-zinc-300 hover:text-slate-900 dark:hover:text-white text-xs font-bold border border-slate-200 dark:border-zinc-700 transition-all flex items-center justify-center gap-2 shadow-xs"
          title="Print Invoice"
        >
          <Printer className="w-4 h-4" />
          <span className="hidden sm:inline">{isRtl ? 'طباعة' : 'Print'}</span>
        </button>
      </div>
    </div>
  );
};
