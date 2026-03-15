import { notFound } from "next/navigation";
import { ContactForm } from "@/components/contact-form";
import { dictionaries, isLocale } from "@/lib/i18n";

export default async function ContactPage({
  params
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!isLocale(locale)) {
    notFound();
  }

  const dict = dictionaries[locale];

  return (
    <section className="mx-auto grid w-full max-w-7xl gap-10 px-6 py-16 lg:grid-cols-2 lg:px-8">
      <div>
        <h1 className="text-3xl font-semibold text-brand-navy md:text-4xl">{dict.contact.title}</h1>
        <p className="mt-4 text-brand-muted">
          {locale === "ar"
            ? "فريقنا جاهز للرد عليك خلال 24 ساعة عبر الواتساب أو نموذج الاستشارة."
            : "Our team will reach out within 24 hours via WhatsApp or consultation form."}
        </p>

        <div id="contact-now" className="mt-8 space-y-4">
          <a
            href={`https://wa.me/966500000000?text=${encodeURIComponent(
              locale === "ar" ? "مرحباً، أرغب بالتواصل لمعرفة تفاصيل المشاريع" : "Hello, I want details about your projects"
            )}`}
            target="_blank"
            rel="noreferrer"
            className="block rounded-2xl border border-brand-gray/40 p-4 text-brand-navy transition hover:border-brand-gold"
          >
            {locale === "ar" ? "تواصل واتساب: +966 50 000 0000" : "WhatsApp: +966 50 000 0000"}
          </a>
        </div>

        <div className="mt-8 space-y-3">
          <h2 className="text-xl font-semibold text-brand-navy">{locale === "ar" ? "موقعنا" : "Our Location"}</h2>
          <div className="overflow-hidden rounded-2xl border border-brand-gold/30 bg-brand-navy p-1">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3623.157307973346!2d46.67529507488574!3d24.774265378647933!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e2f00f9a6a7ef4f%3A0x16f7fd5401397dbe!2sRiyadh!5e0!3m2!1sen!2ssa!4v1710000000001!5m2!1sen!2ssa"
              title="Branch location map"
              className="h-[280px] w-full rounded-xl border-0 brightness-90 saturate-75"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>

      <ContactForm
        locale={locale}
        labels={{
          name: dict.contact.name,
          phone: dict.contact.phone,
          email: dict.contact.email,
          request: dict.contact.request,
          budget: dict.contact.budget,
          submit: dict.contact.submit
        }}
      />
    </section>
  );
}
