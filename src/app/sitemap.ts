import type { MetadataRoute } from 'next';

const SITE_URL = 'https://www.elizabethtreimanisevents.com';

// The site is a single page; #section links are not separate pages to search engines.
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: SITE_URL,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 1,
      images: [
        `${SITE_URL}/websiteContent/og-image.jpg`,
        `${SITE_URL}/websiteContent/image11.webp`,
      ],
    },
  ];
}
