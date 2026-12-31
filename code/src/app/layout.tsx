import type { Metadata } from "next";
import { Geist, Geist_Mono, Poppins, Sofia_Sans } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import { Suspense } from "react";
import GlobalLoader from "@/components/GlobalLoader";
import Footer from "@/components/Footer";
import GoogleAnalytics from "@/components/GoogleAnalytics";
import GoogleAds from "@/components/GoogleAds";
import JsonLd from "@/components/JsonLd";
import { SITE_URL, company, offerings, tools } from "@/lib/content";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});
const sofia_Sans = Sofia_Sans({
  variable: "--font-sofia-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-poppins",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "ZenMicro | CI/CD & Kubernetes Platform Engineering Consultancy",
    template: "%s | ZenMicro",
  },
  description: company.summary,
  icons: "/logo.png",
  keywords: [
    "platform engineering consultancy",
    "developer cognitive load",
    "developer experience",
    "CI/CD optimization",
    "Kubernetes consulting",
    "GitOps",
    ...tools,
  ],
  openGraph: {
    title: "ZenMicro | CI/CD & Kubernetes Platform Engineering",
    description: company.summary,
    url: SITE_URL,
    siteName: "ZenMicro",
    images: [
      {
        url: "/logo.png",
        width: 1200,
        height: 630,
        alt: "ZenMicro Logo",
      },
      {
        url: "/logoSquare.png",
        width: 1200,
        height: 1200,
        alt: "ZenMicro Logo",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "ZenMicro | CI/CD & Kubernetes Platform Engineering",
    description: company.summary,
    images: [
      {
        url: "/logo.png",
        width: 1200,
        height: 630,
        alt: "ZenMicro Logo",
      },
    ],
  },
  alternates: {
    types: {
      "text/plain": [
        { url: "/llms.txt", title: "LLM-friendly site summary" },
      ],
    },
  },
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "@id": `${SITE_URL}/#organization`,
  name: company.name,
  url: SITE_URL,
  logo: `${SITE_URL}/logoSquare.png`,
  slogan: company.tagline,
  description: company.description,
  knowsAbout: [
    "Platform engineering",
    "Developer experience",
    "Developer cognitive load",
    "CI/CD",
    "Kubernetes",
    "GitOps",
    ...tools,
  ],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Platform engineering services",
    itemListElement: offerings.map((offering) => ({
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        "@id": `${SITE_URL}/services/#${offering.id}`,
        name: offering.name,
        description: offering.short,
      },
    })),
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${poppins.variable}  ${sofia_Sans.variable} antialiased bg-[#0F1433]`}
      >
        <JsonLd data={organizationJsonLd} />
        {/* Google Ads Conversion Tracking */}
        {process.env.NEXT_PUBLIC_GOOGLE_ADS_ID && (
          <GoogleAds conversionId={process.env.NEXT_PUBLIC_GOOGLE_ADS_ID} />
        )}

        {/* Google Analytics 4 (optional) */}
        {process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID && (
          <GoogleAnalytics measurementId={process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID} />
        )}
        <main className=" ">
          <Header />
          <div className="pt-[100px] font-poppins">
            <Suspense fallback={<GlobalLoader />}>{children}</Suspense>
          </div>
          <footer>
            <Footer />
          </footer>
        </main>
      </body>
    </html>
  );
}
