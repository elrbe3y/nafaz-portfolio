"use client";

import { useId, useRef, useState } from "react";
import Image from "next/image";
import { A11y, Keyboard, Navigation } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import type { Swiper as SwiperType } from "swiper";

type ProjectGalleryProps = {
  images: string[];
  title: string;
  locale: "ar" | "en";
};

export function ProjectGallery({ images, title, locale }: ProjectGalleryProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const sliderId = useId().replace(/:/g, "");
  const sliderRef = useRef<SwiperType | null>(null);
  const prevClassName = `gallery-prev-${sliderId}`;
  const nextClassName = `gallery-next-${sliderId}`;

  if (images.length === 0) {
    return null;
  }

  const goToIndex = (index: number) => {
    if (index === currentIndex) {
      return;
    }

    sliderRef.current?.slideToLoop(index);
  };

  return (
    <section className="space-y-5 animate-fade-up">
      <div className="group relative aspect-[16/10] overflow-hidden border border-brand-gray/30 bg-slate-100 shadow-[0_20px_60px_rgba(15,26,43,0.12)] lg:aspect-[16/8]">
        <Swiper
          modules={[Navigation, A11y, Keyboard]}
          loop={images.length > 1}
          speed={650}
          keyboard={{ enabled: true }}
          navigation={{
            prevEl: `.${prevClassName}`,
            nextEl: `.${nextClassName}`
          }}
          onSwiper={(instance) => {
            sliderRef.current = instance;
          }}
          onSlideChange={(instance) => {
            setCurrentIndex(instance.realIndex);
          }}
          style={{ background: "transparent" }}
          className="h-full w-full [&_.swiper-wrapper]:h-full [&_.swiper-slide]:h-full [&_.swiper-slide]:bg-transparent"
        >
          {images.map((image, index) => (
            <SwiperSlide key={`${image}-${index}`}>
              <div className="relative h-full w-full animate-gallery-slide-next">
                <Image
                  src={image}
                  alt={`${title} ${index + 1}`}
                  fill
                  className="object-cover"
                  sizes="(min-width: 1024px) 80vw, 100vw"
                  priority={index === 0}
                />
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-brand-navy/40 via-transparent to-transparent" />
        <div className="absolute left-4 top-4 z-10 border border-white/20 bg-brand-navy/70 px-3 py-2 text-[11px] font-semibold uppercase tracking-[0.22em] text-white backdrop-blur-sm sm:left-5 sm:top-5">
          {locale === "ar" ? "معرض المشروع" : "Project Gallery"}
        </div>

        <button
          type="button"
          disabled={images.length <= 1}
          aria-label={locale === "ar" ? "الصورة السابقة" : "Previous image"}
          className={`${prevClassName} absolute left-4 top-1/2 z-10 inline-flex h-12 w-12 -translate-y-1/2 items-center justify-center border border-white/20 bg-brand-navy/72 text-white backdrop-blur-md transition hover:scale-105 hover:bg-brand-navy disabled:cursor-not-allowed disabled:opacity-50 sm:left-5`}
        >
          <span aria-hidden="true">{locale === "ar" ? "→" : "←"}</span>
        </button>

        <button
          type="button"
          disabled={images.length <= 1}
          aria-label={locale === "ar" ? "الصورة التالية" : "Next image"}
          className={`${nextClassName} absolute right-4 top-1/2 z-10 inline-flex h-12 w-12 -translate-y-1/2 items-center justify-center border border-white/20 bg-brand-navy/72 text-white backdrop-blur-md transition hover:scale-105 hover:bg-brand-navy disabled:cursor-not-allowed disabled:opacity-50 sm:right-5`}
        >
          <span aria-hidden="true">{locale === "ar" ? "←" : "→"}</span>
        </button>

        <div className="absolute bottom-4 left-1/2 z-10 flex -translate-x-1/2 items-center gap-2 border border-white/15 bg-brand-navy/68 px-3 py-2 text-xs text-white backdrop-blur-md">
          <span>{currentIndex + 1}</span>
          <span>/</span>
          <span>{images.length}</span>
        </div>
      </div>

      <div className="flex flex-wrap gap-3">
        {images.map((image, index) => (
          <button
            key={`${image}-${index}`}
            type="button"
            onClick={() => goToIndex(index)}
            aria-label={locale === "ar" ? `عرض الصورة ${index + 1}` : `Show image ${index + 1}`}
            className={`relative h-20 w-24 overflow-hidden border bg-white transition duration-300 ${
              currentIndex === index ? "-translate-y-1 border-brand-gold shadow-[0_10px_26px_rgba(198,161,91,0.28)]" : "border-brand-gray/40 opacity-75 hover:opacity-100"
            }`}
          >
            <Image
              src={image}
              alt={`${title} thumbnail ${index + 1}`}
              fill
              className="object-cover"
              sizes="96px"
            />
            <div className={`absolute inset-0 transition ${currentIndex === index ? "bg-transparent" : "bg-brand-navy/20"}`} />
          </button>
        ))}
      </div>
    </section>
  );
}