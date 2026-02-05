
import React, { useState } from 'react';
import { User, Phone, MapPin, CheckCircle, ArrowRight, Clock, Gift, Calendar, MessageSquare } from 'lucide-react';

interface RegistrationFormProps {
  onComplete: (userData: { name: string; phone: string; address: string; gift: boolean; slot: string; note: string }) => void;
  lang: 'en' | 'fa';
}

const RegistrationForm: React.FC<RegistrationFormProps> = ({ onComplete, lang }) => {
  const isRtl = lang === 'fa';
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    address: '',
    isGift: false,
    deliverySlot: 'morning',
    note: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.name && formData.phone && formData.address) {
      setStep(2);
      setTimeout(() => {
        onComplete({
          name: formData.name,
          phone: formData.phone,
          address: formData.address,
          gift: formData.isGift,
          slot: formData.deliverySlot,
          note: formData.note
        });
      }, 2000);
    }
  };

  if (step === 2) {
    return (
      <div className="flex flex-col items-center justify-center p-12 text-center animate-in fade-in zoom-in duration-500">
        <div className="w-20 h-20 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mb-6 shadow-lg shadow-emerald-100">
          <CheckCircle size={40} />
        </div>
        <h2 className="text-2xl font-black text-indigo-950 mb-2">
          {isRtl ? 'سفارش شما با موفقیت ثبت شد!' : 'Order Placed Successfully!'}
        </h2>
        <p className="text-slate-500 mb-6">
          {isRtl ? 'اطلاعات شما در سیستم پرهام ذخیره شد. مامور ارسال در بازه انتخابی خدمت می‌رسد.' : 'Your details are saved. Our courier will arrive at the selected slot.'}
        </p>
      </div>
    );
  }

  return (
    <div className="p-8 max-w-md mx-auto animate-in slide-in-from-bottom-4 duration-500 max-h-[90vh] overflow-y-auto">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-black text-indigo-950 mb-2">
          {isRtl ? 'نهایی‌سازی سفارش لوکس' : 'Finalize Luxury Order'}
        </h2>
        <p className="text-slate-500 text-sm">
          {isRtl ? 'پرهام تضمین‌کننده تازگی و کیفیت انتخاب‌های شماست.' : 'Parham guarantees the freshness of your selection.'}
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="space-y-2">
          <label className="text-xs font-black text-indigo-400 uppercase tracking-widest block px-1">
            {isRtl ? 'نام گیرنده' : 'Recipient Name'}
          </label>
          <div className="relative">
            <User size={18} className={`absolute ${isRtl ? 'right-4' : 'left-4'} top-1/2 -translate-y-1/2 text-indigo-300`} />
            <input
              required
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({...formData, name: e.target.value})}
              className={`w-full bg-slate-50 border border-indigo-100 rounded-2xl py-3 ${isRtl ? 'pr-12 pl-4 text-right' : 'pl-12 pr-4'} focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-400 outline-none transition-all`}
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
           <button 
             type="button"
             onClick={() => setFormData({...formData, isGift: !formData.isGift})}
             className={`p-4 rounded-2xl border flex flex-col items-center gap-2 transition-all ${formData.isGift ? 'bg-rose-50 border-rose-200 text-rose-600' : 'bg-slate-50 border-indigo-50 text-slate-400'}`}
           >
             <Gift size={24} />
             <span className="text-[10px] font-black uppercase">{isRtl ? 'ارسال به عنوان هدیه' : 'Gift Option'}</span>
           </button>
           <div className="p-4 rounded-2xl border bg-indigo-50 border-indigo-100 text-indigo-600 flex flex-col items-center gap-2">
             <Calendar size={24} />
             <span className="text-[10px] font-black uppercase">{isRtl ? 'تحویل فوری (امروز)' : 'Express (Today)'}</span>
           </div>
        </div>

        <div className="space-y-2">
          <label className="text-xs font-black text-indigo-400 uppercase tracking-widest block px-1 flex items-center gap-2">
            <Clock size={14} /> {isRtl ? 'بازه زمانی تحویل' : 'Preferred Delivery Slot'}
          </label>
          <select 
            value={formData.deliverySlot}
            onChange={(e) => setFormData({...formData, deliverySlot: e.target.value})}
            className="w-full bg-slate-50 border border-indigo-100 rounded-2xl py-3 px-4 focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-400 outline-none transition-all text-sm font-bold"
          >
            <option value="morning">{isRtl ? 'صبح (۹ تا ۱۲)' : 'Morning (9-12)'}</option>
            <option value="afternoon">{isRtl ? 'بعدازظهر (۱۲ تا ۱۷)' : 'Afternoon (12-17)'}</option>
            <option value="evening">{isRtl ? 'عصر (۱۷ تا ۲۱)' : 'Evening (17-21)'}</option>
          </select>
        </div>

        <div className="space-y-2">
          <label className="text-xs font-black text-indigo-400 uppercase tracking-widest block px-1 flex items-center gap-2">
            <MessageSquare size={14} /> {isRtl ? 'یادداشت یا متن کارت هدیه' : 'Gift Note / Instructions'}
          </label>
          <textarea
            value={formData.note}
            onChange={(e) => setFormData({...formData, note: e.target.value})}
            className={`w-full bg-slate-50 border border-indigo-100 rounded-2xl py-3 min-h-[60px] ${isRtl ? 'pr-4 pl-4 text-right' : 'pl-4 pr-4'} focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-400 outline-none transition-all text-sm`}
            placeholder={isRtl ? 'اگر هدیه است، متن کارت را اینجا بنویسید...' : 'Enter gift message or delivery notes...'}
          />
        </div>

        <div className="space-y-2">
          <label className="text-xs font-black text-indigo-400 uppercase tracking-widest block px-1">
            {isRtl ? 'آدرس دقیق' : 'Shipping Address'}
          </label>
          <div className="relative">
            <MapPin size={18} className={`absolute ${isRtl ? 'right-4' : 'left-4'} top-3 text-indigo-300`} />
            <textarea
              required
              value={formData.address}
              onChange={(e) => setFormData({...formData, address: e.target.value})}
              className={`w-full bg-slate-50 border border-indigo-100 rounded-2xl py-3 min-h-[80px] ${isRtl ? 'pr-12 pl-4 text-right' : 'pl-12 pr-4'} focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-400 outline-none transition-all text-sm`}
            />
          </div>
        </div>

        <button
          type="submit"
          className="w-full bg-indigo-600 text-white py-4 rounded-2xl font-black text-lg shadow-xl shadow-indigo-100 hover:bg-indigo-700 transition-all flex items-center justify-center gap-2"
        >
          {isRtl ? 'تکمیل و پرداخت' : 'Pay & Finalize'}
          <ArrowRight size={20} className={isRtl ? 'rotate-180' : ''} />
        </button>
      </form>
    </div>
  );
};

export default RegistrationForm;
