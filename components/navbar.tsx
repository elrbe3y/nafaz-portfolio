"use client";

import { useState } from "react";
import Link from "next/link";
import { BrandIcon } from "@/components/brand-icon";
import { dictionaries, Locale } from "@/lib/i18n";
import { CtaButton } from "@/components/cta-button";
import { LocaleSwitch } from "@/components/locale-switch";

type NavbarProps = {
  locale: Locale;
};

export function Navbar({ locale }: NavbarProps) {
  const dict = dictionaries[locale];
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-brand-gray/40 bg-white/95">
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between gap-3 px-4 py-4 sm:px-6 lg:px-8">
        <Link href={`/${locale}`} className="flex min-w-0 items-center gap-3 text-sm font-bold tracking-wide text-brand-navy">
          <BrandIcon className="h-9 w-9" />
          <span className="hidden truncate lg:inline">{dict.brand}</span>
        </Link>
        <nav className="hidden items-center gap-6 text-sm font-medium text-brand-navy md:flex">
          <Link href={`/${locale}`} className="transition hover:text-brand-gold">
            {dict.nav.home}
          </Link>
          <Link href={`/${locale}/projects`} className="transition hover:text-brand-gold">
            {dict.nav.projects}
          </Link>
          <Link href={`/${locale}/contact`} className="transition hover:text-brand-gold">
            {dict.nav.contact}
          </Link>
        </nav>
        <div className="flex items-center gap-3">
          <div className="hidden sm:block">
            <LocaleSwitch locale={locale} path="" />
          </div>
          <div className="hidden sm:block">
            <CtaButton href={`/${locale}/contact#consultation-form`} className="cta-glow bg-brand-navy text-white hover:bg-brand-gold hover:text-brand-navy">
              {locale === "ar" ? "اتصل بنا الآن" : "Contact Us Now"}
            </CtaButton>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            className="flex h-11 w-11 items-center justify-center rounded-2xl border border-brand-gray/60 bg-white text-brand-navy transition hover:border-brand-gold hover:text-brand-gold md:hidden"
            aria-label={locale === "ar" ? "فتح القائمة" : "Open menu"}
          >
            <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <path d="M4 7h16" />
              <path d="M4 12h16" />
              <path d="M4 17h16" />
            </svg>
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="fixed inset-0 z-50 md:hidden" role="dialog" aria-modal="true">
          <button
            type="button"
            className="absolute inset-0 bg-brand-navy/45 backdrop-blur-[2px]"
            aria-label={locale === "ar" ? "إغلاق القائمة" : "Close menu"}
            onClick={() => setMobileOpen(false)}
          />
          <div className="absolute inset-y-0 end-0 flex w-[min(88vw,360px)] flex-col bg-white p-4 shadow-2xl">
            <div className="mb-6 flex items-center justify-between gap-3 border-b border-brand-gray/30 pb-4">
              <div className="flex items-center gap-3 text-brand-navy">
                <BrandIcon className="h-9 w-9" />
                <span className="text-sm font-semibold">{dict.brand}</span>
              </div>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                className="flex h-10 w-10 items-center justify-center rounded-2xl border border-brand-gray/50 text-brand-navy transition hover:border-brand-gold hover:text-brand-gold"
                aria-label={locale === "ar" ? "إغلاق القائمة" : "Close menu"}
              >
                <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                  <path d="M6 6l12 12" />
                  <path d="M18 6L6 18" />
                </svg>
              </button>
            </div>

            <div className="grid gap-2">
              <Link href={`/${locale}`} onClick={() => setMobileOpen(false)} className="rounded-2xl px-4 py-3 text-sm font-medium text-brand-navy transition hover:bg-brand-navy hover:text-white">
                {dict.nav.home}
              </Link>
              <Link href={`/${locale}/projects`} onClick={() => setMobileOpen(false)} className="rounded-2xl px-4 py-3 text-sm font-medium text-brand-navy transition hover:bg-brand-navy hover:text-white">
                {dict.nav.projects}
              </Link>
              <Link href={`/${locale}/contact`} onClick={() => setMobileOpen(false)} className="rounded-2xl px-4 py-3 text-sm font-medium text-brand-navy transition hover:bg-brand-navy hover:text-white">
                {dict.nav.contact}
              </Link>
            </div>

            <div className="mt-6 grid gap-3 border-t border-brand-gray/30 pt-4">
              <LocaleSwitch locale={locale} path="" />
              <CtaButton
                href={`/${locale}/contact#consultation-form`}
                className="justify-center bg-brand-navy text-white hover:bg-brand-gold hover:text-brand-navy"
              >
                {locale === "ar" ? "اتصل بنا الآن" : "Contact Us Now"}
              </CtaButton>
            </div>

            <div className="mt-auto rounded-3xl bg-slate-50 p-4 text-sm text-brand-muted">
              {locale === "ar"
                ? "تصفح الموقع بسهولة من الجوال مع قائمة جانبية سريعة وواضحة."
                : "Browse easily on mobile with a clear and fast side navigation."}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
