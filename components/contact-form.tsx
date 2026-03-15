"use client";

import { useState } from "react";

type ContactFormProps = {
  locale: "ar" | "en";
  labels: {
    name: string;
    phone: string;
    email: string;
    request: string;
    budget: string;
    submit: string;
  };
  compact?: boolean;
  className?: string;
  idPrefix?: string;
};

export function ContactForm({ locale, labels, compact = false, className = "", idPrefix = "consultation" }: ContactFormProps) {
  const [submitted, setSubmitted] = useState(false);

  return (
    <form
      id={`${idPrefix}-form`}
      suppressHydrationWarning
      className={`rounded-3xl border border-brand-gray/40 bg-white shadow-sm ${compact ? "space-y-4 p-4 sm:p-5" : "space-y-5 p-5 sm:p-6"} ${className}`}
      onSubmit={(event) => {
        event.preventDefault();
        setSubmitted(true);
      }}
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <input required placeholder={labels.name} className="luxury-field min-w-0" name={`${idPrefix}-name`} />
        <input required placeholder={labels.phone} className="luxury-field min-w-0" name={`${idPrefix}-phone`} />
        <input type="email" required placeholder={labels.email} className="luxury-field min-w-0 sm:col-span-2" name={`${idPrefix}-email`} />
        <select required defaultValue="" className="luxury-field min-w-0" name={`${idPrefix}-request`}>
          <option value="" disabled>
            {labels.request}
          </option>
          <option value="purchase">{locale === "ar" ? "شراء" : "Purchase"}</option>
          <option value="investment">{locale === "ar" ? "استثمار" : "Investment"}</option>
          <option value="management">{locale === "ar" ? "إدارة أملاك" : "Property Management"}</option>
        </select>
        <select required defaultValue="" className="luxury-field min-w-0" name={`${idPrefix}-budget`}>
          <option value="" disabled>
            {labels.budget}
          </option>
          <option value="150-350">150k - 350k</option>
          <option value="350-650">350k - 650k</option>
          <option value="650+">650k+</option>
        </select>
        <textarea
          rows={compact ? 3 : 4}
          placeholder={locale === "ar" ? "اكتب تفاصيل طلبك" : "Tell us what you're looking for"}
          className="luxury-field min-h-[120px] min-w-0 sm:col-span-2"
          name={`${idPrefix}-details`}
        />
      </div>

      <button
        type="submit"
        className={`inline-flex items-center justify-center rounded-full bg-brand-gold px-6 py-3 text-sm font-semibold text-brand-navy transition hover:bg-brand-gold-soft ${compact ? "w-full sm:w-auto" : "w-full sm:w-auto"}`}
      >
        {labels.submit}
      </button>

      {submitted && (
        <p className="rounded-2xl border border-brand-gold/40 bg-brand-gold/10 px-4 py-3 text-sm font-medium text-brand-navy">
          {locale === "ar"
            ? "شكراً لك، سيتواصل معك أحد مستشارينا خلال ساعتين."
            : "Thank you. One of our consultants will contact you within two hours."}
        </p>
      )}
    </form>
  );
}
