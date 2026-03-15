"use client";

import { TeamCard } from "./team-card";
import { teamMembers } from "@/lib/team";

interface TeamSectionProps {
  locale: string;
}

export function TeamSection({ locale }: TeamSectionProps) {
  const isArabic = locale === "ar";

  return (
    <section className="py-16 sm:py-24 bg-gradient-to-b from-navy/5 to-transparent">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12 sm:mb-20">
          <span className="inline-block px-4 py-2 mb-4 bg-gold/10 rounded-full text-gold font-semibold text-sm">
            {isArabic ? "فريقنا المتميز" : "Our Expert Team"}
          </span>
          
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-navy mb-4 leading-tight">
            {isArabic
              ? "فريق محترف من القادة"
              : "Meet Our Leadership Team"}
          </h2>
          
          <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto">
            {isArabic
              ? "نحن فريق من الخبراء المتخصصين في مجال العقارات، ملتزمون بتقديم أفضل الخدمات وأعلى معايير الجودة"
              : "Our dedicated professionals bring decades of combined experience in real estate development, design, and client satisfaction."}
          </p>
        </div>

        {/* Team Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {teamMembers.map((member) => (
            <TeamCard
              key={member.id}
              name={isArabic ? member.nameAr : member.name}
              title={isArabic ? member.titleAr : member.title}
              image={member.image}
              bio={isArabic ? member.bioAr : member.bio}
              specialties={isArabic ? member.specialtiesAr : member.specialties}
              email={member.email}
              linkedin={member.linkedin}
            />
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-16 sm:mt-20 text-center">
          <p className="text-muted-foreground mb-6 max-w-xl mx-auto">
            {isArabic
              ? "هل تريد التحدث مع أحد أعضاء فريقنا؟ نحن هنا للمساعدة في جميع احتياجاتك العقارية"
              : "Ready to work with our team? Let's discuss your real estate goals today."}
          </p>
          
          <a
            href={`/${locale}/contact`}
            className="inline-flex items-center justify-center px-6 sm:px-8 py-3 rounded-lg bg-gradient-to-r from-navy to-navy/80 text-white font-semibold hover:from-gold hover:to-gold/80 transition-all duration-300 shadow-lg hover:shadow-xl"
          >
            {isArabic ? "تواصل معنا" : "Get In Touch"}
          </a>
        </div>
      </div>
    </section>
  );
}
