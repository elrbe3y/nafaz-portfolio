import { Locale } from "@/lib/i18n";

type FloatingWhatsappProps = {
  locale: Locale;
};

export function FloatingWhatsapp({ locale }: FloatingWhatsappProps) {
  const text = encodeURIComponent(
    locale === "ar" ? "مرحباً، أريد الاستفسار عن المشاريع المتاحة" : "Hello, I want to ask about available projects"
  );

  return (
    <a
      href={`https://wa.me/966500000000?text=${text}`}
      target="_blank"
      rel="noreferrer"
      aria-label={locale === "ar" ? "تواصل واتساب" : "WhatsApp"}
      className={`fixed bottom-6 z-50 inline-flex h-14 w-14 items-center justify-center rounded-full bg-brand-gold text-brand-navy shadow-lg transition hover:bg-brand-gold-soft ${
        locale === "ar" ? "left-6" : "right-6"
      }`}
    >
      <svg viewBox="0 0 24 24" className="h-7 w-7 fill-current" aria-hidden="true">
        <path d="M20.52 3.48A11.86 11.86 0 0 0 12.08 0C5.5 0 .14 5.36.14 11.95c0 2.1.55 4.16 1.59 5.98L0 24l6.24-1.63a11.9 11.9 0 0 0 5.84 1.49h.01c6.58 0 11.94-5.36 11.94-11.95 0-3.19-1.24-6.19-3.5-8.43Zm-8.43 18.36h-.01a9.9 9.9 0 0 1-5.03-1.37l-.36-.21-3.7.97.99-3.61-.24-.37a9.9 9.9 0 0 1-1.52-5.3c0-5.47 4.45-9.92 9.92-9.92 2.65 0 5.14 1.03 7.01 2.91a9.83 9.83 0 0 1 2.9 7.01c0 5.47-4.45 9.92-9.91 9.92Zm5.44-7.4c-.3-.15-1.75-.86-2.02-.95-.27-.1-.47-.15-.67.15-.2.3-.77.95-.95 1.15-.17.2-.35.23-.65.08-.3-.15-1.27-.47-2.42-1.5-.89-.79-1.5-1.77-1.67-2.07-.17-.3-.02-.47.13-.62.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.5h-.57c-.2 0-.52.08-.8.37-.27.3-1.05 1.02-1.05 2.5 0 1.47 1.07 2.9 1.22 3.1.15.2 2.1 3.2 5.1 4.49.71.31 1.27.49 1.7.63.72.23 1.37.2 1.88.12.57-.08 1.75-.72 2-1.42.25-.7.25-1.3.17-1.43-.07-.12-.27-.2-.57-.35Z" />
      </svg>
    </a>
  );
}
