import Link from "next/link";
import { Locale } from "@/lib/i18n";

type LocaleSwitchProps = {
  locale: Locale;
  path: string;
};

export function LocaleSwitch({ locale, path }: LocaleSwitchProps) {
  const nextLocale = locale === "ar" ? "en" : "ar";
  const label = locale === "ar" ? "EN" : "عربي";

  return (
    <Link
      href={`/${nextLocale}${path}`}
      className="rounded-full border border-brand-gray px-4 py-2 text-xs font-semibold text-brand-navy transition hover:border-brand-gold hover:text-brand-gold"
    >
      {label}
    </Link>
  );
}
