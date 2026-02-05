
import React from 'react';
import { Plus, ShoppingCart, Star, ShieldCheck, Heart, Sparkles, Zap, Timer } from 'lucide-react';
import { Product } from '../types';
import { TRANSLATIONS } from '../constants';

interface ProductCardProps {
  product: Product;
  onAddToCart: (type: 'mixed' | 'premium') => void;
  lang: 'en' | 'fa';
}

const ProductCard: React.FC<ProductCardProps> = ({ product, onAddToCart, lang }) => {
  const t = TRANSLATIONS[lang];
  const isRtl = lang === 'fa';
  
  const formatPrice = (amount: number) => {
    return new Intl.NumberFormat(lang === 'fa' ? 'fa-IR' : 'en-US').format(amount);
  };

  const isPackage = product.category === 'Subscriptions';

  return (
    <div className="group bg-white rounded-[2.5rem] overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 border border-indigo-50 flex flex-col relative">
      {/* Dynamic Badges */}
      <div className={`absolute top-4 ${isRtl ? 'left-4' : 'right-4'} z-10 flex flex-col gap-2`}>
        <button className="p-2 bg-white/80 backdrop-blur-md rounded-full text-rose-400 hover:text-rose-600 shadow-sm transition-colors">
          <Heart size={18} />
        </button>
      </div>

      <div className={`relative h-64 ${product.color} overflow-hidden`}>
        <img 
          src={product.image} 
          alt={product.name[lang]}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
        />
        <div className={`absolute top-5 ${isRtl ? 'right-5' : 'left-5'} flex flex-col gap-2`}>
          <span className="bg-white/90 backdrop-blur-xl text-indigo-900 px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest shadow-sm border border-white/50 flex items-center gap-1">
            <ShieldCheck size={12} className="text-emerald-500" />
            {isRtl ? 'تضمین تازگی' : 'Freshness Guaranteed'}
          </span>
          {isPackage && (
            <span className="bg-indigo-600 text-white px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest shadow-lg flex items-center gap-1">
              <Zap size={10} className="text-yellow-400" />
              {isRtl ? 'ارزش خرید بالا' : 'Best Value'}
            </span>
          )}
        </div>
      </div>
      
      <div className="p-6 flex-1 flex flex-col">
        <div className="flex items-center gap-1 mb-2">
          {[1,2,3,4,5].map(s => <Star key={s} size={12} className="fill-yellow-400 text-yellow-400" />)}
          <span className="text-[10px] text-slate-400 font-bold ml-1">(4.9+)</span>
        </div>

        <h3 className="text-xl font-black text-indigo-950 mb-1 leading-tight">{product.name[lang]}</h3>
        
        {/* Layered Description */}
        <div className="bg-slate-50/50 rounded-2xl p-3 mb-6 mt-2 border border-slate-100">
           <p className="text-slate-600 text-[11px] font-medium leading-relaxed italic">
             {product.description[lang]}
           </p>
           {isPackage && (
             <div className="mt-2 flex items-center gap-2 text-[9px] font-black text-indigo-500 uppercase">
               <Timer size={10} />
               {isRtl ? 'ارسال زیر ۴۵ دقیقه در منطقه' : 'Express Delivery: <45m'}
             </div>
           )}
        </div>
        
        <div className="space-y-3 mt-auto">
          <button 
            onClick={() => onAddToCart('mixed')}
            className="w-full flex items-center justify-between p-3 rounded-xl bg-slate-50 hover:bg-indigo-50 border border-transparent hover:border-indigo-100 transition-all group/btn"
          >
            <div className="flex flex-col items-start">
               <span className="text-[10px] font-black uppercase text-slate-400 group-hover/btn:text-indigo-400 transition-colors">{t.mixed}</span>
               <div className="flex items-baseline gap-1">
                  <span className="text-base font-black text-slate-900">{formatPrice(product.priceMixed)}</span>
                  <span className="text-[10px] font-bold text-slate-400">{t.currency}</span>
               </div>
            </div>
            <div className="w-8 h-8 rounded-lg bg-white shadow-sm flex items-center justify-center text-slate-400 group-hover/btn:text-indigo-600 transition-colors">
              <Plus size={18} />
            </div>
          </button>

          <button 
            onClick={() => onAddToCart('premium')}
            className="w-full flex items-center justify-between p-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 transition-all text-white shadow-lg shadow-indigo-100 group/prem"
          >
            <div className="flex flex-col items-start">
               <div className="flex items-center gap-1">
                  <span className="text-[10px] font-black uppercase text-indigo-200">{t.premium}</span>
                  <Sparkles size={10} className="text-rose-300" />
               </div>
               <div className="flex items-baseline gap-1">
                  <span className="text-base font-black">{formatPrice(product.pricePremium)}</span>
                  <span className="text-[10px] font-bold text-indigo-200">{t.currency}</span>
               </div>
            </div>
            <div className="w-8 h-8 rounded-lg bg-white/20 flex items-center justify-center group-hover/prem:scale-110 transition-transform">
              <ShoppingCart size={18} />
            </div>
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
