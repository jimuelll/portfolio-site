import type { Metadata } from "next";
import { Young_Serif } from "next/font/google";
import localFont from "next/font/local";
import { GuestOrb } from "./components/guest-orb";
import { SkyCanvas } from "./components/sky/sky-canvas";
import { education, profile, projects, toolkit } from "./lib/portfolio";
import { SITE_NAME, siteDesign, siteOrigin, socialImage } from "./lib/seo";
import "./globals.css";

const geistMono = localFont({
  src: "./fonts/geist-mono-latin.woff2",
  variable: "--font-geist-mono",
  display: "swap",
});

// Young Serif for every heading: the star-atlas voice next to the mono body. It has no italic.
const youngSerif = Young_Serif({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-young-serif",
  display: "swap",
});

const siteTitle = "Jimuel Jean Untalan | AI Full-Stack Software Engineer";
const siteDescription =
  "Portfolio of Jimuel Jean Untalan, an AI full-stack software engineer from Quezon, Philippines building reliable web applications with React, Node.js, databases, and cloud tooling.";

// The defaults for anything without its own, such as the 404 page. Canonicals belong to each page (lib/seo.ts).
export const metadata: Metadata = {
  ...(siteOrigin ? { metadataBase: new URL(siteOrigin) } : {}),
  title: siteTitle,
  description: siteDescription,
  verification: {
    google: "kR15d-A0JYppNf_o4vLwKiAp9OuE8gY6wg7uUL_q71c",
  },
  openGraph: {
    title: siteTitle,
    description: siteDescription,
    type: "website",
    locale: "en_PH",
    siteName: SITE_NAME,
    images: [socialImage],
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
    images: [socialImage.url],
  },
};

const origin = siteOrigin ?? "";
const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${origin}/#person`,
      name: "Jimuel Jean Untalan",
      jobTitle: "AI Full-Stack Software Engineer",
      description: siteDescription,
      image: `${origin}${profile.avatar}`,
      address: {
        "@type": "PostalAddress",
        addressLocality: "Quezon",
        addressCountry: "PH",
      },
      alumniOf: { "@type": "CollegeOrUniversity", name: education[0].place },
      sameAs: ["https://github.com/jimuelll", "https://www.linkedin.com/in/jimuel-jean/"],
      knowsAbout: toolkit.flatMap((t) => t.items.split(", ")),
      ...(siteOrigin ? { url: siteOrigin } : {}),
    },
    {
      "@type": "WebSite",
      "@id": `${origin}/#website`,
      name: SITE_NAME,
      description: `${siteDescription} ${siteDesign}`,
      author: { "@id": `${origin}/#person` },
      keywords: "creative developer portfolio, interactive portfolio, ASCII art website, WebGL portfolio, space themed portfolio, voxel art, unique portfolio design",
      ...(siteOrigin ? { url: siteOrigin } : {}),
    },
    ...projects
      .filter((p) => p.status === "launched")
      .map((p) => ({
        "@type": "SoftwareApplication",
        name: p.name,
        applicationCategory: "WebApplication",
        operatingSystem: "Web",
        description: p.summary,
        author: { "@id": `${origin}/#person` },
        url: p.links[0]?.href,
        ...(p.gallery?.[0] ? { screenshot: `${origin}${p.gallery[0].src}` } : {}),
      })),
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html suppressHydrationWarning
      lang="en"
      className={`${geistMono.variable} ${youngSerif.variable}`}
    >
      <head>
        {/* Set the theme before first paint so the sky never flashes the wrong colour. Night is the default. */}
        <script dangerouslySetInnerHTML={{ __html: `try{var t=localStorage.getItem('sky-theme');document.documentElement.dataset.theme=t==='light'?'light':'dark'}catch(e){document.documentElement.dataset.theme='dark'}` }} />
        {/* Without scripts the sky never loads, so its loader doesn't wait for it. */}
        <noscript><style>{`.sky-loader{display:none}`}</style></noscript>
      </head>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        <SkyCanvas />
        {children}
        <GuestOrb />
      </body>
    </html>
  );
}
