import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import { 
  Lock, 
  CheckCircle2, 
  ShieldCheck, 
  CreditCard, 
  ArrowLeft, 
  ArrowRight, 
  FileText,
  Truck,
  Check
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatPrice } from '../data/translations';

export const Checkout: React.FC = () => {
  const { 
    language, 
    currency, 
    t, 
    cart, 
    cartSubtotalUSD, 
    createOrder, 
    setActiveView, 
    lastCreatedOrder,
    user 
  } = useStore();

  const isRtl = language === 'ar';
  const isArabic = language === 'ar';

  const [deliveryMethod, setDeliveryMethod] = useState<'standard' | 'express'>('standard');
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'cod'>('card');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [orderComplete, setOrderComplete] = useState(false);

  const [formData, setFormData] = useState({
    email: user?.email || 'customer@example.com',
    firstName: user?.fullName ? user.fullName.split(' ')[0] : 'Ahmed',
    lastName: user?.fullName ? user.fullName.split(' ').slice(1).join(' ') : 'Ali',
    phone: user?.phone || '+966 50 123 4567',
    address: user?.address || 'King Fahd Road, Al Olaya',
    apartment: user?.apartment || 'Bldg 4, Suite 12',
    city: user?.city || 'Riyadh',
    country: user?.country || 'Saudi Arabia',
    state: user?.state || 'Riyadh Province',
    postalCode: user?.postalCode || '12214'
  });

  const shippingCost = deliveryMethod === 'express' ? 15.00 : 0.00;
  const taxRate = 0.08;
  const taxCost = cartSubtotalUSD * taxRate;
  const totalAmountUSD = cartSubtotalUSD + shippingCost + taxCost;

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    setTimeout(() => {
      const newOrder = createOrder({
        status: 'Processing',
        statusAr: 'قيد التجهيز',
        items: cart.map(item => ({
          productId: item.product.id,
          nameAr: item.product.nameAr,
          nameEn: item.product.nameEn,
          brand: item.product.brand,
          partNumber: item.product.partNumber,
          price: item.product.priceUSD,
          quantity: item.quantity,
          image: item.product.images[0]
        })),
        subtotal: cartSubtotalUSD,
        shipping: shippingCost,
        tax: taxCost,
        total: totalAmountUSD,
        currency,
        shippingAddress: {
          fullName: `${formData.firstName} ${formData.lastName}`,
          email: formData.email,
          phone: formData.phone,
          address: formData.address,
          apartment: formData.apartment,
          city: formData.city,
          country: formData.country,
          state: formData.state,
          postalCode: formData.postalCode
        },
        deliveryMethod: deliveryMethod === 'standard' ? 'Standard Shipping (3-5 days)' : 'Express Shipping (1-2 days)',
        paymentMethod: paymentMethod === 'card' ? 'Credit Card (Visa/MasterCard)' : 'Cash on Delivery'
      });

      setIsSubmitting(false);
      setOrderComplete(true);

      try {
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 }
        });
      } catch (err) {
        // Safe fallback
      }
    }, 800);
  };

  if (orderComplete && lastCreatedOrder) {
    return (
      <div className="bg-white dark:bg-[#13161c] border border-slate-200/90 dark:border-zinc-800/90 rounded-3xl p-8 sm:p-12 text-center max-w-2xl mx-auto space-y-6 shadow-sm dark:shadow-2xl animate-in zoom-in-95 duration-200">
        <div className="w-20 h-20 rounded-3xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mx-auto shadow-md">
          <CheckCircle2 className="w-10 h-10" />
        </div>

        <div className="space-y-2">
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white">
            {t.orderSuccessTitle}
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-zinc-400 font-medium">
            {t.orderSuccessDesc} <strong className="text-red-600 dark:text-red-400 font-mono text-base font-black">{lastCreatedOrder.id}</strong>
          </p>
        </div>

        {/* Order Card Preview */}
        <div className="bg-slate-50 dark:bg-[#12141a] border border-slate-200 dark:border-zinc-800 rounded-2xl p-5 text-start space-y-3 text-xs shadow-xs">
          <div className="flex justify-between text-slate-500 dark:text-zinc-400">
            <span>{t.date}:</span>
            <span className="text-slate-900 dark:text-white font-bold">{lastCreatedOrder.date}</span>
          </div>
          <div className="flex justify-between text-slate-500 dark:text-zinc-400">
            <span>{t.status}:</span>
            <span className="px-2.5 py-0.5 rounded-full bg-amber-500/15 text-amber-600 dark:text-amber-300 font-black">
              {language === 'ar' ? lastCreatedOrder.statusAr : lastCreatedOrder.status}
            </span>
          </div>
          <div className="flex justify-between text-slate-500 dark:text-zinc-400">
            <span>{t.total}:</span>
            <span className="text-slate-900 dark:text-white font-black text-sm">
              {formatPrice(lastCreatedOrder.total, currency, isArabic)}
            </span>
          </div>
          <div className="flex justify-between text-slate-500 dark:text-zinc-400">
            <span>{t.shippingAddress}:</span>
            <span className="text-slate-700 dark:text-zinc-300 text-end font-medium">
              {lastCreatedOrder.shippingAddress.address}, {lastCreatedOrder.shippingAddress.city}, {lastCreatedOrder.shippingAddress.country}
            </span>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-4">
          <button
            onClick={() => setActiveView('account')}
            className="w-full sm:w-auto px-6 py-3 bg-red-600 hover:bg-red-700 text-white font-black text-xs rounded-2xl shadow-lg transition-colors flex items-center justify-center gap-2"
          >
            <FileText className="w-4 h-4" />
            <span>{language === 'ar' ? 'عرض سجل طلباتي' : 'View Order in Profile'}</span>
          </button>
          <button
            onClick={() => setActiveView('home')}
            className="w-full sm:w-auto px-6 py-3 bg-slate-100 dark:bg-zinc-800 hover:bg-slate-200 dark:hover:bg-zinc-700 text-slate-800 dark:text-zinc-200 font-bold text-xs rounded-2xl transition-colors shadow-xs"
          >
            {t.backToHome}
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handlePlaceOrder} className="space-y-8 text-start">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Shipping Information Form */}
        <div className="lg:col-span-7 bg-white dark:bg-[#13161c] border border-slate-200/90 dark:border-zinc-800/90 rounded-3xl p-6 sm:p-8 space-y-6 shadow-sm dark:shadow-xl">
          <h1 className="text-xl font-black text-slate-900 dark:text-white tracking-tight border-b border-slate-100 dark:border-zinc-800 pb-3">
            {t.shippingInformation}
          </h1>

          {/* 1. Contact Information */}
          <div className="space-y-3">
            <h2 className="text-xs font-black uppercase tracking-wider text-slate-800 dark:text-zinc-300">
              {t.contactInformation}
            </h2>
            <div>
              <label className="text-[11px] font-bold text-slate-600 dark:text-zinc-400 block mb-1">
                {t.emailAddress}
              </label>
              <input
                type="email"
                required
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                className="w-full bg-slate-50 dark:bg-[#12141a] border border-slate-200 dark:border-zinc-700 rounded-2xl px-4 py-2.5 text-xs text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-zinc-500 focus:outline-none focus:border-red-500 font-medium shadow-xs"
                placeholder="name@example.com"
              />
            </div>
          </div>

          {/* 2. Shipping Address Fields */}
          <div className="space-y-3 pt-2">
            <h2 className="text-xs font-black uppercase tracking-wider text-slate-800 dark:text-zinc-300">
              {t.shippingAddress}
            </h2>

            {/* First & Last Name */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="text-[11px] font-bold text-slate-600 dark:text-zinc-400 block mb-1">
                  {t.firstName}
                </label>
                <input
                  type="text"
                  required
                  name="firstName"
                  value={formData.firstName}
                  onChange={handleInputChange}
                  className="w-full bg-slate-50 dark:bg-[#12141a] border border-slate-200 dark:border-zinc-700 rounded-2xl px-4 py-2.5 text-xs text-slate-900 dark:text-white focus:outline-none focus:border-red-500 font-medium shadow-xs"
                  placeholder="First name"
                />
              </div>
              <div>
                <label className="text-[11px] font-bold text-slate-600 dark:text-zinc-400 block mb-1">
                  {t.lastName}
                </label>
                <input
                  type="text"
                  required
                  name="lastName"
                  value={formData.lastName}
                  onChange={handleInputChange}
                  className="w-full bg-slate-50 dark:bg-[#12141a] border border-slate-200 dark:border-zinc-700 rounded-2xl px-4 py-2.5 text-xs text-slate-900 dark:text-white focus:outline-none focus:border-red-500 font-medium shadow-xs"
                  placeholder="Last name"
                />
              </div>
            </div>

            {/* Address */}
            <div>
              <label className="text-[11px] font-bold text-slate-600 dark:text-zinc-400 block mb-1">
                {t.address}
              </label>
              <input
                type="text"
                required
                name="address"
                value={formData.address}
                onChange={handleInputChange}
                className="w-full bg-slate-50 dark:bg-[#12141a] border border-slate-200 dark:border-zinc-700 rounded-2xl px-4 py-2.5 text-xs text-slate-900 dark:text-white focus:outline-none focus:border-red-500 font-medium shadow-xs"
                placeholder="Street address, building, district"
              />
            </div>

            {/* Apartment & City */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="text-[11px] font-bold text-slate-600 dark:text-zinc-400 block mb-1">
                  {t.apartment}
                </label>
                <input
                  type="text"
                  name="apartment"
                  value={formData.apartment}
                  onChange={handleInputChange}
                  className="w-full bg-slate-50 dark:bg-[#12141a] border border-slate-200 dark:border-zinc-700 rounded-2xl px-4 py-2.5 text-xs text-slate-900 dark:text-white focus:outline-none focus:border-red-500 font-medium shadow-xs"
                  placeholder="Apt, Suite, Unit"
                />
              </div>
              <div>
                <label className="text-[11px] font-bold text-slate-600 dark:text-zinc-400 block mb-1">
                  {t.city}
                </label>
                <input
                  type="text"
                  required
                  name="city"
                  value={formData.city}
                  onChange={handleInputChange}
                  className="w-full bg-slate-50 dark:bg-[#12141a] border border-slate-200 dark:border-zinc-700 rounded-2xl px-4 py-2.5 text-xs text-slate-900 dark:text-white focus:outline-none focus:border-red-500 font-medium shadow-xs"
                  placeholder="City"
                />
              </div>
            </div>

            {/* Country & State */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="text-[11px] font-bold text-slate-600 dark:text-zinc-400 block mb-1">
                  {t.countryRegion}
                </label>
                <select
                  name="country"
                  value={formData.country}
                  onChange={handleInputChange}
                  aria-label={t.countryRegion}
                  className="w-full bg-slate-50 dark:bg-[#12141a] border border-slate-200 dark:border-zinc-700 rounded-2xl px-4 py-2.5 text-xs text-slate-900 dark:text-white focus:outline-none focus:border-red-500 cursor-pointer font-bold shadow-xs"
                >
                  <option value="Saudi Arabia">Saudi Arabia (المملكة العربية السعودية)</option>
                  <option value="United Arab Emirates">United Arab Emirates (الإمارات العربية المتحدة)</option>
                  <option value="Egypt">Egypt (مصر)</option>
                  <option value="Qatar">Qatar (قطر)</option>
                  <option value="Kuwait">Kuwait (الكويت)</option>
                  <option value="United States">United States</option>
                  <option value="Germany">Germany</option>
                </select>
              </div>
              <div>
                <label className="text-[11px] font-bold text-slate-600 dark:text-zinc-400 block mb-1">
                  {t.stateProvince}
                </label>
                <input
                  type="text"
                  name="state"
                  value={formData.state}
                  onChange={handleInputChange}
                  className="w-full bg-slate-50 dark:bg-[#12141a] border border-slate-200 dark:border-zinc-700 rounded-2xl px-4 py-2.5 text-xs text-slate-900 dark:text-white focus:outline-none focus:border-red-500 font-medium shadow-xs"
                  placeholder="State / Province"
                />
              </div>
            </div>

            {/* Postal Code & Phone */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="text-[11px] font-bold text-slate-600 dark:text-zinc-400 block mb-1">
                  {t.postalCode}
                </label>
                <input
                  type="text"
                  required
                  name="postalCode"
                  value={formData.postalCode}
                  onChange={handleInputChange}
                  className="w-full bg-slate-50 dark:bg-[#12141a] border border-slate-200 dark:border-zinc-700 rounded-2xl px-4 py-2.5 text-xs text-slate-900 dark:text-white focus:outline-none focus:border-red-500 font-medium shadow-xs"
                  placeholder="Postal Code"
                />
              </div>
              <div>
                <label className="text-[11px] font-bold text-slate-600 dark:text-zinc-400 block mb-1">
                  {t.phoneNumber}
                </label>
                <input
                  type="tel"
                  required
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  className="w-full bg-slate-50 dark:bg-[#12141a] border border-slate-200 dark:border-zinc-700 rounded-2xl px-4 py-2.5 text-xs text-slate-900 dark:text-white focus:outline-none focus:border-red-500 font-medium shadow-xs"
                  placeholder="+966 50 123 4567"
                />
              </div>
            </div>
          </div>

          {/* 3. Delivery Method */}
          <div className="space-y-3 pt-2 border-t border-slate-100 dark:border-zinc-800">
            <h2 className="text-xs font-black uppercase tracking-wider text-slate-800 dark:text-zinc-300">
              {t.deliveryMethod}
            </h2>

            <div className="space-y-2">
              <label 
                onClick={() => setDeliveryMethod('standard')}
                className={`flex items-center justify-between p-3.5 rounded-2xl border cursor-pointer transition-colors shadow-xs ${
                  deliveryMethod === 'standard'
                    ? 'border-red-600 bg-red-500/5 text-slate-900 dark:text-white'
                    : 'border-slate-200 dark:border-zinc-800 bg-slate-50 dark:bg-[#12141a] text-slate-700 dark:text-zinc-300 hover:border-slate-300 dark:hover:border-zinc-700'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className={`w-4 h-4 rounded-full border flex items-center justify-center ${
                    deliveryMethod === 'standard' ? 'border-red-600 bg-red-600' : 'border-slate-400 dark:border-zinc-600'
                  }`}>
                    {deliveryMethod === 'standard' && <div className="w-1.5 h-1.5 rounded-full bg-white" />}
                  </div>
                  <span className="text-xs font-bold">{t.standardShipping}</span>
                </div>
              </label>

              <label 
                onClick={() => setDeliveryMethod('express')}
                className={`flex items-center justify-between p-3.5 rounded-2xl border cursor-pointer transition-colors shadow-xs ${
                  deliveryMethod === 'express'
                    ? 'border-red-600 bg-red-500/5 text-slate-900 dark:text-white'
                    : 'border-slate-200 dark:border-zinc-800 bg-slate-50 dark:bg-[#12141a] text-slate-700 dark:text-zinc-300 hover:border-slate-300 dark:hover:border-zinc-700'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className={`w-4 h-4 rounded-full border flex items-center justify-center ${
                    deliveryMethod === 'express' ? 'border-red-600 bg-red-600' : 'border-slate-400 dark:border-zinc-600'
                  }`}>
                    {deliveryMethod === 'express' && <div className="w-1.5 h-1.5 rounded-full bg-white" />}
                  </div>
                  <span className="text-xs font-bold">{t.expressShipping}</span>
                </div>
              </label>
            </div>
          </div>
        </div>

        {/* Right Column: Order Summary */}
        <div className="lg:col-span-5 bg-white dark:bg-[#13161c] border border-slate-200/90 dark:border-zinc-800/90 rounded-3xl p-6 sm:p-8 space-y-6 shadow-sm dark:shadow-xl sticky top-28">
          <h2 className="text-lg font-black text-slate-900 dark:text-white tracking-tight border-b border-slate-100 dark:border-zinc-800 pb-3">
            {t.orderSummary}
          </h2>

          {/* Items Preview List */}
          <div className="space-y-3 divide-y divide-slate-100 dark:divide-zinc-800/80 max-h-72 overflow-y-auto pe-1">
            {cart.map(({ product, quantity }) => {
              const itemTotal = product.priceUSD * quantity;
              const name = isArabic ? product.nameAr : product.nameEn;

              return (
                <div key={product.id} className="pt-3 first:pt-0 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="w-14 h-14 rounded-2xl bg-slate-50 dark:bg-[#12141a] border border-slate-200 dark:border-zinc-800 p-1.5 flex items-center justify-center flex-shrink-0">
                      <img src={product.images[0]} alt={name} className="max-h-full max-w-full object-contain" />
                    </div>
                    <div>
                      <h3 className="text-xs font-bold text-slate-900 dark:text-white line-clamp-1">
                        {name}
                      </h3>
                      <p className="text-[11px] text-slate-500 dark:text-zinc-400 font-medium">
                        Qty {quantity}
                      </p>
                    </div>
                  </div>

                  <div className="text-xs font-black text-slate-900 dark:text-white flex-shrink-0">
                    {formatPrice(itemTotal, currency, isArabic)}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Cost Breakdown */}
          <div className="space-y-2.5 pt-3 border-t border-slate-100 dark:border-zinc-800 text-xs sm:text-sm">
            <div className="flex items-center justify-between text-slate-600 dark:text-zinc-400 font-medium">
              <span>{t.subtotal}</span>
              <span className="font-bold text-slate-900 dark:text-white">
                {formatPrice(cartSubtotalUSD, currency, isArabic)}
              </span>
            </div>
            <div className="flex items-center justify-between text-slate-600 dark:text-zinc-400 font-medium">
              <span>{t.shipping}</span>
              <span className="font-bold text-emerald-600 dark:text-emerald-400">
                {shippingCost === 0 ? t.free : formatPrice(shippingCost, currency, isArabic)}
              </span>
            </div>
            <div className="flex items-center justify-between text-slate-600 dark:text-zinc-400 font-medium">
              <span>{t.tax}</span>
              <span className="font-bold text-slate-900 dark:text-white">
                {formatPrice(taxCost, currency, isArabic)}
              </span>
            </div>

            <div className="border-t border-slate-100 dark:border-zinc-800 pt-3 flex items-center justify-between text-base font-black text-slate-900 dark:text-white">
              <span>{t.total}</span>
              <span className="text-xl text-red-600 dark:text-red-500 font-black">
                {formatPrice(totalAmountUSD, currency, isArabic)}
              </span>
            </div>
          </div>

          {/* Place Order Button */}
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full py-4 rounded-2xl bg-red-600 hover:bg-red-700 disabled:opacity-50 text-white font-black text-xs shadow-xl shadow-red-600/30 transition-all flex items-center justify-center gap-2 transform active:scale-98"
          >
            {isSubmitting ? (
              <span className="inline-block w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
            ) : (
              <>
                <Lock className="w-4 h-4" />
                <span>{t.placeOrder}</span>
              </>
            )}
          </button>

          {/* Secure Payment Badges */}
          <div className="pt-2 flex flex-col items-center gap-2 text-xs text-slate-500 dark:text-zinc-400">
            <div className="flex items-center gap-1.5 text-[11px] font-medium">
              <Lock className="w-3.5 h-3.5 text-slate-400 dark:text-zinc-400" />
              <span>Secure payment encryption 256-bit</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-0.5 bg-slate-100 dark:bg-zinc-800 text-slate-800 dark:text-white font-bold text-[10px] rounded-lg border border-slate-200 dark:border-zinc-700">VISA</span>
              <span className="px-2.5 py-0.5 bg-slate-100 dark:bg-zinc-800 text-slate-800 dark:text-white font-bold text-[10px] rounded-lg border border-slate-200 dark:border-zinc-700">MasterCard</span>
              <span className="px-2.5 py-0.5 bg-slate-100 dark:bg-zinc-800 text-slate-800 dark:text-white font-bold text-[10px] rounded-lg border border-slate-200 dark:border-zinc-700">MADA</span>
            </div>
          </div>
        </div>
      </div>
    </form>
  );
};
