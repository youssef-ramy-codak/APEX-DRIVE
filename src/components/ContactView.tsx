import React, { useState } from 'react';
import { 
  Headphones, 
  Mail, 
  Phone, 
  MapPin, 
  MessageSquare, 
  Send, 
  CheckCircle2, 
  ChevronDown, 
  ShieldCheck, 
  Car,
  Clock,
  Sparkles
} from 'lucide-react';
import { useStore } from '../context/StoreContext';

export const ContactView: React.FC = () => {
  const { language, t, addToast, setIsVehicleModalOpen } = useStore();
  const isRtl = language === 'ar';

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: 'fitment',
    vin: '',
    message: ''
  });

  const [isSubmitted, setIsSubmitted] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      addToast(isRtl ? 'يرجى تعبئة الحقول المطلوبة' : 'Please fill all required fields', 'error');
      return;
    }
    setIsSubmitted(true);
    addToast(
      isRtl ? 'تم استلام استفسارك بنجاح وسيتواصل معك مهندسنا الفني قريباً' : 'Inquiry received. A technical advisor will respond shortly.',
      'success'
    );
  };

  const FAQS = [
    {
      qAr: 'كيف أتأكد أن قطعة الغيار مطابقة بنسبة 100% لسيارتي؟',
      qEn: 'How can I ensure 100% part compatibility with my vehicle?',
      aAr: 'يمكنك استخدام أداة "كراج سيارتي" أعلى الصفحة لاختيار سنة وموديل سيارتك، أو إدخال رقم الشاسيه (VIN) المكون من 17 خانة في رسالة الدعم وسيقوم مهندسونا بمطابقة كود الـ OEM بدقة متناهية.',
      aEn: 'You can use the "My Garage" vehicle selector in the header, or provide your 17-digit VIN in this form so our automotive engineers can verify the exact OEM interchange code.'
    },
    {
      qAr: 'ما هي مدة وتكلفة الشحن والتوصيل؟',
      qEn: 'What are the delivery times and shipping costs?',
      aAr: 'نوفر شحناً قياسياً مجانياً لجميع الطلبات المؤهلة (3-5 أيام عمل)، بالإضافة إلى خدمة الشحن السريع الممتاز (1-2 يوم عمل) مع تتبع فوري للشحنة لحظة بلحظة.',
      aEn: 'We provide free standard delivery (3-5 business days) on all eligible orders, as well as expedited express shipping (1-2 business days) with real-time tracking.'
    },
    {
      qAr: 'هل جميع قطع الغيار أصلية ومشمولة بالضمان؟',
      qEn: 'Are all parts genuine OEM and backed by warranty?',
      aAr: 'نعم، 100% من منتجات أبيكس درايف أصلية ومعتمدة وتأتي في تغليف المصنع مع باركود التتبع وضمان رسمي يمتد من 12 إلى 24 شهراً ضد عيوب الصناعة.',
      aEn: 'Yes, 100% of parts on ApexDrive are certified OEM from tier-1 manufacturers, shipped in original packaging with a 12-to-24 month warranty.'
    },
    {
      qAr: 'ما هي سياسة الاستبدال والإرجاع؟',
      qEn: 'What is your return and exchange policy?',
      aAr: 'نقدم سياسة إرجاع واستبدال مرنة وسلسة خلال 14 يوماً من استلام الطلب طالما أن القطعة في حالتها وتغليفها الأصليين ولم يتم تركيبها.',
      aEn: 'We offer an easy 14-day return and exchange policy from delivery date, provided the component remains uninstalled in its original packaging.'
    }
  ];

  return (
    <div className="space-y-10 animate-in fade-in duration-200 text-start">
      {/* Top Banner */}
      <div className="relative rounded-3xl bg-white dark:bg-[#13161c] border border-slate-200/90 dark:border-zinc-800/90 p-6 sm:p-10 shadow-sm dark:shadow-2xl">
        <div className="max-w-2xl space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-red-500/10 border border-red-500/20 text-red-600 dark:text-red-400 text-xs font-black">
            <Headphones className="w-4 h-4" />
            <span>{isRtl ? 'مركز الدعم والاستشارات الهندسية 24/7' : '24/7 Technical Support & Part Inquiries'}</span>
          </div>

          <h1 className="text-2xl sm:text-4xl font-black text-slate-900 dark:text-white tracking-tight leading-tight">
            {isRtl ? 'نحن هنا لمساعدتك في اختيار القطعة المناسبة' : 'Expert Mechanical & Fitment Assistance'}
          </h1>

          <p className="text-xs sm:text-sm text-slate-600 dark:text-zinc-300 leading-relaxed font-medium">
            {isRtl
              ? 'هل لديك استفسار حول كود OEM، أو توافق شاسيه سيارتك، أو حالة شحنتك؟ فريق مهندسي قطع الغيار في أبيكس درايف جاهز لخدمتك على مدار الساعة.'
              : 'Need help finding an interchange OEM number, verifying chassis compatibility, or tracking a shipment? Our team is available 24/7.'}
          </p>
        </div>
      </div>

      {/* Main Grid: Form + Direct Contact Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left / Contact Form (7 Cols) */}
        <div className="lg:col-span-7 bg-white dark:bg-[#13161c] border border-slate-200/90 dark:border-zinc-800/90 rounded-3xl p-6 sm:p-8 shadow-sm dark:shadow-xl">
          <div className="flex items-center justify-between mb-6 pb-4 border-b border-slate-100 dark:border-zinc-800">
            <div>
              <h2 className="text-lg font-black text-slate-900 dark:text-white">
                {isRtl ? 'أرسل استفسارك الفني' : 'Send a Technical Inquiry'}
              </h2>
              <p className="text-xs text-slate-500 dark:text-zinc-400 font-medium">
                {isRtl ? 'سيتم الرد خلال أقل من 15 دقيقة' : 'Average response time: under 15 minutes'}
              </p>
            </div>
            <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-xs font-black border border-emerald-500/20">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>{isRtl ? 'متصلون الآن' : 'Engineers Online'}</span>
            </div>
          </div>

          {isSubmitted ? (
            <div className="py-12 flex flex-col items-center justify-center text-center space-y-4 animate-in zoom-in-95 duration-200">
              <div className="w-16 h-16 rounded-3xl bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shadow-md">
                <CheckCircle2 className="w-10 h-10" />
              </div>
              <h3 className="text-xl font-black text-slate-900 dark:text-white">
                {isRtl ? 'تم إرسال طلبك بنجاح!' : 'Message Sent Successfully!'}
              </h3>
              <p className="text-xs text-slate-600 dark:text-zinc-400 max-w-md font-medium">
                {isRtl
                  ? 'شكراً لتواصلك مع أبيكس درايف. سيتواصل معك أحد مهندسينا الفنيين عبر البريد الإلكتروني أو الهاتف مع تقرير المطابقة الفني.'
                  : 'Thank you for reaching out to ApexDrive. Our team will review your specs and reach out shortly.'}
              </p>
              <button
                onClick={() => {
                  setIsSubmitted(false);
                  setFormData({ name: '', email: '', phone: '', subject: 'fitment', vin: '', message: '' });
                }}
                className="px-6 py-2.5 rounded-2xl bg-slate-100 dark:bg-zinc-800 hover:bg-slate-200 dark:hover:bg-zinc-700 text-slate-800 dark:text-zinc-200 text-xs font-bold transition-colors"
              >
                {isRtl ? 'إرسال استفسار آخر' : 'Send Another Inquiry'}
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-zinc-300 mb-1.5">
                    {isRtl ? 'الاسم الكامل *' : 'Full Name *'}
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                    placeholder={isRtl ? 'أدخل اسمك' : 'Your name'}
                    className="w-full bg-slate-50 dark:bg-[#181b22] border border-slate-200 dark:border-zinc-700 rounded-2xl px-4 py-2.5 text-xs text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-zinc-500 focus:outline-none focus:border-red-500 font-medium shadow-xs"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-zinc-300 mb-1.5">
                    {isRtl ? 'البريد الإلكتروني *' : 'Email Address *'}
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                    placeholder="name@example.com"
                    className="w-full bg-slate-50 dark:bg-[#181b22] border border-slate-200 dark:border-zinc-700 rounded-2xl px-4 py-2.5 text-xs text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-zinc-500 focus:outline-none focus:border-red-500 font-medium shadow-xs"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-zinc-300 mb-1.5">
                    {isRtl ? 'نوع الاستفسار' : 'Inquiry Subject'}
                  </label>
                  <select
                    value={formData.subject}
                    onChange={(e) => setFormData(prev => ({ ...prev, subject: e.target.value }))}
                    className="w-full bg-slate-50 dark:bg-[#181b22] border border-slate-200 dark:border-zinc-700 rounded-2xl px-4 py-2.5 text-xs text-slate-900 dark:text-white focus:outline-none focus:border-red-500 cursor-pointer font-bold shadow-xs"
                  >
                    <option value="fitment">{isRtl ? 'فحص توافق القطعة مع سيارتي' : 'Vehicle Fitment & Compatibility'}</option>
                    <option value="oem">{isRtl ? 'البحث عن بديل لرقم OEM' : 'OEM Interchange Code Lookup'}</option>
                    <option value="order">{isRtl ? 'متابعة شحنة أو طلب سابق' : 'Order & Tracking Status'}</option>
                    <option value="wholesale">{isRtl ? 'طلبات الجملة والورش' : 'Wholesale & B2B Inquiries'}</option>
                    <option value="warranty">{isRtl ? 'الضمان والاستبدال' : 'Warranty & Returns'}</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-zinc-300 mb-1.5">
                    {isRtl ? 'رقم الشاسيه VIN (اختياري - لمطابقة أضمن)' : 'VIN Number (Optional for fitment)'}
                  </label>
                  <input
                    type="text"
                    value={formData.vin}
                    onChange={(e) => setFormData(prev => ({ ...prev, vin: e.target.value.toUpperCase() }))}
                    placeholder={isRtl ? 'مثال: 4T1B11HK5JU...' : 'e.g. 4T1B11HK5JU...'}
                    className="w-full bg-slate-50 dark:bg-[#181b22] border border-slate-200 dark:border-zinc-700 rounded-2xl px-4 py-2.5 text-xs text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-zinc-500 focus:outline-none focus:border-red-500 font-mono uppercase shadow-xs"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-zinc-300 mb-1.5">
                  {isRtl ? 'تفاصيل الاستفسار أو المشكلة *' : 'Your Message / Inquiry Details *'}
                </label>
                <textarea
                  rows={4}
                  required
                  value={formData.message}
                  onChange={(e) => setFormData(prev => ({ ...prev, message: e.target.value }))}
                  placeholder={isRtl ? 'اكتب كود القطعة، موديل وسنة السيارة، أو أي استفسار...' : 'Specify part number, symptoms, or any compatibility questions...'}
                  className="w-full bg-slate-50 dark:bg-[#181b22] border border-slate-200 dark:border-zinc-700 rounded-2xl px-4 py-2.5 text-xs text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-zinc-500 focus:outline-none focus:border-red-500 resize-none font-medium shadow-xs"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3.5 px-6 rounded-2xl bg-red-600 hover:bg-red-700 text-white font-black text-xs shadow-lg shadow-red-600/30 transition-all flex items-center justify-center gap-2"
              >
                <Send className="w-4 h-4" />
                <span>{isRtl ? 'إرسال الاستفسار الآن' : 'Send Inquiry Now'}</span>
              </button>
            </form>
          )}
        </div>

        {/* Right / Channels & FAQ (5 Cols) */}
        <div className="lg:col-span-5 space-y-6">
          {/* Quick Contacts */}
          <div className="bg-white dark:bg-[#13161c] border border-slate-200/90 dark:border-zinc-800/90 rounded-3xl p-6 space-y-4 shadow-sm dark:shadow-xl">
            <h3 className="text-xs font-black uppercase tracking-wider text-slate-900 dark:text-white pb-3 border-b border-slate-100 dark:border-zinc-800">
              {isRtl ? 'قنوات التواصل المباشرة' : 'Direct Support Channels'}
            </h3>

            <div className="space-y-3 text-xs">
              <div className="flex items-center gap-3 p-3 rounded-2xl bg-slate-50 dark:bg-[#181b22] border border-slate-200 dark:border-zinc-800 shadow-xs">
                <div className="p-2.5 rounded-xl bg-red-500/10 text-red-600 dark:text-red-500">
                  <Mail className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-[10px] text-slate-500 dark:text-zinc-400 font-bold">{isRtl ? 'البريد الإلكتروني للدعم' : 'Email Support'}</div>
                  <div className="font-black text-slate-900 dark:text-white">support@apexdrive-global.com</div>
                </div>
              </div>

              <div className="flex items-center gap-3 p-3 rounded-2xl bg-slate-50 dark:bg-[#181b22] border border-slate-200 dark:border-zinc-800 shadow-xs">
                <div className="p-2.5 rounded-xl bg-red-500/10 text-red-600 dark:text-red-500">
                  <Clock className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-[10px] text-slate-500 dark:text-zinc-400 font-bold">{isRtl ? 'أوقات العمل' : 'Hours of Operation'}</div>
                  <div className="font-black text-slate-900 dark:text-white">{isRtl ? '24 ساعة / 7 أيام في الأسبوع' : '24 Hours / 7 Days a Week'}</div>
                </div>
              </div>
            </div>
          </div>

          {/* FAQ Accordion */}
          <div className="bg-white dark:bg-[#13161c] border border-slate-200/90 dark:border-zinc-800/90 rounded-3xl p-6 space-y-4 shadow-sm dark:shadow-xl">
            <h3 className="text-xs font-black uppercase tracking-wider text-slate-900 dark:text-white pb-3 border-b border-slate-100 dark:border-zinc-800">
              {isRtl ? 'الأسئلة الشائعة حول القطع والضمان' : 'Frequently Asked Questions'}
            </h3>

            <div className="space-y-2">
              {FAQS.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={idx}
                    className="border border-slate-200 dark:border-zinc-800/80 rounded-2xl overflow-hidden bg-slate-50 dark:bg-[#181b22] shadow-xs"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      className="w-full flex items-center justify-between p-3.5 text-start text-xs font-bold text-slate-800 dark:text-zinc-200 hover:text-slate-900 dark:hover:text-white transition-colors"
                    >
                      <span className="pe-2">{isRtl ? faq.qAr : faq.qEn}</span>
                      <ChevronDown className={`w-4 h-4 text-slate-400 dark:text-zinc-400 flex-shrink-0 transition-transform ${isOpen ? 'rotate-180 text-red-500' : ''}`} />
                    </button>
                    {isOpen && (
                      <div className="px-3.5 pb-3.5 text-[11px] text-slate-600 dark:text-zinc-400 leading-relaxed border-t border-slate-200 dark:border-zinc-800/60 pt-2.5 font-medium">
                        {isRtl ? faq.aAr : faq.aEn}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
