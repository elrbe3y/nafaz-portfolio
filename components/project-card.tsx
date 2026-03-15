import Image from "next/image";
import Link from "next/link";
import { Project } from "@/lib/projects";
import { dictionaries, Locale } from "@/lib/i18n";

export function ProjectCard({ locale, project, priority = false }: { locale: Locale; project: Project; priority?: boolean }) {
  const dict = dictionaries[locale];
  const title = locale === "ar" ? project.titleAr : project.titleEn;
  const location = locale === "ar" ? project.locationAr : project.locationEn;
  const unitType = locale === "ar" ? project.unitTypeAr : project.unitTypeEn;
  const formattedPrice = new Intl.NumberFormat(locale === "ar" ? "ar-EG" : "en-EG", {
    style: "currency",
    currency: "EGP",
    maximumFractionDigits: 0
  }).format(project.startingPrice);

  return (
    <article className="overflow-hidden border border-brand-gray/40 bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
      <div className="relative aspect-[16/10] w-full overflow-hidden">
        <Image
          src={project.coverImage}
          alt={title}
          fill
          className="object-cover transition duration-300 hover:scale-[1.03]"
          sizes="(min-width: 1280px) 360px, (min-width: 1024px) 31vw, (min-width: 768px) 48vw, 100vw"
          priority={priority}
        />
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-brand-navy/75 to-transparent p-4 sm:p-5">
          <p className="text-xs font-medium uppercase tracking-[0.18em] text-brand-gold">{location}</p>
        </div>
      </div>
      <div className="space-y-4 p-4 sm:p-5">
        <div className="space-y-2">
          <h3 className="line-clamp-2 text-base font-semibold leading-7 text-brand-navy sm:text-lg">{title}</h3>
          <div className="flex flex-wrap gap-2 text-xs sm:text-sm text-brand-muted">
            <span className="rounded-full bg-slate-50 px-3 py-1">{unitType}</span>
            <span className="rounded-full bg-brand-gold/10 px-3 py-1 text-brand-gold">
              {formattedPrice}
            </span>
          </div>
        </div>

        <div className="flex items-center justify-between gap-3">
          <p className="text-xs font-medium text-brand-muted sm:text-sm">
            {locale === "ar" ? "يبدأ من" : "Starting from"}
          </p>
          <Link
            href={`/${locale}/projects/${project.slug}`}
            className="inline-flex min-h-[40px] items-center justify-center rounded-full bg-brand-navy px-4 py-2 text-xs font-semibold text-white transition hover:bg-brand-gold hover:text-brand-navy sm:text-sm"
          >
            {dict.projects.viewDetails}
          </Link>
        </div>
      </div>
    </article>
  );
}
