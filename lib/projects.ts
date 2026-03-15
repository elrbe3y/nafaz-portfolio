export type Project = {
  slug: string;
  titleAr: string;
  titleEn: string;
  locationAr: string;
  locationEn: string;
  unitTypeAr: string;
  unitTypeEn: string;
  startingPrice: number;
  coverImage: string;
  gallery: string[];
  virtualTourUrl: string;
  mapUrl: string;
  highlightsAr: string[];
  highlightsEn: string[];
};

export const projects: Project[] = [
  {
    slug: "azure-bay",
    titleAr: "خليج أزور",
    titleEn: "Azure Bay",
    locationAr: "جدة",
    locationEn: "Jeddah",
    unitTypeAr: "شقق فاخرة",
    unitTypeEn: "Luxury Apartments",
    startingPrice: 320000,
    coverImage: "https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?auto=format&fit=crop&w=1800&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=1400&q=80",
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1400&q=80",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1400&q=80"
    ],
    virtualTourUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3709.6029371853133!2d39.15636857482897!3d21.601954380201167!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x15c3d08f59f5fce5%3A0x6bdafe4a6f2b9f2c!2sJeddah!5e0!3m2!1sen!2ssa!4v1710000000000!5m2!1sen!2ssa",
    mapUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3709.6029371853133!2d39.15636857482897!3d21.601954380201167!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x15c3d08f59f5fce5%3A0x6bdafe4a6f2b9f2c!2sJeddah!5e0!3m2!1sen!2ssa!4v1710000000000!5m2!1sen!2ssa",
    highlightsAr: ["إطلالة بحرية", "أنظمة منزل ذكي", "مرافق ترفيهية متكاملة"],
    highlightsEn: ["Sea-view residences", "Smart home systems", "Integrated lifestyle amenities"]
  },
  {
    slug: "navy-gardens",
    titleAr: "حدائق نافي",
    titleEn: "Navy Gardens",
    locationAr: "الرياض",
    locationEn: "Riyadh",
    unitTypeAr: "فلل",
    unitTypeEn: "Villas",
    startingPrice: 780000,
    coverImage: "https://images.unsplash.com/photo-1600047509358-9dc75507daeb?auto=format&fit=crop&w=1800&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1613553507747-5f8d62ad5904?auto=format&fit=crop&w=1400&q=80",
      "https://images.unsplash.com/photo-1600585154084-4e5fe7c39198?auto=format&fit=crop&w=1400&q=80",
      "https://images.unsplash.com/photo-1560185007-cde436f6a4d0?auto=format&fit=crop&w=1400&q=80"
    ],
    virtualTourUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3623.157307973346!2d46.67529507488574!3d24.774265378647933!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e2f00f9a6a7ef4f%3A0x16f7fd5401397dbe!2sRiyadh!5e0!3m2!1sen!2ssa!4v1710000000001!5m2!1sen!2ssa",
    mapUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3623.157307973346!2d46.67529507488574!3d24.774265378647933!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e2f00f9a6a7ef4f%3A0x16f7fd5401397dbe!2sRiyadh!5e0!3m2!1sen!2ssa!4v1710000000001!5m2!1sen!2ssa",
    highlightsAr: ["مساحات خضراء", "بوابات أمنية ذكية", "قرب المراكز التجارية"],
    highlightsEn: ["Lush landscaping", "Smart gated security", "Near major retail hubs"]
  },
  {
    slug: "golden-district",
    titleAr: "الحي الذهبي",
    titleEn: "Golden District",
    locationAr: "دبي",
    locationEn: "Dubai",
    unitTypeAr: "مكاتب وتجاري",
    unitTypeEn: "Commercial Offices",
    startingPrice: 540000,
    coverImage: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1800&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1460472178825-e5240623afd5?auto=format&fit=crop&w=1400&q=80",
      "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1400&q=80",
      "https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1400&q=80"
    ],
    virtualTourUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d115605.37803239714!2d55.151629842777996!3d25.07638146553713!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e5f682f6f4a4e87%3A0x4f2f7f3f5dfb4f5f!2sDubai!5e0!3m2!1sen!2sae!4v1710000000002!5m2!1sen!2sae",
    mapUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d115605.37803239714!2d55.151629842777996!3d25.07638146553713!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e5f682f6f4a4e87%3A0x4f2f7f3f5dfb4f5f!2sDubai!5e0!3m2!1sen!2sae!4v1710000000002!5m2!1sen!2sae",
    highlightsAr: ["موقع أعمال استراتيجي", "تشطيبات راقية", "عوائد تأجيرية مرتفعة"],
    highlightsEn: ["Strategic business address", "Premium finishes", "Strong rental yield"]
  }
];
