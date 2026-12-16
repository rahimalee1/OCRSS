import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Hanken_Grotesk } from "next/font/google";
import { Toaster } from "react-hot-toast";
import "./globals.css";
import { DonationProvider } from "./context/donationContext";
import { phoneToTel } from "@/app/lib/site-contact";
import { getSiteContact } from "@/app/lib/site-contact-store";
import { getSiteImages } from "@/app/lib/site-images";
import { Providers } from "@/components/Providers";
import Sheets from "@/components/forms/Sheets";
import PageMotion from "@/components/motion/PageMotion";
import Footer from "@/components/site/Footer";
import Header from "@/components/site/Header";
import JsonLd from "@/components/ui/JsonLd";
import { ORG_DESCRIPTION, ORG_NAME, ORG_SHORT, SITE_URL } from "@/lib/site";
import { FACEBOOK_URL, LINKEDIN_URL, X_URL } from "@/lib/social-links";

const display = Bricolage_Grotesque({ subsets: ["latin", "latin-ext"], axes: ["wdth"], variable: "--font-bricolage", adjustFontFallback: false });
const text = Hanken_Grotesk({ subsets: ["latin", "latin-ext"], variable: "--font-hanken" });

/** Pages are static and refresh every five minutes, or at once when the admin saves something. */
export const revalidate = 300;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: `${ORG_SHORT} | ${ORG_NAME}, Vancouver`, template: `%s | ${ORG_SHORT}` },
  description: ORG_DESCRIPTION,
  applicationName: ORG_SHORT,
  openGraph: { siteName: ORG_SHORT, locale: "en_CA", type: "website", images: ["/og.jpg"] },
  twitter: { card: "summary_large_image", images: ["/og.jpg"] },
};

export const viewport: Viewport = { themeColor: "#f1f6e8" };

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const [contact, images] = await Promise.all([getSiteContact(), getSiteImages()]);
  return (
    <html lang="en-CA" className={`${display.variable} ${text.variable}`}>
      <body>
        <JsonLd
          data={{
            "@type": "NGO",
            "@id": `${SITE_URL}/#organization`,
            name: ORG_NAME,
            alternateName: ORG_SHORT,
            url: SITE_URL,
            logo: `${SITE_URL}/icon-512.png`,
            image: `${SITE_URL}/og.jpg`,
            description: ORG_DESCRIPTION,
            foundingDate: "2024",
            email: contact.email,
            telephone: phoneToTel(contact.phone).slice(4),
            address: {
              "@type": "PostalAddress",
              // The admin stores one line, such as "3, 3025 Nanaimo Street, Vancouver, BC V5N 5W6, Canada".
              streetAddress: contact.address.split(/,\s*Vancouver/i)[0],
              postalCode: contact.address.match(/[A-Z]\d[A-Z]\s?\d[A-Z]\d/i)?.[0],
              addressLocality: "Vancouver",
              addressRegion: "BC",
              addressCountry: "CA",
            },
            areaServed: { "@type": "AdministrativeArea", name: "British Columbia" },
            sameAs: [LINKEDIN_URL, FACEBOOK_URL, X_URL],
          }}
        />
        <link rel="preconnect" href="https://res.cloudinary.com" />
        <a href="#main" className="skip">Skip to content</a>
        <Providers>
          <DonationProvider>
            <Header contact={contact} logo={images.logo} />
            <div id="main" tabIndex={-1} className="outline-none">{children}</div>
            <Footer contact={contact} />
            <Sheets />
          </DonationProvider>
        </Providers>
        <PageMotion />
        <Toaster position="top-center" />
      </body>
    </html>
  );
}
