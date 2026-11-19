import { MetadataRoute } from 'next';

// Required by output: "export" — these routes are emitted as static files.
export const dynamic = "force-static";

const BASE_URL = 'https://tvsuisse.ch';

// Static dates — only update these when page content actually changes.
const DATES = {
  home:     new Date('2026-11-06'),
  channels: new Date('2026-11-06'),
  contact:  new Date('2026-10-01'),
  blog:     new Date('2026-11-06'),
  legal:    new Date('2026-09-01'),
};

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    // ─── German Core Pages ───
    {
      url: `${BASE_URL}/`,
      lastModified: DATES.home,
      changeFrequency: 'weekly',
      priority: 1.0,
      alternates: {
        languages: {
          'de-CH': `${BASE_URL}/`,
          'fr-CH': `${BASE_URL}/fr/`,
        },
      },
    },
    {
      url: `${BASE_URL}/channels/`,
      lastModified: DATES.channels,
      changeFrequency: 'weekly',
      priority: 0.9,
      alternates: {
        languages: {
          'de-CH': `${BASE_URL}/channels/`,
          'fr-CH': `${BASE_URL}/fr/channels/`,
        },
      },
    },
    {
      url: `${BASE_URL}/contact/`,
      lastModified: DATES.contact,
      changeFrequency: 'monthly',
      priority: 0.7,
      alternates: {
        languages: {
          'de-CH': `${BASE_URL}/contact/`,
          'fr-CH': `${BASE_URL}/fr/contact/`,
        },
      },
    },

    // ─── French Core Pages ───
    {
      url: `${BASE_URL}/fr/`,
      lastModified: DATES.home,
      changeFrequency: 'weekly',
      priority: 1.0,
      alternates: {
        languages: {
          'de-CH': `${BASE_URL}/`,
          'fr-CH': `${BASE_URL}/fr/`,
        },
      },
    },
    {
      url: `${BASE_URL}/fr/channels/`,
      lastModified: DATES.channels,
      changeFrequency: 'weekly',
      priority: 0.9,
      alternates: {
        languages: {
          'de-CH': `${BASE_URL}/channels/`,
          'fr-CH': `${BASE_URL}/fr/channels/`,
        },
      },
    },
    {
      url: `${BASE_URL}/fr/contact/`,
      lastModified: DATES.contact,
      changeFrequency: 'monthly',
      priority: 0.7,
      alternates: {
        languages: {
          'de-CH': `${BASE_URL}/contact/`,
          'fr-CH': `${BASE_URL}/fr/contact/`,
        },
      },
    },

    // ─── German Blog (Deutsch) ───
    {
      url: `${BASE_URL}/blog/`,
      lastModified: DATES.blog,
      changeFrequency: 'weekly',
      priority: 0.8,
      alternates: {
        languages: {
          'de-CH': `${BASE_URL}/blog/`,
          'fr-CH': `${BASE_URL}/fr/blog/`,
        },
      },
    },
    {
      url: `${BASE_URL}/blog/bestes-iptv-schweiz-2026/`,
      lastModified: DATES.blog,
      changeFrequency: 'monthly',
      priority: 0.8,
      alternates: {
        languages: {
          'de-CH': `${BASE_URL}/blog/bestes-iptv-schweiz-2026/`,
          'fr-CH': `${BASE_URL}/fr/blog/meilleur-iptv-suisse-2026/`,
        },
      },
    },
    {
      url: `${BASE_URL}/blog/iptv-schweiz-komplett-anleitung/`,
      lastModified: DATES.blog,
      changeFrequency: 'monthly',
      priority: 0.8,
      alternates: {
        languages: {
          'de-CH': `${BASE_URL}/blog/iptv-schweiz-komplett-anleitung/`,
          'fr-CH': `${BASE_URL}/fr/blog/iptv-suisse-guide-complet/`,
        },
      },
    },
    {
      url: `${BASE_URL}/blog/iptv-smart-tv-einrichten/`,
      lastModified: DATES.blog,
      changeFrequency: 'monthly',
      priority: 0.8,
      alternates: {
        languages: {
          'de-CH': `${BASE_URL}/blog/iptv-smart-tv-einrichten/`,
          'fr-CH': `${BASE_URL}/fr/blog/installer-iptv-smart-tv/`,
        },
      },
    },

    // ─── French Blog (Français) ───
    {
      url: `${BASE_URL}/fr/blog/`,
      lastModified: DATES.blog,
      changeFrequency: 'weekly',
      priority: 0.8,
      alternates: {
        languages: {
          'de-CH': `${BASE_URL}/blog/`,
          'fr-CH': `${BASE_URL}/fr/blog/`,
        },
      },
    },
    {
      url: `${BASE_URL}/fr/blog/meilleur-iptv-suisse-2026/`,
      lastModified: DATES.blog,
      changeFrequency: 'monthly',
      priority: 0.8,
      alternates: {
        languages: {
          'de-CH': `${BASE_URL}/blog/bestes-iptv-schweiz-2026/`,
          'fr-CH': `${BASE_URL}/fr/blog/meilleur-iptv-suisse-2026/`,
        },
      },
    },
    {
      url: `${BASE_URL}/fr/blog/iptv-suisse-guide-complet/`,
      lastModified: DATES.blog,
      changeFrequency: 'monthly',
      priority: 0.8,
      alternates: {
        languages: {
          'de-CH': `${BASE_URL}/blog/iptv-schweiz-komplett-anleitung/`,
          'fr-CH': `${BASE_URL}/fr/blog/iptv-suisse-guide-complet/`,
        },
      },
    },
    {
      url: `${BASE_URL}/fr/blog/installer-iptv-smart-tv/`,
      lastModified: DATES.blog,
      changeFrequency: 'monthly',
      priority: 0.8,
      alternates: {
        languages: {
          'de-CH': `${BASE_URL}/blog/iptv-smart-tv-einrichten/`,
          'fr-CH': `${BASE_URL}/fr/blog/installer-iptv-smart-tv/`,
        },
      },
    },

    // ─── Legal ───
    {
      url: `${BASE_URL}/terms/`,
      lastModified: DATES.legal,
      changeFrequency: 'yearly',
      priority: 0.3,
    },
    {
      url: `${BASE_URL}/privacy/`,
      lastModified: DATES.legal,
      changeFrequency: 'yearly',
      priority: 0.3,
    },
    {
      url: `${BASE_URL}/refund/`,
      lastModified: DATES.legal,
      changeFrequency: 'yearly',
      priority: 0.3,
    },
  ];
}
