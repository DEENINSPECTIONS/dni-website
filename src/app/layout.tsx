import type { Metadata, Viewport } from "next";
import { Outfit } from "next/font/google";
import Script from "next/script";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Motion } from "@/components/Motion";
import { QuickActions } from "@/components/QuickActions";
import { site } from "@/lib/site";
import "./globals.css";

const outfit = Outfit({ subsets: ["latin"], variable: "--font-outfit" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Deen Inspections Pvt. Ltd. | Third-party inspection and audit, Thrissur, Kerala",
    template: "%s | Deen Inspections Pvt. Ltd.",
  },
  description:
    "Third-party quality inspection, factory audits, ISO/IEC consultancy and IT solutions across India and Asia, from Thrissur, Kerala.",
  openGraph: { siteName: site.name, type: "website", locale: "en_IN", images: "/images/stock/inspection.jpg" },
  applicationName: site.name,
  keywords: [
    "third party inspection India", "pre-shipment inspection", "factory audit", "quality inspection Kerala",
    "ISO consultancy", "supplier audit Asia", "container loading inspection", "IT solutions Thrissur",
  ],
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } },
  twitter: { card: "summary_large_image", images: "/images/stock/inspection.jpg" },
  verification: { other: { "facebook-domain-verification": "7vbo9bv2ph8xuk5vu7ols9mrv3elhr" } },
};

export const viewport: Viewport = { themeColor: "#0083ca" };

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "@id": `${site.url}/#org`,
  name: site.name,
  alternateName: site.short,
  description: "Third-party quality inspection, factory audits, ISO/IEC consultancy and IT solutions across India and Asia.",
  image: `${site.url}/images/stock/inspection.jpg`,
  hasMap: "https://www.google.com/maps/search/?api=1&query=10.438529,76.123773",
  geo: { "@type": "GeoCoordinates", latitude: 10.438529, longitude: 76.123773 },
  areaServed: ["India", "China", "Vietnam", "Indonesia", "South Korea", "Thailand", "Taiwan", "Japan", "Bangladesh", "Sri Lanka", "Pakistan", "Turkey", "Egypt"],
  url: site.url,
  logo: `${site.url}/images/logo.png`,
  contactPoint: { "@type": "ContactPoint", telephone: site.phone, email: site.email, contactType: "sales", availableLanguage: ["English"] },
  email: site.email,
  telephone: site.phone,
  address: {
    "@type": "PostalAddress",
    streetAddress: site.address.street,
    addressLocality: site.address.city,
    postalCode: site.address.postal,
    addressRegion: site.address.region,
    addressCountry: "IN",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  const ga = process.env.NEXT_PUBLIC_GA_ID;
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${outfit.variable} antialiased`}>
      <body>
        <a href="#main" className="sr-only z-[60] bg-sky p-3 font-semibold focus:not-sr-only focus:fixed focus:top-2 focus:left-2">
          Skip to content
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <QuickActions />
        <Motion />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        {ga && (
          <>
            <Script src={`https://www.googletagmanager.com/gtag/js?id=${ga}`} strategy="afterInteractive" />
            <Script id="ga" strategy="afterInteractive">
              {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','${ga}')`}
            </Script>
          </>
        )}
      </body>
    </html>
  );
}
