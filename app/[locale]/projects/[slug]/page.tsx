import Link from "next/link";
import { notFound } from "next/navigation";
import { CtaButton } from "@/components/cta-button";
import { ProjectGallery } from "@/components/project-gallery";
import { dictionaries, isLocale, locales } from "@/lib/i18n";
import { projects } from "@/lib/projects";
import { getProjects } from "@/lib/projects-server";

export const revalidate = 3600;

export function generateStaticParams() {
  return locales.flatMap((locale) => projects.map((project) => ({ locale, slug: project.slug })));
}

export default async function ProjectDetailPage({
  params
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;

  if (!isLocale(locale)) {
    notFound();
  }

  const allProjects = await getProjects();
  const project = allProjects.find((item) => item.slug === slug);

  if (!project) {
    notFound();
  }

  const dict = dictionaries[locale];
  const title = locale === "ar" ? project.titleAr : project.titleEn;
  const location = locale === "ar" ? project.locationAr : project.locationEn;
  const unitType = locale === "ar" ? project.unitTypeAr : project.unitTypeEn;
  const highlights = locale === "ar" ? project.highlightsAr : project.highlightsEn;
  const formattedPrice = new Intl.NumberFormat(locale === "ar" ? "ar-EG" : "en-EG", {
    style: "currency",
    currency: "EGP",
    maximumFractionDigits: 0
  }).format(project.startingPrice);
  const whatsappMessage = encodeURIComponent(
    locale === "ar" ? `مرحباً، أريد حجز استشارة بخصوص مشروع ${title}` : `Hello, I want to book a consultation for ${title}`
  );
  const galleryImages = [project.coverImage, ...project.gallery];

  return (
    <section className="mx-auto w-full max-w-7xl space-y-8 px-4 py-10 sm:px-6 sm:py-12 lg:px-8 lg:py-16">
      <ProjectGallery images={galleryImages} title={title} locale={locale} />

      <div className="animate-fade-up border border-brand-gray/35 bg-gradient-to-br from-white to-slate-50 p-5 shadow-[0_20px_50px_rgba(15,26,43,0.08)] sm:p-6 lg:p-8">
        <div className="grid gap-6 lg:grid-cols-[1.25fr_0.95fr] lg:items-start">
          <div>
            <p className="text-xs uppercase tracking-[0.18em] text-brand-gold sm:text-sm">{location}</p>
            <h1 className="mt-2 text-2xl font-semibold leading-tight text-brand-navy sm:text-3xl md:text-4xl">{title}</h1>
            <p className="mt-2 text-sm text-brand-muted">{unitType}</p>

            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {highlights.map((item, index) => (
                <li key={item} className="border border-brand-gray/35 bg-white px-4 py-3 text-sm text-brand-muted transition hover:border-brand-gold/40 hover:shadow-sm" style={{ animationDelay: `${index * 70}ms` }}>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="border border-brand-gold/25 bg-brand-navy px-5 py-5 text-white shadow-[0_16px_40px_rgba(15,26,43,0.16)] sm:px-6">
            <p className="text-sm text-white/70">{locale === "ar" ? "السعر يبدأ من" : "Starting From"}</p>
            <p className="mt-2 text-3xl font-bold text-brand-gold sm:text-4xl">{formattedPrice}</p>

            <div className="mt-6 flex flex-col gap-3">
              <CtaButton href={`/${locale}/contact#consultation-form`} className="justify-center">
                {dict.cta.consult}
              </CtaButton>
              <a
                href={`https://wa.me/966500000000?text=${whatsappMessage}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-[48px] items-center justify-center border border-brand-gold px-6 py-3 text-sm font-semibold text-brand-gold transition hover:bg-brand-gold/10"
              >
                {dict.cta.whatsapp}
              </a>
            </div>

            <div className="mt-5 border-t border-white/10 pt-4">
              <Link href={project.virtualTourUrl} target="_blank" className="text-sm font-semibold text-white underline underline-offset-4 transition hover:text-brand-gold">
                {locale === "ar" ? "فتح الجولة الافتراضية 360" : "Open 360 Virtual Tour"}
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="space-y-3">
        <h2 className="text-lg font-semibold text-brand-navy sm:text-xl">{locale === "ar" ? "موقع المشروع" : "Project Location"}</h2>
        <iframe
          src={project.mapUrl}
          title={`${title} location map`}
          className="h-[280px] w-full rounded-2xl border border-brand-gray/40 sm:h-[340px]"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>
    </section>
  );
}
