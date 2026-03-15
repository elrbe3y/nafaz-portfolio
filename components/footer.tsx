import { dictionaries, Locale } from "@/lib/i18n";

export function Footer({ locale }: { locale: Locale }) {
  const dict = dictionaries[locale];
  const isArabic = locale === "ar";

  return (
    <footer className="border-t border-brand-gray/30 bg-brand-navy text-white">
      <div className="mx-auto w-full max-w-7xl px-4 py-6 text-sm sm:px-6 lg:px-8">
        <p className="text-xs text-white/60">
          © 2026 {dict.brand}. {isArabic ? "جميع الحقوق محفوظة." : "All rights reserved."}
        </p>
      </div>
    </footer>
  );
}
