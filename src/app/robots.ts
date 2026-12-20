import { MetadataRoute } from 'next';
import { BASE_URL } from '@/lib/constants';

const root = BASE_URL.replace(/\/$/, '');

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/api/', '/_next/', '/admin/'],
      },
      // Major search bots — explicit allow keeps it unambiguous.
      { userAgent: 'Googlebot', allow: '/' },
      { userAgent: 'Bingbot', allow: '/' },
      { userAgent: 'DuckDuckBot', allow: '/' },
      { userAgent: 'YandexBot', allow: '/' },
      // IndexNow bots that fetch the verification key.
      { userAgent: 'IndexNow', allow: '/' },
      { userAgent: 'BingPreview', allow: '/' },
    ],
    sitemap: `${root}/sitemap-index.xml`,
    host: root,
  };
}