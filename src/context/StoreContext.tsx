import React, { createContext, useContext, useState, useEffect } from 'react';
import { 
  Language, 
  Theme, 
  CurrencyCode, 
  Product, 
  CartItem, 
  Order, 
  UserProfile, 
  Vehicle, 
  FilterState, 
  ActiveView 
} from '../types';
import { PRODUCTS } from '../data/products';
import { TRANSLATIONS } from '../data/translations';
import { carBrakeDisc, carOilFilter, carShockStrut } from '../assets/images';

interface ToastInfo {
  id: string;
  message: string;
  type: 'success' | 'info' | 'warning';
}

interface StoreContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  theme: Theme;
  setTheme: (theme: Theme) => void;
  toggleTheme: () => void;
  currency: CurrencyCode;
  setCurrency: (currency: CurrencyCode) => void;
  t: typeof TRANSLATIONS.ar;
  
  // Navigation & View
  activeView: ActiveView;
  setActiveView: (view: ActiveView) => void;
  selectedProduct: Product | null;
  setSelectedProduct: (product: Product | null) => void;
  navigateToProduct: (product: Product) => void;
  
  // Cart
  cart: CartItem[];
  addToCart: (product: Product, quantity?: number) => void;
  removeFromCart: (productId: string) => void;
  updateCartQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  cartTotalCount: number;
  cartSubtotalUSD: number;
  
  // Discounts
  discountCode: string;
  discountPercentage: number;
  applyDiscountCode: (code: string) => boolean;
  
  // Wishlist
  wishlist: string[];
  wishlistProductIds: string[];
  toggleWishlist: (productId: string) => void;
  isInWishlist: (productId: string) => boolean;
  
  // Vehicle Fitment
  selectedVehicle: Vehicle | null;
  setSelectedVehicle: (vehicle: Vehicle | null) => void;
  isVehicleModalOpen: boolean;
  setIsVehicleModalOpen: (open: boolean) => void;
  
  // User & Orders
  user: UserProfile | null;
  setUser: React.Dispatch<React.SetStateAction<UserProfile | null>>;
  orders: Order[];
  createOrder: (orderDetails: Omit<Order, 'id' | 'date'>) => Order;
  lastCreatedOrder: Order | null;
  isAuthModalOpen: boolean;
  setIsAuthModalOpen: (open: boolean) => void;
  
  // Filters & Search
  filters: FilterState;
  setFilters: React.Dispatch<React.SetStateAction<FilterState>>;
  resetFilters: () => void;
  
  // Toasts
  toasts: ToastInfo[];
  showToast: (message: string, type?: 'success' | 'info' | 'warning') => void;
  addToast: (message: string, type?: 'success' | 'info' | 'warning') => void;
  removeToast: (id: string) => void;
}

const StoreContext = createContext<StoreContextType | undefined>(undefined);

const INITIAL_ORDERS: Order[] = [
  {
    id: '#ORD-2345',
    date: 'Jan 15, 2024',
    status: 'Delivered',
    statusAr: 'تم التوصيل',
    items: [
      {
        productId: 'brembo-brake-disc-front',
        nameAr: 'طقم أقراص فرامل أمامية بريمبو بريميوم',
        nameEn: 'Brembo Premium Brake Disc Front',
        brand: 'Brembo',
        partNumber: '09.C426.11',
        price: 89.99,
        quantity: 1,
        image: carBrakeDisc
      },
      {
        productId: 'mann-oil-filter-w719',
        nameAr: 'فلتر زيت مان فيلتر ألماني أصلي',
        nameEn: 'Mann Filter Oil Filter',
        brand: 'Mann Filter',
        partNumber: 'W 719/45',
        price: 26.25,
        quantity: 2,
        image: carOilFilter
      }
    ],
    subtotal: 142.49,
    shipping: 0,
    tax: 7.51,
    total: 150.00,
    currency: 'USD',
    shippingAddress: {
      fullName: 'Alex Vance',
      email: 'alex.vance@apexdrive.com',
      phone: '+1 (800) 555-2739',
      address: '742 Evergreen Terrace, Suite 100',
      city: 'Metro City',
      country: 'Global Express',
      state: 'CA',
      postalCode: '90210'
    },
    deliveryMethod: 'Standard Shipping',
    paymentMethod: 'Credit Card (•••• 4242)'
  },
  {
    id: '#ORD-2344',
    date: 'Dec 20, 2023',
    status: 'Shipped',
    statusAr: 'تم الشحن',
    items: [
      {
        productId: 'brembo-brake-pads-front',
        nameAr: 'طقم تيل فرامل بريمبو سيراميك أمامي',
        nameEn: 'Brembo Ceramic Front Brake Pads',
        brand: 'Brembo',
        partNumber: 'P 85 020',
        price: 45.00,
        quantity: 1,
        image: carBrakeDisc
      },
      {
        productId: 'kyb-excel-g-shock-absorber',
        nameAr: 'مساعدين كي واي بي ياباني غاز',
        nameEn: 'KYB Shock Absorber Front',
        brand: 'KYB',
        partNumber: '339242',
        price: 35.00,
        quantity: 1,
        image: carShockStrut
      }
    ],
    subtotal: 80.00,
    shipping: 0,
    tax: 5.50,
    total: 85.50,
    currency: 'USD',
    shippingAddress: {
      fullName: 'Alex Vance',
      email: 'alex.vance@apexdrive.com',
      phone: '+1 (800) 555-2739',
      address: '742 Evergreen Terrace, Suite 100',
      city: 'Metro City',
      country: 'Global Express',
      state: 'CA',
      postalCode: '90210'
    },
    deliveryMethod: 'Standard Shipping',
    paymentMethod: 'Credit Card (•••• 4242)'
  },
  {
    id: '#ORD-2343',
    date: 'Nov 5, 2023',
    status: 'Processing',
    statusAr: 'قيد التجهيز',
    items: [
      {
        productId: 'brembo-brake-pads-front',
        nameAr: 'طقم تيل فرامل بريمبو سيراميك أمامي',
        nameEn: 'Brembo Ceramic Front Brake Pads',
        brand: 'Brembo',
        partNumber: 'P 85 020',
        price: 45.00,
        quantity: 1,
        image: carBrakeDisc
      }
    ],
    subtotal: 45.00,
    shipping: 0,
    tax: 0,
    total: 45.00,
    currency: 'USD',
    shippingAddress: {
      fullName: 'Alex Vance',
      email: 'alex.vance@apexdrive.com',
      phone: '+1 (800) 555-2739',
      address: '742 Evergreen Terrace, Suite 100',
      city: 'Metro City',
      country: 'Global Express',
      state: 'CA',
      postalCode: '90210'
    },
    deliveryMethod: 'Standard Shipping',
    paymentMethod: 'Credit Card (•••• 4242)'
  },
  {
    id: '#ORD-2342',
    date: 'Nov 5, 2023',
    status: 'Processing',
    statusAr: 'قيد التجهيز',
    items: [
      {
        productId: 'brembo-brake-pads-front',
        nameAr: 'طقم تيل فرامل بريمبو سيراميك أمامي',
        nameEn: 'Brembo Ceramic Front Brake Pads',
        brand: 'Brembo',
        partNumber: 'P 85 020',
        price: 45.00,
        quantity: 1,
        image: carBrakeDisc
      }
    ],
    subtotal: 45.00,
    shipping: 0,
    tax: 0,
    total: 45.00,
    currency: 'USD',
    shippingAddress: {
      fullName: 'Alex Vance',
      email: 'alex.vance@apexdrive.com',
      phone: '+1 (800) 555-2739',
      address: '742 Evergreen Terrace, Suite 100',
      city: 'Metro City',
      country: 'Global Express',
      state: 'CA',
      postalCode: '90210'
    },
    deliveryMethod: 'Standard Shipping',
    paymentMethod: 'Credit Card (•••• 4242)'
  }
];

const INITIAL_CART: CartItem[] = [
  {
    product: PRODUCTS[0], // Brembo Brake Disc Front
    quantity: 2
  },
  {
    product: PRODUCTS[1], // Mann Oil Filter
    quantity: 3
  },
  {
    product: PRODUCTS[2], // Spark Plug NGK
    quantity: 4
  }
];

const INITIAL_USER: UserProfile = {
  id: 'usr-101',
  fullName: 'Alex Vance',
  email: 'alex.vance@apexdrive.com',
  phone: '+1 (800) 555-2739',
  address: '742 Evergreen Terrace, Suite 100',
  city: 'Metro City',
  country: 'Global Express',
  state: 'CA',
  postalCode: '90210'
};

const DEFAULT_FILTERS: FilterState = {
  category: 'all',
  minPrice: 10,
  maxPrice: 1000,
  brands: [],
  minRating: 0,
  inStockOnly: false,
  searchQuery: '',
  sortBy: 'relevance'
};

export const StoreProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState<Language>(() => {
    return (localStorage.getItem('turkparts_lang') as Language) || 'ar';
  });

  const [theme, setThemeState] = useState<Theme>(() => {
    return (localStorage.getItem('turkparts_theme') as Theme) || 'dark';
  });

  const [currency, setCurrency] = useState<CurrencyCode>('USD');
  const [activeView, setActiveView] = useState<ActiveView>('home');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(PRODUCTS[0]);
  
  // Cart state initialized with authentic items from screenshot
  const [cart, setCart] = useState<CartItem[]>(() => {
    const saved = localStorage.getItem('turkparts_cart');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { return INITIAL_CART; }
    }
    return INITIAL_CART;
  });

  const [discountCode, setDiscountCode] = useState<string>('');
  const [discountPercentage, setDiscountPercentage] = useState<number>(0);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [selectedVehicle, setSelectedVehicle] = useState<Vehicle | null>(null);
  const [isVehicleModalOpen, setIsVehicleModalOpen] = useState<boolean>(false);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState<boolean>(false);
  const [user, setUser] = useState<UserProfile | null>(INITIAL_USER);
  
  const [orders, setOrders] = useState<Order[]>(() => {
    const saved = localStorage.getItem('turkparts_orders');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { return INITIAL_ORDERS; }
    }
    return INITIAL_ORDERS;
  });

  const [lastCreatedOrder, setLastCreatedOrder] = useState<Order | null>(null);
  const [filters, setFilters] = useState<FilterState>(DEFAULT_FILTERS);
  const [toasts, setToasts] = useState<ToastInfo[]>([]);

  // Sync Language
  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem('apexdrive_lang', lang);
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.title = lang === 'ar' 
      ? 'ApexDrive Global | قطع غيار سيارات أصلية وأداء عالي' 
      : 'ApexDrive Global | OEM & Performance Auto Parts';
  };

  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
    document.title = language === 'ar' 
      ? 'ApexDrive Global | قطع غيار سيارات أصلية وأداء عالي' 
      : 'ApexDrive Global | OEM & Performance Auto Parts';
  }, [language]);

  // Sync Theme
  const setTheme = (newTheme: Theme) => {
    setThemeState(newTheme);
    localStorage.setItem('turkparts_theme', newTheme);
    if (newTheme === 'dark') {
      document.documentElement.classList.add('dark');
      document.documentElement.classList.remove('light');
    } else {
      document.documentElement.classList.remove('dark');
      document.documentElement.classList.add('light');
    }
  };

  const toggleTheme = () => {
    setTheme(theme === 'dark' ? 'light' : 'dark');
  };

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  // Persist cart
  useEffect(() => {
    localStorage.setItem('turkparts_cart', JSON.stringify(cart));
  }, [cart]);

  // Persist orders
  useEffect(() => {
    localStorage.setItem('turkparts_orders', JSON.stringify(orders));
  }, [orders]);

  const showToast = (message: string, type: 'success' | 'info' | 'warning' = 'success') => {
    const id = Math.random().toString(36).substring(2, 9);
    setToasts(prev => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, 3200);
  };

  const addToCart = (product: Product, quantity = 1) => {
    setCart(prev => {
      const existing = prev.find(item => item.product.id === product.id);
      if (existing) {
        return prev.map(item =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [...prev, { product, quantity, selectedVehicle: selectedVehicle || undefined }];
    });
    const name = language === 'ar' ? product.nameAr : product.nameEn;
    showToast(language === 'ar' ? `تمت إضافة "${name}" إلى السلة` : `Added "${name}" to your cart`);
  };

  const removeFromCart = (productId: string) => {
    setCart(prev => prev.filter(item => item.product.id !== productId));
    showToast(language === 'ar' ? 'تم حذف العنصر من السلة' : 'Item removed from cart', 'info');
  };

  const updateCartQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }
    setCart(prev =>
      prev.map(item => (item.product.id === productId ? { ...item, quantity } : item))
    );
  };

  const clearCart = () => {
    setCart([]);
  };

  const cartTotalCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const rawSubtotal = cart.reduce((sum, item) => sum + item.product.priceUSD * item.quantity, 0);
  const cartSubtotalUSD = discountPercentage > 0 ? rawSubtotal * (1 - discountPercentage / 100) : rawSubtotal;

  const removeToast = (id: string) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  };

  const applyDiscountCode = (code: string): boolean => {
    const clean = code.trim().toUpperCase();
    if (clean === 'APEX15' || clean === 'VIP20') {
      setDiscountCode(clean);
      setDiscountPercentage(15);
      showToast(language === 'ar' ? 'تم تفعيل كود الخصم 15% بنجاح!' : '15% Discount applied successfully!');
      return true;
    } else if (clean === 'PROAUTO' || clean === 'APEX10' || clean === 'TURK10' || clean === 'DISCOUNT10') {
      setDiscountCode(clean);
      setDiscountPercentage(10);
      showToast(language === 'ar' ? 'تم تفعيل كود الخصم 10% بنجاح!' : '10% Discount applied successfully!');
      return true;
    } else if (clean === 'FREESHIP') {
      setDiscountCode(clean);
      setDiscountPercentage(5);
      showToast(language === 'ar' ? 'تم تطبيق كود الشحن المجاني والتخفيض!' : 'Free Express Shipping code applied!');
      return true;
    }
    showToast(language === 'ar' ? 'كود الخصم غير صحيح أو منتهي الصلاحية' : 'Invalid discount coupon code', 'warning');
    return false;
  };

  const toggleWishlist = (productId: string) => {
    setWishlist(prev => {
      const exists = prev.includes(productId);
      if (exists) {
        showToast(language === 'ar' ? 'تمت الإزالة من المفضلة' : 'Removed from wishlist', 'info');
        return prev.filter(id => id !== productId);
      } else {
        showToast(language === 'ar' ? 'تمت الإضافة للمفضلة' : 'Added to wishlist');
        return [...prev, productId];
      }
    });
  };

  const isInWishlist = (productId: string) => wishlist.includes(productId);

  const navigateToProduct = (product: Product) => {
    setSelectedProduct(product);
    setActiveView('product-detail');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const resetFilters = () => {
    setFilters(DEFAULT_FILTERS);
  };

  const createOrder = (orderDetails: Omit<Order, 'id' | 'date'>): Order => {
    const newOrderNumber = `#ORD-${Math.floor(1000 + Math.random() * 9000)}`;
    const newOrder: Order = {
      ...orderDetails,
      id: newOrderNumber,
      date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
    };
    setOrders(prev => [newOrder, ...prev]);
    setLastCreatedOrder(newOrder);
    clearCart();
    setDiscountCode('');
    setDiscountPercentage(0);
    return newOrder;
  };

  const t = TRANSLATIONS[language];

  return (
    <StoreContext.Provider
      value={{
        language,
        setLanguage,
        theme,
        setTheme,
        toggleTheme,
        currency,
        setCurrency,
        t,
        activeView,
        setActiveView,
        selectedProduct,
        setSelectedProduct,
        navigateToProduct,
        cart,
        addToCart,
        removeFromCart,
        updateCartQuantity,
        clearCart,
        cartTotalCount,
        cartSubtotalUSD,
        discountCode,
        discountPercentage,
        applyDiscountCode,
        wishlist,
        wishlistProductIds: wishlist,
        toggleWishlist,
        isInWishlist,
        selectedVehicle,
        setSelectedVehicle,
        isVehicleModalOpen,
        setIsVehicleModalOpen,
        user,
        setUser,
        orders,
        createOrder,
        lastCreatedOrder,
        isAuthModalOpen,
        setIsAuthModalOpen,
        filters,
        setFilters,
        resetFilters,
        toasts,
        showToast,
        addToast: showToast,
        removeToast
      }}
    >
      {children}
    </StoreContext.Provider>
  );
};

export const useStore = () => {
  const context = useContext(StoreContext);
  if (!context) {
    throw new Error('useStore must be used within a StoreProvider');
  }
  return context;
};
