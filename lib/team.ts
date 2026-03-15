export interface TeamMember {
  id: string;
  name: string;
  nameAr: string;
  title: string;
  titleAr: string;
  image: string;
  bio: string;
  bioAr: string;
  linkedin?: string;
  phone?: string;
  email?: string;
  specialties: string[];
  specialtiesAr: string[];
}

export const teamMembers: TeamMember[] = [
  {
    id: "1",
    name: "Mohammed Al-Farhan",
    nameAr: "محمد الفرحان",
    title: "CEO & Founder",
    titleAr: "الرئيس التنفيذي والمؤسس",
    image:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=500&q=80",
    bio: "With over 15 years of experience in real estate development, Mohammed has successfully led multiple luxury residential and commercial projects across the GCC region.",
    bioAr:
      "بخبرة تزيد عن 15 سنة في مجال تطوير العقارات، قاد محمد عدة مشاريع سكنية وتجارية فاخرة عبر منطقة الخليج.",
    specialties: [
      "Strategic Planning",
      "Project Management",
      "Client Relations",
    ],
    specialtiesAr: ["التخطيط الاستراتيجي", "إدارة المشاريع", "العلاقات العامة"],
  },
  {
    id: "2",
    name: "Fatima Al-Zahra",
    nameAr: "فاطمة الزهراء",
    title: "Director of Sales & Marketing",
    titleAr: "مديرة المبيعات والتسويق",
    image:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=500&q=80",
    bio: "Fatima leads our marketing strategy with expertise in digital marketing and real estate sales. She has helped close over 200+ property deals in her career.",
    bioAr:
      "تقود فاطمة استراتيجيتنا التسويقية بخبرة في التسويق الرقمي ومبيعات العقارات. ساعدت في إغلاق أكثر من 200 صفقة عقارية.",
    specialties: ["Digital Marketing", "Sales Strategy", "Brand Development"],
    specialtiesAr: ["التسويق الرقمي", "استراتيجية المبيعات", "تطوير العلامة التجارية"],
  },
  {
    id: "3",
    name: "Ahmed El-Sayed",
    nameAr: "أحمد السيد",
    title: "Senior Architect",
    titleAr: "المهندس المعماري الرئيسي",
    image:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=500&q=80",
    bio: "Ahmed is our visionary architect with a portfolio of award-winning projects. His innovative designs have earned him international recognition.",
    bioAr:
      "أحمد هو معماري رؤيتنا ومحفظته تضم مشاريع حائزة على جوائز. نالت تصاميمه الابتكارية اعترافاً دولياً.",
    specialties: [
      "Architectural Design",
      "Sustainable Design",
      "3D Visualization",
    ],
    specialtiesAr: ["التصميم المعماري", "التصميم المستدام", "المحاكاة ثلاثية الأبعاد"],
  },
  {
    id: "4",
    name: "Sara Al-Mansouri",
    nameAr: "سارة المنصوري",
    title: "Finance Director",
    titleAr: "مديرة الشؤون المالية",
    image:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=500&q=80",
    bio: "Sara manages our financial operations with precision and expertise. She ensures transparent financial practices and optimal resource allocation.",
    bioAr:
      "تدير سارة عملياتنا المالية بدقة وخبرة. تضمن الممارسات المالية الشفافة وتخصيص الموارد بشكل أمثل.",
    specialties: ["Financial Planning", "Budget Management", "Risk Analysis"],
    specialtiesAr: ["التخطيط المالي", "إدارة الميزانية", "تحليل المخاطر"],
  },
  {
    id: "5",
    name: "Khalid Al-Otaibi",
    nameAr: "خالد العتيبي",
    title: "Operations Manager",
    titleAr: "مدير العمليات",
    image:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=500&q=80",
    bio: "Khalid oversees all operational aspects of our projects, ensuring timely delivery and exceptional quality standards.",
    bioAr:
      "يشرف خالد على جميع جوانب العمليات في مشاريعنا، ويضمن التسليم في الوقت المحدد والمعايير الجودة الاستثنائية.",
    specialties: [
      "Operations Management",
      "Quality Control",
      "Supply Chain",
    ],
    specialtiesAr: ["إدارة العمليات", "مراقبة الجودة", "سلسلة التوريد"],
  },
  {
    id: "6",
    name: "Lina Al-Harbi",
    nameAr: "لينا الحربي",
    title: "Customer Success Manager",
    titleAr: "مديرة نجاح العملاء",
    image:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=500&q=80",
    bio: "Lina is dedicated to ensuring every client has an exceptional experience. She manages post-sales support and client relationships with excellence.",
    bioAr:
      "لينا ملتزمة بضمان تجربة استثنائية لكل عميل. تدير الدعم بعد البيع والعلاقات مع العملاء بتميز.",
    specialties: [
      "Client Relations",
      "Customer Support",
      "Relationship Management",
    ],
    specialtiesAr: ["العلاقات مع العملاء", "دعم العملاء", "إدارة العلاقات"],
  },
];
