import { MetadataRoute } from 'next';
import config from '@/config';

export const dynamic = 'force-static';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/api/', '/_next/', '/static/'],
    },
    sitemap: `${config.site.url}/sitemap.xml`,
  };
}
