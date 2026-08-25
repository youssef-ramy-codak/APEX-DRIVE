import React, { useState } from 'react';
import { X, Car, Check, ShieldCheck, Search, Sparkles } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { VEHICLE_MAKES, POPULAR_VEHICLES } from '../data/products';
import { Vehicle } from '../types';

export const VehicleModal: React.FC = () => {
  const { 
    isVehicleModalOpen, 
    setIsVehicleModalOpen, 
    selectedVehicle, 
    setSelectedVehicle, 
    language, 
    t,
    showToast 
  } = useStore();

  const [selectedMake, setSelectedMake] = useState<string>(selectedVehicle?.make || 'Toyota');
  const [selectedModel, setSelectedModel] = useState<string>(selectedVehicle?.model || 'Corolla');
  const [selectedYear, setSelectedYear] = useState<number>(selectedVehicle?.year || 2023);
  const [selectedEngine, setSelectedEngine] = useState<string>(selectedVehicle?.engine || '2.0L Dynamic Force');
  const [vinQuery, setVinQuery] = useState<string>('');

  if (!isVehicleModalOpen) return null;

  const currentMakeObj = VEHICLE_MAKES.find(m => m.name === selectedMake) || VEHICLE_MAKES[0];

  const handleSelectPopular = (v: typeof POPULAR_VEHICLES[0]) => {
    const newVehicle: Vehicle = {
      id: `${v.make.toLowerCase()}-${v.model.toLowerCase()}-${v.year}`,
      make: v.make,
      model: v.model,
      year: v.year,
      engine: 'Standard OEM Engine'
    };
    setSelectedVehicle(newVehicle);
    setIsVehicleModalOpen(false);
    showToast(
      language === 'ar' 
        ? `تم تعيين سيارتك: ${v.make} ${v.model} (${v.year})` 
        : `Vehicle set: ${v.year} ${v.make} ${v.model}`
    );
  };

  const handleConfirmCustom = (e: React.FormEvent) => {
    e.preventDefault();
    const newVehicle: Vehicle = {
      id: `${selectedMake.toLowerCase()}-${selectedModel.toLowerCase()}-${selectedYear}`,
      make: selectedMake,
      model: selectedModel,
      year: selectedYear,
      engine: selectedEngine
    };
    setSelectedVehicle(newVehicle);
    setIsVehicleModalOpen(false);
    showToast(
      language === 'ar' 
        ? `تم تعيين سيارتك بنجاح! سيتم عرض القطع المتوافقة فقط.` 
        : `Vehicle set! Exact match fitment enabled for ${selectedYear} ${selectedMake} ${selectedModel}.`
    );
  };

  const handleVinLookup = (e: React.FormEvent) => {
    e.preventDefault();
    if (!vinQuery.trim()) return;
    const v: Vehicle = {
      id: 'vin-match',
      make: 'Mercedes-Benz',
      model: 'C-Class C200',
      year: 2023,
      engine: '2.0L Turbo Mild-Hybrid',
      vin: vinQuery.toUpperCase()
    };
    setSelectedVehicle(v);
    setIsVehicleModalOpen(false);
    showToast(
      language === 'ar' 
        ? `تم فك تشفير رقم الشاسيه (VIN): مرسيدس C200 موديل 2023` 
        : `Decoded VIN: 2023 Mercedes-Benz C200 Turbo`
    );
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in duration-200">
      <div className="bg-white dark:bg-[#181b22] border border-slate-200 dark:border-zinc-800 rounded-3xl p-6 sm:p-8 max-w-2xl w-full space-y-6 shadow-2xl relative text-start max-h-[90vh] overflow-y-auto">
        {/* Close Button */}
        <button
          onClick={() => setIsVehicleModalOpen(false)}
          className="absolute top-6 end-6 p-1.5 rounded-xl text-slate-400 dark:text-zinc-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-zinc-800 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-500/10 border border-red-500/20 text-red-600 dark:text-red-400 text-xs font-black mb-1">
            <Car className="w-3.5 h-3.5" />
            <span>{language === 'ar' ? 'نظام التوافق الذكي' : 'Smart Fitment Matcher'}</span>
          </div>
          <h2 className="text-2xl font-black text-slate-900 dark:text-white">
            {t.selectVehicle}
          </h2>
          <p className="text-xs text-slate-500 dark:text-zinc-400 font-medium">
            {language === 'ar'
              ? 'اختر سيارتك لعرض قطع الغيار المتوافقة 100% وتفادي أي خطأ في الشراء والتركيب.'
              : 'Add your vehicle to filter genuine parts with 100% exact fitment guarantee.'}
          </p>
        </div>

        {/* Quick Select Popular Vehicles */}
        <div className="space-y-2">
          <label className="text-xs font-black uppercase tracking-wider text-slate-800 dark:text-zinc-300">
            {language === 'ar' ? 'السيارات الأكثر شيوعاً' : 'Popular Vehicles'}
          </label>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {POPULAR_VEHICLES.map((v, idx) => {
              const isCurrent = selectedVehicle?.make === v.make && selectedVehicle?.model === v.model;
              return (
                <button
                  key={idx}
                  onClick={() => handleSelectPopular(v)}
                  className={`p-2.5 rounded-2xl border text-xs text-start transition-all shadow-xs ${
                    isCurrent 
                      ? 'bg-red-500/10 border-red-500 text-red-600 dark:text-white font-black' 
                      : 'bg-slate-50 dark:bg-[#12141a] border-slate-200 dark:border-zinc-800 text-slate-700 dark:text-zinc-300 hover:border-slate-300 dark:hover:border-zinc-700'
                  }`}
                >
                  <div className="font-bold text-slate-900 dark:text-white line-clamp-1">{v.make} {v.model}</div>
                  <div className="text-[10px] text-slate-400 dark:text-zinc-500 font-medium">{v.year}</div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Manual Select Form */}
        <form onSubmit={handleConfirmCustom} className="space-y-4 pt-2 border-t border-slate-100 dark:border-zinc-800">
          <label className="text-xs font-black uppercase tracking-wider text-slate-800 dark:text-zinc-300">
            {language === 'ar' ? 'أو اختر بالتفصيل (الشركة، الموديل، السنة)' : 'Or Select Specific Details'}
          </label>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {/* Make */}
            <div>
              <label className="text-[11px] font-bold text-slate-600 dark:text-zinc-400 block mb-1">
                {language === 'ar' ? 'الشركة المصنعة' : 'Make'}
              </label>
              <select
                value={selectedMake}
                onChange={(e) => {
                  setSelectedMake(e.target.value);
                  const m = VEHICLE_MAKES.find(make => make.name === e.target.value);
                  if (m && m.models[0]) setSelectedModel(m.models[0]);
                }}
                className="w-full bg-slate-50 dark:bg-[#12141a] border border-slate-200 dark:border-zinc-700 rounded-2xl px-3.5 py-2.5 text-xs text-slate-900 dark:text-white focus:outline-none focus:border-red-500 cursor-pointer font-bold shadow-xs"
              >
                {VEHICLE_MAKES.map(m => (
                  <option key={m.name} value={m.name}>{m.name}</option>
                ))}
              </select>
            </div>

            {/* Model */}
            <div>
              <label className="text-[11px] font-bold text-slate-600 dark:text-zinc-400 block mb-1">
                {language === 'ar' ? 'الموديل' : 'Model'}
              </label>
              <select
                value={selectedModel}
                onChange={(e) => setSelectedModel(e.target.value)}
                className="w-full bg-slate-50 dark:bg-[#12141a] border border-slate-200 dark:border-zinc-700 rounded-2xl px-3.5 py-2.5 text-xs text-slate-900 dark:text-white focus:outline-none focus:border-red-500 cursor-pointer font-bold shadow-xs"
              >
                {currentMakeObj.models.map(modelName => (
                  <option key={modelName} value={modelName}>{modelName}</option>
                ))}
              </select>
            </div>

            {/* Year */}
            <div>
              <label className="text-[11px] font-bold text-slate-600 dark:text-zinc-400 block mb-1">
                {language === 'ar' ? 'سنة الصنع' : 'Year'}
              </label>
              <select
                value={selectedYear}
                onChange={(e) => setSelectedYear(Number(e.target.value))}
                className="w-full bg-slate-50 dark:bg-[#12141a] border border-slate-200 dark:border-zinc-700 rounded-2xl px-3.5 py-2.5 text-xs text-slate-900 dark:text-white focus:outline-none focus:border-red-500 cursor-pointer font-bold shadow-xs"
              >
                {currentMakeObj.years.map(y => (
                  <option key={y} value={y}>{y}</option>
                ))}
              </select>
            </div>

            {/* Engine */}
            <div>
              <label className="text-[11px] font-bold text-slate-600 dark:text-zinc-400 block mb-1">
                {language === 'ar' ? 'سعة المحرك / الفئة' : 'Engine / Trim'}
              </label>
              <input
                type="text"
                value={selectedEngine}
                onChange={(e) => setSelectedEngine(e.target.value)}
                placeholder="e.g. 2.0L Turbo / V6 3.5L"
                className="w-full bg-slate-50 dark:bg-[#12141a] border border-slate-200 dark:border-zinc-700 rounded-2xl px-3.5 py-2.5 text-xs text-slate-900 dark:text-white focus:outline-none focus:border-red-500 font-medium shadow-xs"
              />
            </div>
          </div>

          <div className="flex items-center gap-3 pt-2">
            <button
              type="submit"
              className="flex-1 py-3.5 bg-red-600 hover:bg-red-700 text-white font-black text-xs rounded-2xl shadow-lg shadow-red-600/30 transition-all flex items-center justify-center gap-2"
            >
              <Check className="w-4 h-4" />
              <span>{language === 'ar' ? 'حفظ وتفعيل مطابقة السيارة' : 'Save & Enable Fitment'}</span>
            </button>
            {selectedVehicle && (
              <button
                type="button"
                onClick={() => {
                  setSelectedVehicle(null);
                  setIsVehicleModalOpen(false);
                  showToast(language === 'ar' ? 'تمت إزالة السيارة المحددة' : 'Vehicle filter cleared');
                }}
                className="px-4 py-3.5 bg-slate-100 dark:bg-zinc-800 hover:bg-slate-200 dark:hover:bg-zinc-700 text-slate-700 dark:text-zinc-300 text-xs font-bold rounded-2xl shadow-xs"
              >
                {language === 'ar' ? 'مسح' : 'Clear'}
              </button>
            )}
          </div>
        </form>

        {/* VIN Search Box */}
        <div className="pt-2 border-t border-slate-100 dark:border-zinc-800 space-y-2">
          <label className="text-xs font-black uppercase tracking-wider text-slate-800 dark:text-zinc-300 flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-amber-500" />
            <span>{language === 'ar' ? 'البحث بواسطة رقم الشاسيه (VIN Decode)' : 'Search by VIN (Chassis Number)'}</span>
          </label>
          <form onSubmit={handleVinLookup} className="flex gap-2">
            <input
              type="text"
              value={vinQuery}
              onChange={(e) => setVinQuery(e.target.value)}
              placeholder="e.g. WDD2050401F123456"
              className="flex-1 bg-slate-50 dark:bg-[#12141a] border border-slate-200 dark:border-zinc-700 rounded-2xl px-3.5 py-2.5 text-xs text-slate-900 dark:text-white uppercase placeholder-slate-400 dark:placeholder-zinc-500 font-mono focus:outline-none focus:border-red-500 shadow-xs"
            />
            <button
              type="submit"
              className="px-5 py-2.5 bg-slate-100 dark:bg-zinc-800 hover:bg-slate-200 dark:hover:bg-zinc-700 text-slate-900 dark:text-white text-xs font-black rounded-2xl transition-colors flex items-center gap-1.5 shadow-xs"
            >
              <Search className="w-3.5 h-3.5" />
              <span>{language === 'ar' ? 'فحص VIN' : 'Decode'}</span>
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
