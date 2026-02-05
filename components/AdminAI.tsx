
import React, { useState } from 'react';
import { GoogleGenAI } from '@google/genai';
import { BrainCircuit, Loader2, Sparkles, Send, Lightbulb, Code, BarChart, ShoppingCart } from 'lucide-react';
import { Customer, SaleRecord } from '../types';

interface AdminAIProps {
  lang: 'en' | 'fa';
  customers: Customer[];
  sales: SaleRecord[];
}

const AdminAI: React.FC<AdminAIProps> = ({ lang, customers, sales }) => {
  const [prompt, setPrompt] = useState('');
  const [analysis, setAnalysis] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const isRtl = lang === 'fa';

  const runAnalysis = async (type: 'business' | 'tech' | 'marketing') => {
    setIsLoading(true);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      
      const dataContext = `
        Current Business Data for 'Parham Gourmet':
        Customers: ${JSON.stringify(customers)}
        Recent Sales: ${JSON.stringify(sales)}
        Shop Values: Fast delivery, physical store, return guarantee.
      `;

      const instructions = {
        business: "تحلیل جامع وضعیت فروش و پیشنهاد برای افزایش سودآوری با توجه به داده‌های موجود.",
        tech: "پیشنهاد ویژگی‌های فنی جدید برای توسعه وب‌سایت (UI/UX) جهت بهبود تجربه خرید مشتریان ادمین.",
        marketing: "طراحی یک کمپین تبلیغاتی برای مشتریان وفادار (Gold) و جذب مشتریان جدید."
      };

      const systemInstruction = `
        You are a World-Class Business Analyst and Senior Software Architect.
        Analyze the provided data for 'Parham Gourmet' shop.
        
        TASK: ${instructions[type]}
        
        Format your response in beautiful Markdown.
        Use Persian language (Farsi) for the analysis.
        Be specific, professional, and data-driven.
      `;

      const response = await ai.models.generateContent({
        model: 'gemini-3-pro-preview',
        contents: [{ role: 'user', parts: [{ text: prompt || instructions[type] }] }],
        config: {
          systemInstruction,
          temperature: 0.8,
          thinkingConfig: { thinkingBudget: 2000 }
        }
      });

      setAnalysis(response.text || "خطایی در تحلیل رخ داد.");
    } catch (error) {
      console.error("AI Error:", error);
      setAnalysis("متاسفانه در حال حاضر امکان تحلیل وجود ندارد.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
      {/* Controls */}
      <div className="lg:col-span-1 space-y-4">
        <div className="bg-white p-6 rounded-3xl shadow-sm border border-indigo-50">
          <h3 className="font-black text-indigo-950 mb-4 flex items-center gap-2">
            <Lightbulb size={18} className="text-yellow-500" /> تحلیل‌های پیشنهادی
          </h3>
          <div className="space-y-2">
            <ActionButton 
              icon={<BarChart size={16} />} 
              label="آنالیز بیزنس" 
              onClick={() => runAnalysis('business')} 
              disabled={isLoading}
            />
            <ActionButton 
              icon={<Code size={16} />} 
              label="توسعه فنی وب" 
              onClick={() => runAnalysis('tech')} 
              disabled={isLoading}
            />
            <ActionButton 
              icon={<Sparkles size={16} />} 
              label="کمپین مارکتینگ" 
              onClick={() => runAnalysis('marketing')} 
              disabled={isLoading}
            />
          </div>
        </div>

        <div className="bg-indigo-600 p-6 rounded-3xl text-white shadow-xl shadow-indigo-100">
          <BrainCircuit size={32} className="mb-4 opacity-50" />
          <h4 className="font-bold mb-2">پرسش آزاد</h4>
          <p className="text-xs text-indigo-100 mb-4">هر سوالی در مورد رشد فروشگاه دارید از من بپرسید.</p>
          <div className="relative">
            <textarea 
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="مثلاً: چطور فروش گوجه را ۲ برابر کنم؟"
              className="w-full bg-indigo-700/50 border border-indigo-400/30 rounded-xl p-3 text-xs outline-none placeholder:text-indigo-300 min-h-[100px]"
            />
            <button 
              onClick={() => runAnalysis('business')}
              disabled={isLoading || !prompt}
              className="absolute bottom-2 left-2 p-2 bg-white text-indigo-600 rounded-lg disabled:opacity-50"
            >
              <Send size={16} />
            </button>
          </div>
        </div>
      </div>

      {/* Results */}
      <div className="lg:col-span-3">
        <div className="bg-white rounded-3xl shadow-sm border border-indigo-50 min-h-[500px] flex flex-col overflow-hidden">
          <div className="p-4 border-b border-indigo-50 bg-slate-50 flex items-center justify-between">
            <span className="text-xs font-black text-indigo-400 uppercase tracking-widest">خروجی آنالیزور هوشمند</span>
            {isLoading && <Loader2 size={18} className="animate-spin text-indigo-600" />}
          </div>
          
          <div className="flex-1 p-8 overflow-y-auto prose prose-indigo max-w-none">
            {analysis ? (
              <div className={`animate-in fade-in slide-in-from-bottom-4 duration-500 ${isRtl ? 'text-right' : 'text-left'}`}>
                <div dangerouslySetInnerHTML={{ __html: analysis.replace(/\n/g, '<br/>') }} />
              </div>
            ) : (
              <div className="h-full flex flex-col items-center justify-center text-slate-300">
                <Sparkles size={64} className="opacity-10 mb-4" />
                <p className="font-bold text-sm">یکی از تحلیل‌های سمت راست را انتخاب کنید تا شروع کنیم.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

const ActionButton = ({ icon, label, onClick, disabled }: { icon: React.ReactNode, label: string, onClick: () => void, disabled: boolean }) => (
  <button 
    onClick={onClick}
    disabled={disabled}
    className="w-full flex items-center gap-3 p-3 bg-slate-50 hover:bg-indigo-50 text-indigo-950 rounded-xl font-bold text-xs transition-all border border-transparent hover:border-indigo-100 disabled:opacity-50"
  >
    {icon}
    {label}
  </button>
);

export default AdminAI;
