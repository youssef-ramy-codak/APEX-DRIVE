import React, { useState } from 'react';
import { X, Lock, Mail, User, ShieldCheck } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { Logo } from './Logo';

export const AuthModal: React.FC = () => {
  const { isAuthModalOpen, setIsAuthModalOpen, language, t, setUser, showToast } = useStore();
  const [isLoginMode, setIsLoginMode] = useState(true);
  const [email, setEmail] = useState('tariq.mansoor@example.com');
  const [password, setPassword] = useState('password123');
  const [fullName, setFullName] = useState('Tariq Al-Mansoor');

  if (!isAuthModalOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setUser({
      id: 'usr-1',
      fullName: isLoginMode ? (email.split('@')[0] || 'Tariq Al-Mansoor') : fullName,
      email,
      phone: '+966 50 123 4567',
      address: '742 King Fahd Road, Riyadh, Saudi Arabia'
    });
    setIsAuthModalOpen(false);
    showToast(
      language === 'ar' 
        ? (isLoginMode ? 'مرحباً بك مجدداً! تم تسجيل الدخول' : 'تم إنشاء الحساب بنجاح! أهلاً بك')
        : (isLoginMode ? 'Welcome back! Logged in successfully' : 'Account created successfully!')
    );
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in duration-200">
      <div className="bg-white dark:bg-[#181b22] border border-slate-200 dark:border-zinc-800 rounded-3xl p-6 sm:p-8 max-w-md w-full space-y-6 shadow-2xl relative text-start">
        {/* Close Button */}
        <button
          onClick={() => setIsAuthModalOpen(false)}
          className="absolute top-6 end-6 p-1.5 rounded-xl text-slate-400 dark:text-zinc-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-zinc-800 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="space-y-3">
          <Logo size="sm" />
          <h2 className="text-2xl font-black text-slate-900 dark:text-white">
            {isLoginMode ? t.login : t.createAccount}
          </h2>
          <p className="text-xs text-slate-500 dark:text-zinc-400 font-medium">
            {isLoginMode 
              ? (language === 'ar' ? 'سجل دخولك لمتابعة طلباتك والاستفادة من عروض الأعضاء' : 'Access your orders, vehicle garage, and member discounts.')
              : (language === 'ar' ? 'أنشئ حسابك الجديد خلال ثوانٍ معدودة' : 'Join thousands of car owners and automotive professionals.')}
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {!isLoginMode && (
            <div>
              <label className="text-xs text-slate-600 dark:text-zinc-400 block mb-1.5 font-bold">
                {t.fullName}
              </label>
              <div className="relative">
                <User className="w-4 h-4 text-slate-400 dark:text-zinc-500 absolute start-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Tariq Al-Mansoor"
                  className="w-full bg-slate-50 dark:bg-[#12141a] border border-slate-200 dark:border-zinc-700 rounded-2xl py-2.5 ps-10 pe-4 text-xs text-slate-900 dark:text-white focus:outline-none focus:border-red-500 font-medium shadow-xs"
                />
              </div>
            </div>
          )}

          <div>
            <label className="text-xs text-slate-600 dark:text-zinc-400 block mb-1.5 font-bold">
              {t.emailAddress}
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 text-slate-400 dark:text-zinc-500 absolute start-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@example.com"
                className="w-full bg-slate-50 dark:bg-[#12141a] border border-slate-200 dark:border-zinc-700 rounded-2xl py-2.5 ps-10 pe-4 text-xs text-slate-900 dark:text-white focus:outline-none focus:border-red-500 font-medium shadow-xs"
              />
            </div>
          </div>

          <div>
            <label className="text-xs text-slate-600 dark:text-zinc-400 block mb-1.5 font-bold">
              {t.password}
            </label>
            <div className="relative">
              <Lock className="w-4 h-4 text-slate-400 dark:text-zinc-500 absolute start-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full bg-slate-50 dark:bg-[#12141a] border border-slate-200 dark:border-zinc-700 rounded-2xl py-2.5 ps-10 pe-4 text-xs text-slate-900 dark:text-white focus:outline-none focus:border-red-500 font-medium shadow-xs"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-3.5 bg-red-600 hover:bg-red-700 text-white font-black text-xs rounded-2xl shadow-xl shadow-red-600/30 transition-all active:scale-98"
          >
            {isLoginMode ? t.login : t.createAccount}
          </button>
        </form>

        {/* Switch Mode */}
        <div className="pt-2 text-center text-xs text-slate-500 dark:text-zinc-400 border-t border-slate-100 dark:border-zinc-800">
          {isLoginMode ? (
            <span>
              {language === 'ar' ? 'ليس لديك حساب بعد؟ ' : "Don't have an account yet? "}
              <button
                type="button"
                onClick={() => setIsLoginMode(false)}
                className="text-red-600 dark:text-red-400 hover:underline font-black"
              >
                {t.createAccount}
              </button>
            </span>
          ) : (
            <span>
              {language === 'ar' ? 'لديك حساب بالفعل؟ ' : 'Already have an account? '}
              <button
                type="button"
                onClick={() => setIsLoginMode(true)}
                className="text-red-600 dark:text-red-400 hover:underline font-black"
              >
                {t.login}
              </button>
            </span>
          )}
        </div>
      </div>
    </div>
  );
};
