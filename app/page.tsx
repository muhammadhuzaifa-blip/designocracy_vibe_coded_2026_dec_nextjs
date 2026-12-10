import type { Metadata } from "next";
import Script from "next/script";
import { HomePage } from "@/components/home/HomePage";
import schema from "@/content/home-schema.json";

export const metadata: Metadata = {
  title: "AI Native Design & Growth Agency | Designocracy",
  description:
    "Design, engineering and growth from one team. Priced per project or from $499/month. Trusted by 200+ brands, 4.9/5 on Clutch, turnaround from 24 hours.",
  alternates: { canonical: "https://thedesignocracy.com/" },
  openGraph: {
    type: "website",
    title: "AI Native Design & Growth Agency | Designocracy",
    description:
      "Trusted by 200+ ecommerce, tech and event brands to design, build and launch fast. Across the US, Middle East and Southeast Asia.",
    url: "https://thedesignocracy.com/",
    siteName: "Designocracy",
    images: [
      {
        url: "https://thedesignocracy.com/og-image.jpg",
        width: 1200,
        height: 630,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    images: ["https://thedesignocracy.com/og-image.jpg"],
  },
  icons: {
    icon: [{ url: "/favicon.svg", type: "image/svg+xml" }],
  },
  manifest: "/site.webmanifest",
  other: { "theme-color": "#ecebe6" },
};

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <HomePage />
      <Script
        src="/assets/main-DsaW7IAj.js?v=4"
        type="module"
        strategy="afterInteractive"
      />
      <Script src="/form/forms.js?v=2" strategy="afterInteractive" />
      <Script
        src="/assets/testimonials-video.js?v=2"
        strategy="afterInteractive"
      />
      <Script src="/assets/reveal-guard.js" strategy="afterInteractive" />
    </>
  );
}
