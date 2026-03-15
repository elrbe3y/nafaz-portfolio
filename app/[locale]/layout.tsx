import { notFound } from "next/navigation";
import { Footer } from "@/components/footer";
import { FloatingWhatsapp } from "@/components/floating-whatsapp";
import { Navbar } from "@/components/navbar";
import { isLocale, Locale, locales } from "@/lib/i18n";

export const revalidate = 3600;

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!isLocale(locale)) {
    notFound();
  }

  const direction = locale === "ar" ? "rtl" : "ltr";
  const fontClass = locale === "ar" ? "font-arabic" : "font-latin";

  return (
    <div dir={direction} className={`min-h-screen bg-white ${fontClass}`}>
      <Navbar locale={locale as Locale} />
      <main>{children}</main>
      <Footer locale={locale as Locale} />
      <FloatingWhatsapp locale={locale as Locale} />
    </div>
  );
}
