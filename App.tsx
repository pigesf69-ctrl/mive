
import React, { useState, useMemo, useEffect } from 'react';
import { ShoppingCart, Search, Leaf, Sparkles, MessageSquare, X, ShoppingBag, Plus, Minus, Globe, LayoutDashboard, Star, ShieldCheck, Heart, Zap, Gift, User } from 'lucide-react';
// Remove non-existent BLOG_POSTS export
import { FRUITS, CATEGORIES, TRANSLATIONS } from './constants';
import { Product, CartItem, Customer } from './types';
import ProductCard from './components/ProductCard';
import AIAssistant from './components/AIAssistant';
import AdminPanel from './components/AdminPanel';
import RegistrationForm from './components/RegistrationForm';

const App: React.FC = () => {
  const [lang, setLang] = useState<'en' | 'fa'>('fa');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isAIOpen, setIsAIOpen] = useState(false);
  const [isAdminMode, setIsAdminMode] = useState(false);
  const [showRegistration, setShowRegistration] = useState(false);
  
  const [registeredCustomers, setRegisteredCustomers] = useState<Customer[]>([]);

  const t = TRANSLATIONS[lang];
  const isRtl = lang === 'fa';

  useEffect(() => {
    document.documentElement.dir = isRtl ? 'rtl' : 'ltr';
    document.documentElement.lang = lang;
  }, [lang, isRtl]);

  const filteredFruits = useMemo(() => {
    return FRUITS.filter(fruit => {
      const matchesCategory = selectedCategory === 'All' || fruit.category === selectedCategory;
      const nameMatch = fruit.name[lang].toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && nameMatch;
    });
  }, [selectedCategory, searchQuery, lang]);

  const addToCart = (product: Product, type: 'mixed' | 'premium') => {
    const price = type === 'mixed' ? product.priceMixed : product.pricePremium;
    const cartId = `${product.id}-${type}`;
    setCart(prev => {
      const existing = prev.find(item => item.id === cartId);
      if (existing) return prev.map(item => item.id === cartId ? { ...item, quantity: item.quantity + 1 } : item);
      return [...prev, { id: cartId, productId: product.id, name: product.name, price, quantity: 1, selectionType: type, image: product.image }];
    });
  };

  const updateQuantity = (cartId: string, delta: number) => {
    setCart(prev => prev.map(item => item.id === cartId ? { ...item, quantity: Math.max(1, item.quantity + delta) } : item));
  };

  const removeFromCart = (cartId: string) => setCart(prev => prev.filter(item => item.id !== cartId));

  const handleRegistrationComplete = (userData: { name: string; phone: string; address: string; gift: boolean; slot: string; note: string }) => {
    const earnedPoints = Math.floor(cartTotal / 10000);
    const newCustomer: Customer = {
      id: `c-${Date.now()}`,
      name: userData.name,
      email: userData.phone,
      totalSpent: cartTotal,
      orders: 1,
      lastPurchase: new Date().toLocaleDateString('fa-IR'),
      loyaltyLevel: 'Bronze',
      points: earnedPoints,
      referralCode: `PARHAM-${userData.name.substring(0,3).toUpperCase()}`,
      walletBalance: userData.gift ? 20000 : 0
    };
    setRegisteredCustomers(prev => [newCustomer, ...prev]);
    setTimeout(() => { setShowRegistration(false); setCart([]); }, 3000);
  };

  const formatPrice = (amount: number) => new Intl.NumberFormat(lang === 'fa' ? 'fa-IR' : 'en-US').format(amount);
  const cartTotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  if (isAdminMode) return <AdminPanel onExit={() => setIsAdminMode(false)} lang={lang} sessionCustomers={registeredCustomers} />;

  return (
    <div className={`min-h-screen flex flex-col relative`}>
      {showRegistration && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-rose-950/60 backdrop-blur-md" onClick={() => setShowRegistration(false)} />
          <div className="relative bg-white w-full max-w-lg rounded-super shadow-2xl overflow-hidden animate-in zoom-in-95 duration-300">
            <RegistrationForm lang={lang} onComplete={handleRegistrationComplete} />
          </div>
        </div>
      )}

      {/* Referral Banner */}
      <div className="trolls-gradient py-2.5 text-center text-white text-[11px] font-black uppercase tracking-widest flex items-center justify-center gap-3">
        <Gift size={14} className="animate-bounce" />
        {t.referralSub}
        <Zap size={14} className="animate-pulse text-yellow-300" />
      </div>

      {/* Navigation */}
      <nav className="sticky top-0 z-50 glass-effect border-b border-rose-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-6 h-24 flex items-center justify-between">
          <div className="flex items-center gap-4 group cursor-pointer">
            <div className="w-14 h-14 trolls-gradient rounded-[1.5rem] flex items-center justify-center text-white shadow-xl shadow-rose-200 group-hover:rotate-12 transition-transform">
              <Sparkles size={32} />
            </div>
            <div className="flex flex-col">
              <span className="text-2xl font-black tracking-tight text-rose-600 leading-none">{t.shopName}</span>
              <span className="text-[10px] uppercase tracking-widest text-orange-500 font-black mt-1">Wonderland Edition</span>
            </div>
          </div>

          <div className="hidden lg:flex flex-1 max-w-xl mx-12">
            <div className="relative w-full">
              <Search className={`absolute ${isRtl ? 'right-5' : 'left-5'} top-1/2 -translate-y-1/2 text-rose-300`} size={22} />
              <input
                type="text"
                placeholder={t.searchPlaceholder}
                className={`w-full bg-rose-50/50 border border-rose-100 rounded-[2rem] py-4 ${isRtl ? 'pr-14 pl-6' : 'pl-14 pr-6'} focus:ring-4 focus:ring-rose-500/10 focus:border-rose-400 transition-all outline-none text-slate-700 font-bold placeholder:text-rose-200 shadow-inner`}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>

          <div className="flex items-center gap-4">
            <button 
              onClick={() => setIsAdminMode(true)}
              className="p-3.5 bg-rose-50 text-rose-500 rounded-2xl hover:bg-rose-100 transition-all flex items-center gap-2 shadow-sm active:scale-95"
            >
              <LayoutDashboard size={20} />
              <span className="text-xs font-black hidden sm:inline">{lang === 'fa' ? 'مدیریت' : 'Admin'}</span>
            </button>
            <button 
              onClick={() => setLang(lang === 'en' ? 'fa' : 'en')}
              className="p-3.5 bg-white border-2 border-orange-100 text-orange-500 rounded-2xl hover:bg-orange-50 transition-all font-black text-xs shadow-sm"
            >
              {lang === 'en' ? 'FA' : 'EN'}
            </button>
            <button 
              onClick={() => setIsCartOpen(true)}
              className="relative p-4 trolls-gradient text-white rounded-[1.5rem] hover:scale-105 transition-all shadow-xl shadow-rose-200 active:scale-95"
            >
              <ShoppingBag size={24} />
              {cartCount > 0 && (
                <span className={`absolute -top-3 ${isRtl ? '-left-3' : '-right-3'} min-w-[28px] h-[28px] px-1 bg-amber-400 text-white text-[12px] flex items-center justify-center rounded-full font-black border-4 border-white shadow-md animate-bounce`}>
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <header className="relative py-24 px-6 overflow-hidden bg-white">
        <div className="absolute top-0 right-0 w-96 h-96 bg-rose-50 rounded-full blur-3xl opacity-50 -translate-y-1/2 translate-x-1/2" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-orange-50 rounded-full blur-3xl opacity-50 translate-y-1/2 -translate-x-1/2" />
        
        <div className="max-w-7xl mx-auto text-center relative z-10">
          <div className="inline-flex items-center gap-2 bg-rose-50 text-rose-500 px-6 py-2.5 rounded-full text-xs font-black uppercase tracking-widest mb-10 shadow-sm border border-rose-100">
            <Zap size={16} className="text-amber-500 animate-pulse" />
            {t.heroTag}
          </div>
          <h1 className="text-5xl md:text-8xl font-black text-slate-900 mb-10 leading-[1.1]">
            {t.heroTitle} <br />
            <span className="bg-gradient-to-r from-rose-500 via-fuchsia-500 to-orange-500 bg-clip-text text-transparent">{t.heroTitleHighlight}</span>
          </h1>
          <p className="text-slate-500 text-lg md:text-2xl max-w-3xl mx-auto mb-16 font-medium leading-relaxed">
            {t.heroSub}
          </p>

          <div className="flex flex-wrap justify-center gap-4 mb-16">
            {CATEGORIES.map(cat => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-8 py-3.5 rounded-[1.5rem] font-black transition-all text-sm shadow-md ${
                  selectedCategory === cat
                    ? 'trolls-gradient text-white shadow-rose-200 -translate-y-1'
                    : 'bg-white text-rose-400 hover:bg-rose-50 border-2 border-rose-50 hover:border-rose-100'
                }`}
              >
                {(t.categories as any)[cat]}
              </button>
            ))}
          </div>
        </div>
      </header>

      {/* Products */}
      <main className="flex-1 max-w-7xl mx-auto px-6 py-12 w-full">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-10">
          {filteredFruits.map(fruit => (
            <ProductCard 
              key={fruit.id} 
              product={fruit} 
              onAddToCart={(type) => addToCart(fruit, type)} 
              lang={lang}
            />
          ))}
        </div>
      </main>

      {/* Loyalty CTA */}
      <section className="py-24 trolls-gradient text-white overflow-hidden relative">
        <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] pointer-events-none" />
        <div className="max-w-7xl mx-auto px-6 text-center relative z-10">
          <h2 className="text-4xl md:text-6xl font-black mb-8">{t.referralTitle}</h2>
          <p className="text-xl md:text-2xl font-bold opacity-90 mb-12 max-w-2xl mx-auto leading-relaxed">
            شادی رو به دوستات هدیه بده و جفتتون جایزه بگیرید! هر معرفی = ۵۰ هزار تومن اعتبار جادویی.
          </p>
          <div className="flex justify-center gap-6">
            <button className="bg-white text-rose-500 px-10 py-5 rounded-super font-black text-xl shadow-2xl hover:scale-105 transition-transform">عضویت در باشگاه درخشش</button>
          </div>
        </div>
      </section>

      {/* Cart Drawer */}
      {isCartOpen && (
        <div className="fixed inset-0 z-[60] flex justify-end">
          <div className="absolute inset-0 bg-rose-950/40 backdrop-blur-sm" onClick={() => setIsCartOpen(false)} />
          <div className={`relative w-full max-w-md bg-white h-full shadow-2xl flex flex-col animate-in ${isRtl ? 'slide-in-from-left' : 'slide-in-from-right'}`}>
            <div className="p-8 border-b border-rose-50 flex items-center justify-between trolls-gradient text-white">
              <h2 className="text-2xl font-black flex items-center gap-4">
                <ShoppingBag size={28} /> {t.basket}
              </h2>
              <button onClick={() => setIsCartOpen(false)} className="p-2 hover:bg-white/10 rounded-2xl transition-all">
                <X size={28} />
              </button>
            </div>
            
            <div className="flex-1 overflow-y-auto p-8 space-y-8 bg-[#fff5f7]">
              {cart.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-rose-200">
                  <Sparkles size={84} className="opacity-20 mb-6 animate-pulse" />
                  <p className="font-black uppercase tracking-widest text-sm">{t.emptyBasket}</p>
                </div>
              ) : (
                cart.map(item => (
                  <div key={item.id} className="flex gap-5 items-center bg-white p-4 rounded-3xl shadow-sm border border-rose-50 group">
                    <img src={item.image} alt={item.name[lang]} className="w-24 h-24 object-cover rounded-2xl shadow-md group-hover:rotate-3 transition-transform" />
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                         <h4 className="font-black text-slate-800">{item.name[lang]}</h4>
                         <span className={`text-[9px] px-2.5 py-1 rounded-full font-black uppercase tracking-tighter ${item.selectionType === 'premium' ? 'bg-amber-100 text-amber-600' : 'bg-slate-100 text-slate-600'}`}>
                           {(t as any)[item.selectionType]}
                         </span>
                      </div>
                      <p className="text-rose-500 font-black text-sm mb-3">{formatPrice(item.price)} {t.currency}</p>
                      <div className="flex items-center gap-4">
                        <button onClick={() => updateQuantity(item.id, -1)} className="p-1.5 bg-rose-50 text-rose-500 rounded-xl hover:bg-rose-100"><Minus size={16} /></button>
                        <span className="font-black text-slate-800 text-lg">{item.quantity}</span>
                        <button onClick={() => updateQuantity(item.id, 1)} className="p-1.5 bg-rose-50 text-rose-500 rounded-xl hover:bg-rose-100"><Plus size={16} /></button>
                      </div>
                    </div>
                    <div className="flex flex-col items-end justify-between self-stretch py-1">
                       <button onClick={() => removeFromCart(item.id)} className="text-rose-200 hover:text-rose-500"><X size={22} /></button>
                       <span className="font-black text-slate-800 text-lg">{formatPrice(item.price * item.quantity)}</span>
                    </div>
                  </div>
                ))
              )}
            </div>

            {cart.length > 0 && (
              <div className="p-8 border-t border-rose-100 bg-white">
                <div className="flex justify-between items-center mb-8">
                  <span className="text-rose-400 font-black uppercase tracking-widest text-xs">{t.subtotal}</span>
                  <div className="flex flex-col items-end">
                    <span className="text-3xl font-black text-slate-800">{formatPrice(cartTotal)} {t.currency}</span>
                    <span className="text-[10px] font-black text-amber-500">+{Math.floor(cartTotal/10000)} امتیاز درخشش ✨</span>
                  </div>
                </div>
                <button 
                  onClick={() => { setShowRegistration(true); setIsCartOpen(false); }}
                  className="w-full trolls-gradient text-white py-5 rounded-super font-black text-xl shadow-xl shadow-rose-200 hover:scale-[1.02] active:scale-[0.98] transition-all"
                >
                  {t.checkout}
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Floating AI Button */}
      <button 
        onClick={() => setIsAIOpen(!isAIOpen)}
        className={`fixed bottom-10 ${isRtl ? 'left-10' : 'right-10'} w-20 h-20 trolls-gradient text-white rounded-[2rem] shadow-2xl flex items-center justify-center hover:scale-110 active:scale-95 transition-all z-40 border-4 border-white`}
      >
        {isAIOpen ? <X size={32} /> : <MessageSquare size={32} />}
      </button>

      {isAIOpen && (
        <AIAssistant lang={lang} onClose={() => setIsAIOpen(false)} cart={cart} availableProducts={FRUITS} />
      )}
    </div>
  );
};

export default App;
