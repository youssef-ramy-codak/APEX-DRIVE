import { Product } from '../types';
import {
  carBrakeDisc,
  carEngineTurbo,
  carTurbocharger,
  carShockStrut,
  carSparkPlugs,
  carOilFilter,
  carRadiator,
  carExhaust,
  carHeadlight,
  carClutchKit,
  carAlternator
} from '../assets/images';

export interface CategoryInfo {
  id: string;
  nameAr: string;
  nameEn: string;
  iconName: string;
  count: number;
  image: string;
  descriptionAr: string;
  descriptionEn: string;
}

export const CATEGORIES: CategoryInfo[] = [
  {
    id: 'brakes',
    nameAr: 'نظام الفرامل',
    nameEn: 'Brake System',
    iconName: 'Disc',
    count: 28,
    image: carBrakeDisc,
    descriptionAr: 'أقراص فرامل مهواة، تيل فرامل سيراميك، كليبرات رياضية وخراطيم هيدروليكية',
    descriptionEn: 'Vented brake discs, ceramic brake pads, sport calipers, and braided lines'
  },
  {
    id: 'engine',
    nameAr: 'المحرك والتيربو',
    nameEn: 'Engine & Turbo',
    iconName: 'Cpu',
    count: 36,
    image: carEngineTurbo,
    descriptionAr: 'تيربوهات، بساتم، كويلات، طلمبات مياه، سيور توقيت وسلندرات عالية التحمل',
    descriptionEn: 'Turbochargers, pistons, coils, water pumps, timing belts, and performance engine parts'
  },
  {
    id: 'suspension',
    nameAr: 'المساعدين والتعليق',
    nameEn: 'Suspension & Steering',
    iconName: 'Activity',
    count: 24,
    image: carShockStrut,
    descriptionAr: 'مساعدين غاز وزيت، مقصات ألمنيوم، جلب، بارات دركسيون وسوست رياضية',
    descriptionEn: 'Gas/oil shocks, control arms, polyurethane bushings, tie rods, and sport coil springs'
  },
  {
    id: 'filters',
    nameAr: 'الفلاتر وسحب الهواء',
    nameEn: 'Filters & Intake',
    iconName: 'Filter',
    count: 19,
    image: carOilFilter,
    descriptionAr: 'فلاتر زيت مايكرو، فلاتر هواء رياضية عالية التدفق، وفلاتر كربون للمقصورة',
    descriptionEn: 'Micro oil filters, high-flow air filters, cold intake systems, and cabin filters'
  },
  {
    id: 'electrical',
    nameAr: 'الكهرباء والإشعال',
    nameEn: 'Electrical & Ignition',
    iconName: 'Zap',
    count: 26,
    image: carSparkPlugs,
    descriptionAr: 'بوجيهات إيريديوم، ديناموهات، مارش، بطاريات AGM جافة، وحساسات محرك دقيقة',
    descriptionEn: 'Iridium spark plugs, alternators, starter motors, AGM batteries, and precision sensors'
  },
  {
    id: 'oils',
    nameAr: 'الزيوت وسوائل الأداء',
    nameEn: 'Oils & Fluids',
    iconName: 'Droplet',
    count: 22,
    image: carOilFilter,
    descriptionAr: 'زيوت محركات تخليقية 100%، سوائل فرامل DOT 4/5.1، ومياه تبريد عضوية',
    descriptionEn: '100% full synthetic motor oils, high-temp brake fluids, and OEM organic coolants'
  },
  {
    id: 'cooling',
    nameAr: 'دورة التبريد والريداتير',
    nameEn: 'Cooling & Radiators',
    iconName: 'Flame',
    count: 16,
    image: carRadiator,
    descriptionAr: 'ريداتيرات ألمنيوم مزدوجة، مراوح تبريد كهربائية، ثرموستات، ومضخات ماء',
    descriptionEn: 'Dual-core aluminum radiators, electric fans, thermostats, and auxiliary pumps'
  },
  {
    id: 'lighting',
    nameAr: 'الإضاءة والفوانيس',
    nameEn: 'Lighting & LEDs',
    iconName: 'Sun',
    count: 20,
    image: carHeadlight,
    descriptionAr: 'لمبات LED كانباص، فوانيس بروجيكتور، كشافات ضباب، وإضاءات ليزرية',
    descriptionEn: 'Canbus LED bulbs, projector assemblies, fog lights, and high-lumen xenon kits'
  },
  {
    id: 'exhaust',
    nameAr: 'العوادم والشكمانات',
    nameEn: 'Exhaust Systems',
    iconName: 'Wind',
    count: 14,
    image: carExhaust,
    descriptionAr: 'شكمانات تيتانيوم رياضية، دوان بايب ستانلس ستيل، ومخارج عادم مزدوجة',
    descriptionEn: 'Titanium cat-back exhausts, stainless downpipes, mufflers, and dual tips'
  },
  {
    id: 'transmission',
    nameAr: 'ناقل الحركة والكلاتش',
    nameEn: 'Transmission & Clutch',
    iconName: 'Sliders',
    count: 17,
    image: carClutchKit,
    descriptionAr: 'طواقم دبرياج سيراميك، حذافات خفيفة، فلاتر زيت جير، وكبالن أمامية',
    descriptionEn: 'Cerametallic clutch kits, lightweight flywheels, transmission filters, and CV axles'
  }
];

export const BRANDS = [
  'Brembo',
  'Bosch',
  'Mann Filter',
  'NGK',
  'KYB',
  'Bilstein',
  'Castrol',
  'Denso',
  'Motul',
  'Garrett',
  'Mishimoto',
  'Akrapovic'
];

export const PRODUCTS: Product[] = [
  {
    id: 'brembo-brake-disc-front',
    nameAr: 'طقم أقراص فرامل أمامية بريمبو بريميوم مهواة ومخرمة',
    nameEn: 'Brembo Premium Vented & Drilled Front Brake Rotors',
    brand: 'Brembo',
    category: 'brakes',
    partNumber: '09.C426.11',
    oemNumber: 'OEM-43512-06150',
    priceUSD: 89.99,
    originalPriceUSD: 119.00,
    rating: 4.9,
    reviewsCount: 142,
    inStock: true,
    stockQuantity: 28,
    images: [
      carBrakeDisc,
      carEngineTurbo
    ],
    descriptionAr: 'أقراص فرامل بريمبو الإيطالية الأصلية ذات التهوية العالية والتبريد السريع. مصممة لتوفير أعلى معدل توقف واستجابة سريعة تحت أقسى ظروف القيادة والسرعات العالية مع معالجة UV مضادة للصدأ والتآكل.',
    descriptionEn: 'The Brembo Premium Brake Disc Front is engineered with advanced high-carbon metallurgy and UV coating for superior braking performance, thermal dissipation, and corrosion resistance under demanding driving conditions.',
    specifications: [
      { labelAr: 'الشركة المصنعة', labelEn: 'Manufacturer', valueAr: 'بريمبو (إيطاليا)', valueEn: 'Brembo (Italy)' },
      { labelAr: 'القطر الخارجي', labelEn: 'Outer Diameter', valueAr: '320 مم', valueEn: '320 mm' },
      { labelAr: 'السمك الاسمي', labelEn: 'Nominal Thickness', valueAr: '28 مم', valueEn: '28 mm' },
      { labelAr: 'نوع القرص', labelEn: 'Disc Type', valueAr: 'مهوى ومخرم داخلياً', valueEn: 'Internally Vented & Cross-Drilled' },
      { labelAr: 'الضمان', labelEn: 'Warranty', valueAr: 'سنتان / 60,000 كم', valueEn: '2 Years / 60,000 KM' }
    ],
    compatibleVehicles: [
      { make: 'Toyota', model: 'Camry', years: '2018 - 2024' },
      { make: 'Toyota', model: 'Avalon', years: '2019 - 2023' },
      { make: 'Lexus', model: 'ES350', years: '2019 - 2024' },
      { make: 'Honda', model: 'Accord', years: '2018 - 2023' }
    ],
    isFeatured: true,
    isFlashDeal: true,
    dealEndsInHours: 18,
    featuresAr: [
      'سبيكة حديد كربونية عالية لتقليل الاهتزاز والضوضاء',
      'طلاء واقي ضد الصدأ بتقنية الأشعة فوق البنفسجية UV Coating',
      'ثقوب تبريد متطورة تمنع تراجع كفاءة الفرملة عند درجات الحرارة القصوى',
      'مطابقة تامة لمواصفات صانعي السيارات العالمية OEM'
    ],
    featuresEn: [
      'High-carbon cast iron alloy for minimal vibration and noise',
      'Protective anti-corrosion UV coating technology',
      'Cross-drilled cooling channels to prevent brake fade under extreme heat',
      'Direct 100% OEM fitment guarantee'
    ]
  },
  {
    id: 'brembo-ceramic-brake-pads',
    nameAr: 'طقم تيل فرامل بريمبو سيراميك أمامي منخفض الغبار',
    nameEn: 'Brembo Ceramic Premium Low-Dust Front Brake Pads',
    brand: 'Brembo',
    category: 'brakes',
    partNumber: 'P 83 158N',
    oemNumber: 'OEM-04465-33471',
    priceUSD: 49.50,
    originalPriceUSD: 65.00,
    rating: 4.8,
    reviewsCount: 98,
    inStock: true,
    stockQuantity: 42,
    images: [
      carBrakeDisc,
      carShockStrut
    ],
    descriptionAr: 'تيل فرامل سيراميك فائق الجودة يمنحك قوة توقف ناعمة وهادئة تماماً بدون غبار أسود على الجنوط، مع شرائح امتصاص ارتدادي متعددة الطبقات لمنع الصفير.',
    descriptionEn: 'Premium ceramic friction formulation delivers exceptional stopping power, whisper-quiet braking, and near-zero wheel dust with multi-layer acoustic dampening shims.',
    specifications: [
      { labelAr: 'مادة الاحتكاك', labelEn: 'Friction Material', valueAr: 'سيراميك متطور خالٍ من النحاس', valueEn: 'Copper-Free Advanced Ceramic' },
      { labelAr: 'الموقع', labelEn: 'Axle Position', valueAr: 'المحور الأمامي', valueEn: 'Front Axle' },
      { labelAr: 'حساس التآكل', labelEn: 'Wear Sensor', valueAr: 'مرفق مع الطقم', valueEn: 'Acoustic Wear Indicators Included' }
    ],
    compatibleVehicles: [
      { make: 'Toyota', model: 'Camry', years: '2018 - 2024' },
      { make: 'Toyota', model: 'RAV4', years: '2019 - 2024' },
      { make: 'Nissan', model: 'Altima', years: '2019 - 2023' }
    ],
    isFeatured: true,
    isBestSeller: true,
    featuresAr: ['تركيبة سيراميك نظيفة تحافظ على بريق الجنوط', 'هدوء تام بفضل شرائح السيليكون العازلة للترددات'],
    featuresEn: ['Clean ceramic compound keeps wheels spotless', 'Multi-layer damping shims eliminate squeal']
  },
  {
    id: 'garrett-gt2860r-turbocharger',
    nameAr: 'شاحن توربيني جاريّت بول بيرنج مزدوج فائق الاستجابة',
    nameEn: 'Garrett GT2860R Dual Ball Bearing Performance Turbocharger',
    brand: 'Garrett',
    category: 'engine',
    partNumber: 'GAR-707160-5',
    oemNumber: 'OEM-14411-91F00',
    priceUSD: 849.00,
    originalPriceUSD: 999.00,
    rating: 5.0,
    reviewsCount: 34,
    inStock: true,
    stockQuantity: 9,
    images: [
      carTurbocharger,
      carEngineTurbo
    ],
    descriptionAr: 'تيربو أصلي مخصص للسيارات الرياضية ورفع القوة الحصانية حتى 360 حصان. مزود برولمان بلي مزدوج (Dual Ball Bearing) لاستجابة فورية بدون أي تأخير في ضغط الهواء (Turbo Lag).',
    descriptionEn: 'The legendary Garrett GT2860R dual ball-bearing turbocharger features Inconel turbine wheel for high thermal durability and rapid boost response for street and motorsport builds.',
    specifications: [
      { labelAr: 'القوة المدعومة', labelEn: 'Horsepower Rating', valueAr: '250 - 360 حصان', valueEn: '250 - 360 HP' },
      { labelAr: 'نظام التبريد', labelEn: 'Cooling System', valueAr: 'ماء وزيت مزدوج', valueEn: 'Water & Oil Cooled' },
      { labelAr: 'نوع المحمل', labelEn: 'Bearing Type', valueAr: 'Dual Ceramic Ball Bearing', valueEn: 'Dual Ball Bearing' }
    ],
    compatibleVehicles: [
      { make: 'Nissan', model: 'Silvia / 350Z', years: '2003 - 2018' },
      { make: 'Toyota', model: 'Supra / 86', years: '2012 - 2024' },
      { make: 'Subaru', model: 'WRX STI', years: '2015 - 2021' },
      { make: 'Volkswagen', model: 'Golf GTI / R', years: '2015 - 2023' }
    ],
    isFeatured: true,
    isFlashDeal: true,
    dealEndsInHours: 24,
    featuresAr: ['توربين إنكونيل فائق المقاومة لدرجات الحرارة القصوى', 'استجابة فائقة للضغط عند دورات المحرك المنخفضة'],
    featuresEn: ['Inconel turbine wheel resists extreme exhaust temps', 'Instantaneous boost response with dual ball bearings']
  },
  {
    id: 'mann-filter-hu-micro-oil',
    nameAr: 'فلتر زيت مان الألماني فائق النقاء مع جوانات مانعة للتسريب',
    nameEn: 'Mann-Filter HU Premium High-Efficiency Engine Oil Filter',
    brand: 'Mann Filter',
    category: 'filters',
    partNumber: 'HU 816 x',
    oemNumber: 'OEM-11427566327',
    priceUSD: 14.99,
    originalPriceUSD: 22.00,
    rating: 4.9,
    reviewsCount: 310,
    inStock: true,
    stockQuantity: 120,
    images: [
      carOilFilter,
      carEngineTurbo
    ],
    descriptionAr: 'فلتر زيت أصلي من MANN-FILTER الألمانية بألياف سليلوزية دقيقة تحجز 99.7% من الشوائب والبرادة المعدنية للحفاظ على سلاسة وعمر المحرك.',
    descriptionEn: 'Engineered in Germany with pleated synthetic-cellulose media providing 99.7% multi-pass filtration efficiency and maximum dirt-holding capacity over extended drain intervals.',
    specifications: [
      { labelAr: 'بلد الصنع', labelEn: 'Made in', valueAr: 'ألمانيا (Germany)', valueEn: 'Germany' },
      { labelAr: 'كفاءة الترشيح', labelEn: 'Filtration Efficiency', valueAr: '99.7% حتى 15 ميكرون', valueEn: '99.7% down to 15 microns' },
      { labelAr: 'مرفقات', labelEn: 'Included', valueAr: 'طقم أورينجات وحلقة نحاس', valueEn: 'O-Rings & Crush Washer' }
    ],
    compatibleVehicles: [
      { make: 'BMW', model: '3 Series / 5 Series', years: '2012 - 2024' },
      { make: 'Mercedes-Benz', model: 'C-Class / E-Class', years: '2014 - 2023' },
      { make: 'Audi', model: 'A4 / A6', years: '2015 - 2024' }
    ],
    isBestSeller: true,
    featuresAr: ['ألياف صناعية متطورة تقاوم ضغط الزيت العالي', 'يحمي المحرك من التآكل المبكر ويوفر نقاءً مثالياً'],
    featuresEn: ['Heavy-duty pleated media resists high bypass pressures', 'Maximizes lubrication flow across cold engine starts']
  },
  {
    id: 'ngk-laser-iridium-spark-plugs',
    nameAr: 'طقم بوجيهات ليزر إيريديوم إن جي كيه اليابانية (4 قطع)',
    nameEn: 'NGK Laser Iridium High Performance Spark Plugs Set of 4',
    brand: 'NGK',
    category: 'electrical',
    partNumber: 'SILZKFR8D7S',
    oemNumber: 'OEM-12120037580',
    priceUSD: 42.00,
    originalPriceUSD: 56.00,
    rating: 4.9,
    reviewsCount: 225,
    inStock: true,
    stockQuantity: 65,
    images: [
      carSparkPlugs,
      carEngineTurbo
    ],
    descriptionAr: 'بوجيهات NGK الأصلية برأس إيريديوم ليزري دقيق بسماكة 0.6 مم مع قطب بلاتينيوم أرضي لشرارة إشعال خارقة، وتحسين تسارع السيارة وتوفير استهلاك الوقود.',
    descriptionEn: 'Laser-welded fine-wire iridium center electrode and platinum ground electrode deliver maximum ignitability, smoother idle, improved fuel economy, and up to 100,000 km lifespan.',
    specifications: [
      { labelAr: 'مادة القطب', labelEn: 'Electrode Material', valueAr: 'ليزر إيريديوم + بلاتينيوم', valueEn: 'Laser Iridium & Platinum' },
      { labelAr: 'العمر الافتراضي', labelEn: 'Service Life', valueAr: '100,000 كم', valueEn: '100,000 Kilometers' },
      { labelAr: 'حجم السن', labelEn: 'Thread Diameter', valueAr: '14 مم / مقاس قياسي', valueEn: '14mm Standard Thread' }
    ],
    compatibleVehicles: [
      { make: 'Toyota', model: 'Corolla / Camry', years: '2016 - 2024' },
      { make: 'Honda', model: 'Civic / Accord', years: '2016 - 2023' },
      { make: 'Hyundai', model: 'Elantra / Tucson', years: '2017 - 2024' },
      { make: 'Nissan', model: 'Sentra / Altima', years: '2018 - 2023' }
    ],
    isFeatured: true,
    isBestSeller: true,
    featuresAr: ['شرارة إشعال ثابتة تمنع التقطيع عند التسارع', 'عمر افتراضي طويل يصل إلى 100 ألف كيلومتر'],
    featuresEn: ['Ultra-fine 0.6mm tip for optimal spark efficiency', '100,000 km long-life OE replacement']
  },
  {
    id: 'bilstein-b8-performance-shock',
    nameAr: 'مساعدين بيلشتاين B8 سبورت عالية الأداء (زوج أمامي)',
    nameEn: 'Bilstein B8 Sprint High-Performance Monotube Shock Absorbers',
    brand: 'Bilstein',
    category: 'suspension',
    partNumber: 'BIL-24-120395',
    oemNumber: 'OEM-31316786017',
    priceUSD: 285.00,
    originalPriceUSD: 340.00,
    rating: 5.0,
    reviewsCount: 76,
    inStock: true,
    stockQuantity: 14,
    images: [
      carShockStrut,
      carBrakeDisc
    ],
    descriptionAr: 'مساعدين بيلشتاين الألمانية بتقنية الغاز أحادي الأنبوب (Monotube). توفر ثباتاً استثنائياً في المنعطفات، وتقضي تماماً على تمايل السيارة عند السرعات العالية.',
    descriptionEn: 'Bilstein B8 performance dampers utilize inverted monotube gas-pressure technology specifically tuned for sport springs, delivering razor-sharp handling and ultimate road contact.',
    specifications: [
      { labelAr: 'التقنية', labelEn: 'Technology', valueAr: 'Monotube Gas Pressure', valueEn: 'Inverted Monotube High-Pressure Gas' },
      { labelAr: 'المنشأ', labelEn: 'Country', valueAr: 'ألمانيا (Made in Germany)', valueEn: 'Germany' },
      { labelAr: 'الاستخدام', labelEn: 'Application', valueAr: 'أداء رياضي وثبات عالي', valueEn: 'Sport / Lowered Suspensions' }
    ],
    compatibleVehicles: [
      { make: 'BMW', model: '3 Series (F30/G20)', years: '2013 - 2024' },
      { make: 'Volkswagen', model: 'Golf GTI / Passat', years: '2015 - 2023' },
      { make: 'Audi', model: 'A3 / S3 / A4', years: '2016 - 2024' }
    ],
    isFeatured: true,
    featuresAr: ['ثبات تام في المنحنيات الحادة والفرملة الطارئة', 'صمامات ذاتية الضبط حسب حالة الطريق'],
    featuresEn: ['Precision handling under aggressive cornering', 'Direct replacement with sport/lowering springs']
  },
  {
    id: 'castrol-edge-5w30-synthetic-oil',
    nameAr: 'زيت محرك كاسترول إيدج 5W-30 تخليقي بالكامل بتقنية التيتانيوم (5 لتر)',
    nameEn: 'Castrol EDGE 5W-30 Advanced Full Synthetic Motor Oil (5 Liters)',
    brand: 'Castrol',
    category: 'oils',
    partNumber: 'CAS-03084C',
    oemNumber: 'OEM-VW50400-MB22951',
    priceUSD: 44.90,
    originalPriceUSD: 55.00,
    rating: 4.9,
    reviewsCount: 420,
    inStock: true,
    stockQuantity: 88,
    images: [
      carOilFilter,
      carEngineTurbo
    ],
    descriptionAr: 'زيت محرك تخليقي 100% معزز بجزيئات التيتانيوم السائلة Fluid TITANIUM التي تضاعف قوة طبقة الزيت العازلة تحت أقصى ضغوط المحرك ودرجات الحرارة.',
    descriptionEn: 'Castrol EDGE with Fluid TITANIUM transforms under extreme pressure to double its film strength, preventing oil breakdown and reducing performance-robbing friction.',
    specifications: [
      { labelAr: 'اللزوجة', labelEn: 'Viscosity Grade', valueAr: 'SAE 5W-30', valueEn: 'SAE 5W-30' },
      { labelAr: 'الحجم', labelEn: 'Volume', valueAr: 'جالون 5 لتر', valueEn: '5 Liters Jug' },
      { labelAr: 'المواصفات المعتمدة', labelEn: 'Approvals', valueAr: 'API SP / ACEA C3 / MB 229.51 / BMW LL-04', valueEn: 'API SP / ACEA C3 / MB 229.51 / BMW LL-04' }
    ],
    compatibleVehicles: [
      { make: 'Toyota', model: 'جميع الموديلات الحديثة', years: '2015 - 2024' },
      { make: 'Hyundai', model: 'جميع محركات البنزين والتيربو', years: '2016 - 2024' },
      { make: 'BMW', model: 'جميع المحركات المعتمدة', years: '2014 - 2024' },
      { make: 'Mercedes-Benz', model: 'جميع الموديلات', years: '2015 - 2024' }
    ],
    isBestSeller: true,
    featuresAr: ['حماية فورية للمحرك من لحظة التشغيل البارد', 'يقلل استهلاك الوقود ويحافظ على عزم المحرك كاملاً'],
    featuresEn: ['Titanium fluid technology maximizes engine response', 'Superior high-temperature and sludge resistance']
  },
  {
    id: 'mishimoto-aluminum-radiator',
    nameAr: 'ريداتير ألمنيوم ميشيموتو ثنائي الأنابيب عالي التبريد',
    nameEn: 'Mishimoto Performance Dual-Core Aluminum Radiator',
    brand: 'Mishimoto',
    category: 'cooling',
    partNumber: 'MMRAD-CIV-06',
    oemNumber: 'OEM-19010-RRB-A01',
    priceUSD: 265.00,
    originalPriceUSD: 310.00,
    rating: 4.9,
    reviewsCount: 52,
    inStock: true,
    stockQuantity: 16,
    images: [
      carRadiator,
      carEngineTurbo
    ],
    descriptionAr: 'ريداتير تبريد مصنوع 100% من سبيكة الألمنيوم الملحومة بتقنية TIG مع قلب تبريد مضاعف يرفع كفاءة تبريد المحرك بنسبة 35% فوق ريداتير الوكالة.',
    descriptionEn: 'Full aluminum precision TIG-welded radiator featuring dual-core cooling capacity that delivers up to 35% increased cooling efficiency for high-ambient climates and track duty.',
    specifications: [
      { labelAr: 'مادة الصنع', labelEn: 'Construction', valueAr: 'ألمنيوم طيران ملحوم TIG 100%', valueEn: '100% Brazed Aluminum Core & TIG Tanks' },
      { labelAr: 'عدد صفوف التبريد', labelEn: 'Core Rows', valueAr: 'صفين عريضة Dual Row', valueEn: '2-Row High-Efficiency' },
      { labelAr: 'الضمان', labelEn: 'Warranty', valueAr: 'ضمان مفتوح مدى الحياة', valueEn: 'Lifetime Warranty' }
    ],
    compatibleVehicles: [
      { make: 'Honda', model: 'Civic SI / Type R', years: '2016 - 2024' },
      { make: 'Subaru', model: 'WRX / BRZ', years: '2015 - 2023' },
      { make: 'Ford', model: 'Mustang GT / EcoBoost', years: '2015 - 2024' }
    ],
    isFeatured: true,
    featuresAr: ['يقضي تماماً على ارتفاع حرارة المحرك في الصيف والزحام', 'خزانات جانبية ملحومة تقاوم الصدمات والضغط المرتفع'],
    featuresEn: ['35% increase in cooling efficiency over OEM', 'Heavy-duty aircraft-grade aluminum construction']
  },
  {
    id: 'philips-led-headlight-bulbs',
    nameAr: 'طقم لمبات ليد فيليبس ألتيون برو 9000 بقوة 5800K كانباص',
    nameEn: 'Philips Ultinon Pro9000 Extreme Performance LED Headlight Kit',
    brand: 'Bosch',
    category: 'lighting',
    partNumber: 'PHI-11005U90CW',
    oemNumber: 'OEM-9005-HB3-LED',
    priceUSD: 119.00,
    originalPriceUSD: 145.00,
    rating: 4.8,
    reviewsCount: 160,
    inStock: true,
    stockQuantity: 35,
    images: [
      carHeadlight,
      carAlternator
    ],
    descriptionAr: 'طقم لمبات ليد متطور من فئة السيارات الفارهة يمنحك ضوء أبيض نقي بدرجة 5800K ومدى رؤية أطول بنسبة 250% بدون أي خطأ في كمبيوتر السيارة (Canbus Error Free).',
    descriptionEn: 'Automotive-grade OEM Lumileds TopContact LEDs produce +250% brighter light, perfect cutoff line with zero glare for oncoming drivers, and built-in AirBoost cooling.',
    specifications: [
      { labelAr: 'شدة الإضاءة', labelEn: 'Luminous Flux', valueAr: '5,800 كلفن / 8000 لومن', valueEn: '5,800K Pure White / 8,000 Lumens' },
      { labelAr: 'نوع القاعدة', labelEn: 'Socket Type', valueAr: 'H7 / H11 / 9005 / HB3', valueEn: 'Universal Multi-Fit H7 / H11 / 9005' },
      { labelAr: 'نظام التبريد', labelEn: 'Cooling', valueAr: 'مروحة مايكرو مدمجة AirBoost', valueEn: 'Integrated AirBoost Technology' }
    ],
    compatibleVehicles: [
      { make: 'Toyota', model: 'Land Cruiser / Prado / Camry', years: '2016 - 2024' },
      { make: 'Nissan', model: 'Patrol / X-Trail', years: '2015 - 2024' },
      { make: 'Ford', model: 'F-150 / Explorer', years: '2016 - 2023' }
    ],
    isFeatured: true,
    isFlashDeal: true,
    dealEndsInHours: 12,
    featuresAr: ['إضاءة بيضاء نقية تكشف الطريق بوضوح تام في الضباب والأمطار', 'لا تسبب أي وميض أو أعطال في عداد السيارة'],
    featuresEn: ['+250% brighter beam with precision anti-glare cutoff', '5,000 hours operating life with AirBoost cooling']
  },
  {
    id: 'akrapovic-titanium-exhaust-tips',
    nameAr: 'نظام عادم أكرابوفيك تيتانيوم رياضي مع أطراف كربون فايبر',
    nameEn: 'Akrapovic Evolution Titanium Exhaust System with Carbon Tips',
    brand: 'Akrapovic',
    category: 'exhaust',
    partNumber: 'AKR-S-BM/T/8H',
    oemNumber: 'OEM-18302450848',
    priceUSD: 980.00,
    originalPriceUSD: 1150.00,
    rating: 5.0,
    reviewsCount: 29,
    inStock: true,
    stockQuantity: 5,
    images: [
      carExhaust,
      carEngineTurbo
    ],
    descriptionAr: 'نظام عادم فاخر مصنوع بالكامل من التيتانيوم الخفيف يخفف وزن السيارة بمقدار 12 كجم ويمنحها نغمة صوتية رياضية عميقة مع زيادة القوة الحصانية بمقدار +14 حصان.',
    descriptionEn: 'Ultralight titanium performance exhaust with quad matte carbon fiber tailpipes, optimizing exhaust gas flow, generating +14 HP power gains, and producing an iconic acoustic sound.',
    specifications: [
      { labelAr: 'المعدن', labelEn: 'Material', valueAr: 'تيتانيوم فضائي + كربون فايبر أصلي', valueEn: 'Proprietary Titanium & Pre-Preg Carbon' },
      { labelAr: 'توفير الوزن', labelEn: 'Weight Reduction', valueAr: '-12.4 كجم مقارنة بالوكالة', valueEn: '-12.4 kg (-45% vs OEM)' },
      { labelAr: 'التحكم بالصوت', labelEn: 'Valves', valueAr: 'صمامات إلكترونية مدمجة (Valvetronic)', valueEn: 'Dual Integrated Electronic Valves' }
    ],
    compatibleVehicles: [
      { make: 'BMW', model: 'M3 / M4 / M340i', years: '2019 - 2024' },
      { make: 'Mercedes-AMG', model: 'C63 / C43 AMG', years: '2017 - 2023' },
      { make: 'Porsche', model: '911 / Cayman GT4', years: '2018 - 2024' }
    ],
    isFeatured: true,
    featuresAr: ['صوت رياضي مهيب بدون أي تردد مزعج داخل المقصورة (No Drone)', 'صناعة تيتانيوم يدوية دقيقة بأعلى معايير السباقات العالمية'],
    featuresEn: ['Signature Akrapovic acoustic resonance with zero drone', 'Direct bolt-on fitment with active sound valve control']
  },
  {
    id: 'bosch-high-output-alternator',
    nameAr: 'دينامو شحن بوش 150 أمبير هيفي ديوتي للسيارات الحديثة',
    nameEn: 'Bosch 150A Heavy-Duty High-Output OE Alternator',
    brand: 'Bosch',
    category: 'electrical',
    partNumber: 'AL0844N',
    oemNumber: 'OEM-27060-0P020',
    priceUSD: 175.00,
    originalPriceUSD: 215.00,
    rating: 4.8,
    reviewsCount: 84,
    inStock: true,
    stockQuantity: 21,
    images: [
      carAlternator,
      carEngineTurbo
    ],
    descriptionAr: 'دينامو بوش الأصلي بقوة 150 أمبير يوفر تغذية كهربائية ثابتة وفائقة لكافة الأنظمة الإلكترونية والشاشات ونظام الصوت والتكييف في السيارة.',
    descriptionEn: '100% new Bosch OE alternator engineered to withstand severe electrical loads and extreme underhood temperatures with heavy-duty internal regulators and sealed bearings.',
    specifications: [
      { labelAr: 'التيار الناتج', labelEn: 'Output Amperage', valueAr: '150 أمبير / 12-14.4 فولت', valueEn: '150 Amps / 12-14.4V' },
      { labelAr: 'الشركة', labelEn: 'Brand', valueAr: 'روبرت بوش (ألمانيا)', valueEn: 'Robert Bosch GmbH' },
      { labelAr: 'البكرة', labelEn: 'Pulley Type', valueAr: 'بكرة كلاتش ممتصة للاهتزاز OAP', valueEn: 'Overrunning Alternator Decoupler' }
    ],
    compatibleVehicles: [
      { make: 'Toyota', model: 'Land Cruiser / Prado / FJ', years: '2010 - 2024' },
      { make: 'Lexus', model: 'LX570 / GX460', years: '2012 - 2023' },
      { make: 'Ford', model: 'Explorer / Edge', years: '2014 - 2022' }
    ],
    isFeatured: true,
    featuresAr: ['شحن مستقر وسريع للبطارية حتى عند دوران المحرك في وضع الخمول', 'بلي معزول ضد الغبار والمياه بدرجة IP67'],
    featuresEn: ['Stable voltage delivery prevents dashboard sensor flickering', 'Heavy duty copper windings for prolonged lifespan']
  },
  {
    id: 'motul-300v-racing-oil',
    nameAr: 'زيت موتول 300V فاكتوري لاين استر كور 5W-40 تخليقي للسباقات (2 لتر)',
    nameEn: 'Motul 300V Factory Line Ester Core 5W-40 Synthetic Racing Oil (2L)',
    brand: 'Motul',
    category: 'oils',
    partNumber: 'MOT-108535',
    oemNumber: 'MOT-RACING-SPEC',
    priceUSD: 36.50,
    originalPriceUSD: 45.00,
    rating: 5.0,
    reviewsCount: 114,
    inStock: true,
    stockQuantity: 40,
    images: [
      carOilFilter,
      carEngineTurbo
    ],
    descriptionAr: 'زيت السباقات الفرنسي الأسطوري بتقنية Ester Core الحاصلة على براءة اختراع. يوفر أقصى حماية للمحرك عند الدورات العالية (High RPM) بدون أي فقد في الضغط.',
    descriptionEn: 'Formulated with Ester Core technology, Motul 300V provides exceptional lubricant film resistance at very high temperatures, maximum horsepower output, and zero shear loss.',
    specifications: [
      { labelAr: 'التقنية', labelEn: 'Technology', valueAr: 'Ester Core 100% Synthetic', valueEn: '100% Synthetic Ester Core' },
      { labelAr: 'اللزوجة', labelEn: 'Viscosity', valueAr: 'SAE 5W-40', valueEn: 'SAE 5W-40 Trophy' },
      { labelAr: 'بلد الصنع', labelEn: 'Country', valueAr: 'فرنسا (France)', valueEn: 'France' }
    ],
    compatibleVehicles: [
      { make: 'Porsche', model: '911 / Boxster / Cayman', years: '2012 - 2024' },
      { make: 'Nissan', model: 'GT-R R35 / 370Z', years: '2010 - 2024' },
      { make: 'Audi', model: 'RS3 / RS6 / R8', years: '2015 - 2024' }
    ],
    isFeatured: true,
    featuresAr: ['قوة عزل استثنائية عند حرارة زيت تتجاوز 150 درجة مئوية', 'يقلل الاحتكاك الداخلي ويزيد من استجابة دواسة الوقود'],
    featuresEn: ['Uncompromised protection at track temperatures up to 160°C', 'Zero shear loss for stable oil pressure']
  },
  {
    id: 'kyb-excel-g-gas-shock',
    nameAr: 'مساعدين غاز كي واي بي إكسيل-جي اليابانية (طقم خلفي قطعتين)',
    nameEn: 'KYB Excel-G Twin-Tube Gas Shock Absorbers Pair (Rear)',
    brand: 'KYB',
    category: 'suspension',
    partNumber: '341398',
    oemNumber: 'OEM-48530-09P70',
    priceUSD: 95.00,
    originalPriceUSD: 120.00,
    rating: 4.8,
    reviewsCount: 188,
    inStock: true,
    stockQuantity: 30,
    images: [
      carShockStrut,
      carBrakeDisc
    ],
    descriptionAr: 'مساعدين غاز KYB اليابانية تعيد لسيارتك ثبات ونعومة ركوب الوكالة الأصلية بفضل نظام الصمامات ثلاثية المراحل المانعة للرجرجة.',
    descriptionEn: 'Restores the original designed handling and control of your vehicle. KYB Excel-G uses nitrogen gas charge and a seamless working cylinder with Teflon-coated piston band.',
    specifications: [
      { labelAr: 'النوع', labelEn: 'Type', valueAr: 'غاز نيتروجين مضغوط ثنائي الأنبوب', valueEn: 'Nitrogen Gas Twin-Tube' },
      { labelAr: 'المنشأ', labelEn: 'Origin', valueAr: 'اليابان (KYB Japan)', valueEn: 'KYB Japan' }
    ],
    compatibleVehicles: [
      { make: 'Toyota', model: 'Corolla / Yaris', years: '2014 - 2024' },
      { make: 'Nissan', model: 'Sunny / Sentra', years: '2015 - 2023' },
      { make: 'Hyundai', model: 'Accent / Elantra', years: '2015 - 2024' }
    ],
    isBestSeller: true,
    featuresAr: ['امتصاص فائق للمطبات والحفر والطرق الوعرة', 'عمر افتراضي طويل بدون تسريب زيت'],
    featuresEn: ['Restores OEM vehicle stability and ride comfort', 'Multi-lip oil seal extends shock life']
  },
  {
    id: 'denso-ac-compressor',
    nameAr: 'كمبروسر تكييف دينسو ياباني أصلي مع كلاتش وحساس تحكم',
    nameEn: 'Denso Direct OEM Replacement A/C Compressor with Clutch',
    brand: 'Denso',
    category: 'cooling',
    partNumber: 'DCP50098',
    oemNumber: 'OEM-88320-42120',
    priceUSD: 245.00,
    originalPriceUSD: 295.00,
    rating: 4.9,
    reviewsCount: 65,
    inStock: true,
    stockQuantity: 18,
    images: [
      carRadiator,
      carEngineTurbo
    ],
    descriptionAr: 'كمبروسر مكيف دينسو الياباني الأصلي يوفر تبريداً ثلجياً فائق السرعة داخل المقصورة حتى في درجات حرارة الصيف الخارقة التي تتجاوز 50 درجة مئوية.',
    descriptionEn: 'Genuine Denso A/C Compressor delivers rapid cabin cooling performance, energy-efficient operation, and OEM quiet reliability in extreme ambient temperatures.',
    specifications: [
      { labelAr: 'الغاز المستخدم', labelEn: 'Refrigerant', valueAr: 'R134a / R1234yf', valueEn: 'R134a / R1234yf Compatible' },
      { labelAr: 'الزيت المعبأ', labelEn: 'Pre-filled Oil', valueAr: 'PAG 46 أصلي معبأ في المصنع', valueEn: 'Factory Pre-filled PAG 46' }
    ],
    compatibleVehicles: [
      { make: 'Toyota', model: 'Camry / RAV4 / Avalon', years: '2016 - 2024' },
      { make: 'Lexus', model: 'ES / RX / NX', years: '2016 - 2024' }
    ],
    isFeatured: true,
    featuresAr: ['تبريد سريع للمقصورة في ثوانٍ معدودة', 'استهلاك طاقة منخفض يقلل العبء على المحرك'],
    featuresEn: ['Ultra-fast cooling in high ambient climates', 'Low power draw with smooth magnetic clutch']
  },
  {
    id: 'exedy-stage2-clutch-kit',
    nameAr: 'طقم كلاتش ودبرياج إكسيدي ستيج 2 سيراميتاليك رياضي',
    nameEn: 'Exedy Stage 2 Cerametallic Heavy-Duty Sport Clutch Kit',
    brand: 'Bosch',
    category: 'transmission',
    partNumber: 'EXE-08951HD',
    oemNumber: 'OEM-30100-AA940',
    priceUSD: 389.00,
    originalPriceUSD: 460.00,
    rating: 4.9,
    reviewsCount: 47,
    inStock: true,
    stockQuantity: 11,
    images: [
      carClutchKit,
      carEngineTurbo
    ],
    descriptionAr: 'طقم دبرياج رياضي متكامل يتحمل عزم دوران يصل إلى 480 نيوتن.متر، مصمم بأقراص سيراميتاليك سميكة لتعشيق قوي وسريع بدون انزلاق في التسارع العنيف.',
    descriptionEn: 'Exedy Stage 2 clutch kit includes thick cerametallic friction disc and reinforced pressure plate capable of holding up to 480 Nm torque with crisp engagement.',
    specifications: [
      { labelAr: 'مادة الديسك', labelEn: 'Disc Material', valueAr: 'سيراميتاليك متطور مقاوم للحرارة', valueEn: 'High-Heat Thick Cerametallic' },
      { labelAr: 'تحمل العزم', labelEn: 'Torque Capacity', valueAr: 'حتى 480 نيوتن.متر', valueEn: '480 Nm Torque Holding' }
    ],
    compatibleVehicles: [
      { make: 'Subaru', model: 'WRX / BRZ / STI', years: '2015 - 2024' },
      { make: 'Toyota', model: 'GR86 / Supra 2.0', years: '2020 - 2024' },
      { make: 'Mitsubishi', model: 'Lancer Evolution', years: '2010 - 2017' }
    ],
    isFeatured: true,
    featuresAr: ['تعشيق فوري يمنع انزلاق الدبرياج عند القومة', 'عمر تشغيلي أطول بمرتين مقارنة بالدبرياج العادي'],
    featuresEn: ['Direct high-torque transfer with zero slip', 'Heavy-duty sprung hub absorbs driveline shocks']
  }
];

export const VEHICLE_MAKES = [
  {
    name: 'Toyota',
    models: ['Camry', 'Corolla', 'Avalon', 'Land Cruiser', 'Prado', 'RAV4', 'Hilux', 'Yaris', 'Supra'],
    years: [2024, 2023, 2022, 2021, 2020, 2019, 2018, 2017, 2016, 2015]
  },
  {
    name: 'Honda',
    models: ['Civic', 'Accord', 'CR-V', 'Pilot', 'City', 'HR-V'],
    years: [2024, 2023, 2022, 2021, 2020, 2019, 2018, 2017, 2016, 2015]
  },
  {
    name: 'Nissan',
    models: ['Patrol', 'Altima', 'Maxima', 'Sunny', 'X-Trail', 'Sentra', '370Z', 'GT-R'],
    years: [2024, 2023, 2022, 2021, 2020, 2019, 2018, 2017, 2016, 2015]
  },
  {
    name: 'Lexus',
    models: ['ES350', 'LX570', 'LX600', 'LS500', 'RX350', 'GX460', 'IS300'],
    years: [2024, 2023, 2022, 2021, 2020, 2019, 2018, 2017, 2016, 2015]
  },
  {
    name: 'BMW',
    models: ['3 Series (320i/330i)', '5 Series (520i/530i)', '7 Series', 'X5', 'X6', 'M3', 'M4'],
    years: [2024, 2023, 2022, 2021, 2020, 2019, 2018, 2017, 2016, 2015]
  },
  {
    name: 'Mercedes-Benz',
    models: ['C-Class', 'E-Class', 'S-Class', 'G-Class (G63)', 'GLE', 'GLC', 'A-Class'],
    years: [2024, 2023, 2022, 2021, 2020, 2019, 2018, 2017, 2016, 2015]
  },
  {
    name: 'Hyundai',
    models: ['Elantra', 'Sonata', 'Tucson', 'Santa Fe', 'Accent', 'Azera', 'Creta'],
    years: [2024, 2023, 2022, 2021, 2020, 2019, 2018, 2017, 2016, 2015]
  },
  {
    name: 'Ford',
    models: ['F-150', 'Explorer', 'Mustang', 'Taurus', 'Edge', 'Expedition'],
    years: [2024, 2023, 2022, 2021, 2020, 2019, 2018, 2017, 2016, 2015]
  },
  {
    name: 'Volkswagen',
    models: ['Golf GTI', 'Passat', 'Tiguan', 'Touareg', 'Arteon'],
    years: [2024, 2023, 2022, 2021, 2020, 2019, 2018, 2017, 2016, 2015]
  },
  {
    name: 'Audi',
    models: ['A3', 'A4', 'A6', 'Q5', 'Q7', 'Q8', 'RS6'],
    years: [2024, 2023, 2022, 2021, 2020, 2019, 2018, 2017, 2016, 2015]
  }
];

export const POPULAR_VEHICLES = [
  { make: 'Toyota', model: 'Camry', year: 2023 },
  { make: 'Toyota', model: 'Corolla', year: 2022 },
  { make: 'Nissan', model: 'Patrol', year: 2023 },
  { make: 'Mercedes-Benz', model: 'C-Class', year: 2022 },
  { make: 'BMW', model: '3 Series (320i/330i)', year: 2023 },
  { make: 'Lexus', model: 'LX570', year: 2021 },
  { make: 'Hyundai', model: 'Elantra', year: 2023 },
  { make: 'Ford', model: 'F-150', year: 2022 }
];

export const VEHICLE_DATABASE = {
  makes: VEHICLE_MAKES,
  years: [
    '2025', '2024', '2023', '2022', '2021', '2020', '2019', '2018', '2017', '2016', '2015', '2014', '2013', '2012', '2010'
  ],
  engines: [
    '2.0L Turbo 4-Cylinder',
    '2.5L I4 Dual VVT-i',
    '3.5L V6 Direct Injection',
    '4.0L V6 Dual VVT-i',
    '5.7L V8 32-Valve DOHC',
    '3.0L Inline-6 TwinPower Turbo',
    '1.6L MPI / Turbo GDI'
  ]
};
