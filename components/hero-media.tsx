import Image from "next/image";

type HeroMediaProps = {
  locale: "ar" | "en";
};

export function HeroMedia({ locale }: HeroMediaProps) {
  return (
    <>
      <Image
        src="https://images.unsplash.com/photo-1479839672679-a46483c0e7c8?auto=format&fit=crop&w=2000&q=80"
        alt={locale === "ar" ? "خلفية المشاريع العقارية" : "Real estate hero background"}
        fill
        priority
        sizes="100vw"
        className="absolute inset-0 -z-20 object-cover opacity-40"
      />
    </>
  );
}
