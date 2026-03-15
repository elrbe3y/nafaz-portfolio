import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ContactForm } from "@/components/contact-form";
import { CtaButton } from "@/components/cta-button";
import { HeroMedia } from "@/components/hero-media";
import { ProjectCard } from "@/components/project-card";
import { dictionaries, isLocale } from "@/lib/i18n";
import { getProjects } from "@/lib/projects-server";

export default async function HomePage({
  params
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!isLocale(locale)) {
    notFound();
  }

  const projects = await getProjects();

  const dict = dictionaries[locale];
  const trustStats =
    locale === "ar"
      ? [
          { value: "500+", label: "وحدة تم تسليمها" },
          { value: "10+", label: "سنوات خبرة" },
          { value: "98%", label: "نسبة رضا العملاء" }
        ]
      : [
          { value: "500+", label: "Units Delivered" },
          { value: "10+", label: "Years of Experience" },
          { value: "98%", label: "Client Satisfaction" }
        ];

  const testimonials =
    locale === "ar"
      ? [
          {
            name: "أحمد الحربي",
            role: "مستثمر",
            quote: "الإجراءات كانت واضحة وسريعة، والعائد الاستثماري فاق التوقعات."
          },
          {
            name: "نورة السبيعي",
            role: "مالكة وحدة سكنية",
            quote: "تجربة شراء راقية من أول استشارة حتى التسليم النهائي."
          },
          {
            name: "خالد المطيري",
            role: "رجل أعمال",
            quote: "الفريق محترف وملتزم، والمشروع مطابق تماماً لما تم عرضه."
          }
        ]
      : [
          {
            name: "Ahmed Alharbi",
            role: "Investor",
            quote: "The process was smooth and transparent, and the ROI exceeded expectations."
          },
          {
            name: "Noura Alsubaie",
            role: "Homeowner",
            quote: "A premium buying journey from first consultation to handover."
          },
          {
            name: "Khaled Almutairi",
            role: "Business Owner",
            quote: "Professional team, clear communication, and excellent project quality."
          }
        ];

  return (
    <div>
      <section className="relative isolate overflow-hidden bg-brand-navy text-white">
        <HeroMedia locale={locale} />
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-brand-navy/70 via-brand-navy/60 to-brand-navy" />

        <div className="mx-auto flex min-h-[72vh] w-full max-w-7xl flex-col justify-center px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <div className="max-w-3xl bg-white/5 p-6 backdrop-blur-[2px] sm:p-8 lg:p-10">
            <p className="mb-4 text-xs uppercase tracking-[0.24em] text-brand-gold sm:text-sm">Luxury Developments</p>
            <h1 className="max-w-3xl text-3xl font-semibold leading-tight sm:text-4xl md:text-5xl">{dict.home.heroTitle}</h1>
            <p className="mt-5 max-w-2xl text-sm text-white/85 sm:text-base md:text-lg">{dict.home.heroText}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-4">
              <CtaButton href={`/${locale}/contact`} className="w-full sm:w-auto">
                {dict.cta.consult}
              </CtaButton>
              <CtaButton href={`/${locale}/projects`} secondary className="w-full sm:w-auto">
              {dict.cta.browseProjects}
              </CtaButton>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8 lg:py-16">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="text-2xl font-semibold text-brand-navy md:text-3xl">{dict.home.featured}</h2>
            <p className="mt-2 text-sm text-brand-muted sm:text-base">
              {locale === "ar" ? "اكتشف مشاريع مختارة بعناية مع عرض أوضح ومقاسات أفضل." : "Explore hand-picked projects with a clearer and more refined layout."}
            </p>
          </div>
          <Link href={`/${locale}/projects`} className="text-sm font-semibold text-brand-gold">
            {dict.cta.browseProjects}
          </Link>
        </div>
        <div className="grid gap-5 sm:gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, index) => (
            <ProjectCard key={project.slug} locale={locale} project={project} priority={index === 0} />
          ))}
        </div>
      </section>

      <section className="bg-slate-50">
        <div className="mx-auto grid w-full max-w-7xl gap-8 px-4 py-10 sm:px-6 sm:py-12 lg:grid-cols-2 lg:px-8 lg:py-16">
          <div>
            <h2 className="text-2xl font-semibold text-brand-navy md:text-3xl">{dict.home.why}</h2>
            <div className="mt-6 grid gap-3 sm:grid-cols-3">
              {trustStats.map((stat) => (
                <div key={stat.label} className="border border-brand-gold/40 bg-white px-4 py-4 text-center shadow-sm">
                  <p className="text-2xl font-bold text-brand-gold">{stat.value}</p>
                  <p className="mt-1 text-xs text-brand-muted">{stat.label}</p>
                </div>
              ))}
            </div>
            <ul className="mt-6 space-y-4">
              {dict.home.reasons.map((reason) => (
                <li key={reason} className="border border-brand-gray/40 bg-white px-4 py-3 text-brand-muted">
                  {reason}
                </li>
              ))}
            </ul>
            <div className="mt-8">
              <CtaButton href={`/${locale}/contact`}>{dict.cta.consult}</CtaButton>
            </div>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden lg:aspect-[16/11]">
            <Image
              src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1500&q=80"
              alt="Luxury skyline"
              fill
              loading="eager"
              className="object-cover"
              sizes="(min-width: 1024px) 45vw, 100vw"
            />
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8 lg:py-16">
        <div className="mb-8 flex items-center justify-between gap-4">
          <h2 className="text-2xl font-semibold text-brand-navy md:text-3xl">{locale === "ar" ? "آراء العملاء" : "Client Testimonials"}</h2>
        </div>
        <div className="grid gap-5 md:grid-cols-3">
          {testimonials.map((item) => (
            <article key={item.name} className="border border-brand-gray/40 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md sm:p-6">
              <div className="mb-3 inline-flex h-12 w-12 items-center justify-center rounded-full bg-brand-navy text-sm font-bold text-white">
                {item.name.charAt(0)}
              </div>
              <h3 className="text-base font-semibold text-brand-navy">{item.name}</h3>
              <p className="text-xs text-brand-muted">{item.role}</p>
              <p className="mt-3 text-sm leading-6 text-brand-muted">“{item.quote}”</p>
            </article>
          ))}
        </div>
      </section>

      <section id="contact-now" className="mx-auto w-full max-w-7xl px-4 pb-10 sm:px-6 sm:pb-12 lg:px-8 lg:pb-16">
        <div className="border border-brand-gray/40 bg-slate-50 p-5 sm:p-6 lg:p-8">
          <div className="mb-6">
            <h2 className="text-2xl font-semibold text-brand-navy md:text-3xl">
              {locale === "ar" ? "تواصل معنا" : "Contact Us"}
            </h2>
            <p className="mt-2 text-sm text-brand-muted sm:text-base">
              {locale === "ar"
                ? "املأ النموذج وسيتواصل معك فريقنا خلال وقت قصير."
                : "Fill out the form and our team will reach you shortly."}
            </p>
          </div>

          <ContactForm
            locale={locale}
            idPrefix={`home-contact-${locale}`}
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
      </section>
    </div>
  );
}
