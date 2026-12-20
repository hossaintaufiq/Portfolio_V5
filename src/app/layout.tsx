import type { Metadata, Viewport } from "next";
import { JetBrains_Mono, Manrope, Tenor_Sans } from "next/font/google";
import "./globals.css";
import { SITE_URL, SITE_NAME } from "@/lib/site";
import { PORTFOLIO_DATA } from "@/data/portfolioData";

const body = Manrope({ variable: "--font-body", subsets: ["latin"] });
const mono = JetBrains_Mono({ variable: "--font-mono", subsets: ["latin"] });
const hero = Tenor_Sans({ variable: "--font-display", weight: "400", subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Hossain Ahmmed Taufiq — Software Engineer · Backend & AI Systems",
  description:
    "Applied AI and backend engineer building multi-tenant SaaS, local LLM services, and incident and fraud intelligence systems. Founder of Softlligence Technologies.",
  keywords: [
    "Hossain Ahmmed Taufiq",
    "Software Engineer",
    "Backend Engineer",
    "AI/ML Systems",
    "Multimodal RAG",
    "Softlligence Technologies",
    "Full-Stack Developer",
    "North South University",
  ],
  openGraph: {
    title: "HOSSAIN AHMMED TAUFIQ | Software Engineer · Backend · AI/ML Systems",
    description:
      "Applied AI and backend engineer building multi-tenant SaaS, local LLM services, and incident and fraud intelligence systems. Founder of Softlligence Technologies.",
    url: SITE_URL,
    siteName: SITE_NAME,
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Hossain Ahmmed Taufiq — Software Engineer · Backend & AI Systems",
  },
  alternates: { canonical: "/" },
};

export const viewport: Viewport = {
  themeColor: "#07080a",
  colorScheme: "dark",
};

const personLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: SITE_NAME,
  url: SITE_URL,
  jobTitle: "Applied AI Engineer",
  worksFor: { "@type": "Organization", name: "Edumax Consultancy" },
  alumniOf: { "@type": "CollegeOrUniversity", name: "North South University" },
  address: { "@type": "PostalAddress", addressLocality: "Dhaka", addressCountry: "BD" },
  sameAs: [PORTFOLIO_DATA.identity.links.linkedin, PORTFOLIO_DATA.identity.links.github],
  knowsAbout: [
    "Backend engineering",
    "Retrieval-augmented generation",
    "Multi-tenant SaaS",
    "Machine learning",
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${body.variable} ${mono.variable} ${hero.variable}`}>
      <body className="min-h-screen bg-paper text-ink font-sans antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(personLd).replace(/</g, String.fromCharCode(92) + "u003c"),
          }}
        />
        {children}
      </body>
    </html>
  );
}
