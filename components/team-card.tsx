import Image from "next/image";

interface TeamCardProps {
  name: string;
  title: string;
  image: string;
  bio: string;
  specialties: string[];
  linkedin?: string;
  email?: string;
  className?: string;
}

export function TeamCard({
  name,
  title,
  image,
  bio,
  specialties,
  linkedin,
  email,
  className = "",
}: TeamCardProps) {
  return (
    <div
      className={`group relative rounded-lg overflow-hidden bg-white shadow-md hover:shadow-2xl transition-all duration-300 ${className}`}
    >
      {/* Image Container */}
      <div className="relative h-48 w-full overflow-hidden bg-gradient-to-b from-navy via-navy/80 to-navy/60">
        <Image
          src={image}
          alt={name}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-300"
          sizes="(min-width: 1280px) 300px, (min-width: 1024px) 24vw, (min-width: 768px) 45vw, 100vw"
        />
        
        {/* Overlay gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-navy via-transparent to-transparent opacity-40 group-hover:opacity-20 transition-opacity" />
        
        {/* Social Links */}
        <div className="absolute bottom-3 right-3 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
          {linkedin && (
            <a
              href={linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-full bg-gold/20 hover:bg-gold text-white backdrop-blur-sm transition-colors"
              title="LinkedIn"
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
              </svg>
            </a>
          )}
          {email && (
            <a
              href={`mailto:${email}`}
              className="p-2 rounded-full bg-gold/20 hover:bg-gold text-white backdrop-blur-sm transition-colors"
              title="Email"
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
              </svg>
            </a>
          )}
        </div>
      </div>

      {/* Content */}
      <div className="p-4 sm:p-5">
        {/* Name and Title */}
        <h3 className="text-lg sm:text-xl font-bold text-navy mb-1 group-hover:text-gold transition-colors">
          {name}
        </h3>
        <p className="text-sm sm:text-base text-gold font-semibold mb-3">
          {title}
        </p>

        {/* Bio */}
        <p className="text-sm text-muted-foreground mb-4 line-clamp-2 group-hover:line-clamp-none transition-all">
          {bio}
        </p>

        {/* Specialties */}
        <div className="flex flex-wrap gap-2">
          {specialties.slice(0, 2).map((specialty, idx) => (
            <span
              key={idx}
              className="inline-block px-2.5 py-1 text-xs rounded-full bg-gold/10 text-gold font-medium"
            >
              {specialty}
            </span>
          ))}
          {specialties.length > 2 && (
            <span className="inline-block px-2.5 py-1 text-xs rounded-full bg-gold/10 text-gold font-medium">
              +{specialties.length - 2}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
