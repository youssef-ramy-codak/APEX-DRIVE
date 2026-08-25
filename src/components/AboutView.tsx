import React from 'react';
import { 
  ShieldCheck, 
  Award, 
  Globe2, 
  Truck, 
  CheckCircle2, 
  Wrench, 
  Layers, 
  Users, 
  ArrowRight, 
  ArrowLeft,
  Headphones,
  Check
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import logoImg from '../assets/images/apexdrive_logo_1787602476251.jpg';

export const AboutView: React.FC = () => {
  const { language, t, setActiveView } = useStore();
  const isRtl = language === 'ar';

  const STATS = [
    { value: '50,000+', labelAr: 'قطعة غيار معتمدة بالمخازن', labelEn: 'Certified Auto Parts in Stock' },
    { value: '120+', labelAr: 'ماركة تصنيع هندسية عالمية', labelEn: 'Global OEM Manufacturers' },
    { value: '99.8%', labelAr: 'دقة المطابقة والتوافق مع المركبات', labelEn: 'Guaranteed Fitment Accuracy' },
    { value: '45+', labelAr: 'دولة ووجهة شحن دولية ومحلية', labelEn: 'Countries & Logistics Hubs' }
  ];

  const PILLARS = [
    {
      icon: <ShieldCheck className="w-6 h-6 text-red-500" />,
      titleAr: 'أصالة 100% بدون أي مساومة',
      titleEn: '100% Genuine OEM Authenticity',
      descAr: 'نستورد كافة قطع الغيار مباشرة من المصانع الرسمية والموزعين المعتمدين مع باركود وأرقام تتبع أصلية ومطابقة لمواصفات الوكالة.',
      descEn: 'We source exclusively from Tier-1 automotive manufacturers with certified OEM serial tracking and official manufacturer warranties.'
    },
    {
      icon: <Wrench className="w-6 h-6 text-red-500" />,
      titleAr: 'محرك مطابقة هندسي ذكي (VIN)',
      titleEn: 'Precision Fitment Engine',
      descAr: 'قاعدة بيانات متقدمة تربط رقم الشاسيه ومواصفات المحرك بدقة لمنع أي أخطاء في التوافق أو المقاسات قبل الشحن.',
      descEn: 'Our proprietary vehicle matcher verifies exact engine codes, chassis variants, and model years prior to dispatch.'
    },
    {
      icon: <Truck className="w-6 h-6 text-red-500" />,
      titleAr: 'شبكة شحن وتوزيع فائقة السرعة',
      titleEn: 'Global Logistics Hubs',
      descAr: 'مستودعات مجهزة بأحدث تقنيات الفحص والتغليف الآمن لضمان وصول المكونات الحساسة بحالة المصنع خلال 24-48 ساعة.',
      descEn: 'Climate-controlled fulfillment hubs with automated quality checks ensuring your parts arrive fast and securely packaged.'
    },
    {
      icon: <Headphones className="w-6 h-6 text-red-500" />,
      titleAr: 'دعم فني واستشارات ميكانيكية 24/7',
      titleEn: '24/7 Mechanical Expert Support',
      descAr: 'فريق من مهندسي وفنيي السيارات المتخصصين جاهزون دائماً للتحقق من أرقام القطع وتقديم المشورة الفنية قبل الشراء.',
      descEn: 'Dedicated automotive technical specialists available 24/7 to assist with part lookups, interchange numbers, and fitment.'
    }
  ];

  return (
    <div className="space-y-10 animate-in fade-in duration-200 text-start">
      {/* Hero Intro */}
      <div className="relative rounded-3xl bg-white dark:bg-[#13161c] border border-slate-200/90 dark:border-zinc-800/90 p-6 sm:p-12 overflow-hidden shadow-sm dark:shadow-2xl">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-8 relative z-10">
          <div className="max-w-2xl space-y-4">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-red-500/10 border border-red-500/20 text-red-600 dark:text-red-400 text-xs font-black">
              <Globe2 className="w-4 h-4" />
              <span>{isRtl ? 'الهوية والمعايير الهندسية العالمية' : 'Engineering Excellence & Global Standards'}</span>
            </div>

            <h1 className="text-2xl sm:text-4xl font-black text-slate-900 dark:text-white tracking-tight leading-tight">
              {isRtl
                ? 'أبيكس درايف (APEXDRIVE) — المنصة العالمية الموثوقة لقطع غيار السيارات وأنظمة الأداء'
                : 'ApexDrive Global — The World-Class Automotive Parts & Performance Platform'}
            </h1>

            <p className="text-xs sm:text-base text-slate-600 dark:text-zinc-300 leading-relaxed font-medium">
              {isRtl
                ? 'تأسست أبيكس درايف بهدف سد الفجوة بين ملاك السيارات ومصنعي قطع الغيار الأصلية حول العالم. نوفر حلولاً متكاملة تشمل الفحص التلقائي للتوافق، أسعاراً شفافة وعادلة، وشبكة لوجستية تغطي كافة الوجهات بأعلى معايير السرعة والأمان.'
                : 'ApexDrive was founded with a single mission: to deliver uncompromising genuine automotive parts and performance upgrades directly to vehicle owners, mechanics, and racing enthusiasts worldwide.'}
            </p>

            <div className="pt-2 flex flex-wrap gap-3">
              <button
                onClick={() => setActiveView('shop')}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-red-600 hover:bg-red-700 text-white font-black text-xs shadow-lg shadow-red-600/30 transition-all"
              >
                <span>{t.shopNow}</span>
                {isRtl ? <ArrowLeft className="w-4 h-4" /> : <ArrowRight className="w-4 h-4" />}
              </button>

              <button
                onClick={() => setActiveView('contact')}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-slate-100 dark:bg-zinc-800 hover:bg-slate-200 dark:hover:bg-zinc-700 text-slate-800 dark:text-zinc-200 font-bold text-xs border border-slate-200 dark:border-zinc-700 transition-all shadow-xs"
              >
                <span>{t.contact}</span>
              </button>
            </div>
          </div>

          {/* Logo 3D Emblem Showcase */}
          <div className="relative flex-shrink-0">
            <div className="w-48 h-48 sm:w-56 sm:h-56 rounded-3xl overflow-hidden bg-black border-2 border-red-500/40 shadow-2xl shadow-red-600/20 p-1">
              <img 
                src={logoImg} 
                alt="ApexDrive Emblem" 
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover rounded-2xl" 
              />
            </div>
          </div>
        </div>
      </div>

      {/* Metrics Banner */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {STATS.map((stat, idx) => (
          <div
            key={idx}
            className="bg-white dark:bg-[#13161c] border border-slate-200/90 dark:border-zinc-800/90 rounded-3xl p-6 flex flex-col items-center justify-center text-center shadow-sm dark:shadow-xl hover:border-slate-300 dark:hover:border-zinc-700 transition-all"
          >
            <span className="text-2xl sm:text-4xl font-black text-red-600 dark:text-red-500 font-mono tracking-tight mb-1">
              {stat.value}
            </span>
            <span className="text-xs text-slate-700 dark:text-zinc-300 font-bold leading-snug">
              {isRtl ? stat.labelAr : stat.labelEn}
            </span>
          </div>
        ))}
      </div>

      {/* 4 Pillars of Excellence */}
      <div className="space-y-6">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <h2 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white">
            {isRtl ? 'لماذا يثق بنا آلاف السائقين والمهندسين؟' : 'Why Automotive Enthusiasts & Garages Trust Us'}
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-zinc-400 font-medium">
            {isRtl
              ? 'معايير الجودة الصارمة وفحص التوافق الإلكتروني يضمنان لك راحة البال وأفضل أداء لسيارتك.'
              : 'Our rigorous inspection protocols and precision electronic verification guarantee peak vehicle performance.'}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {PILLARS.map((pillar, idx) => (
            <div
              key={idx}
              className="bg-white dark:bg-[#13161c] border border-slate-200/90 dark:border-zinc-800/90 rounded-3xl p-6 flex items-start gap-4 hover:border-slate-300 dark:hover:border-zinc-700 hover:shadow-xl transition-all shadow-sm"
            >
              <div className="w-12 h-12 rounded-2xl bg-red-500/10 border border-red-500/20 flex items-center justify-center flex-shrink-0">
                {pillar.icon}
              </div>
              <div className="space-y-1.5">
                <h3 className="text-base font-black text-slate-900 dark:text-white">
                  {isRtl ? pillar.titleAr : pillar.titleEn}
                </h3>
                <p className="text-xs text-slate-600 dark:text-zinc-400 leading-relaxed font-medium">
                  {isRtl ? pillar.descAr : pillar.descEn}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Quality Certification Checklist */}
      <div className="bg-white dark:bg-[#13161c] border border-slate-200/90 dark:border-zinc-800/90 rounded-3xl p-6 sm:p-10 space-y-6 shadow-sm dark:shadow-xl">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-100 dark:border-zinc-800 pb-6">
          <div>
            <h3 className="text-lg font-black text-slate-900 dark:text-white">
              {isRtl ? 'شهادات الجودة والاعتمادات الهندسية' : 'Quality Audits & Engineering Certifications'}
            </h3>
            <p className="text-xs text-slate-500 dark:text-zinc-400 font-medium">
              {isRtl ? 'جميع المنتجات تخضع لاختبارات التحمل والحرارة والضغط القياسية' : 'Every part complies with stringent ISO/TS automotive standards'}
            </p>
          </div>
          <div className="flex items-center gap-2">
            <span className="px-3.5 py-1 rounded-full text-xs font-black bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 dark:text-emerald-400">
              ISO 9001:2015 Certified
            </span>
            <span className="px-3.5 py-1 rounded-full text-xs font-black bg-blue-500/10 border border-blue-500/20 text-blue-600 dark:text-blue-400">
              OEM Verified
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 text-xs text-slate-700 dark:text-zinc-300">
          {[
            isRtl ? 'ضمان استبدال فوري لمدة 12 إلى 24 شهراً' : '12 to 24 Months Manufacturer Warranty',
            isRtl ? 'تغليف خاص ومقاوم للصدمات والرطوبة' : 'Shockproof & Moisture Sealed Packaging',
            isRtl ? 'مطابقة لأكواد وتجهيزات الوكالة الرسمية' : 'Full Compliance with Official OEM Numbers',
            isRtl ? 'سياسة إرجاع مرنة وسهلة خلال 14 يوماً' : 'Hassle-Free 14-Day Return Policy',
            isRtl ? 'فحص الباركود والرقم التسلسلي قبل الإرسال' : 'Serial & Barcode Verification on Dispatch',
            isRtl ? 'دعم فني لتحديد المشكلات الميكانيكية' : 'Mechanical Troubleshooting Assistance'
          ].map((item, i) => (
            <div key={i} className="flex items-center gap-2.5 bg-slate-50 dark:bg-[#181b22] p-3 rounded-2xl border border-slate-200 dark:border-zinc-800 shadow-xs">
              <div className="w-5 h-5 rounded-full bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 flex items-center justify-center flex-shrink-0">
                <Check className="w-3 h-3 stroke-[3]" />
              </div>
              <span className="font-bold">{item}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
