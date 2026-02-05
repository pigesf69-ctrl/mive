
import { Product, BlogPost } from './types';

export const TRANSLATIONS = {
  en: {
    shopName: 'Parham Magic Fruit',
    searchPlaceholder: 'Search magic flavors...',
    heroTag: 'Sugar, Spice & Everything Nice',
    heroTitle: "Fresh From",
    heroTitleHighlight: 'Wonderland',
    heroSub: 'The happiest fruit shop in town! Super fast delivery, 100% organic, and a magical return policy. Join our Sparkle Club today!',
    addToCart: 'Add to Bag',
    mixed: 'Daily Mix',
    premium: 'Sparkle Pick',
    basket: 'Your Treats',
    emptyBasket: 'Your bag is empty of magic',
    subtotal: 'Total Magic',
    checkout: 'Get My Treats',
    aiTitle: 'Sparkle Guide',
    aiSub: 'Happiness Expert',
    aiPlaceholder: 'Need a recipe or a smile?',
    aiGreeting: 'Hi! I am Poppy, your happiness guide! Ready to taste the magic of Parham? We have gifts for your friends too!',
    currency: 'Toman',
    referralTitle: 'Invite a Friend',
    referralSub: 'Share the magic! Give 50k, Get 50k.',
    accounting: 'Vault',
    loyalty: 'Magic Club',
    categories: {
      All: 'All Magic',
      Citrus: 'Zesty Citrus',
      Berries: 'Sweet Berries',
      Tropical: 'Island Vibes',
      Apples: 'Crispy Apples',
      SummerCrops: 'Vibrant Veggies',
      Nuts: 'Magic Nuts',
      Subscriptions: 'Wonder Boxes'
    }
  },
  fa: {
    shopName: 'پرهام جادویی',
    searchPlaceholder: 'جستجوی طعم‌های جادویی...',
    heroTag: 'شادی، تازگی و کلی عشق',
    heroTitle: 'تازه‌ترین محصولات از',
    heroTitleHighlight: 'سرزمین رویاها',
    heroSub: 'شادترین میوه‌فروشی شهر! ارسال فوق سریع، ۱۰۰٪ ارگانیک و ضمانت بازگشت جادویی. همین امروز عضو باشگاه درخشش ما بشید!',
    addToCart: 'افزودن به سبد شادی',
    mixed: 'میکس روزانه',
    premium: 'دست‌چین درخشان',
    basket: 'خوراکی‌های شما',
    emptyBasket: 'سبد شما خالی از جادوست',
    subtotal: 'مجموع جادو',
    checkout: 'بزن بریم خرید',
    aiTitle: 'راهنمای درخشش',
    aiSub: 'کارشناس شادی',
    aiPlaceholder: 'دستور پخت جادویی می‌خوای؟',
    aiGreeting: 'سلام! من پاپی هستم، راهنمای شادی شما! آماده‌ای جادوی پرهام رو مزه کنی؟ برای دوستات هم کلی هدیه داریم!',
    currency: 'تومان',
    referralTitle: 'دعوت از دوستان',
    referralSub: 'شادی رو تقسیم کن! ۵۰ تومن هدیه به دوستت بده، ۵۰ تومن خودت بگیر.',
    accounting: 'گاوصندوق',
    loyalty: 'باشگاه درخشش',
    categories: {
      All: 'همه جادوها',
      Citrus: 'مرکبات پرانرژی',
      Berries: 'توت‌های شیرین',
      Tropical: 'حال و هوای استوایی',
      Apples: 'سیب‌های ترد',
      SummerCrops: 'صیفی‌جات رنگارنگ',
      Nuts: 'آجیل جادویی',
      Subscriptions: 'باکس‌های شگفت‌انگیز'
    }
  }
};

export const FRUITS: Product[] = [
  {
    id: 'p9',
    name: { en: 'Rainbow Detox Box', fa: 'باکس دتاکس رنگین‌کمان' },
    category: 'Subscriptions',
    priceMixed: 480000,
    pricePremium: 650000,
    image: 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&q=80&w=400',
    description: { 
      en: 'A 7-day plan for a glowing skin and happy heart. Celery, Green Apples, and Magic Ginger.', 
      fa: 'برنامه ۷ روزه برای درخشش پوست و شادی قلب. شامل سیب سبز، کرفس و زنجبیل جادویی.' 
    },
    color: 'bg-emerald-50'
  },
  {
    id: 'p10',
    name: { en: 'Sparkle Party Basket', fa: 'سبد هدیه درخشش جشنی' },
    category: 'Subscriptions',
    priceMixed: 950000,
    pricePremium: 1450000,
    image: 'https://images.unsplash.com/photo-1610348725531-843dff563e2c?auto=format&fit=crop&q=80&w=400',
    description: { 
      en: 'The ultimate gift of love. Exotic fruits and a handmade glitter card.', 
      fa: 'نهایت عشق و احترام. میوه‌های کمیاب استوایی همراه با کارت پستال اکلیلی دست‌ساز.' 
    },
    color: 'bg-fuchsia-50'
  }
];

export const CATEGORIES = ['All', 'Subscriptions', 'SummerCrops', 'Citrus', 'Berries', 'Tropical', 'Apples'];
