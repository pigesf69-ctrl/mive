
import React, { useState, useMemo } from 'react';
// Add ShoppingCart to the lucide-react imports
import { LayoutDashboard, Users, Box, BarChart3, Settings, LogOut, Search, TrendingUp, Sparkles, BrainCircuit, Wallet, Gift, DollarSign, ArrowUpCircle, ArrowDownCircle, PieChart, ShoppingCart } from 'lucide-react';
import AdminAI from './AdminAI';
import { Customer, SaleRecord, Transaction } from '../types';

const MOCK_CUSTOMERS: Customer[] = [
  { id: 'c1', name: 'علی رضایی', email: '09121112233', totalSpent: 1250000, orders: 5, lastPurchase: '۱۴۰۳/۰۹/۱۰', loyaltyLevel: 'Gold', points: 120, referralCode: 'PARHAM-ALI', walletBalance: 50000 },
  { id: 'c2', name: 'سارا کریمی', email: '09122223344', totalSpent: 450000, orders: 2, lastPurchase: '۱۴۰۳/۰۹/۰۸', loyaltyLevel: 'Silver', points: 45, referralCode: 'SARA-MAGIC', walletBalance: 0 },
];

const MOCK_TRANSACTIONS: Transaction[] = [
  { id: 't1', date: '۱۴۰۳/۰۹/۱۵', amount: 845000, type: 'income', description: 'فروش آنلاین - فاکتور ۱۲۸', category: 'sale' },
  { id: 't2', date: '۱۴۰۳/۰۹/۱۴', amount: 200000, type: 'expense', description: 'هزینه بسته‌بندی پکیج هدیه', category: 'marketing' },
  { id: 't3', date: '۱۴۰۳/۰۹/۱۴', amount: 5000000, type: 'expense', description: 'خرید بار عمده انبار', category: 'purchase' },
];

interface AdminPanelProps {
  onExit: () => void;
  lang: 'en' | 'fa';
  sessionCustomers?: Customer[];
}

const AdminPanel: React.FC<AdminPanelProps> = ({ onExit, lang, sessionCustomers = [] }) => {
  const [activeTab, setActiveTab] = useState<'dashboard' | 'customers' | 'accounting' | 'loyalty' | 'ai'>('dashboard');
  const [searchQuery, setSearchQuery] = useState('');
  const isRtl = lang === 'fa';

  const allCustomers = useMemo(() => [...sessionCustomers, ...MOCK_CUSTOMERS], [sessionCustomers]);

  const totalIncome = MOCK_TRANSACTIONS.filter(t => t.type === 'income').reduce((s, t) => s + t.amount, 0);
  const totalExpense = MOCK_TRANSACTIONS.filter(t => t.type === 'expense').reduce((s, t) => s + t.amount, 0);

  return (
    <div className={`flex min-h-screen bg-[#fff5f7] text-slate-900 ${isRtl ? 'font-sans' : ''}`}>
      {/* Sidebar */}
      <aside className={`w-72 trolls-gradient text-white flex flex-col p-8 sticky top-0 h-screen ${isRtl ? 'border-l' : 'border-r'} border-white/10 shadow-2xl`}>
        <div className="flex items-center gap-4 mb-12">
          <div className="w-12 h-12 bg-white/20 backdrop-blur-md rounded-2xl flex items-center justify-center border border-white/30 shadow-lg">
            <Sparkles size={28} className="text-yellow-300" />
          </div>
          <div className="flex flex-col">
            <span className="font-black tracking-tight text-xl leading-none">مدیریت درخشش</span>
            <span className="text-[10px] uppercase tracking-widest text-white/70 font-bold mt-1">Admin Wonderland</span>
          </div>
        </div>

        <nav className="flex-1 space-y-3">
          <SidebarLink icon={<LayoutDashboard size={20} />} label="پیشخوان شادی" active={activeTab === 'dashboard'} onClick={() => setActiveTab('dashboard')} />
          <SidebarLink icon={<Users size={20} />} label="دیتاسنتر مشتریان" active={activeTab === 'customers'} onClick={() => setActiveTab('customers')} />
          <SidebarLink icon={<Wallet size={20} />} label="گاوصندوق مالی" active={activeTab === 'accounting'} onClick={() => setActiveTab('accounting')} />
          <SidebarLink icon={<Gift size={20} />} label="باشگاه وفاداری" active={activeTab === 'loyalty'} onClick={() => setActiveTab('loyalty')} />
          <SidebarLink icon={<BrainCircuit size={20} />} label="آنالیزور جادویی" active={activeTab === 'ai'} onClick={() => setActiveTab('ai')} />
        </nav>

        <button 
          onClick={onExit}
          className="flex items-center gap-3 p-4 rounded-3xl text-white hover:bg-white/10 transition-all font-black mt-8 border border-white/20"
        >
          <LogOut size={20} />
          <span>خروج از سرزمین مدیریت</span>
        </button>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-10 overflow-y-auto">
        {activeTab === 'dashboard' && (
          <div className="space-y-10 animate-in fade-in duration-500">
            <header className="flex justify-between items-end">
              <div>
                <h1 className="text-4xl font-black text-rose-600 mb-2">روز خوبی داشته باشی مدیر! 🌈</h1>
                <p className="text-slate-500 font-bold">ببین امروز چقدر شادی فروختیم:</p>
              </div>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              <StatCard label="درآمد کل امروز" value="۸۴۵,۰۰۰" icon={<DollarSign className="text-emerald-500" />} color="bg-emerald-50" />
              <StatCard label="سفارشات جدید" value={(12 + sessionCustomers.length).toString()} icon={<ShoppingCart className="text-rose-500" />} color="bg-rose-50" />
              <StatCard label="امتیازهای اهدا شده" value="۳۴۰" icon={<Sparkles className="text-amber-500" />} color="bg-amber-50" />
              <StatCard label="دوستان دعوت شده" value="۴" icon={<Users className="text-cyan-500" />} color="bg-cyan-50" />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
              <div className="lg:col-span-2 bg-white rounded-super p-8 bubbly-shadow border border-rose-50">
                <div className="flex justify-between items-center mb-10">
                  <h3 className="font-black text-rose-600 flex items-center gap-3 text-xl">
                    <TrendingUp size={24} /> نبض درخشش فروشگاه
                  </h3>
                </div>
                <div className="h-72 flex items-end justify-between gap-6 px-4">
                  {[40, 85, 45, 100, 75, 55, 95].map((h, i) => (
                    <div key={i} className="flex-1 bg-rose-50 rounded-t-3xl relative group">
                      <div 
                        className="absolute bottom-0 w-full bg-gradient-to-t from-rose-500 to-fuchsia-400 rounded-t-3xl transition-all duration-1000 group-hover:scale-y-110"
                        style={{ height: `${h}%` }}
                      ></div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-white rounded-super p-8 bubbly-shadow border border-rose-50">
                <h3 className="font-black text-rose-600 mb-8 text-xl">آخرین فرشته‌های پرهام</h3>
                <div className="space-y-5">
                  {allCustomers.slice(0, 5).map(c => (
                    <div key={c.id} className="flex items-center gap-4 p-3 hover:bg-rose-50 rounded-2xl transition-all border border-transparent hover:border-rose-100">
                      <div className="w-12 h-12 bg-gradient-to-br from-rose-400 to-fuchsia-400 rounded-full flex items-center justify-center text-white font-black text-lg shadow-md">
                        {c.name[0]}
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-black text-slate-800">{c.name}</p>
                        <p className="text-[11px] text-slate-400 font-bold">{c.email}</p>
                      </div>
                      <div className="flex flex-col items-end">
                         <span className="text-[10px] font-black text-amber-500">{c.points} ✨</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'accounting' && (
          <div className="space-y-8 animate-in fade-in duration-500">
            <header>
              <h1 className="text-4xl font-black text-emerald-600 mb-2">گاوصندوق جادویی 💰</h1>
              <p className="text-slate-500 font-bold">مدیریت دخل، خرج و سود درخشان فروشگاه</p>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="bg-emerald-500 text-white p-8 rounded-super shadow-xl shadow-emerald-100 flex justify-between items-center">
                <div>
                  <p className="text-emerald-100 text-sm font-bold mb-1">ورودی (فروش)</p>
                  <h4 className="text-3xl font-black">{totalIncome.toLocaleString()}</h4>
                </div>
                <ArrowUpCircle size={48} className="opacity-40" />
              </div>
              <div className="bg-rose-500 text-white p-8 rounded-super shadow-xl shadow-rose-100 flex justify-between items-center">
                <div>
                  <p className="text-rose-100 text-sm font-bold mb-1">خروجی (هزینه‌ها)</p>
                  <h4 className="text-3xl font-black">{totalExpense.toLocaleString()}</h4>
                </div>
                <ArrowDownCircle size={48} className="opacity-40" />
              </div>
              <div className="bg-amber-400 text-white p-8 rounded-super shadow-xl shadow-amber-100 flex justify-between items-center">
                <div>
                  <p className="text-amber-100 text-sm font-bold mb-1">سود جادویی</p>
                  <h4 className="text-3xl font-black">{(totalIncome - totalExpense).toLocaleString()}</h4>
                </div>
                <PieChart size={48} className="opacity-40" />
              </div>
            </div>

            <div className="bg-white rounded-super p-8 bubbly-shadow border border-rose-50">
               <h3 className="font-black text-slate-800 mb-8 text-xl">تاریخچه تراکنش‌های گاوصندوق</h3>
               <div className="overflow-x-auto">
                 <table className="w-full text-right">
                   <thead>
                     <tr className="text-slate-400 text-xs font-black uppercase border-b border-slate-100">
                       <th className="pb-4">تاریخ</th>
                       <th className="pb-4">شرح تراکنش</th>
                       <th className="pb-4">دسته‌بندی</th>
                       <th className="pb-4">مبلغ (تومان)</th>
                       <th className="pb-4">نوع</th>
                     </tr>
                   </thead>
                   <tbody className="divide-y divide-slate-50">
                     {MOCK_TRANSACTIONS.map(t => (
                       <tr key={t.id} className="hover:bg-slate-50 transition-colors">
                         <td className="py-5 font-bold text-slate-400">{t.date}</td>
                         <td className="py-5 font-black text-slate-800">{t.description}</td>
                         <td className="py-5">
                           <span className="px-3 py-1 bg-slate-100 rounded-full text-[10px] font-black uppercase text-slate-500">{t.category}</span>
                         </td>
                         <td className={`py-5 font-black text-lg ${t.type === 'income' ? 'text-emerald-500' : 'text-rose-500'}`}>
                           {t.type === 'income' ? '+' : '-'}{t.amount.toLocaleString()}
                         </td>
                         <td className="py-5">
                           <div className={`w-3 h-3 rounded-full ${t.type === 'income' ? 'bg-emerald-500' : 'bg-rose-500'}`}></div>
                         </td>
                       </tr>
                     ))}
                   </tbody>
                 </table>
               </div>
            </div>
          </div>
        )}

        {activeTab === 'loyalty' && (
          <div className="space-y-8 animate-in fade-in duration-500">
            <header>
              <h1 className="text-4xl font-black text-fuchsia-600 mb-2">باشگاه درخشش مشتریان ✨</h1>
              <p className="text-slate-500 font-bold">جایی که وفاداری تبدیل به جادو میشه!</p>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
               <div className="bg-gradient-to-r from-fuchsia-500 to-rose-500 p-8 rounded-super text-white shadow-xl">
                 <Gift size={40} className="mb-4 text-yellow-300" />
                 <h3 className="text-2xl font-black mb-2">طرح معرفی به دوستان</h3>
                 <p className="text-fuchsia-100 font-medium mb-6">به ازای هر دوست جدید که خرید کنه، ۵۰,۰۰۰ تومان به کیف پول هر دوتاتون واریز میشه!</p>
                 <div className="flex gap-4">
                   <div className="bg-white/20 p-4 rounded-2xl flex-1 text-center border border-white/30">
                     <p className="text-[10px] font-black uppercase">دوستان دعوت شده</p>
                     <p className="text-3xl font-black">۸۴ نفر</p>
                   </div>
                   <div className="bg-white/20 p-4 rounded-2xl flex-1 text-center border border-white/30">
                     <p className="text-[10px] font-black uppercase">هدیه توزیع شده</p>
                     <p className="text-2xl font-black">۴,۲۰۰,۰۰۰</p>
                   </div>
                 </div>
               </div>

               <div className="bg-white rounded-super p-8 bubbly-shadow border border-rose-50 flex flex-col justify-center">
                 <h3 className="font-black text-slate-800 mb-4 text-xl">فرمول جادویی امتیازات</h3>
                 <div className="space-y-4">
                   <div className="flex items-center gap-4 bg-amber-50 p-4 rounded-2xl border border-amber-100">
                     <div className="w-10 h-10 bg-amber-400 rounded-full flex items-center justify-center text-white font-black">۱</div>
                     <p className="text-xs font-bold text-amber-900">به ازای هر ۱۰,۰۰۰ تومان خرید = ۱ امتیاز درخشش</p>
                   </div>
                   <div className="flex items-center gap-4 bg-rose-50 p-4 rounded-2xl border border-rose-100">
                     <div className="w-10 h-10 bg-rose-400 rounded-full flex items-center justify-center text-white font-black">۲</div>
                     <p className="text-xs font-bold text-rose-900">هر ۵۰۰ امتیاز = ۵۰,۰۰۰ تومان تخفیف اتوماتیک</p>
                   </div>
                 </div>
               </div>
            </div>

            <div className="bg-white rounded-super p-8 bubbly-shadow border border-rose-50">
               <h3 className="font-black text-rose-600 mb-8 text-xl">رتبه‌بندی درخشان‌ترین‌ها</h3>
               <div className="space-y-4">
                  {allCustomers.sort((a,b) => b.points - a.points).map((c, idx) => (
                    <div key={c.id} className="flex items-center gap-6 p-4 bg-slate-50 rounded-3xl">
                       <span className="text-2xl font-black text-slate-300 w-8">#{idx + 1}</span>
                       <div className="w-14 h-14 bg-white rounded-2xl shadow-sm flex items-center justify-center font-black text-rose-500 border border-rose-50">
                         {c.name[0]}
                       </div>
                       <div className="flex-1">
                         <h4 className="font-black text-slate-800">{c.name}</h4>
                         <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">کد معرف: {c.referralCode}</p>
                       </div>
                       <div className="text-center">
                         <p className="text-[10px] font-black text-slate-400 uppercase">امتیاز جادویی</p>
                         <p className="text-xl font-black text-amber-500">{c.points} ✨</p>
                       </div>
                       <div className="text-center ml-8">
                         <p className="text-[10px] font-black text-slate-400 uppercase">کیف پول</p>
                         <p className="text-xl font-black text-emerald-500">{c.walletBalance.toLocaleString()}</p>
                       </div>
                    </div>
                  ))}
               </div>
            </div>
          </div>
        )}

        {activeTab === 'customers' && (
          <div className="space-y-6 animate-in fade-in duration-500">
            <header>
              <h1 className="text-4xl font-black text-rose-600 mb-2">دیتاسنتر فرشته‌ها 😇</h1>
              <p className="text-slate-500 font-bold">تمام اطلاعات کسانی که به ما اعتماد کردن</p>
            </header>

            <div className="bg-white rounded-super shadow-sm border border-rose-50 overflow-hidden">
              <div className="p-8 border-b border-rose-50 flex flex-wrap gap-4 justify-between items-center bg-slate-50/50">
                <div className="relative flex-1 min-w-[300px]">
                  <Search size={22} className="absolute right-5 top-1/2 -translate-y-1/2 text-rose-300" />
                  <input 
                    type="text" 
                    placeholder="جستجوی فرشته‌ها با نام یا موبایل..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full bg-white border border-rose-100 rounded-3xl py-4 pr-14 pl-6 outline-none focus:ring-4 focus:ring-rose-500/10 font-bold text-slate-700"
                  />
                </div>
              </div>

              <table className="w-full text-right">
                <thead className="bg-rose-50/50 text-rose-400 text-xs font-black uppercase tracking-wider">
                  <tr>
                    <th className="p-6">نام مشتری</th>
                    <th className="p-6">موبایل</th>
                    <th className="p-6">جمع خرید (تومان)</th>
                    <th className="p-6">سفارشات</th>
                    <th className="p-6">امتیاز</th>
                    <th className="p-6">سطح درخشش</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-rose-50">
                  {allCustomers.filter(c => c.name.includes(searchQuery)).map(customer => (
                    <tr key={customer.id} className="hover:bg-rose-50/30 transition-colors">
                      <td className="p-6 font-black text-slate-800">{customer.name}</td>
                      <td className="p-6 text-slate-400 font-bold">{customer.email}</td>
                      <td className="p-6 font-black text-lg">{customer.totalSpent.toLocaleString()}</td>
                      <td className="p-6 font-black text-rose-500">{customer.orders}</td>
                      <td className="p-6 font-black text-amber-500">{customer.points} ✨</td>
                      <td className="p-6">
                        <span className={`px-4 py-1 rounded-full text-[10px] font-black uppercase border shadow-sm ${
                          customer.loyaltyLevel === 'Gold' ? 'bg-amber-100 text-amber-700 border-amber-200' :
                          customer.loyaltyLevel === 'Silver' ? 'bg-slate-100 text-slate-600 border-slate-200' :
                          'bg-orange-100 text-orange-700 border-orange-200'
                        }`}>
                          {customer.loyaltyLevel}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'ai' && (
          <div className="space-y-8 animate-in fade-in duration-500">
             <header>
                <h1 className="text-4xl font-black text-rose-600 mb-2 flex items-center gap-4">
                  <Sparkles className="text-rose-500 animate-pulse" /> آنالیزور جادویی پاپی
                </h1>
                <p className="text-slate-500 font-bold">بذار من بگم چطوری می‌تونی همه رو خوشحال‌تر کنی!</p>
              </header>
              <AdminAI lang={lang} customers={allCustomers} sales={[]} />
          </div>
        )}
      </main>
    </div>
  );
};

const SidebarLink = ({ icon, label, active, onClick }: { icon: React.ReactNode, label: string, active: boolean, onClick: () => void }) => (
  <button 
    onClick={onClick}
    className={`w-full flex items-center gap-4 p-4 rounded-[2rem] transition-all font-black text-sm border-2 ${
      active ? 'bg-white text-rose-500 shadow-xl border-white scale-105' : 'text-white/80 border-transparent hover:bg-white/10'
    }`}
  >
    {icon}
    <span>{label}</span>
  </button>
);

const StatCard = ({ label, value, icon, color }: { label: string, value: string, icon: React.ReactNode, color: string }) => (
  <div className={`p-8 rounded-super bubbly-shadow border border-white flex flex-col items-center text-center bg-white group hover:scale-105 transition-transform`}>
    <div className={`w-14 h-14 ${color} rounded-2xl flex items-center justify-center mb-4 shadow-sm`}>
      {icon}
    </div>
    <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">{label}</span>
    <h4 className="text-3xl font-black text-slate-800">{value}</h4>
  </div>
);

export default AdminPanel;
