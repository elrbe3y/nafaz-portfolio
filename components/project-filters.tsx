"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { dictionaries, Locale } from "@/lib/i18n";

type FilterProps = {
  locale: Locale;
  locations: string[];
  unitTypes: string[];
};

export function ProjectFilters({ locale, locations, unitTypes }: FilterProps) {
  const dict = dictionaries[locale];
  const params = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();

  const update = (key: string, value: string) => {
    const query = new URLSearchParams(params.toString());

    if (!value || value === "all") {
      query.delete(key);
    } else {
      query.set(key, value);
    }

    router.push(`${pathname}?${query.toString()}`);
  };

  return (
    <div className="grid gap-3 rounded-2xl border border-brand-gray/40 bg-white p-3 sm:p-4 md:grid-cols-3">
      <select
        className="min-h-[46px] rounded-xl border border-brand-gray px-3 py-2 text-sm text-brand-navy"
        defaultValue={params.get("location") || "all"}
        onChange={(event) => update("location", event.target.value)}
      >
        <option value="all">{dict.projects.filterLocation}</option>
        {locations.map((location) => (
          <option key={location} value={location}>
            {location}
          </option>
        ))}
      </select>

      <select
        className="min-h-[46px] rounded-xl border border-brand-gray px-3 py-2 text-sm text-brand-navy"
        defaultValue={params.get("price") || "all"}
        onChange={(event) => update("price", event.target.value)}
      >
        <option value="all">{dict.projects.filterPrice}</option>
        <option value="mid">150k - 350k</option>
        <option value="high">350k - 650k</option>
        <option value="ultra">650k+</option>
      </select>

      <select
        className="min-h-[46px] rounded-xl border border-brand-gray px-3 py-2 text-sm text-brand-navy"
        defaultValue={params.get("type") || "all"}
        onChange={(event) => update("type", event.target.value)}
      >
        <option value="all">{dict.projects.filterType}</option>
        {unitTypes.map((type) => (
          <option key={type} value={type}>
            {type}
          </option>
        ))}
      </select>
    </div>
  );
}
