import type { MetadataRoute } from 'next';

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://virelith-edu.vercel.app';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: ['/', '/courses', '/courses/*', '/playground', '/about', '/contact', '/privacy', '/terms'],
        disallow: ['/admin', '/admin/*', '/api/*', '/dashboard', '/dashboard/*', '/read/*', '/auth/*'],
      },
    ],
    sitemap: `${BASE_URL}/sitemap.xml`,
  };
}
