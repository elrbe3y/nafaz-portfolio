import "./globals.css";
import type { Metadata, Viewport } from "next";
import { Cairo, Inter } from "next/font/google";
import { ExternalScripts } from "@/components/external-scripts";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  variable: "--font-inter",
  display: "swap"
});

const cairo = Cairo({
  subsets: ["arabic"],
  variable: "--font-arabic",
  display: "swap",
  weight: ["400", "600", "700"]
});

export const metadata: Metadata = {
  title: "Pioneer Real Estate Development - Luxury Properties | شركة تطوير عقاري",
  description: "Discover premium luxury residential and commercial properties across the GCC. Expert real estate development with premium amenities and sustainable design. استكشف الخصائص العقارية الفاخرة عبر منطقة الخليج.",
  keywords: [
    "real estate",
    "luxury properties",
    "residential development",
    "commercial real estate",
    "properties for sale",
    "عقارات",
    "عقارات فاخرة",
    "تطوير عقاري"
  ],
  authors: [{ name: "Pioneer Real Estate" }],
  creator: "Pioneer Real Estate Development",
  publisher: "Pioneer Real Estate",
  robots: "index, follow",
  openGraph: {
    title: "Pioneer Real Estate Development",
    description: "Premium luxury real estate properties across the GCC region",
    url: "https://example.com",
    siteName: "Pioneer Real Estate",
    images: [
      {
        url: "https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?auto=format&fit=crop&w=1200&h=630&q=80",
        width: 1200,
        height: 630,
        alt: "Pioneer Real Estate"
      }
    ],
    locale: "en_US",
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: "Pioneer Real Estate Development",
    description: "Premium luxury real estate properties",
    images: [
      "https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?auto=format&fit=crop&w=1200&h=630&q=80"
    ]
  },
  alternates: {
    canonical: "https://example.com",
    languages: {
      en: "https://example.com/en",
      ar: "https://example.com/ar"
    }
  },
  formatDetection: {
    telephone: true,
    email: true,
    address: true
  }
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover"
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const gaId = process.env.NEXT_PUBLIC_GA_ID;
  const hotjarId = process.env.NEXT_PUBLIC_HOTJAR_ID;
  const chatbotSrc = process.env.NEXT_PUBLIC_CHATBOT_SRC;

  return (
    <html lang="en">
      <body className={`${inter.variable} ${cairo.variable}`}>
        {children}
        <ExternalScripts gaId={gaId} hotjarId={hotjarId} chatbotSrc={chatbotSrc} />
      </body>
    </html>
  );
}
