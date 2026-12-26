import type { MetadataRoute } from 'next';

import { SITE } from '@root/site/ui';
import { CASES } from '@root/site/work';

export const dynamic = 'force-static';

const ROUTES = ['/', '/capabilities/', '/work/', '/industries/', '/industries/electricity-distribution/', '/studio/', '/contact/', '/start/'];

export default function sitemap(): MetadataRoute.Sitemap {
  return [...ROUTES, ...CASES.map((c) => `/work/${c.slug}/`)].map((route) => ({ url: `${SITE}${route}` }));
}
