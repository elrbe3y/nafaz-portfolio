import { notFound } from "next/navigation";
import { ProjectFilters } from "@/components/project-filters";
import { ProjectCard } from "@/components/project-card";
import { dictionaries, isLocale, priceRanges } from "@/lib/i18n";
import { getProjects } from "@/lib/projects-server";

export const dynamic = "force-dynamic";

export default async function ProjectsPage({
  params,
  searchParams
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ location?: string; price?: string; type?: string }>;
}) {
  const { locale } = await params;
  const query = await searchParams;

  if (!isLocale(locale)) {
    notFound();
  }

  const projects = await getProjects();

  const dict = dictionaries[locale];
  const locations = [...new Set(projects.map((item) => (locale === "ar" ? item.locationAr : item.locationEn)))];
  const unitTypes = [...new Set(projects.map((item) => (locale === "ar" ? item.unitTypeAr : item.unitTypeEn)))];

  const selectedPrice = priceRanges.find((range) => range.key === query.price) || priceRanges[0];

  const filtered = projects.filter((project) => {
    const location = locale === "ar" ? project.locationAr : project.locationEn;
    const unitType = locale === "ar" ? project.unitTypeAr : project.unitTypeEn;

    const byLocation = !query.location || location === query.location;
    const byType = !query.type || unitType === query.type;
    const byPrice = project.startingPrice >= selectedPrice.min && project.startingPrice <= selectedPrice.max;

    return byLocation && byType && byPrice;
  });

  return (
    <section className="mx-auto w-full max-w-7xl space-y-6 px-4 py-10 sm:px-6 sm:py-12 lg:px-8 lg:py-16">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div className="space-y-2">
          <h1 className="text-2xl font-semibold text-brand-navy sm:text-3xl">{dict.projects.title}</h1>
          <p className="text-sm text-brand-muted sm:text-base">
            {locale === "ar"
              ? "استعرض المشاريع المناسبة حسب الموقع والميزانية ونوع الوحدة."
              : "Browse projects by location, budget, and unit type."}
          </p>
        </div>
      </div>

      <ProjectFilters locale={locale} locations={locations} unitTypes={unitTypes} />

      {filtered.length > 0 ? (
        <div className="grid gap-5 sm:gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((project, index) => (
            <ProjectCard key={project.slug} locale={locale} project={project} priority={index === 0} />
          ))}
        </div>
      ) : (
        <div className="rounded-3xl border border-dashed border-brand-gray/50 bg-white px-5 py-10 text-center text-brand-muted">
          {locale === "ar"
            ? "لا توجد مشاريع مطابقة للفلاتر الحالية. جرّب خيارات أخرى."
            : "No projects match the current filters. Try different options."}
        </div>
      )}
    </section>
  );
}
