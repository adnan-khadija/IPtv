import type { Metadata } from "next";

export const BASE_URL = "https://www.tvsuisse.ch";

export function buildAlternates(
  canonicalPath: string,
  dePath: string,
  frPath: string
): NonNullable<Metadata["alternates"]> {
  return {
    canonical: `${BASE_URL}${canonicalPath}`,
    languages: {
      fr: `${BASE_URL}${frPath}`,
      de: `${BASE_URL}${dePath}`,
      "x-default": `${BASE_URL}${dePath}`,
    },
  };
}

export const sharedIcons: Metadata["icons"] = {
  icon: [
    { url: "/favicon.png", type: "image/png", sizes: "32x32" },
    { url: "/favicon.ico" },
  ],
  apple: [{ url: "/favicon.png", sizes: "180x180" }],
  shortcut: "/favicon.ico",
};

export const sharedRobots: Metadata["robots"] = {
  index: true,
  follow: true,
  nocache: false,
  googleBot: {
    index: true,
    follow: true,
    noimageindex: false,
    "max-video-preview": -1,
    "max-image-preview": "large",
    "max-snippet": -1,
  },
};
