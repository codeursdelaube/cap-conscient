import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Plus_Jakarta_Sans, Barlow_Condensed } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { MobileBottomNav } from "@/components/layout/MobileBottomNav";
import { ScrollToTop } from "@/components/ui/ScrollToTop";
import { SplashProvider } from "@/components/providers/SplashProvider";
import { SmoothScroll } from "@/components/providers/SmoothScroll";
import { MotionProvider } from "@/components/providers/MotionProvider";

const display = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-playfair",
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const condensed = Barlow_Condensed({
  subsets: ["latin"],
  variable: "--font-condensed",
  weight: ["600", "700"],
  display: "swap",
});

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/+$/, "") ||
  "https://capconscient.org";

const googleVerification =
  process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION?.trim() ||
  "8rbZk5awaOwV4dPDrLRVSBweU0HejLT8jJUqtBTZnhw";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "CAP CONSCIENT — Association humanitaire pour l'éveil",
  description:
    "CAP CONSCIENT est une association humanitaire basée à Lomé (Togo), dédiée à promouvoir le développement communautaire et éveiller le potentiel de chaque personne.",
  keywords: [
    "CAP CONSCIENT",
    "Communauté des Acteurs du Potentiel Conscient",
    "association humanitaire Togo",
    "ONG Lomé",
    "développement communautaire Togo",
    "éducation alphabétisation Lomé",
    "formation professionnelle Togo",
    "faire un don Togo",
  ],
  authors: [{ name: "CAP CONSCIENT" }],
  creator: "CAP CONSCIENT",
  publisher: "CAP CONSCIENT",
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "48x48" },
      { url: "/icon.png", type: "image/png", sizes: "192x192" },
    ],
    shortcut: "/favicon.ico",
    apple: [{ url: "/apple-icon.png", sizes: "180x180", type: "image/png" }],
  },
  openGraph: {
    title: "CAP CONSCIENT — Association humanitaire pour l'éveil",
    description: "Éveiller le potentiel, transformer les communautés.",
    url: SITE_URL,
    siteName: "CAP CONSCIENT",
    locale: "fr_FR",
    type: "website",
    images: [
      {
        url: "/images/logo/logo-cap-conscient.jpeg",
        width: 800,
        height: 800,
        alt: "Logo CAP CONSCIENT — Association humanitaire à Lomé, Togo",
      },
    ],
  },
  twitter: {
    card: "summary",
    title: "CAP CONSCIENT — Association humanitaire pour l'éveil",
    description: "Éveiller le potentiel, transformer les communautés.",
    images: ["/images/logo/logo-cap-conscient.jpeg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  verification: {
    google: googleVerification,
  },
};

export const viewport: Viewport = {
  themeColor: "#06241A",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "NGO",
  name: "CAP CONSCIENT",
  alternateName: "Communauté des Acteurs du Potentiel Conscient",
  url: SITE_URL,
  logo: `${SITE_URL}/logo.jpeg`,
  description:
    "Association humanitaire laïque, apolitique et à but non lucratif basée à Lomé (Togo), engagée dans l'éducation, la formation professionnelle, la santé primaire, l'enfance, le leadership, l'environnement et l'autonomisation.",
  telephone: "+22899011901",
  email: "capconscient@gmail.com",
  address: {
    "@type": "PostalAddress",
    streetAddress:
      "Quartier Adidogomé Apédokoé, non loin d'EBOMAF, Commune du Golfe 7",
    addressLocality: "Lomé",
    addressRegion: "Préfecture du Golfe",
    addressCountry: "TG",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className={`${display.variable} ${jakarta.variable} ${condensed.variable}`}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
        />
        <a href="#contenu" className="skip-link">
          Aller au contenu
        </a>
        <MotionProvider>
          <SplashProvider>
            <SmoothScroll>
              <Navbar />
              <main id="contenu" tabIndex={-1} className="outline-none">
                {children}
              </main>
              <Footer />
              <div className="h-20 md:hidden" aria-hidden="true" />
              <MobileBottomNav />
              <ScrollToTop />
            </SmoothScroll>
          </SplashProvider>
        </MotionProvider>
      </body>
    </html>
  );
}
