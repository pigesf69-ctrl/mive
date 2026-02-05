
import React, { useState, useRef, useEffect } from 'react';
import { Send, Bot, User, Loader2, Sparkles, X, Utensils } from 'lucide-react';
import { GoogleGenAI } from '@google/genai';
import { ChatMessage, CartItem, Product } from '../types';
import { TRANSLATIONS } from '../constants';

interface AIAssistantProps {
  onClose: () => void;
  lang: 'en' | 'fa';
  cart: CartItem[];
  availableProducts: Product[];
}

const AIAssistant: React.FC<AIAssistantProps> = ({ onClose, lang, cart, availableProducts }) => {
  const t = TRANSLATIONS[lang];
  const isRtl = lang === 'fa';
  
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: 'model', text: t.aiGreeting }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const generateAIResponse = async (userPrompt: string) => {
    setIsLoading(true);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      
      const cartContext = cart.length > 0 
        ? `User's current basket contains: ${cart.map(i => `${i.name.en} (${i.quantity}x, Quality: ${i.selectionType})`).join(', ')}.`
        : "User's basket is currently empty.";

      const catalogContext = `Our shop 'Parham Gourmet' offers: ${availableProducts.map(p => `${p.name.en} (Mixed: ${p.priceMixed}, Hand-picked: ${p.pricePremium} Toman)`).join(', ')}.`;

      const systemInstruction = `
        You are the helpful expert assistant for 'Parham Gourmet' specialty fruit and veg shop.
        
        BRAND VALUES:
        - Fastest Delivery in the region.
        - Physical Store (visit us for fresh selection).
        - Money-back Guarantee (unlike others, we take back products if unsatisfied).
        
        CONTEXT:
        ${cartContext}
        ${catalogContext}
        Note: We sell Fruits and 'Seifi-jat' (Summer Crops).
        Pricing: 'Mixed' (Derham) and 'Hand-picked' (Dast-chin). 
        Hand-picked is 40% more expensive and superior.
        
        GOAL:
        - Suggest creative recipes using Parham's items.
        - Highlight that we deliver super fast.
        - Encourage users to visit the store or buy online with the return guarantee.
        - ALWAYS respond in the user's language (${lang === 'fa' ? 'Persian/Farsi' : 'English'}).
        - Use Toman (تومان) for prices.
        
        RECIPE FORMAT:
        1. Recipe Name (Bold)
        2. Ingredients (using our items).
        3. Simple steps.
      `;

      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: [{ role: 'user', parts: [{ text: userPrompt }] }],
        config: {
          systemInstruction,
          temperature: 0.7,
        }
      });

      const aiText = response.text || (lang === 'fa' ? "متاسفم، مشکلی پیش آمد." : "I'm sorry, something went wrong.");
      setMessages(prev => [...prev, { role: 'model', text: aiText }]);
    } catch (error) {
      console.error('AI Error:', error);
      setMessages(prev => [...prev, { role: 'model', text: lang === 'fa' ? "خطایی رخ داد." : "An error occurred." }]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSend = () => {
    if (!input.trim() || isLoading) return;
    const userMessage = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMessage }]);
    generateAIResponse(userMessage);
  };

  const handleSuggestRecipe = () => {
    const prompt = lang === 'fa' 
      ? "یک پیشنهاد ویژه پرهام برای ناهار امروز بده که شامل صیفی‌جات فروشگاه باشه."
      : "Give me a Parham special lunch suggestion using our summer crops.";
    setMessages(prev => [...prev, { role: 'user', text: prompt }]);
    generateAIResponse(prompt);
  };

  return (
    <div className={`fixed bottom-28 ${isRtl ? 'left-8' : 'right-8'} w-[calc(100vw-4rem)] sm:w-96 h-[550px] bg-white rounded-3xl shadow-2xl flex flex-col z-50 border border-indigo-100 overflow-hidden animate-in slide-in-from-bottom duration-300`}>
      <div className="p-4 bg-indigo-600 text-white flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Utensils size={20} />
          <h3 className="font-bold">{t.aiTitle}</h3>
        </div>
        <button onClick={onClose} className="p-1.5 hover:bg-white/10 rounded-lg"><X size={20} /></button>
      </div>

      <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-50">
        {messages.map((msg, idx) => (
          <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`p-3 rounded-2xl text-sm max-w-[85%] ${
              msg.role === 'user' ? 'bg-indigo-600 text-white rounded-tr-none' : 'bg-white border border-indigo-50 text-slate-700 shadow-sm rounded-tl-none'
            }`}>
              {msg.text}
            </div>
          </div>
        ))}
        {isLoading && <Loader2 className="animate-spin text-indigo-400 mx-auto" size={20} />}
      </div>

      <div className="p-4 bg-white border-t border-indigo-50 space-y-2">
        <button 
          onClick={handleSuggestRecipe}
          disabled={isLoading}
          className="w-full py-2 text-[10px] font-black uppercase text-indigo-600 bg-indigo-50 rounded-xl hover:bg-indigo-100 transition-colors"
        >
          ✨ {lang === 'fa' ? 'پیشنهاد سرآشپز پرهام' : 'Parham Chef Special'}
        </button>
        <div className="flex gap-2">
          <input
            type="text"
            className={`flex-1 bg-slate-50 border border-indigo-100 rounded-xl py-2 px-3 focus:ring-2 focus:ring-indigo-500 outline-none text-sm ${isRtl ? 'text-right' : 'text-left'}`}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder={t.aiPlaceholder}
          />
          <button onClick={handleSend} disabled={isLoading} className="bg-indigo-600 text-white p-2 rounded-xl"><Send size={18} /></button>
        </div>
      </div>
    </div>
  );
};

export default AIAssistant;
