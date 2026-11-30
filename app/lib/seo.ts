import type { Metadata } from "next";

export const SITE_NAME = "Jimuel Jean Untalan";
export const siteOrigin = process.env.NEXT_PUBLIC_SITE_URL?.trim().replace(/\/+$/, "");
/** The site's design in words: the sky is a canvas, so this is all an AI crawler can learn of it (llms.txt, WebSite schema). */
export const siteDesign =
  "An interactive, space-themed developer portfolio drawn entirely in text characters. The whole site sits in a WebGL night sky: a moon rendered as ASCII art, and a solar system you can fly through to land on hand-built voxel dioramas of real places (Mars' Gale Crater, Jupiter's Great Red Spot, Saturn's moon Iapetus and more) or pass through wormholes into the Orion Nebula and the Pillars of Creation. Each scene is lit with a hard sun and tilt-shift lens, then printed as coloured monospace glyphs. It has a day and night theme, engine sounds, a guestbook of visitor stars and hidden easter eggs.";

export const socialImage = {
  url: "/og-image.png",
  width: 2400,
  height: 1260,
  alt: "Jimuel Jean Untalan, AI full-stack software engineer, beside a moon drawn in text characters",
};

/**
 * A page's title, description, canonical address and link previews. Next.js replaces rather than merges these
 * groups from the layout, so each page states them whole; a canonical left in the layout would claim every page.
 */
export function pageMetadata({ title, description, path }: { title: string; description: string; path: string }): Metadata {
  return {
    title,
    description,
    alternates: siteOrigin ? { canonical: path } : undefined,
    openGraph: {
      title,
      description,
      type: "website",
      locale: "en_PH",
      siteName: SITE_NAME,
      images: [socialImage],
      ...(siteOrigin ? { url: path } : {}),
    },
    twitter: { card: "summary_large_image", title, description, images: [socialImage.url] },
  };
}
