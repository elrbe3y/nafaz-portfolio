export const locales = ["ar", "en"] as const;

export type Locale = (typeof locales)[number];

export const isLocale = (value: string): value is Locale => {
  return locales.includes(value as Locale);
};

export const dictionaries = {
  ar: {
    brand: "شركة الريادة للتطوير العقاري",
    nav: {
      home: "الرئيسية",
      projects: "المشاريع",
      contact: "اتصل بنا"
    },
    cta: {
      consult: "احجز استشارتك",
      browseProjects: "استعرض المشاريع",
      whatsapp: "تواصل واتساب"
    },
    home: {
      heroTitle: "نحو مستقبل عمراني فاخر بمعايير عالمية",
      heroText: "نطور مجتمعات سكنية واستثمارية متكاملة تمنحك قيمة طويلة الأجل وتجربة حياة استثنائية.",
      featured: "أبرز المشاريع",
      why: "لماذا نحن؟",
      reasons: [
        "سجل حافل في تسليم المشاريع في الوقت المحدد",
        "حلول استثمارية مرنة تناسب مختلف الشرائح",
        "فريق هندسي وتسويقي بمعايير تشغيل دولية"
      ]
    },
    projects: {
      title: "المشاريع",
      filterLocation: "الموقع",
      filterPrice: "السعر",
      filterType: "نوع الوحدة",
      viewDetails: "عرض التفاصيل"
    },
    contact: {
      title: "دعنا نساعدك في اختيار مشروعك القادم",
      name: "الاسم الكامل",
      phone: "رقم الهاتف",
      email: "البريد الإلكتروني",
      request: "نوع الطلب",
      budget: "الميزانية",
      submit: "إرسال الطلب"
    }
  },
  en: {
    brand: "Pioneer Real Estate Development",
    nav: {
      home: "Home",
      projects: "Projects",
      contact: "Contact"
    },
    cta: {
      consult: "Book Your Consultation",
      browseProjects: "Explore Projects",
      whatsapp: "WhatsApp Us"
    },
    home: {
      heroTitle: "Shaping Premium Urban Futures",
      heroText: "We craft integrated residential and investment communities designed for long-term value and elevated living.",
      featured: "Featured Projects",
      why: "Why Us",
      reasons: [
        "Consistent on-time delivery across flagship developments",
        "Flexible investment solutions for diverse buyer profiles",
        "Engineering and sales teams operating at global standards"
      ]
    },
    projects: {
      title: "Projects",
      filterLocation: "Location",
      filterPrice: "Price",
      filterType: "Unit Type",
      viewDetails: "View Details"
    },
    contact: {
      title: "Let us guide your next real estate move",
      name: "Full Name",
      phone: "Phone Number",
      email: "Email",
      request: "Request Type",
      budget: "Budget",
      submit: "Send Request"
    }
  }
};

export const priceRanges = [
  { key: "all", min: 0, max: Number.MAX_SAFE_INTEGER },
  { key: "mid", min: 150000, max: 350000 },
  { key: "high", min: 350001, max: 650000 },
  { key: "ultra", min: 650001, max: Number.MAX_SAFE_INTEGER }
] as const;
