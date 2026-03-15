import { ContactForm } from "@/components/contact-form";
import { dictionaries, Locale } from "@/lib/i18n";

export function ContactHighlight({ locale }: { locale: Locale }) {
  const dict = dictionaries[locale];
  const isArabic = locale === "ar";

  return (
    <section className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8 lg:py-16">
      <div className="grid overflow-hidden border border-brand-gold/20 bg-gradient-to-br from-brand-navy via-brand-navy to-[#14243b] shadow-[0_20px_60px_rgba(15,26,43,0.14)] lg:grid-cols-[minmax(0,1fr)_minmax(340px,440px)]">
        <div className="p-6 sm:p-8 lg:p-10">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#f0cf8a]">
            {isArabic ? "تواصل سريع" : "Fast Consultation"}
          </p>
          <h2 className="mt-4 max-w-2xl text-2xl font-semibold leading-tight text-[#f7e7bf] sm:text-3xl lg:text-4xl">
            {isArabic ? "ابدأ استشارتك العقارية من هنا قبل الوصول إلى الفوتر" : "Start your real estate consultation here before the footer"}
          </h2>
          <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-200 sm:text-base">
            {isArabic
              ? "أضفنا نموذج تواصل واضح وأنيق بعد آراء العملاء مباشرة، ليكون الوصول إليه أسرع وأكثر راحة على كل أحجام الشاشات."
              : "We added a clearer and more elegant contact form directly after testimonials, making it faster and more comfortable to reach on every screen size."}
          </p>

          <div className="mt-8 grid gap-3 sm:grid-cols-3">
            <div className="border border-white/10 bg-white/5 px-4 py-4">
              <p className="text-2xl font-bold text-[#f0cf8a]">24h</p>
              <p className="mt-1 text-sm text-slate-200">{isArabic ? "حد أقصى للرد" : "Max response time"}</p>
            </div>
            <div className="border border-white/10 bg-white/5 px-4 py-4">
              <p className="text-2xl font-bold text-[#f0cf8a]">500+</p>
              <p className="mt-1 text-sm text-slate-200">{isArabic ? "عميل مهتم" : "Interested clients"}</p>
            </div>
            <div className="border border-white/10 bg-white/5 px-4 py-4">
              <p className="text-2xl font-bold text-[#f0cf8a]">98%</p>
              <p className="mt-1 text-sm text-slate-200">{isArabic ? "رضا العملاء" : "Client satisfaction"}</p>
            </div>
          </div>
        </div>

        <div className="bg-white/6 p-4 sm:p-5 lg:p-6">
          <ContactForm
            locale={locale}
            compact
            idPrefix={`highlight-${locale}`}
            className="border-white/10 bg-gray-50"
            labels={{
              name: dict.contact.name,
              phone: dict.contact.phone,
              email: dict.contact.email,
              request: dict.contact.request,
              budget: dict.contact.budget,
              submit: dict.contact.submit
            }}
          />
        </div>
      </div>
    </section>
  );
}